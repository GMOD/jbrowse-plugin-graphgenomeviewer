import { isBackbone } from '@jbrowse/bandage-core/anchoredNodes'
import { clampZoom } from '@jbrowse/bandage-core/pipeline'
import {
  buildNeighbors,
  nodeReferenceSpan,
} from '@jbrowse/bandage-core/referenceSpan'
import { ownStrand, strandSides } from '@jbrowse/bandage-core/util/geometry'

import type { HostWindow } from '../host'
import type {
  ReferencePiece,
  ReferenceProfile,
} from '@jbrowse/bandage-core/pipeline'
import type { ReferenceSpan } from '@jbrowse/bandage-core/referenceSpan'
import type {
  Graph,
  GraphNode,
  LayoutResult,
  NodeSegment,
} from '@jbrowse/bandage-core/types'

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
  boxes: PlacedBox[]
}

interface FramePoint {
  low: { x: number; y: number }
  high: { x: number; y: number }
  away: number
}

type Axis = 'x' | 'y'

// Every node's stretch of the reference, as core's countedNodes places it: a
// reference node its own, an allele the stretch between its flanks, and a
// node too deep in an allele for the flank search its neighbour's
function locatedSpans(graph: Graph) {
  const nodeById = new Map(graph.nodes.map(node => [node.id, node]))
  const neighbors = buildNeighbors(graph)
  const spans = new Map<string, ReferenceSpan>()
  for (const { id } of graph.nodes) {
    const span = nodeReferenceSpan({ nodeId: id, nodeById, neighbors })
    if (span) {
      spans.set(id, span)
    }
  }
  let frontier = [...spans.keys()]
  while (frontier.length > 0) {
    const next: string[] = []
    for (const id of frontier) {
      const span = spans.get(id)
      for (const neighborId of neighbors.get(id) ?? []) {
        if (span && !spans.has(neighborId)) {
          spans.set(neighborId, span)
          next.push(neighborId)
        }
      }
    }
    frontier = next
  }
  return spans
}

// Where on the reference a link leaves or enters a node: a reference node's
// end it joins, or an allele's whole stretch
function joinedAt(
  node: GraphNode,
  side: 'start' | 'end',
  span: ReferenceSpan | undefined,
): ReferenceSpan | undefined {
  const bp = isBackbone(node)
    ? (side === 'start') ===
      (ownStrand(node.id) === (node.stable.strand ?? '+'))
      ? node.stable.start
      : node.stable.start + node.length
    : undefined
  return bp === undefined ? span : { start: bp, end: bp }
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

// What a frame keeps whole once its stretch of the reference meets the view:
// the reference, each counted node off it, and each link between two
// counted nodes, placed on the reference by the stretch between the ends it
// joins
export function frameParts(
  graph: Graph,
  layout: LayoutResult,
  profile: ReferenceProfile,
  counted: ReadonlySet<string>,
): FrameParts {
  const spans = locatedSpans(graph)
  const nodeById = new Map(graph.nodes.map(node => [node.id, node]))
  const nodes = graph.nodes.flatMap(node => {
    const line = layout.nodePositions[node.id]
    const span = spans.get(node.id)
    return counted.has(node.id) && !isBackbone(node) && span && line?.length
      ? [{ ...span, ...boxOf(line) }]
      : []
  })
  const links = graph.edges.flatMap((edge, i) => {
    const from = nodeById.get(edge.from)
    const to = nodeById.get(edge.to)
    const fromLine = layout.nodePositions[edge.from]
    const toLine = layout.nodePositions[edge.to]
    const sides = strandSides(edge)
    const a =
      from && counted.has(from.id)
        ? joinedAt(from, sides.from, spans.get(from.id))
        : undefined
    const b =
      to && counted.has(to.id)
        ? joinedAt(to, sides.to, spans.get(to.id))
        : undefined
    const route = layout.deletionRoutes?.[i]
    const drawn: NodeSegment[] = route?.length
      ? route
      : fromLine?.length && toLine?.length
        ? [
            sides.from === 'end' ? fromLine.at(-1)! : fromLine[0]!,
            sides.to === 'start' ? toLine[0]! : toLine.at(-1)!,
          ]
        : []
    return a && b && drawn.length > 0
      ? [
          {
            start: Math.min(a.start, b.start),
            end: Math.max(a.end, b.end),
            ...boxOf(drawn),
          },
        ]
      : []
  })
  return { pieces: profile.pieces, boxes: [...nodes, ...links] }
}

// How far start..end lies from the window, 0 where any of it is inside
const bpOutside = (window: Span, start: number, end: number) =>
  Math.max(0, window.start - end, start - window.end)

function framePoints(
  { pieces, boxes }: FrameParts,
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
  for (const { start, end, low, high } of boxes) {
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

// The view as the frame takes it: the window, slid back inside the cut where
// it runs past an end
export function framedWindow(cut: Span, window: HostWindow) {
  const shown = window.end - window.start
  const start = Math.max(
    cut.start,
    Math.min(window.start, cut.end - Math.min(shown, cut.end - cut.start)),
  )
  return { start, end: Math.min(cut.end, start + shown) }
}

// The transform that frames the part of a held drawing the window shows: the
// reference in the window, and every counted node and link whose place on
// the reference meets it, whole inside the pads. The rest counts too, drawn
// back by FRAME_EASE of how far outside the window it reaches, so the frame
// follows a pan at a bounded speed and never jumps as a site comes in.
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
  const points = framePoints(
    parts,
    framedWindow(cut, window),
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
