import {
  drawnAlongStable,
  isBackbone,
} from '@jbrowse/bandage-core/anchoredNodes'
import { openSkips } from '@jbrowse/bandage-core/layout/openSkips'
import { fitScale } from '@jbrowse/bandage-core/layout/referenceClearance'
import { layoutExtent } from '@jbrowse/bandage-core/pipeline'
import { strandSides } from '@jbrowse/bandage-core/util/geometry'

import type { AnchoredNode } from '@jbrowse/bandage-core/anchoredNodes'
import type { FitSize } from '@jbrowse/bandage-core/layout/fitAssumptions'
import type {
  Graph,
  LayoutResult,
  NodeSegment,
} from '@jbrowse/bandage-core/types'

// How a layout on the ruler reads x: `unit` layout units a bp, from `origin`
// at 0, negative once the layout is mirrored
export interface Ruled {
  origin: number
  unit: number
}

export type RuledLayout = LayoutResult & { ruled?: Ruled }

interface Span {
  start: number
  end: number
}

// What a layout is put on the ruler for: the px a bp of the ruler, the height the
// drawing has, and the pane the engine laid it out for. A view zoomed or a track
// resized over the same layout stretches it from there
export interface RulerFit {
  pxPerBp: number
  heightPx: number
  laidIn: FitSize
}

interface Knot {
  from: number
  to: number
}

// A loop flattened to a share of its height is narrowed to this many times that
// share, so it is little wider for its height than the engine drew it
const FLATTEST_LOOP = 1.15

// The px the engine holds a loop clear of the reference by, half the width of
// each and a gap, at its own fit (core's clearOfReference). That fit takes in the
// whole cut, so the ruler draws the same gap some two or three times as large,
// and what of it is over these px, for a loop and for a skip's arch, is taken out
const ENGINE_CLEAR_PX = 16
const LOOP_CLEAR_PX = 24
const ARCH_CLEAR_PX = 18

// The share of a loop's height by which it has opened from its feet to its width
const NECK = 0.6

// The least of the height each side of the reference keeps, where both want more
const LEAST_SIDE = 0.35

// Knots left to right, none put left of one before it, so what lies between
// two never turns over
function inOrder(knots: readonly Knot[]) {
  let furthest = -Infinity
  return knots
    .toSorted((a, b) => a.from - b.from || a.to - b.to)
    .map(({ from, to }) => {
      furthest = Math.max(furthest, to)
      return { from, to: furthest }
    })
}

// Piecewise linear through the knots, and `slope` past the first and last
function through(knots: readonly Knot[], slope: number) {
  const first = knots[0]
  const last = knots.at(-1)
  return (x: number) => {
    if (!first || !last) {
      return x
    }
    if (x <= first.from) {
      return first.to + (x - first.from) * slope
    }
    if (x >= last.from) {
      return last.to + (x - last.from) * slope
    }
    let lo = 0
    let hi = knots.length - 1
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1
      if (knots[mid]!.from <= x) {
        lo = mid
      } else {
        hi = mid
      }
    }
    const a = knots[lo]!
    const b = knots[hi]!
    const across = b.from - a.from
    return across > 0
      ? a.to + ((b.to - a.to) * (x - a.from)) / across
      : (a.to + b.to) / 2
  }
}

// The reference the ruler counts: the backbone of the contig that covers most
// of the cut, in order along it
function rulerBackbone(graph: Graph, layout: LayoutResult, cut: Span) {
  const byContig = new Map<string, { nodes: AnchoredNode[]; bp: number }>()
  for (const node of graph.nodes) {
    if (isBackbone(node) && layout.nodePositions[node.id]?.length) {
      const { refName, start } = node.stable
      const held = byContig.get(refName) ?? { nodes: [], bp: 0 }
      held.nodes.push(node)
      held.bp += Math.max(
        0,
        Math.min(cut.end, start + node.length) - Math.max(cut.start, start),
      )
      byContig.set(refName, held)
    }
  }
  let best: { nodes: AnchoredNode[]; bp: number } | undefined
  for (const held of byContig.values()) {
    if (held.bp > (best?.bp ?? 0)) {
      best = held
    }
  }
  return best?.nodes.toSorted((a, b) => a.stable.start - b.stable.start) ?? []
}

