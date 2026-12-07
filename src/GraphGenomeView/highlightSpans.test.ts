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
    expect(span?.region.label).toBe('gene')
  })

  it('leaves an insertion reaching an unmarked reference node unmarked', () => {
    const [span] = highlightSpans(
      graph,
      [{ refName: 'chr1', start: 250, end: 260 }],
      positions,
    )
    expect(span?.path).toBe('M25,0L26,0')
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
