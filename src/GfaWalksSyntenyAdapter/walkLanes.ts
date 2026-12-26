import { panSNContig } from '@jbrowse/bandage-core/pansn'

import SyntenyFeature from '../synteny/SyntenyFeature.ts'
import { matchFeature } from '../synteny/matchFeature.ts'
import {
  lanePasses,
  pairCigar,
  repeatBasesWithoutRibbon,
  sharedNodeAligner,
} from './sharedNodePairs.ts'

import type { ArrayRecord } from './placementRecords.ts'
import type { PairChain, PairEdit } from './sharedNodePairs.ts'
import type { WalkDeparture, WalkFragment, WalkNode } from '@gmod/gfa-tabix'

// The longest bubble with equal bases on both sides that is written as
// mismatches; a longer one stays an insertion and a deletion
const BALANCED_BUBBLE_MAX_BP = 50

/**
 * A chain's edits with each short balanced bubble as `X`. The walks carry no
 * bases, so two walks differ wherever they leave a shared node, and a SNP is
 * one base inserted and one deleted until it is read as the mismatch it is.
 */
export function bubblesAsMismatches(edits: PairEdit[]) {
  const out: PairEdit[] = []
  for (let i = 0; i < edits.length; i++) {
    const [op, len] = edits[i]!
    const [nextOp, nextLen] = edits[i + 1] ?? []
    if (
      len === nextLen &&
      len <= BALANCED_BUBBLE_MAX_BP &&
      ((op === 'I' && nextOp === 'D') || (op === 'D' && nextOp === 'I'))
    ) {
      out.push(['X', len])
      i++
    } else {
      out.push([op, len])
    }
  }
  return out
}

export function cached<K, V>(compute: (key: K) => V) {
  const held = new Map<K, { value: V }>()
  return (key: K) => {
    let found = held.get(key)
    if (found === undefined) {
      found = { value: compute(key) }
      held.set(key, found)
    }
    return found.value
  }
}

/**
 * Aligns one lane's walk fragment to another's: every run of the shared-node
 * pairing, either way, that holds MIN_SHARED_BP
 */
export function lanePairAligner(nodes: Map<number, WalkNode>) {
  const align = sharedNodeAligner(nodes)
  return (query: WalkFragment, target: WalkFragment) =>
    align(query, target).records
}

/**
 * One lane pair's records, every walk of the query lane aligned to every walk
 * of the target lane, with each lane's bases on nodes both lanes pass and
 * either passes more than once that no record pairs: `targetBp` on the
 * target lane, `queryBp` on the query lane
 */
export function lanePairReading(
  nodes: Map<number, WalkNode>,
  queries: WalkFragment[],
  targets: WalkFragment[],
) {
  const align = sharedNodeAligner(nodes)
  const paired = new Map<WalkFragment, Uint8Array>()
  const pairedOf = (fragment: WalkFragment) => {
    let steps = paired.get(fragment)
    if (steps === undefined) {
      steps = new Uint8Array(fragment.ids.length)
      paired.set(fragment, steps)
    }
    return steps
  }
  const records = targets.flatMap(target =>
    queries.flatMap(query => {
      const read = align(query, target)
      const queryPaired = pairedOf(query)
      const targetPaired = pairedOf(target)
      read.queryPaired.forEach((used, i) => {
        queryPaired[i] ||= used
      })
      read.targetPaired.forEach((used, j) => {
        targetPaired[j] ||= used
      })
      return read.records.map(chain => ({ chain, query, target }))
    }),
  )
  const queryPasses = lanePasses(queries)
  const targetPasses = lanePasses(targets)
  const withoutRibbon = (
    fragments: WalkFragment[],
    own: Map<number, number>,
    other: Map<number, number>,
  ) =>
    fragments.reduce(
      (sum, fragment) =>
        sum +
        repeatBasesWithoutRibbon(
          nodes,
          fragment,
          pairedOf(fragment),
          own,
          other,
        ),
      0,
    )
  return {
    records,
    queryBp: withoutRibbon(queries, queryPasses, targetPasses),
    targetBp: withoutRibbon(targets, targetPasses, queryPasses),
  }
}

// The multi-way display's SPLIT_AT_GAP_BP, under which a turned stretch names
// no inversion there
const TURNED_MIN_BP = 10_000

/**
 * Aligns a haplotype's walk fragment to the reference's for the anchor
 * window: the shared-node pairing's first chain, whole, and each further one
 * the other way holding TURNED_MIN_BP, which the display draws as an inversion.
 * The display places each lane from these records, so a further copy running
 * the same way as the first is left out.
 */
