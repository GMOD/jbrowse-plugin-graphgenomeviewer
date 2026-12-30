import { onRuler } from './onRuler'

import type { Graph, NodeSegment } from '@jbrowse/bandage-core/types'

// Three reference nodes of 40, 1 and 59 kb, which an engine drew as long as
// each other, at y 0 and 5 units apart
const REFERENCE = [
  { id: 'r1+', name: 'r1', start: 0, length: 40_000 },
  { id: 'r2+', name: 'r2', start: 40_000, length: 1000 },
  { id: 'r3+', name: 'r3', start: 41_000, length: 59_000 },
].map(({ start, ...node }) => ({
  ...node,
  depth: 1,
  stable: { refName: 'chr1', start, rank: 0 },
}))
const LINES: Record<string, NodeSegment[]> = {
  'r1+': [
    { x: 0, y: 0 },
    { x: 30, y: 0 },
  ],
  'r2+': [
    { x: 35, y: 0 },
    { x: 65, y: 0 },
  ],
  'r3+': [
    { x: 70, y: 0 },
    { x: 100, y: 0 },
  ],
}
const CUT = { start: 0, end: 100_000 }
// 1000 px across the cut, whose 100 units are so 10 px each
const FIT = {
  pxPerBp: 0.01,
  heightPx: 300,
  laidIn: { width: 1080, height: 380 },
}

function placed(
  off: { id: string; from: string; to?: string; line: NodeSegment[] }[],
  more: object = {},
) {
  const graph = {
    name: 'g',
    nodes: [
      ...REFERENCE,
      ...off.map(({ id }) => ({
        id,
        name: id,
        length: 20_000,
        depth: 1,
        ...more,
      })),
    ],
    edges: [
      { from: 'r1+', to: 'r2+' },
      { from: 'r2+', to: 'r3+' },
      ...off.flatMap(({ id, from, to }) => [
        { from, to: id },
        ...(to ? [{ from: id, to }] : []),
      ]),
    ],
  } as unknown as Graph
  const layout = {
    stranded: true,
    nodePositions: {
      ...LINES,
      ...Object.fromEntries(off.map(({ id, line }) => [id, line])),
    },
  }
  const ruled = onRuler(
    graph,
    layout,
    CUT,
    new Set(graph.nodes.map(n => n.id)),
    FIT,
  )!
  return { ...ruled, bpOf: (x: number) => x / ruled.ruled!.unit }
}

const across = (line: NodeSegment[]) => {
  const xs = line.map(p => p.x).sort((a, b) => a - b)
  return xs.at(-1)! - xs[0]!
}

test('each reference node goes to its bp, however long the engine drew it', () => {
  const { nodePositions, bpOf } = placed([])
  for (const { id, stable, length } of REFERENCE) {
    const [a, b] = nodePositions[id]!
    expect(bpOf(a!.x)).toBeCloseTo(stable.start, 6)
    expect(bpOf(b!.x)).toBeCloseTo(stable.start + length, 6)
  }
})

test('an insertion at one bp keeps its width about that bp, and a tall one comes in to the room, narrowed with it', () => {
  const loop = (tall: number) => [
    { x: 30, y: 2 },
    { x: 22, y: tall / 2 },
    { x: 32.5, y: tall },
    { x: 43, y: tall / 2 },
    { x: 35, y: 2 },
  ]
  const at = { id: 'i+', from: 'r1+', to: 'r2+' }
  const low = placed([{ ...at, line: loop(20) }])
  const line = low.nodePositions['i+']!
  expect(across(line)).toBeGreaterThan(0.8 * across(loop(20)))
  expect(low.bpOf((line[1]!.x + line[3]!.x) / 2)).toBeCloseTo(40_000, -2)
  expect(line[2]!.y).toBeCloseTo(20, 6)

  const tall = placed([{ ...at, line: loop(120) }]).nodePositions['i+']!
  // 300 px of room at 10 px a unit
  expect(tall[2]!.y).toBeCloseTo(30, 6)
  expect(across(tall)).toBeLessThan(across(line))
  expect(across(tall)).toBeGreaterThan(0.2 * across(line))
})

test('a skip whose other end is past the cut runs on over all the reference it skips', () => {
  const { nodePositions, bpOf } = placed(
    [
      {
        id: 'open+',
        from: 'r1+',
        line: [
          { x: 32, y: -3 },
          { x: 100, y: -3 },
        ],
      },
    ],
    {
      length: 0,
      replaces: { start: 40_000, end: 180_000 },
      continuesPastRead: 'end',
    },
  )
  const [a, b] = nodePositions['open+']!
  expect(bpOf(a!.x)).toBeGreaterThanOrEqual(40_000)
  expect(bpOf(a!.x)).toBeLessThan(41_000)
  expect(bpOf(b!.x)).toBeCloseTo(100_000, 6)
})

test('a cut with none of the reference is left as it was laid out', () => {
  const graph = { name: 'g', nodes: [], edges: [] } as unknown as Graph
  expect(
    onRuler(graph, { nodePositions: {} }, CUT, new Set(), FIT),
  ).toBeUndefined()
})
