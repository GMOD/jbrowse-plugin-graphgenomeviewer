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
  key: string
  // the first region's, so one merged mark keeps one colour
  color?: string
  labels: string[]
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

function markedNodes(
  graph: Graph,
  region: SpanRegion,
  adjacent: ReadonlyMap<string, string[]>,
) {
  const marked = new Map<string, Interval>()
  for (const node of graph.nodes) {
    const fraction = regionFraction(node, region)
    if (fraction) {
      marked.set(node.id, fraction)
    }
  }
  if (marked.size > 0) {
    for (const id of nestedNodes(graph, marked, adjacent)) {
      marked.set(id, [0, 1])
    }
  }
  return marked
}

const meets = (a: Interval, b: Interval) => a[0] <= b[1] && b[0] <= a[1]

function sharesStretch(
  a: ReadonlyMap<string, readonly Interval[]>,
  b: ReadonlyMap<string, readonly Interval[]>,
) {
  return [...a].some(([id, intervals]) =>
    intervals.some(i => b.get(id)?.some(j => meets(i, j))),
  )
}

function unionOf(intervals: readonly Interval[]) {
  const out: [number, number][] = []
  for (const [from, to] of [...intervals].sort((a, b) => a[0] - b[0])) {
    const last = out.at(-1)
    if (last && from <= last[1]) {
      last[1] = Math.max(last[1], to)
    } else {
      out.push([from, to])
    }
  }
  return out
}

const abut = (a: SpanRegion, b: SpanRegion) =>
  a.refName === b.refName && a.start <= b.end && b.start <= a.end

interface Group {
  regions: SpanRegion[]
  marks: Map<string, Interval[]>
}

// Regions that overlap or abut, or whose marks share a stretch of any node,
// make one group, so two highlights over one node draw one mark rather than
// two stacked
function mergedGroups(marked: readonly Group[]) {
  let groups: Group[] = []
  for (const own of marked) {
    const touching = groups.filter(
      g =>
        sharesStretch(g.marks, own.marks) ||
        g.regions.some(r => own.regions.some(o => abut(r, o))),
    )
    const merged: Group = {
      regions: [...touching, own].flatMap(g => g.regions),
      marks: new Map(),
    }
    for (const g of [...touching, own]) {
      for (const [id, intervals] of g.marks) {
        merged.marks.set(
          id,
          unionOf([...(merged.marks.get(id) ?? []), ...intervals]),
        )
      }
    }
    groups = [...groups.filter(g => !touching.includes(g)), merged]
  }
  return groups
}

const regionKey = (r: SpanRegion) => `${r.refName}:${r.start}-${r.end}`

function drawnGroup(
  { regions, marks }: Group,
  positions: Readonly<Record<string, NodeSegment[]>>,
): HighlightSpan[] {
  const parts: string[] = []
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  for (const [id, intervals] of marks) {
    const line = positions[id]
    if (line?.length) {
      for (const interval of intervals) {
        const slice = sliceLine(line, interval)
        const drawn = slice.length === 1 ? [slice[0]!, slice[0]!] : slice
        parts.push(svgPath(drawn))
        for (const p of drawn) {
          minX = Math.min(minX, p.x)
          maxX = Math.max(maxX, p.x)
          minY = Math.min(minY, p.y)
        }
      }
    }
  }
  return parts.length === 0
    ? []
    : [
        {
          key: regions.map(regionKey).join(' '),
          color: regions[0]?.color,
          labels: [
            ...new Set(regions.flatMap(r => (r.label ? [r.label] : []))),
          ],
          path: parts.join(''),
          labelAt: { x: (minX + maxX) / 2, y: minY },
        },
      ]
}

export function highlightSpans(
  graph: Graph,
  regions: readonly SpanRegion[],
  positions: Readonly<Record<string, NodeSegment[]>>,
) {
  const adjacent = neighbours(graph)
  const marked = regions.flatMap(region => {
    const marks = markedNodes(graph, region, adjacent)
    return marks.size > 0
      ? [
          {
            regions: [region],
            marks: new Map([...marks].map(([id, i]) => [id, [i]])),
          },
        ]
      : []
  })
  return mergedGroups(marked).flatMap(group => drawnGroup(group, positions))
}