export function anchorAligner(nodes: Map<number, WalkNode>) {
  const align = sharedNodeAligner(nodes, { records: 'chains' })
  return (query: WalkFragment, target: WalkFragment) => {
    const [first, ...rest] = align(query, target).records
    return first === undefined
      ? []
      : [
          first,
          ...rest.filter(
            record =>
              record.strand !== first.strand &&
              record.sharedBases >= TURNED_MIN_BP,
          ),
        ]
  }
}

/**
 * One record of a walk aligned to another, with its short balanced bubbles as
 * mismatches
 */
export function chainFeature({
  chain,
  target,
  query,
  assemblyName,
  refName,
  mateAssemblyName,
  attributes,
}: {
  chain: PairChain
  target: Pick<WalkFragment, 'name' | 'hapStart'>
  query: WalkFragment
  assemblyName: string
  refName: string
  mateAssemblyName: string
  attributes?: Record<string, number>
}) {
  const edits = bubblesAsMismatches(chain.edits)
  return matchFeature({
    target: {
      name: target.name,
      assemblyName,
      refName,
      start: target.hapStart + chain.targetStart,
      end: target.hapStart + chain.targetEnd,
    },
    query: {
      name: query.name,
      assemblyName: mateAssemblyName,
      refName: panSNContig(query.name),
      start: query.hapStart + chain.queryStart,
      end: query.hapStart + chain.queryEnd,
    },
    strand: chain.strand,
    cigar: pairCigar(edits),
    matches: edits.reduce((sum, [op, n]) => sum + (op === '=' ? n : 0), 0),
    columns: edits.reduce((sum, [, n]) => sum + n, 0),
    attributes,
  })
}

/**
 * One array record of a walk against the reference, on the reference with the
 * haplotype as its mate. It carries no CIGAR and no identity, so the display
 * draws it as a plain band and no ramp or identity filter reads it as an
 * alignment.
 */
export function arrayFeature({
  record,
  query,
  assemblyName,
  refName,
  targetName,
  mateAssemblyName,
  attributes = {},
}: {
  record: ArrayRecord
  query: WalkFragment
  assemblyName: string
  refName: string
  targetName: string
  mateAssemblyName: string
  attributes?: Record<string, number>
}) {
  const { queryStart, queryEnd, targetStart, targetEnd, strand } = record
  const mateStart = query.hapStart + queryStart
  const mateEnd = query.hapStart + queryEnd
  const id = `${targetName}:${targetStart}-${targetEnd}|${query.name}:${mateStart}-${mateEnd}:array`
  return new SyntenyFeature({
    uniqueId: id,
    assemblyName,
    refName,
    start: targetStart,
    end: targetEnd,
    type: 'array',
    strand: strand === '-' ? -1 : 1,
    syntenyId: id,
    placedBp: record.placedBp,
    againstBp: record.againstBp,
    hapWalks: record.hapWalks,
    refWalks: record.refWalks,
    ...attributes,
    mate: {
      refName: panSNContig(query.name),
      start: mateStart,
      end: mateEnd,
      assemblyName: mateAssemblyName,
    },
  })
}

/**
 * A lane pair's bases on nodes both lanes pass, either more than once, that
 * no record pairs, as a record of their own: on the target lane's first walk
 * with the query lane's first walk as its mate, both points, so it draws
 * nothing and reaches the display whether or not the pair has a ribbon
 */
export function withoutRibbonFeature({
  target,
  query,
  assemblyName,
  mateAssemblyName,
  targetBp,
  queryBp,
}: {
  target: Pick<WalkFragment, 'name' | 'hapStart'>
  query: Pick<WalkFragment, 'name' | 'hapStart'>
  assemblyName: string
  mateAssemblyName: string
  targetBp: number
  queryBp: number
}) {
  const id = `${target.name}|${query.name}:withoutRibbon`
  return new SyntenyFeature({
    uniqueId: id,
    assemblyName,
    refName: panSNContig(target.name),
    start: target.hapStart,
    end: target.hapStart,
    type: 'withoutRibbon',
    syntenyId: id,
    repeatBpWithoutRibbon: targetBp,
    mateRepeatBpWithoutRibbon: queryBp,
    mate: {
      refName: panSNContig(query.name),
      start: query.hapStart,
      end: query.hapStart,
      assemblyName: mateAssemblyName,
    },
  })
}

/**
 * Whether a walk's fragment steps on the reference inside the window: on a
 * node of `refName` overlapping it
 */