const middleOf = (values: number[]) => {
  const sorted = values.toSorted((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)] ?? 0
}

// Each group of nodes off the reference that links join, the reference apart
function offReferenceGroups(graph: Graph, onRuler: ReadonlySet<string>) {
  const parent = new Map<string, string>()
  const root = (id: string) => {
    let at = id
    while (parent.get(at) !== at) {
      const up = parent.get(at)!
      parent.set(at, parent.get(up)!)
      at = parent.get(at)!
    }
    return at
  }
  for (const { id } of graph.nodes) {
    if (!onRuler.has(id)) {
      parent.set(id, id)
    }
  }
  for (const { from, to } of graph.edges) {
    if (parent.has(from) && parent.has(to)) {
      parent.set(root(from), root(to))
    }
  }
  const groups = new Map<string, string[]>()
  for (const id of parent.keys()) {
    const at = root(id)
    const held = groups.get(at)
    if (held) {
      held.push(id)
    } else {
      groups.set(at, [id])
    }
  }
  return { groups, groupOf: (id: string) => parent.has(id) && root(id) }
}

// How far each side of the reference the drawing may reach, where the two
// together want more than `room`
function sidesWithin(up: number, down: number, room: number) {
  if (up + down <= room || room <= 0) {
    return { up, down }
  }
  const least = LEAST_SIDE * room
  const upTo = Math.min(up, Math.max(least, room - Math.max(down, least)))
  return { up: upTo, down: Math.min(down, room - upTo) }
}

// What is near the reference keeps its height and the furthest comes in to
// `most`, in the order they lay
function flattened(reach: number, most: number) {
  const over = reach > most && most > 0 ? reach / most - 1 : 0
  return (height: number) =>
    over > 0 ? height / (1 + (over * height) / reach) : height
}

type Lines = readonly (readonly NodeSegment[])[]

const linesOf = (
  positions: Readonly<Record<string, NodeSegment[]>>,
  ids: readonly string[],
) =>
  ids.flatMap(id => {
    const points = positions[id]
    return points?.length ? [points] : []
  })

const endAt = (
  positions: Readonly<Record<string, NodeSegment[]>>,
  id: string,
  side: 'start' | 'end',
) => (side === 'start' ? positions[id]?.[0] : positions[id]?.at(-1))

// The heights the drawing's lines are brought in to, about a reference at `line`:
// all of it to `room`, and each to a smaller gap from the reference than the
// engine's `gap`. In layout units
function heightsAbout(
  line: number,
  reached: Lines,
  room: number,
  gap: number,
  unitsPerPx: number,
) {
  let up = 0
  let down = 0
  for (const points of reached) {
    for (const { y } of points) {
      up = Math.max(up, line - y)
      down = Math.max(down, y - line)
    }
  }
  const most = sidesWithin(up, down, room)
  const flatUp = flattened(up, most.up)
  const flatDown = flattened(down, most.down)
  const yOf = (y: number) =>
    y < line ? line - flatUp(line - y) : line + flatDown(y - line)
  return {
    yOf,
    // What `lines`, a loop's or an arch's, are brought in to: their gap to
    // `clearPx`, and less the further out, so a tall one keeps its height and one
    // laid outside another stays there
    standing(lines: Lines, clearPx: number) {
      let near = Infinity
      let tall = 0
      let tip = line
      for (const points of lines) {
        for (const { y } of points) {
          const height = Math.abs(y - line)
          near = Math.min(near, height)
          if (height > tall) {
            tall = height
            tip = y
          }
        }
      }
      const spare =
        tall > 0 ? Math.max(0, Math.min(near, gap) - clearPx * unitsPerPx) : 0
      return {
        tall,
        // the share of its width a loop keeps: what its height keeps, and less
        // for one no taller than its gap
        narrow:
          tall > 0
            ? (1 - spare / tall) *
              Math.min(1, (FLATTEST_LOOP * Math.abs(yOf(tip) - line)) / tall)
            : 1,
        yAt: (y: number) => {
          const height = Math.abs(y - line)
          const nearer = spare > 0 ? spare * (1 - (height - near) / tall) : 0
          return yOf(line + Math.sign(y - line) * (height - nearer))
        },
      }
    },
  }
}

