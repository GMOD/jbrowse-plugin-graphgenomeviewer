import { panSNHaplotypeOrSample, withoutMovedCopies } from '@gmod/gfa-tabix'

import { appendEdit, nodeLength, stepOffsets } from './sharedNodePairs.ts'

import type { ReferenceN } from '../referenceGaps.ts'
import type { LaneWalk, PairChain, PairEdit } from './sharedNodePairs.ts'
import type { LaneDeparture } from './walkLanes.ts'
import type { Departure, MovedCopy, WalkNode } from '@gmod/gfa-tabix'

interface Place {
  start: number
  end: number
  reversed: boolean
}

interface Span {
  start: number
  end: number
}

/**
 * A lane's record against the reference. `aligned` is the record without the skips
 * it begins or ends with, whose length there is the window's: what is said of the
 * record as an alignment is said of that
 */
export interface LaneChain extends PairChain {
  aligned?: PairChain
}

interface Run {
  first: number
  last: number
  firstRef: Place
  lastRef: Place
  matches: number[]
  // the haplotype's own bases over each match
  own: number[]
  inserted: number[]
  deleted: number[]
}

/**
 * A stretch of a haplotype on reference its lane walks in an order the walk
 * file's placement does not settle: the haplotype's extent, the reference
 * between its lowest and highest stored place, and no alignment.
 * `hapWalks` and `refWalks` are how many times the haplotype's steps and the
 * reference pass the nodes it holds, on average over their bases.
 */
export interface ArrayRecord {
  queryStart: number
  queryEnd: number
  targetStart: number
  targetEnd: number
  strand: '+' | '-'
  placedBp: number
  againstBp: number
  hapWalks: number
  refWalks: number
}

function placeOf(nodes: Map<number, WalkNode>, fragment: LaneWalk, i: number) {
  const start = fragment.refStarts[i]!
  return Number.isNaN(start)
    ? undefined
    : {
        start,
        end: start + nodeLength(nodes, fragment.ids[i]!),
        reversed: fragment.against[i] === 1,
      }
}

function follows(last: Place, next: Place) {
  return (
    last.reversed === next.reversed &&
    (next.reversed ? next.end <= last.start : next.start >= last.end)
  )
}

function runEdits({ firstRef, matches, own, inserted, deleted }: Run) {
  const edits: PairEdit[] = []
  const n = matches.length
  for (let k = 0; k < n; k++) {
    const i = firstRef.reversed ? n - 1 - k : k
    const gap = firstRef.reversed ? i + 1 : i
    if (k > 0) {
      appendEdit(edits, 'I', inserted[gap]!)
      appendEdit(edits, 'D', deleted[gap]!)
    }
    appendEdit(edits, '=', matches[i]!, own[i])
  }
  return edits
}

// The reference and the haplotype's own bases between two steps on the
// reference, the second following the first
function between(
  last: Place,
  next: Place,
  ownStart: number,
  ownEnd: number,
): Departure {
  return {
    refStart: next.reversed ? next.end : last.end,
    refEnd: next.reversed ? last.start : next.start,
    altLength: ownEnd - ownStart,
    invertedBp: 0,
    repeatedBp: 0,
  }
}

// Which of a haplotype's departures the list of moved copies names, a stretch it
// skips or its copy of one: @gmod/gfa-tabix's rule, by which the graph gives the
// haplotype no call there
function areMovedCopies(
  haplotype: string,
  departures: Departure[],
  listed: readonly MovedCopy[],
) {
  const [read] = withoutMovedCopies(
    [{ haplotype, covered: [], departures }],
    listed,
  )
  return read!.departures.map(({ gap }) => gap === true)
}

// Whether a departure skips any of a run of N of the reference. A lane states no change
// across a gap in the reference, as it states none across one in its own assembly:
// nobody knows what the reference has there, so neither what a haplotype lacks of it
// nor whether the bases it has in its place are more. A run is one of 10 N or more
// (`LEAST_N` in referenceGaps.ts), which is what the graph display takes for a gap, and
// a departure that skips no base of the reference holds none
function holdsN(
  { refStart, refEnd }: Departure,
  { gaps }: Pick<ReferenceN, 'gaps'>,
) {
  let lo = 0
  let hi = gaps.length
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (gaps[mid]![1] <= refStart) {
      lo = mid + 1
    } else {
      hi = mid
    }
  }
  return refEnd > refStart && lo < gaps.length && gaps[lo]![0] < refEnd
}

