import { END_KINDS } from '@gmod/gfa-tabix'

import type { LaneWalk } from './sharedNodePairs.ts'
import type { LaneDeparture } from './walkLanes.ts'
import type { LineRuns, WalkEnds, WalkNode } from '@gmod/gfa-tabix'

interface Span {
  start: number
  end: number
}

/**
 * Lanes as a cut of the walk file gives them, for the code that reads one: the
 * nodes, each lane's walk over them, and where a lane leaves the reference.
 * `beyond` is where one with a walk here leaves it for reference past what was read,
 * where that is not among `departures`
 */
export interface FoldedCut {
  nodes: Map<number, WalkNode>
  fragments: LaneWalk[]
  departures: LaneDeparture[]
  beyond?: LaneDeparture[]
}

// A stretch of a haplotype on the reference, all one way and in no hole of it:
// `at` and `ownBp` are where it starts on the haplotype's contig and how much of
// that it takes
interface Piece extends Span {
  against: boolean
  at: number
  ownBp: number
}

// The reference that `bp` bases read from `start` on lie on, the holes between
// them left out
function besideHoles(holes: Span[], start: number, bp: number) {
  const spans: Span[] = []
  let from = start
  let left = bp
  for (const hole of holes) {
    if (hole.end > from && left > 0) {
      const end = Math.min(from + left, Math.max(from, hole.start))
      if (end > from) {
        spans.push({ start: from, end })
        left -= end - from
      }
      from = left > 0 ? Math.max(from, hole.end) : from
    }
  }
  return left > 0 ? [...spans, { start: from, end: from + left }] : spans
}

// How many of `sorted` are no more than `value`
function countTo(sorted: Float64Array, value: number) {
  let lo = 0
  let hi = sorted.length
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (sorted[mid]! <= value) {
      lo = mid + 1
    } else {
      hi = mid
    }
  }
  return lo
}

function cutAt(cuts: Float64Array, { start, end }: Span) {
  const spans: Span[] = []
  let from = start
  for (let i = countTo(cuts, start); i < cuts.length && cuts[i]! < end; i++) {
    spans.push({ start: from, end: cuts[i]! })
    from = cuts[i]!
  }
  return [...spans, { start: from, end }]
}

/**
 * A walk's stretches in its own order, cut at the holes of the reference and at
 * `cuts`. The file has no place for a change folded away in a stretch, so a piece
 * of one has the share of them that it has of the stretch's length.
 */
function piecesOf(runs: LineRuns, walk: number, cuts: Float64Array) {
  const { stretches, foldedAway, holes, walks } = runs
  const pieces: Piece[] = []
  for (let k = walks.offsets[walk]!; k < walks.offsets[walk + 1]!; k++) {
    const bp = stretches.bp[k]!
    const against = stretches.against[k] === 1
    const hapStart = stretches.hapStarts[k]!
    const ownBp = bp + foldedAway.addedBp[k]! - foldedAway.skippedBp[k]!
    const spans = besideHoles(holes, stretches.starts[k]!, bp).flatMap(span =>
      cutAt(cuts, span),
    )
    let read = 0
    let at = hapStart
    for (const span of against ? spans.reverse() : spans) {
      read += span.end - span.start
      const end = hapStart + Math.round((ownBp * read) / bp)
      pieces.push({ ...span, against, at, ownBp: end - at })
      at = end
    }
  }
  return pieces
}

const NO_CUTS = new Float64Array()

/**
 * The lanes of an events file's paths, each piece of the reference a lane walks
 * being a step on a node, and what it has between two of them a step on a node of
 * its own. `shared` names the walks whose nodes are to be the same ones, for
 * records of one lane against another: each piece then ends wherever a piece of
 * any of them does. Otherwise every step has its own node, which is enough to
 * place lanes on the reference and takes no more steps than there are pieces.
 */
