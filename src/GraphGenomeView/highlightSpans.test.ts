import { describe, expect, it } from 'vitest'

import { highlightSpans, sliceLine } from './highlightSpans'

import type { Graph, GraphNode } from '@jbrowse/bandage-core/types'

const node = (id: string, start: number, length: number, rank: number) =>
  ({
    id,
    name: id,
    length,
    depth: 1,
    stable: { refName: rank === 0 ? 'chr1' : 'HG1#1#chr1', start, rank },
  }) satisfies GraphNode

// s1 s2 s3 s4 along chr1 at 100 bp each; i1 an insertion between s2 and s3,
// i2 one between s3 and s4
const graph: Graph = {
  name: 'g',
  nodes: [
    node('s1', 0, 100, 0),
    node('s2', 100, 100, 0),
    node('s3', 200, 100, 0),
    node('s4', 300, 100, 0),
    node('i1', 0, 40, 1),
    node('i2', 0, 40, 1),
  ],
  edges: [
    { from: 's1', to: 's2' },
    { from: 's2', to: 's3' },
    { from: 's3', to: 's4' },
    { from: 's2', to: 'i1' },
    { from: 'i1', to: 's3' },
    { from: 's3', to: 'i2' },
    { from: 'i2', to: 's4' },
  ],
}

const positions = Object.fromEntries(
  graph.nodes.map((n, i) => [
    n.id,
    [
      { x: i * 10, y: 0 },
      { x: i * 10 + 10, y: 0 },
    ],
  ]),
)

describe('highlightSpans', () => {
  it('marks the stretch of each node in the region and the insertion nested between them', () => {
    const [span] = highlightSpans(
      graph,
      [{ refName: 'chr1', start: 50, end: 250, label: 'gene' }],
      positions,
    )
    expect(span?.path).toBe('M5,0L10,0M10,0L20,0M20,0L25,0M40,0L50,0')
    expect(span?.labels).toEqual(['gene'])
  })

  it('leaves an insertion reaching an unmarked reference node unmarked', () => {
    const [span] = highlightSpans(
      graph,
      [{ refName: 'chr1', start: 250, end: 260 }],
      positions,
    )
    expect(span?.path).toBe('M25,0L26,0')
  })

  it("draws two overlapping highlights as one mark, in the first one's colour, naming both", () => {
    const spans = highlightSpans(
      graph,
      [
        { refName: 'chr1', start: 50, end: 150, label: 'a', color: 'red' },
        { refName: 'chr1', start: 120, end: 250, label: 'b', color: 'blue' },
      ],
      positions,
    )
    expect(spans).toHaveLength(1)
    expect(spans[0]?.path).toBe('M5,0L10,0M10,0L20,0M20,0L25,0M40,0L50,0')
    expect(spans[0]?.color).toBe('red')
    expect(spans[0]?.labels).toEqual(['a', 'b'])
  })

  it('draws two highlights meeting at a node boundary as one mark', () => {
    const spans = highlightSpans(
      graph,
      [
        { refName: 'chr1', start: 50, end: 100 },
        { refName: 'chr1', start: 100, end: 150 },
      ],
      positions,
    )
    expect(spans.map(s => s.path)).toEqual(['M5,0L10,0M10,0L15,0'])
  })

  it('merges a third highlight that joins two marks already apart', () => {
    const spans = highlightSpans(
      graph,
      [
        { refName: 'chr1', start: 10, end: 20, label: 'a' },
        { refName: 'chr1', start: 310, end: 320, label: 'b' },
        { refName: 'chr1', start: 15, end: 315, label: 'c' },
      ],
      positions,
    )
    expect(spans).toHaveLength(1)
    expect(spans[0]?.labels).toEqual(['a', 'b', 'c'])
  })

  it('keeps highlights apart that share no node', () => {
    expect(
      highlightSpans(
        graph,
        [
          { refName: 'chr1', start: 10, end: 20 },
          { refName: 'chr1', start: 310, end: 320 },
        ],
        positions,
      ).map(s => s.path),
    ).toEqual(['M1,0L2,0', 'M31,0L32,0'])
  })

  it('draws nothing for a region off the graph', () => {
    expect(
      highlightSpans(
        graph,
        [{ refName: 'chr2', start: 0, end: 10 }],
        positions,
      ),
    ).toEqual([])
  })
})

describe('sliceLine', () => {
  it('cuts a bent line by its length', () => {
    const line = [
      { x: 0, y: 0 },
      { x: 10, y: 0 },
      { x: 10, y: 10 },
    ]
    expect(sliceLine(line, [0.25, 0.75])).toEqual([
      { x: 5, y: 0 },
      { x: 10, y: 0 },
      { x: 10, y: 5 },
    ])
  })
})