// Each place where a fragment leaves the reference and rejoins it further on the
// same way, the step it leaves from and the one it rejoins at
function departuresWithin(
  nodes: Map<number, WalkNode>,
  fragment: LaneWalk,
  hapAt: Float64Array,
) {
  const found: {
    left: number
    step: number
    at: number
    departure: Departure
  }[] = []
  let last = -1
  let lastPlace: Place | undefined
  for (let i = 0; i < fragment.ids.length; i++) {
    const place = placeOf(nodes, fragment, i)
    if (place !== undefined) {
      if (lastPlace !== undefined && follows(lastPlace, place)) {
        const at = hapAt[last + 1]!
        const departure = between(lastPlace, place, at, hapAt[i]!)
        if (departure.refEnd > departure.refStart || departure.altLength > 0) {
          found.push({ left: last, step: i, at, departure })
        }
      }
      last = i
      lastPlace = place
    }
  }
  return found
}

type Edge = 'start' | 'end'

// The end of the window a skip runs up to or past, with the other end of it inside
function edgeReached(
  { refStart, refEnd }: Pick<Departure, 'refStart' | 'refEnd'>,
  window: Span,
): Edge | undefined {
  const atStart = refStart <= window.start
  const atEnd = refEnd >= window.end
  return atStart === atEnd || refStart >= window.end || refEnd <= window.start
    ? undefined
    : atStart
      ? 'start'
      : 'end'
}

// A skip up to or past an edge of the window: the haplotype's own bases in its
// place start at `at` on the fragment, and `reversed` is the strand it is walked on
interface EdgeSkip {
  departure: Departure
  edge: Edge
  at: number
  reversed: boolean
}

// The skip of a departure the walk makes along one strand, where the walk file
// has every base of the contig between its ends
function skipOf({
  ownBp,
  nBp = 0,
  missingBp = 0,
  leavePos,
  leaveReversed,
  rejoinPos,
  rejoinReversed,
}: LaneDeparture): Departure | undefined {
  const [refStart, refEnd] = leaveReversed
    ? [rejoinPos, leavePos]
    : [leavePos, rejoinPos]
  return nBp === 0 &&
    missingBp === 0 &&
    leaveReversed === rejoinReversed &&
    refEnd > refStart
    ? { refStart, refEnd, altLength: ownBp, invertedBp: 0, repeatedBp: 0 }
    : undefined
}

/**
 * A record with the part in the window of a skip at one end of it, where it is
 * the record beside the skip: the haplotype's own bases in its place as an
 * insertion, then a deletion, as between two steps.
 *
 * The graph does not say whether the haplotype's own bases are other sequence, so
 * JBrowse colors a change by the difference of the two alone, from the low end of
 * the haplotype's bases there. Of a skip that goes on past the window it cannot
 * know how many bases are in its place. So the record has as many as leave, of
 * the part in the window, what the whole skip has colored there
 */
