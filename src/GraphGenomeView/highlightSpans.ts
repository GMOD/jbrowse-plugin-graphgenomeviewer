import {
  REFERENCE_RANK,
  drawnAlongStable,
} from '@jbrowse/bandage-core/anchoredNodes'
import { svgPath } from '@jbrowse/bandage-core/util/geometry'

import type { Graph, GraphNode, NodeSegment } from '@jbrowse/bandage-core/types'

// A linear view's highlight drawn on the graph: the stretch of each node whose
// stable span falls in the highlighted region, then every run of nodes off
// the reference that only those nodes reach, so an insertion inside the span
// is marked with it.

export interface SpanRegion {
  refName: string
  start: number
  end: number
  label?: string
  color?: string
}

export interface HighlightSpan {
  region: SpanRegion
  // an SVG path in layout units
  path: string
  // over the middle of the marked nodes, at the height of the highest
  labelAt: NodeSegment
}

type Interval = readonly [number, number]

function regionFraction(node: GraphNode, region: SpanRegion) {
  const stable = node.stable
  const overlaps =
    stable?.refName === region.refName &&
    node.length > 0 &&
    stable.start < region.end &&
    stable.start + node.length > region.start
  if (overlaps) {
    const from = Math.max(0, (region.start - stable.start) / node.length)
    const to = Math.min(1, (region.end - stable.start) / node.length)
    const fraction: Interval = drawnAlongStable({ ...node, stable })
      ? [from, to]
      : [1 - to, 1 - from]
    return fraction
  }
  return undefined
}

function neighbours(graph: Graph) {
  const adjacent = new Map<string, string[]>()
  const link = (a: string, b: string) => {
    const list = adjacent.get(a)
    if (list) {
      list.push(b)
    } else {
      adjacent.set(a, [b])
    }
  }
  for (const { from, to } of graph.edges) {
    link(from, to)
    link(to, from)
  }
  return adjacent
}

// Each connected run of unmarked nodes that holds no reference node is
// sequence nested between marked ones
function nestedNodes(
  graph: Graph,
  marked: ReadonlyMap<string, Interval>,
  adjacent: ReadonlyMap<string, string[]>,
) {
  const byId = new Map(graph.nodes.map(n => [n.id, n]))
  const seen = new Set<string>()
  const nested: string[] = []
  for (const node of graph.nodes) {
    if (!marked.has(node.id) && !seen.has(node.id)) {
      const run: string[] = []
      let touchesMarked = false
      let holdsReference = false
      const stack = [node.id]
      seen.add(node.id)
      while (stack.length > 0) {
        const id = stack.pop()!
        run.push(id)
        holdsReference ||= byId.get(id)?.stable?.rank === REFERENCE_RANK
        for (const next of adjacent.get(id) ?? []) {
          if (marked.has(next)) {
            touchesMarked = true
          } else if (!seen.has(next) && byId.has(next)) {
            seen.add(next)
            stack.push(next)
          }
        }
      }
      if (touchesMarked && !holdsReference) {
        for (const id of run) {
          nested.push(id)
        }
      }
    }
  }
  return nested
}

function lengthOf(line: readonly NodeSegment[]) {
  let total = 0
  for (let i = 1; i < line.length; i++) {
    total += Math.hypot(
      line[i]!.x - line[i - 1]!.x,
      line[i]!.y - line[i - 1]!.y,
    )
  }
  return total
}

// The part of a drawn line between two fractions of its length
export function sliceLine(
  line: readonly NodeSegment[],
  [from, to]: Interval,
): NodeSegment[] {
  const total = lengthOf(line)
  if (line.length < 2 || total === 0 || (from <= 0 && to >= 1)) {
    return [...line]
  }
  const start = from * total
  const end = to * total
  const out: NodeSegment[] = []
  let walked = 0
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1]!
    const b = line[i]!
    const step = Math.hypot(b.x - a.x, b.y - a.y)
    const at = (d: number) => {
      const t = step === 0 ? 0 : (d - walked) / step
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
    }
    if (walked + step >= start && walked <= end) {
      if (out.length === 0) {
        out.push(at(Math.max(start, walked)))
      }
      out.push(at(Math.min(end, walked + step)))
    }
    walked += step
  }
  return out
}

export function highlightSpans(
  graph: Graph,
  regions: readonly SpanRegion[],
  positions: Readonly<Record<string, NodeSegment[]>>,
): HighlightSpan[] {
  const adjacent = neighbours(graph)
  return regions.flatMap(region => {
    const marked = new Map<string, Interval>()
    for (const node of graph.nodes) {
      const fraction = regionFraction(node, region)
      if (fraction) {
        marked.set(node.id, fraction)
      }
    }
    if (marked.size === 0) {
      return []
    }
    for (const id of nestedNodes(graph, marked, adjacent)) {
      marked.set(id, [0, 1])
    }
    const parts: string[] = []
    let minX = Infinity
    let maxX = -Infinity
    let minY = Infinity
    for (const [id, fraction] of marked) {
      const line = positions[id]
      if (line?.length) {
        const slice = sliceLine(line, fraction)
        const drawn = slice.length === 1 ? [slice[0]!, slice[0]!] : slice
        parts.push(svgPath(drawn))
        for (const p of drawn) {
          minX = Math.min(minX, p.x)
          maxX = Math.max(maxX, p.x)
          minY = Math.min(minY, p.y)
        }
      }
    }
    return parts.length === 0
      ? []
      : [
          {
            region,
            path: parts.join(''),
            labelAt: { x: (minX + maxX) / 2, y: minY },
          },
        ]
  })
}
