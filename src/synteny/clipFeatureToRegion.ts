import {
  CIGAR_EQ,
  CIGAR_I,
  CIGAR_INDEL_MASK,
  CIGAR_M,
  CIGAR_RUN,
  CIGAR_X,
} from '@jbrowse/cigar-utils'
import {
  clipSyntenyFeature,
  getAlignmentOps,
  splitSyntenyFeatureAtGaps,
} from '@jbrowse/synteny-core'

import SyntenyFeature from './SyntenyFeature.ts'

import type { Feature, SimpleFeatureSerialized } from '@jbrowse/core/util'

interface Interval {
  start: number
  end: number
}

interface ClippedIntervals extends Interval {
  mateStart: number
  mateEnd: number
}

type ClippedSyntenyFeature = NonNullable<ReturnType<typeof clipSyntenyFeature>>

interface Piece extends ClippedIntervals {
  suffix: string
  cigar?: Uint32Array
}

const ALIGNMENT_STRING_FIELDS = ['CIGAR', 'cs', 'coarseCigar', 'cg', 'cr']

type SerializedMate = NonNullable<SimpleFeatureSerialized['mate']>

function isMate(mate: unknown): mate is SerializedMate {
  return (
    typeof mate === 'object' &&
    mate !== null &&
    'refName' in mate &&
    'start' in mate &&
    'end' in mate &&
    typeof mate.refName === 'string' &&
    typeof mate.start === 'number' &&
    typeof mate.end === 'number'
  )
}

function mateOf(feature: Feature) {
  const mate: unknown = feature.get('mate')
  return isMate(mate) ? mate : undefined
}

// A record with no alignment string maps its two intervals onto each other in
// proportion, the way the synteny launch interpolates across such a block; a
// reverse-strand record runs its mate from the far end.
function interpolateClip(
  own: Interval,
  mate: Interval,
  strand: number,
  window: Interval,
): ClippedIntervals | undefined {
  const lo = Math.max(own.start, window.start)
  const hi = Math.min(own.end, window.end)
  const ratio = (mate.end - mate.start) / Math.max(own.end - own.start, 1)
  const mateAt = (q: number) =>
    strand === -1
      ? mate.end - (q - own.start) * ratio
      : mate.start + (q - own.start) * ratio
  const a = Math.round(mateAt(lo))
  const b = Math.round(mateAt(hi))
  return hi > lo
    ? { start: lo, end: hi, mateStart: Math.min(a, b), mateEnd: Math.max(a, b) }
    : undefined
}

function pairsBases(ops: Uint32Array) {
  return ops.some(packed => ((1 << (packed & 0xf)) & CIGAR_INDEL_MASK) === 0)
}

/** consecutive stretches of one alignment as one */
function joined(
  stretches: (ClippedSyntenyFeature | undefined)[],
): ClippedSyntenyFeature {
  const all = stretches.filter(s => s !== undefined)
  const first = all[0]!
  const last = all.at(-1)!
  return all.length === 1
    ? first
    : {
        start: first.start,
        end: last.end,
        mateStart: Math.min(first.mateStart, last.mateStart),
        mateEnd: Math.max(first.mateEnd, last.mateEnd),
        cigar: Uint32Array.from(all.flatMap(s => [...s.cigar])),
      }
}

const PAIRS =
  (1 << CIGAR_M) | (1 << CIGAR_EQ) | (1 << CIGAR_X) | (1 << CIGAR_RUN)

/**
 * The indels between the runs `splitSyntenyFeatureAtGaps` cut `ops` into: those
 * before each run and those past the last, in one walk of the record. Clipping
 * the record to each gap would walk it again for every run.
 */