function withEdgeSkip(
  chain: LaneChain,
  { departure, edge, at, reversed }: EdgeSkip,
  window: Span,
): LaneChain {
  const { refStart, refEnd, altLength } = departure
  const { queryStart, queryEnd, targetStart, targetEnd, strand } = chain
  const startsRecord = edge === 'start'
  // whether the walk takes the skip before the record's steps or after them
  const before = startsRecord !== reversed
  if (
    (strand === '-') !== reversed ||
    (startsRecord ? targetStart !== refEnd : targetEnd !== refStart) ||
    (before ? queryStart !== at + altLength : queryEnd !== at)
  ) {
    return chain
  }
  const from = Math.max(refStart, window.start)
  const to = Math.min(refEnd, window.end)
  const more = altLength - (refEnd - refStart)
  const [low, high] = reversed
    ? [refEnd - Math.max(0, -more), refEnd]
    : [refStart, refStart + Math.max(0, -more)]
  const colored = Math.max(0, Math.min(high, to) - Math.max(low, from))
  // an addition is at the other end of the skip, and in the window that holds it
  const adds = reversed ? from === refStart : to === refEnd
  const own = to - from - colored + (adds ? Math.max(0, more) : 0)
  const edits: PairEdit[] = startsRecord ? [] : chain.edits.slice()
  appendEdit(edits, 'I', own)
  appendEdit(edits, 'D', to - from)
  return {
    ...chain,
    aligned: chain.aligned ?? chain,
    queryStart: before ? queryStart - own : queryStart,
    queryEnd: before ? queryEnd : queryEnd + own,
    targetStart: startsRecord ? from : targetStart,
    targetEnd: startsRecord ? targetEnd : to,
    edits: startsRecord ? edits.concat(chain.edits) : edits,
  }
}

const NO_STEPS: ReadonlySet<number> = new Set()

function readSteps(
  nodes: Map<number, WalkNode>,
  fragment: LaneWalk,
  hapAt: Float64Array,
  from: number,
  to: number,
  startsAnew = NO_STEPS,
) {
  const records: PairChain[] = []
  let run: Run | undefined
  const close = () => {
    if (run?.matches.some(bp => bp > 0)) {
      const { first, last, firstRef, lastRef, matches } = run
      records.push({
        queryStart: hapAt[first]!,
        queryEnd: hapAt[last + 1]!,
        targetStart: firstRef.reversed ? lastRef.start : firstRef.start,
        targetEnd: firstRef.reversed ? firstRef.end : lastRef.end,
        strand: firstRef.reversed ? '-' : '+',
        edits: runEdits(run),
        sharedBases: matches.reduce((sum, bp) => sum + bp, 0),
      })
    }
  }
  for (let i = from; i < to; i++) {
    const place = placeOf(nodes, fragment, i)
    if (place !== undefined) {
      const own = hapAt[i + 1]! - hapAt[i]!
      if (
        run !== undefined &&
        follows(run.lastRef, place) &&
        !startsAnew.has(i)
      ) {
        const { refStart, refEnd, altLength } = between(
          run.lastRef,
          place,
          hapAt[run.last + 1]!,
          hapAt[i]!,
        )
        run.inserted.push(altLength)
        run.deleted.push(refEnd - refStart)
        run.matches.push(place.end - place.start)
        run.own.push(own)
        run.last = i
        run.lastRef = place
      } else {
        close()
        run = {
          first: i,
          last: i,
          firstRef: place,
          lastRef: place,
          matches: [place.end - place.start],
          own: [own],
          inserted: [0],
          deleted: [0],
        }
      }
    }
  }
  close()
  return records
}

/**
 * A haplotype fragment's records against the reference, read from the place
 * the walk file gives each of its steps, with no alignment. A record is a
 * maximal run of steps on the reference that all run with it, or all against
 * it, each placed at or past the end of the one before in that direction: own
 * steps between two of them are an insertion and the reference between their
 * places a deletion. A step that turns, or lands on reference the run has
 * already passed, starts the next record, and own steps between two records
 * are under neither.
 */
export function placementRecords(nodes: Map<number, WalkNode>) {
  return (fragment: LaneWalk) =>
    readSteps(
      nodes,
      fragment,
      stepOffsets(nodes, fragment),
      0,
      fragment.ids.length,
    )
}

/**
 * Where `placementRecords` starts a record beside a node the reference passes
 * more than once, so the walk file's placement rule, not the walk, chose the
 * pass: the reference from the lower of the two steps' places to the higher
 */
