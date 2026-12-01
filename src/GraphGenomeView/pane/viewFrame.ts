import { clampZoom } from '@jbrowse/bandage-core/pipeline'
import {
  buildNeighbors,
  nodeReferenceSpan,
} from '@jbrowse/bandage-core/referenceSpan'

import type { HostWindow } from '../host'
import type {
  ReferencePiece,
  ReferenceProfile,
} from '@jbrowse/bandage-core/pipeline'
import type { Graph, LayoutResult } from '@jbrowse/bandage-core/types'

const REFERENCE_RANK = 0

// How many px of the drawing the frame lets go of, each way, per px a stretch
// lies outside the view on the ruler. At 1 a straight reference keeps the
// ruler's scale; below it the scale changes slower as the view pans.
export const FRAME_EASE = { x: 1, y: 0.5 }

interface Span {
  start: number
  end: number
}

interface PlacedBox {
  start: number
  end: number
  low: { x: number; y: number }
  high: { x: number; y: number }
}

export interface FrameParts {
  pieces: ReferencePiece[]
  alleles: PlacedBox[]
}

interface FramePoint {
  low: { x: number; y: number }
  high: { x: number; y: number }
  away: number
}

type Axis = 'x' | 'y'

export function frameParts(
  graph: Graph,
  layout: LayoutResult,
  profile: ReferenceProfile,
  counted: ReadonlySet<string>,
): FrameParts {
  const nodeById = new Map(graph.nodes.map(node => [node.id, node]))
  const neighbors = buildNeighbors(graph)
  return {
    pieces: profile.pieces,
    alleles: graph.nodes.flatMap(({ id, stable }) => {
      const line = layout.nodePositions[id]
      const span =
        counted.has(id) && stable?.rank !== REFERENCE_RANK
          ? nodeReferenceSpan({ nodeId: id, nodeById, neighbors })
          : undefined
      return span && line?.length ? [{ ...span, ...boxOf(line) }] : []
    }),
  }
}

function boxOf(line: readonly { x: number; y: number }[]) {
  const low = { x: Infinity, y: Infinity }
  const high = { x: -Infinity, y: -Infinity }
  for (const { x, y } of line) {
    low.x = Math.min(low.x, x)
    low.y = Math.min(low.y, y)
    high.x = Math.max(high.x, x)
    high.y = Math.max(high.y, y)
  }
  return { low, high }
}

// How far the window's nearer end falls short of holding all of start..end
const bpOutside = (window: Span, start: number, end: number) =>
  Math.max(0, window.start - start, end - window.end)

function framePoints(
  { pieces, alleles }: FrameParts,
  window: Span,
  pxPerBp: number,
) {
  const points: FramePoint[] = []
  for (const { bp0, bp1, x0, x1, y0, y1 } of pieces) {
    const inside = [window.start, window.end].filter(bp => bp0 < bp && bp < bp1)
    for (const bp of [bp0, bp1, ...inside]) {
      const f = (bp - bp0) / (bp1 - bp0)
      const at = { x: x0 + (x1 - x0) * f, y: y0 + (y1 - y0) * f }
      points.push({
        low: at,
        high: at,
        away: pxPerBp * bpOutside(window, bp, bp),
      })
    }
  }
  for (const { start, end, low, high } of alleles) {
    points.push({ low, high, away: pxPerBp * bpOutside(window, start, end) })
  }
  return points
}

function reachAt(points: readonly FramePoint[], axis: Axis, scale: number) {
  const ease = FRAME_EASE[axis]
  let from: FramePoint | undefined
  let to: FramePoint | undefined
  let low = Infinity
  let high = -Infinity
  for (const point of points) {
    const l = point.low[axis] * scale + ease * point.away
    const h = point.high[axis] * scale - ease * point.away
    if (l < low) {
      low = l
      from = point
    }
    if (h > high) {
      high = h
      to = point
    }
  }
  return {
    low,
    high,
    drawn: from && to ? to.high[axis] - from.low[axis] : 0,
    away: from && to ? ease * (from.away + to.away) : 0,
  }
}

const MOST_STEPS = 64

// The largest scale at which the reach fits `room`. The reach is convex in
// the scale, so stepping down to where its widest pair fits lands on it.
function scaleInto(points: readonly FramePoint[], axis: Axis, room: number) {
  let scale = clampZoom(Infinity)
  let reach = reachAt(points, axis, scale)
  for (let i = 0; i < MOST_STEPS && reach.high - reach.low > room + 1e-6; i++) {
    scale = (room + reach.away) / reach.drawn
    reach = reachAt(points, axis, scale)
  }
  return scale
}

// The transform that frames the part of a held drawing the window shows: the
// reference in the window and every counted allele whose place on the
// reference lies inside it are whole inside the pads. The rest counts too,
// drawn back by FRAME_EASE of how far outside the window it reaches, so the
// frame follows a pan at a bounded speed and never jumps as a site comes in.
export function viewFrame(
  parts: FrameParts,
  cut: Span,
  window: HostWindow,
  box: { width: number; height: number },
  pads: {
    padLeft: number
    padTop: number
    padRight: number
    padBottom: number
  },
) {
  const roomX = box.width - pads.padLeft - pads.padRight
  const roomY = box.height - pads.padTop - pads.padBottom
  const shown = window.end - window.start
  const start = Math.max(
    cut.start,
    Math.min(window.start, cut.end - Math.min(shown, cut.end - cut.start)),
  )
  const points = framePoints(
    parts,
    { start, end: Math.min(cut.end, start + shown) },
    roomX / window.span,
  )
  if (points.length > 0 && roomX > 0 && roomY > 0) {
    const scale = Math.min(
      scaleInto(points, 'x', roomX),
      scaleInto(points, 'y', roomY),
    )
    const x = reachAt(points, 'x', scale)
    const y = reachAt(points, 'y', scale)
    return {
      scale,
      translateX: pads.padLeft + (roomX - x.low - x.high) / 2,
      translateY: pads.padTop + (roomY - y.low - y.high) / 2,
    }
  }
  return undefined
}

// The most any view-wide window's part spans, so a grid of panels sized for
// it holds its shape as the view pans
export function widestPart({ pieces, alleles }: FrameParts, span: number) {
  const parts: PlacedBox[] = [
    ...alleles,
    ...pieces.map(p => ({
      start: p.bp1,
      end: p.bp0,
      ...boxOf([
        { x: p.x0, y: p.y0 },
        { x: p.x1, y: p.y1 },
      ]),
    })),
  ]
  let w = 0
  let h = 0
  for (const a of parts) {
    for (const b of parts) {
      if (Math.max(a.end, b.end) - Math.min(a.start, b.start) <= span) {
        w = Math.max(w, b.high.x - a.low.x)
        h = Math.max(h, b.high.y - a.low.y)
      }
    }
  }
  return { w, h }
}