function gapsBetween(
  ops: Uint32Array,
  start: number,
  runs: readonly ClippedSyntenyFeature[],
) {
  const gaps: number[][] = [[]]
  let bp = start
  let inRun = false
  for (let k = 0; k < ops.length; k++) {
    const packed = ops[k]!
    const len = packed >>> 4
    const bit = 1 << (packed & 0xf)
    const run = runs[gaps.length - 1]
    if ((bit & PAIRS) !== 0) {
      inRun ||= len > 0 && bp === run?.start
      // a coarse run's second word is its length on the mate
      const mateBp = bit === 1 << CIGAR_RUN ? ops[++k]! >>> 4 : len
      if (!inRun) {
        gaps.at(-1)!.push((mateBp << 4) | CIGAR_I)
      }
      bp += len
    } else if ((bit & CIGAR_INDEL_MASK) !== 0) {
      if (!inRun) {
        gaps.at(-1)!.push(packed)
      }
      bp += bit === 1 << CIGAR_I ? 0 : len
    }
    if (inRun && bp >= run!.end) {
      inRun = false
      gaps.push([])
    }
  }
  return gaps
}

/**
 * `piece` less the insertions it ends with at `edge`. A point on the edge two
 * windows share is for the window that starts there to state, so one that a
 * record goes on past is left out here, though no such window be read.
 */
function withoutInsertionAt(
  piece: ClippedSyntenyFeature,
  edge: number,
  strand: number,
) {
  const { cigar } = piece
  const last = cigar.findLastIndex(packed => (packed & 0xf) !== CIGAR_I)
  if (piece.end !== edge || last === cigar.length - 1) {
    return piece
  }
  const bp = cigar.subarray(last + 1).reduce((sum, w) => sum + (w >>> 4), 0)
  return {
    ...piece,
    ...(strand === -1
      ? { mateStart: piece.mateStart + bp }
      : { mateEnd: piece.mateEnd - bp }),
    cigar: cigar.slice(0, last + 1),
  }
}

// A record inside the window is its own clip, and skips parsing its alignment
// string, unless the runs or the ops are wanted, which only the string knows.
function clipIntervals(
  feature: Feature,
  mate: Interval,
  window: Interval,
  splitAtGapBp: number | undefined,
  keepAlignment: boolean,
): Piece[] {
  const own = { start: feature.get('start'), end: feature.get('end') }
  const strand = feature.get('strand') === -1 ? -1 : 1
  const holds = (i: Interval) => i.start >= window.start && i.end <= window.end
  const windowSuffix = `:${window.start}-${window.end}`
  const ops =
    holds(own) && splitAtGapBp === undefined && !keepAlignment
      ? undefined
      : getAlignmentOps(feature)
  if (ops === undefined) {
    if (holds(own)) {
      return [{ ...own, mateStart: mate.start, mateEnd: mate.end, suffix: '' }]
    }
    const clipped = interpolateClip(own, mate, strand, window)
    return clipped === undefined ? [] : [{ ...clipped, suffix: windowSuffix }]
  } else {
    const runs =
      splitAtGapBp === undefined
        ? [{ ...own, mateStart: mate.start, mateEnd: mate.end, cigar: ops }]
        : splitSyntenyFeatureAtGaps(
            ops,
            own.start,
            mate.start,
            mate.end,
            strand,
            splitAtGapBp,
          )
    // the ops a run is parted from its neighbours by, as far as the window goes
    const statesGaps = splitAtGapBp !== undefined && keepAlignment
    const gaps = statesGaps ? gapsBetween(ops, own.start, runs) : []
    const gapBefore = (i: number) => {
      const left = runs[i - 1]
      const right = runs[i]
      const [low, high] =
        strand === -1
          ? [right?.mateEnd, left?.mateStart]
          : [left?.mateEnd, right?.mateStart]
      return clipSyntenyFeature(
        Uint32Array.from(gaps[i] ?? []),
        left?.end ?? own.start,
        low ?? mate.start,
        high ?? mate.end,
        strand,
        window.start,
        window.end,
      )
    }
    return runs.flatMap((run, i) => {
      const clipped = clipSyntenyFeature(
        run.cigar,
        run.start,
        run.mateStart,
        run.mateEnd,
        strand,
        window.start,
        window.end,
      )
      if (
        clipped === undefined ||
        (splitAtGapBp !== undefined && !pairsBases(clipped.cigar))
      ) {
        return []
      }
      const numbered = runs.length > 1 ? `/${i}` : ''
      const suffix = `${holds(run) ? '' : windowSuffix}${numbered}`
      const piece = joined([
        run.start >= window.start ? gapBefore(i) : undefined,
        clipped,
        run.end <= window.end ? gapBefore(i + 1) : undefined,
      ])
      return [
        {
          ...(statesGaps && own.end > window.end
            ? withoutInsertionAt(piece, window.end, strand)
            : piece),
          suffix,
        },
      ]
    })
  }
}