export function foldedCut(
  runs: LineRuns,
  shared?: (name: string) => boolean,
): FoldedCut {
  const { walks, refName } = runs
  const lanes: number[] = []
  walks.names.forEach((name, p) => {
    if (name !== refName && (shared === undefined || shared(name))) {
      lanes.push(p)
    }
  })
  const cuts = shared
    ? Float64Array.from(
        new Set(
          lanes.flatMap(p =>
            piecesOf(runs, p, NO_CUTS).flatMap(({ start, end }) => [
              start,
              end,
            ]),
          ),
        ),
      ).sort()
    : NO_CUTS
  const nodes = new Map<number, WalkNode>()
  let last = cuts.length
  const reference = ({ start, end }: Span) => {
    const id = shared ? countTo(cuts, start) : ++last
    if (!nodes.has(id)) {
      nodes.set(id, {
        refName,
        start,
        end,
        rank: 0,
        passes: 1,
        onWindow: true,
      })
    }
    return id
  }
  const own = (name: string, start: number, end: number) => {
    nodes.set(++last, {
      refName: name,
      start,
      end,
      rank: 1,
      passes: 0,
      onWindow: false,
    })
    return last
  }
  const fragments = lanes.map((p): LaneWalk => {
    const name = walks.names[p]!
    const pieces = piecesOf(runs, p, cuts)
    const ids: number[] = []
    const stepBp: number[] = []
    const refStarts: number[] = []
    const against: number[] = []
    const step = (
      id: number,
      bp: number,
      refStart: number,
      turned: boolean,
    ) => {
      ids.push(id)
      stepBp.push(bp)
      refStarts.push(refStart)
      against.push(turned ? 1 : 0)
    }
    const hapStart = pieces[0]?.at ?? walks.starts[p]!
    let hapEnd = hapStart
    for (const piece of pieces) {
      if (piece.at > hapEnd) {
        const id = own(name, hapEnd, piece.at)
        step(id, piece.at - hapEnd, Number.NaN, false)
      }
      step(reference(piece), piece.ownBp, piece.start, piece.against)
      hapEnd = piece.at + piece.ownBp
    }
    return {
      name,
      fragStart: 0,
      hapStart,
      hapEnd,
      ids: Int32Array.from(ids),
      rev: Uint8Array.from(against),
      stepBp: Float64Array.from(stepBp),
      refStarts: Float64Array.from(refStarts),
      against: Uint8Array.from(against),
      trimmedBefore: walks.trimmedBefore[p]!,
      trimmedAfter: walks.trimmedAfter[p]!,
    }
  })
  const ends = Map.groupBy(endsOf(runs), ({ nBp }) => nBp !== undefined)
  return {
    nodes,
    fragments,
    departures: departuresOf(runs, ends.get(true) ?? []),
    beyond: ends.get(false),
  }
}

const BEYOND = END_KINDS.indexOf('beyond')

// How the haplotypes leave the reference past the ends of their walks here, as the
// departures a cut lists: the walk stops, and goes on past a gap in the assembly or
// where it is next on the reference
function endsOf({ walks, stretches, holes }: LineRuns) {
  const { names, starts, ends, offsets, leadBp, tailBp, before, after } = walks
  const reach = (k: number) => ({
    low: stretches.starts[k]!,
    high:
      besideHoles(holes, stretches.starts[k]!, stretches.bp[k]!).at(-1)?.end ??
      stretches.starts[k]!,
    against: stretches.against[k] === 1,
  })
  const lacks = ({ nBp, missingBp }: WalkEnds, p: number) => ({
    ...(nBp?.[p] ? { nBp: nBp[p] } : {}),
    missingBp: missingBp[p]!,
  })
  const goesOn = ({ kinds, nBp }: WalkEnds, p: number) =>
    kinds[p] === BEYOND || (nBp?.[p] ?? 0) > 0
  return names.flatMap((name, p): LaneDeparture[] => {
    const first = reach(offsets[p]!)
    const final = reach(offsets[p + 1]! - 1)
    return [
      ...(goesOn(before, p)
        ? [
            {
              name,
              hapStart: starts[p]! + leadBp[p]! - before.ownBp[p]!,
              ownBp: before.ownBp[p]!,
              ...lacks(before, p),
              leavePos: before.pos[p]!,
              leaveReversed: before.reversed[p] === 1,
              rejoinPos: first.against ? first.high : first.low,
              rejoinReversed: first.against,
            },
          ]
        : []),
      ...(goesOn(after, p)
        ? [
            {
              name,
              hapStart: ends[p]! - tailBp[p]!,
              ownBp: after.ownBp[p]!,
              ...lacks(after, p),
              leavePos: final.against ? final.low : final.high,
              leaveReversed: final.against,
              rejoinPos: after.pos[p]!,
              rejoinReversed: after.reversed[p] === 1,
            },
          ]
        : []),
    ]
  })
}

// The departures over the window of the lanes with no walk in it, and the gaps
// beside the walks there, each once though the walks on both sides have it
function departuresOf({ departing }: LineRuns, gaps: LaneDeparture[]) {
  const jumps = departing.names.map((name, d): LaneDeparture => {
    const nBp = departing.nBp?.[d] ?? 0
    return {
      name,
      hapStart: departing.hapStarts[d]!,
      ownBp: departing.ownBp[d]!,
      ...(nBp > 0 ? { nBp } : {}),
      leavePos: departing.leavePos[d]!,
      leaveReversed: departing.leaveReversed[d] === 1,
      rejoinPos: departing.rejoinPos[d]!,
      rejoinReversed: departing.rejoinReversed[d] === 1,
    }
  })
  const seen = new Map(
    jumps.concat(gaps).map(d => [`${d.name}:${d.hapStart}:${d.leavePos}`, d]),
  )
  return [...seen.values()]
}
