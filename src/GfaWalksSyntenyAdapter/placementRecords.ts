import { panSNHaplotypeOrSample, withoutMovedCopies } from '@gmod/gfa-tabix'

import { appendEdit, nodeLength, stepOffsets } from './sharedNodePairs.ts'

import type { LaneWalk, PairChain, PairEdit } from './sharedNodePairs.ts'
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

const NO_STEPS: ReadonlySet<number> = new Set()

/**
 * The steps of a fragment before which its walk skips a stretch `listed` names
 * its haplotype on, or has its copy of one: @gmod/gfa-tabix's rule, by which the
 * graph gives the haplotype no call there
 */
function stepsPastMovedCopies(
  nodes: Map<number, WalkNode>,
  fragment: LaneWalk,
  hapAt: Float64Array,
  listed: readonly MovedCopy[],
): ReadonlySet<number> {
  const steps: number[] = []
  const departures: Departure[] = []
  let last = -1
  let lastPlace: Place | undefined
  for (let i = 0; i < fragment.ids.length; i++) {
    const place = placeOf(nodes, fragment, i)
    if (place !== undefined) {
      if (lastPlace !== undefined && follows(lastPlace, place)) {
        steps.push(i)
        departures.push(between(lastPlace, place, hapAt[last + 1]!, hapAt[i]!))
      }
      last = i
      lastPlace = place
    }
  }
  const haplotype = panSNHaplotypeOrSample(fragment.name)
  const [read] = withoutMovedCopies(
    [{ haplotype, covered: [], departures }],
    listed,
  )
  return new Set(steps.filter((_, k) => read!.departures[k]!.gap))
}

function readSteps(
  nodes: Map<number, WalkNode>,
  fragment: LaneWalk,
  hapAt: Float64Array,
  from: number,
  to: number,
  pastMovedCopies = NO_STEPS,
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
        !pastMovedCopies.has(i)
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
 */
export function laneRecords(
  nodes: Map<number, WalkNode>,
  { listed = [] }: { listed?: readonly MovedCopy[] } = {},
) {
  const breaksOf = pickBreaks(nodes)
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
      const chains: PairChain[] = []
      const arrays: ArrayRecord[] = []
      const its = listedOn.get(panSNHaplotypeOrSample(fragment.name))
      const past = its && stepsPastMovedCopies(nodes, fragment, hapAt, its)
      const read = (from: number, to: number) => {
        for (const chain of readSteps(nodes, fragment, hapAt, from, to, past)) {
          chains.push(chain)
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