function pickBreaks(nodes: Map<number, WalkNode>) {
  const manyPasses = (id: number) => (nodes.get(id)?.passes ?? 0) > 1
  return (fragment: LaneWalk) => {
    const { ids } = fragment
    const spans: Span[] = []
    let last = -1
    let lastPlace: Place | undefined
    for (let i = 0; i < ids.length; i++) {
      const place = placeOf(nodes, fragment, i)
      if (place !== undefined) {
        if (
          lastPlace !== undefined &&
          !follows(lastPlace, place) &&
          (manyPasses(ids[last]!) || manyPasses(ids[i]!))
        ) {
          spans.push({
            start: Math.min(lastPlace.start, place.start),
            end: Math.max(lastPlace.end, place.end),
          })
        }
        last = i
        lastPlace = place
      }
    }
    return spans
  }
}

/** Spans in reference order, overlapping ones merged and touching ones not */
export function arrayStretches(spans: Span[]) {
  const sorted = spans.slice().sort((a, b) => a.start - b.start)
  const stretches: Span[] = []
  for (const { start, end } of sorted) {
    const last = stretches.at(-1)
    if (last !== undefined && start < last.end) {
      last.end = Math.max(last.end, end)
    } else {
      stretches.push({ start, end })
    }
  }
  return stretches
}

function stretchHolding(stretches: Span[], place: Span) {
  let lo = 0
  let hi = stretches.length
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (stretches[mid]!.start <= place.start) {
      lo = mid + 1
    } else {
      hi = mid
    }
  }
  const k = lo - 1
  return k >= 0 && place.end <= stretches[k]!.end ? k : -1
}

function arrayRecord(
  nodes: Map<number, WalkNode>,
  fragment: LaneWalk,
  hapAt: Float64Array,
  first: number,
  last: number,
) {
  let placedBp = 0
  let againstBp = 0
  let low = Infinity
  let high = -Infinity
  const lengths = new Map<number, number>()
  for (let i = first; i <= last; i++) {
    const place = placeOf(nodes, fragment, i)
    if (place !== undefined) {
      const bp = place.end - place.start
      placedBp += bp
      againstBp += place.reversed ? bp : 0
      low = Math.min(low, place.start)
      high = Math.max(high, place.end)
      lengths.set(fragment.ids[i]!, bp)
    }
  }
  let distinct = 0
  let referenceBp = 0
  for (const [id, bp] of lengths) {
    distinct += bp
    referenceBp += bp * (nodes.get(id)?.passes ?? 0)
  }
  return {
    queryStart: hapAt[first]!,
    queryEnd: hapAt[last + 1]!,
    targetStart: low,
    targetEnd: high,
    strand: againstBp > placedBp - againstBp ? '-' : '+',
    placedBp,
    againstBp,
    hapWalks: distinct > 0 ? placedBp / distinct : 0,
    refWalks: distinct > 0 ? referenceBp / distinct : 0,
  } satisfies ArrayRecord
}

/**
 * One lane's records against the reference, from all its fragments in the
 * cut. The lane's array stretches are its pick breaks' spans merged, and in
 * each fragment a maximal run of steps on the reference whose places all lie
 * in one stretch is one `ArrayRecord`; the steps between are read by
 * `placementRecords`' rule. A lane whose steps pass no node the reference
 * passes more than once has no stretch, so each fragment reads as
 * `placementRecords` reads it.
 *
 * `listed` is the list of moved copies on the reference sequence. A record ends
 * where the walk skips a stretch the list names its haplotype on, and where it
 * has its copy of one, and the next starts past it, so that no record says the
 * haplotype skips the one or adds the other.
 *
 * `window` is the stretch of the reference read, and `departures` where the
 * walks leave it. A record beside a skip that crosses an edge of the window ends
 * or begins with the part of it inside, whether or not the walk's next step is
 * among the ones read. It has none where the list names the skip, nor where the
 * contig between its ends was left out or is a gap in the assembly.
 *
 * `referenceN` is where the reference is N, as far as it was looked for. A departure
 * that skips any of a run of N is stated by no record: one ends at its start and the
 * next begins at its end, with neither the reference skipped nor the haplotype's own
 * bases between them, nor any part of it at an edge of the window. The whole skip is
 * asked about, not the part in the window, so an edge states none of a skip that was
 * not looked for N from end to end.
 */