function clippedFeature(
  feature: Feature,
  mate: SerializedMate,
  { suffix, cigar, ...clipped }: Piece,
  window: Interval,
  keepAlignment: boolean,
) {
  const source = feature.toJSON()
  const data: SimpleFeatureSerialized = {
    ...source,
    uniqueId: `${feature.id()}${suffix}`,
    recordId: source.recordId ?? feature.id(),
    recordBp: source.recordBp ?? feature.get('end') - feature.get('start'),
    clipWindow: `${window.start}-${window.end}`,
    ...(feature.get('start') < window.start || feature.get('end') > window.end
      ? { recordCut: true }
      : {}),
    start: clipped.start,
    end: clipped.end,
    mate: { ...mate, start: clipped.mateStart, end: clipped.mateEnd },
  }
  if (source.syntenyId !== undefined) {
    data.syntenyId = `${String(source.syntenyId)}${suffix}`
  }
  for (const field of ALIGNMENT_STRING_FIELDS) {
    delete data[field]
  }
  if (keepAlignment && cigar) {
    data.alignmentOps = cigar
  }
  return new SyntenyFeature(data)
}

/**
 * The pieces of one pairwise record inside `window`, on both axes: none when
 * the record misses the window, one otherwise, and with `splitAtGapBp` one per
 * gap-free run of its alignment, each its own feature and its own `syntenyId`
 * group. With `keepAlignment` too, a piece's `alignmentOps` and extents go on over
 * the gaps either side of its run, to the runs next to it or the window's edge: a
 * display paints only a gap that a piece states. An insertion on the edge two
 * windows share is the second's. A
 * piece the window cuts is named after the window, and one it holds
 * whole is not, so a selected piece survives a pan; a run is numbered by its
 * place in the record. A piece keeps every field of the record except the
 * alignment strings, a `recordId` that names the record it was cut from, so a
 * display can tell two runs of one record from two records, that record's own bp
 * in `recordBp`, which a `length` filter tests, and a `clipWindow`
 * that names the window, so a display draws no gap between pieces of two
 * windows, with `recordCut` where the record goes on past it; `keepAlignment` hands back its own stretch of the alignment as
 * packed ops in `alignmentOps`. Passed through whole are a feature with no
 * `mate`, which is not a pairwise record, a `spansWindow` one, a deletion
 * whose length the display reads off its extent, and an array record (type
 * `array`), which pairs no copy of its repeat with the anchor to clip by.
 *
 * After `@jbrowse/plugin-comparative-adapters`' own, which a runtime plugin
 * cannot import: the worker serves that package as a stub too. Theirs also
 * makes a `spansWindow` record of an alignment's own deletion, which here the
 * walk adapter states from the walk file's departures.
 */
export function clipFeatureToRegion(
  feature: Feature,
  window: Interval,
  splitAtGapBp?: number,
  keepAlignment = false,
): Feature[] {
  const mate = mateOf(feature)
  if (
    mate === undefined ||
    feature.get('spansWindow') ||
    feature.get('type') === 'array'
  ) {
    return [feature]
  } else {
    return clipIntervals(
      feature,
      mate,
      window,
      splitAtGapBp,
      keepAlignment,
    ).map(piece => clippedFeature(feature, mate, piece, window, keepAlignment))
  }
}