// A reference node's line, level at `line` and each point at its own bp
function onItsBp(
  node: AnchoredNode,
  points: readonly NodeSegment[],
  line: number,
  xOf: (bp: number) => number,
) {
  const forwards = drawnAlongStable(node)
  let total = 0
  const walked = points.map((p, i) => {
    const before = points[i - 1] ?? p
    total += Math.hypot(p.x - before.x, p.y - before.y)
    return total
  })
  return points.map((p, i) => {
    const f =
      total > 0
        ? walked[i]! / total
        : points.length > 1
          ? i / (points.length - 1)
          : 0.5
    return {
      ...p,
      x: xOf(node.stable.start + node.length * (forwards ? f : 1 - f)),
      y: line,
    }
  })
}

// Where a group whose feet are `feet` goes across: near the reference between
// its feet as the ruler places them, and away from it, where they come nearer
// each other than its width, about their middle at the width it keeps
function carriedBy(
  feet: readonly Knot[],
  line: number,
  { tall, narrow }: { tall: number; narrow: number },
) {
  const between = through(feet, narrow)
  const low = feet[0]!
  const high = feet.at(-1)!
  const apart = high.from - low.from
  if (high.to - low.to >= narrow * apart) {
    return ({ x }: NodeSegment) => between(x)
  }
  const from = (low.from + high.from) / 2
  const to = (low.to + high.to) / 2
  const opened = Math.max(apart / 2, NECK * tall)
  return ({ x, y }: NodeSegment) => {
    const f = Math.min(1, Math.abs(y - line) / opened)
    const near = between(x)
    return near + (to + (x - from) * narrow - near) * f * f * (3 - 2 * f)
  }
}

/**
 * A layout that holds the reference level, put on the ruler of the linear view
 * it lies under: each reference base at its bp, and what hangs off the reference
 * carried along with its feet. x keeps the layout's own units, and `ruled` says
 * what a bp is in them.
 *
 * A group off the reference goes where its feet go: near the reference x runs
 * between them as the ruler places them, and away from it the group keeps its
 * own width where its feet come nearer each other, so an insertion both of whose
 * feet are one bp stays a loop. Heights come in to the room `fit` gives, the
 * tallest most, and a loop flattened is narrowed with it, so it stays round.
 *
 * Undefined where the cut holds none of the reference
 */