export function stepsInWindow(
  fragment: WalkFragment,
  nodes: Map<number, WalkNode>,
  refName: string,
  window: { start: number; end: number },
) {
  return fragment.ids.some(id => {
    const node = nodes.get(id)
    return (
      node?.rank === 0 &&
      node.refName === refName &&
      node.start < window.end &&
      node.end > window.start
    )
  })
}

/** Whether the reference between a departure's ends covers the whole window */
export function departureSpans(
  { leavePos, rejoinPos }: WalkDeparture,
  window: { start: number; end: number },
) {
  return (
    Math.min(leavePos, rejoinPos) <= window.start &&
    Math.max(leavePos, rejoinPos) >= window.end
  )
}

/**
 * A stretch of the reference that a haplotype's walk leaves and rejoins, as a
 * record a multi-way display lifts out of the placements: `spansWindow`, with
 * the haplotype's own sequence between the ends as its mate, a point where it
 * has none. The record runs the way the walk rejoins the reference, and carries
 * no CIGAR and no identity, so no ramp or identity filter reads it as an
 * alignment. `cause` is the departure that says what the haplotype lacks there:
 * `assemblyGapBp`, how many N its assembly has, a gap in it, or else
 * `missingBp`, how many bases of its contig the graph lacks. With neither the
 * walk is whole, and the haplotype has its own sequence there or none. Beside N
 * `missingBp` is left out, since it also counts bases that the graph has.
 */
function spanningFeature({
  id,
  departure,
  cause,
  start,
  end,
  region: { refName, assemblyName },
  mateAssemblyName,
}: {
  id: string
  departure: WalkDeparture
  cause: WalkDeparture
  start: number
  end: number
  region: { refName: string; assemblyName: string }
  mateAssemblyName: string
}) {
  const { name, hapStart, ownBp, rejoinReversed } = departure
  const { nBp, missingBp } = cause
  return new SyntenyFeature({
    uniqueId: id,
    assemblyName,
    refName,
    start,
    end,
    type: 'departure',
    strand: rejoinReversed ? -1 : 1,
    syntenyId: id,
    spansWindow: true,
    ...(nBp ? { assemblyGapBp: nBp } : missingBp > 0 ? { missingBp } : {}),
    mate: {
      refName: panSNContig(name),
      start: hapStart,
      end: hapStart + ownBp,
      assemblyName: mateAssemblyName,
    },
  })
}

/** A departure as a record of its own (`spanningFeature`) */
export function departureFeature({
  departure,
  region,
  mateAssemblyName,
}: {
  departure: WalkDeparture
  region: { refName: string; assemblyName: string }
  mateAssemblyName: string
}) {
  const { name, hapStart, leavePos, rejoinPos } = departure
  return spanningFeature({
    id: `${name}:${hapStart}:${leavePos}:departure`,
    departure,
    cause: departure,
    start: Math.min(leavePos, rejoinPos),
    end: Math.max(leavePos, rejoinPos),
    region,
    mateAssemblyName,
  })
}

/**
 * A haplotype with no step on the reference in the window, as one record, from
 * its `departures` over the window, one or more. A contig that jumps back, turns
 * round or comes again passes over it more than once, and any pass can hold what
 * the others skip, so the record says what one of them lacks. A pass with a gap
 * in the assembly is the record of that gap (`departureFeature`), which holds
 * every window inside it. Any other record has the window's own ends, since how
 * far the haplotype is off the reference takes every step beyond them to tell,
 * and the mate of the pass over the least reference.
 */
export function passingFeature({
  departures,
  region,
  mateAssemblyName,
}: {
  departures: readonly WalkDeparture[]
  region: { refName: string; assemblyName: string; start: number; end: number }
  mateAssemblyName: string
}) {
  const lengthOf = ({ leavePos, rejoinPos }: WalkDeparture) =>
    Math.abs(rejoinPos - leavePos)
  const passes = departures.toSorted((a, b) => lengthOf(a) - lengthOf(b))
  const gap = passes.find(({ nBp }) => nBp)
  if (gap) {
    return departureFeature({ departure: gap, region, mateAssemblyName })
  }
  const departure = passes[0]!
  const { name, hapStart, leavePos } = departure
  const { start, end } = region
  return spanningFeature({
    id: `${name}:${hapStart}:${leavePos}:departure:${start}-${end}`,
    departure,
    cause: passes.find(({ missingBp }) => missingBp > 0) ?? departure,
    start,
    end,
    region,
    mateAssemblyName,
  })
}