export function laneRecords(
  nodes: Map<number, WalkNode>,
  {
    listed = [],
    window,
    departures = [],
    referenceN,
  }: {
    listed?: readonly MovedCopy[]
    window?: Span
    departures?: LaneDeparture[]
    referenceN?: ReferenceN
  } = {},
) {
  const breaksOf = pickBreaks(nodes)
  const overN = (departure: Departure) =>
    referenceN !== undefined && holdsN(departure, referenceN)
  const freeOfN = (departure: Departure) =>
    referenceN === undefined ||
    (departure.refStart >= referenceN.start &&
      departure.refEnd <= referenceN.end &&
      !holdsN(departure, referenceN))
  const departuresOf = window && Map.groupBy(departures, ({ name }) => name)
  const listedOn = Map.groupBy(
    listed.flatMap(copy =>
      copy.haplotypes.map(name => ({ ...copy, haplotypes: [name] })),
    ),
    ({ haplotypes: [name] }) => name,
  )
  return (fragments: LaneWalk[]) => {
    const stretches = arrayStretches(fragments.flatMap(breaksOf))
    return fragments.map(fragment => {
      const n = fragment.ids.length
      const hapAt = stepOffsets(nodes, fragment)
      const stretchAt = (i: number) => {
        const place = placeOf(nodes, fragment, i)
        return place === undefined
          ? undefined
          : stretchHolding(stretches, place)
      }
      const chains: LaneChain[] = []
      const arrays: ArrayRecord[] = []
      const haplotype = panSNHaplotypeOrSample(fragment.name)
      const its = listedOn.get(haplotype) ?? []
      const startsAnew = new Set<number>()
      const edgeSkips: EdgeSkip[] = []
      if (its.length > 0 || window) {
        const within = departuresWithin(nodes, fragment, hapAt)
        const moved = areMovedCopies(
          haplotype,
          within.map(({ departure }) => departure),
          its,
        )
        const inArray = (i: number) => (stretchAt(i) ?? -1) >= 0
        within.forEach(({ left, step, at, departure }, k) => {
          const { refStart, refEnd } = departure
          const edge =
            window && (refStart < window.start || refEnd > window.end)
              ? edgeReached(departure, window)
              : undefined
          if (moved[k] || edge || overN(departure)) {
            startsAnew.add(step)
          }
          if (
            edge &&
            !moved[k] &&
            freeOfN(departure) &&
            !inArray(left) &&
            !inArray(step)
          ) {
            const reversed = fragment.against[step] === 1
            edgeSkips.push({ departure, edge, at, reversed })
          }
        })
        const rejoined = new Set(within.map(({ at }) => at))
        for (const left of departuresOf?.get(fragment.name) ?? []) {
          const at = left.hapStart - fragment.hapStart
          const departure = rejoined.has(at) ? undefined : skipOf(left)
          const edge = departure && window && edgeReached(departure, window)
          if (
            edge &&
            freeOfN(departure) &&
            !areMovedCopies(haplotype, [departure], its)[0]
          ) {
            const reversed = left.leaveReversed
            edgeSkips.push({ departure, edge, at, reversed })
          }
        }
      }
      const read = (from: number, to: number) => {
        for (const chain of readSteps(
          nodes,
          fragment,
          hapAt,
          from,
          to,
          startsAnew,
        )) {
          chains.push(
            window
              ? edgeSkips.reduce(
                  (record, skip) => withEdgeSkip(record, skip, window),
                  chain,
                )
              : chain,
          )
        }
      }
      let from = 0
      let i = 0
      while (i < n) {
        const k = stretchAt(i)
        if (k !== undefined && k >= 0) {
          let last = i
          let j = i + 1
          let inside = true
          while (j < n && inside) {
            const next = stretchAt(j)
            if (next === k) {
              last = j
            }
            inside = next === undefined || next === k
            j++
          }
          read(from, i)
          arrays.push(arrayRecord(nodes, fragment, hapAt, i, last))
          from = last + 1
          i = last + 1
        } else {
          i++
        }
      }
      read(from, n)
      return { fragment, chains, arrays }
    })
  }
}