export function onRuler(
  graph: Graph,
  layout: LayoutResult,
  cut: Span,
  counted: ReadonlySet<string>,
  fit: RulerFit,
): RuledLayout | undefined {
  const { nodePositions, deletionRoutes } = layout
  const backbone = rulerBackbone(graph, layout, cut)
  const inCut = backbone.filter(
    n => n.stable.start < cut.end && n.stable.start + n.length > cut.start,
  )
  const first = inCut[0]
  const last = inCut.at(-1)
  if (!first || !last || !(fit.pxPerBp > 0)) {
    return undefined
  }
  const drawn = layoutExtent(
    Object.fromEntries(inCut.map(n => [n.id, nodePositions[n.id]!])),
  )
  const origin = cut.start
  const unit =
    (drawn.maxX - drawn.minX) /
    (last.stable.start + last.length - first.stable.start)
  if (!(unit > 0)) {
    return undefined
  }
  const unitsPerPx = unit / fit.pxPerBp
  const onIt = new Set(backbone.map(n => n.id))
  const line = middleOf(
    backbone.flatMap(n => nodePositions[n.id]!.map(p => p.y)),
  )
  const xOf = (bp: number) => (bp - origin) * unit
  const placed: Record<string, NodeSegment[]> = Object.fromEntries(
    backbone.map(n => [n.id, onItsBp(n, nodePositions[n.id]!, line, xOf)]),
  )
  // where the end of a placed node was and is
  const knotAt = (id: string, side: 'start' | 'end'): Knot[] => {
    const from = endAt(nodePositions, id, side)
    const to = endAt(placed, id, side)
    return from && to ? [{ from: from.x, to: to.x }] : []
  }
  const along = through(
    inOrder(
      backbone.flatMap(({ id }) => [
        ...knotAt(id, 'start'),
        ...knotAt(id, 'end'),
      ]),
    ),
    1,
  )

  // the height is taken by what the cut's height counts
  const { yOf, standing } = heightsAbout(
    line,
    [
      ...linesOf(
        nodePositions,
        [...counted].filter(id => !onIt.has(id)),
      ),
      ...Object.values(deletionRoutes ?? {}),
    ],
    fit.heightPx * unitsPerPx,
    ENGINE_CLEAR_PX / fitScale(layoutExtent(nodePositions), fit.laidIn),
    unitsPerPx,
  )

  const { groups, groupOf } = offReferenceGroups(graph, onIt)
  const feet = new Map<string, Knot[]>()
  for (const edge of graph.edges) {
    const sides = strandSides(edge)
    for (const [id, side, other] of [
      [edge.from, sides.from, edge.to],
      [edge.to, sides.to, edge.from],
    ] as const) {
      const group = groupOf(other)
      if (group && onIt.has(id)) {
        const held = feet.get(group) ?? []
        feet.set(group, held)
        for (const knot of knotAt(id, side)) {
          held.push(knot)
        }
      }
    }
  }
  // a skip with its other end past the cut runs on over the reference it skips
  const running = new Set(openSkips(graph).map(skip => skip.node))
  for (const [group, ids] of groups) {
    const lines = linesOf(nodePositions, ids)
    const own = inOrder(feet.get(group) ?? [])
    const stands = standing(lines, LOOP_CLEAR_PX)
    const xAt =
      own.length === 0 || ids.every(id => running.has(id))
        ? ({ x }: NodeSegment) => along(x)
        : carriedBy(own, line, stands)
    for (const id of ids) {
      placed[id] = (nodePositions[id] ?? []).map(p => ({
        ...p,
        x: xAt(p),
        y: stands.yAt(p.y),
      }))
    }
  }

  const routes = Object.fromEntries(
    Object.entries(deletionRoutes ?? {}).map(([i, route]) => {
      const edge = graph.edges[Number(i)]
      const sides = edge && strandSides(edge)
      const own = sides
        ? inOrder([
            ...knotAt(edge.from, sides.from),
            ...knotAt(edge.to, sides.to),
          ])
        : []
      const at = own.length > 0 ? through(own, 1) : along
      const { yAt } = standing([route], ARCH_CLEAR_PX)
      return [i, route.map(p => ({ ...p, x: at(p.x), y: yAt(p.y) }))]
    }),
  )
  const { frame } = layout
  return {
    ...layout,
    nodePositions: placed,
    ...(deletionRoutes
      ? { deletionRoutes: routes, extent: layoutExtent(routes) }
      : {}),
    ...(frame
      ? {
          frame: {
            minX: along(frame.minX),
            maxX: along(frame.maxX),
            minY: yOf(frame.minY),
            maxY: yOf(frame.maxY),
          },
        }
      : {}),
    ruled: { origin, unit },
  }
}
