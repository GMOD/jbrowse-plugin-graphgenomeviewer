import { sharedNodeAligner } from './sharedNodePairs.ts'

import type { WalkNode } from '@gmod/gfa-tabix'

const nodes = new Map<number, WalkNode>(
  [
    [1, 2000],
    [2, 500],
    [3, 2000],
    [4, 50],
  ].map(([id, length]) => [
    id!,
    {
      refName: 'chr1',
      start: 0,
      end: length!,
      rank: 1,
      passes: 1,
      onWindow: true,
    },
  ]),
)

const fragment = (name: string, steps: [number, number][]) => ({
  name,
  fragStart: 0,
  hapStart: 0,
  hapEnd: 0,
  ids: Int32Array.from(steps, ([id]) => id),
  rev: Uint8Array.from(steps, ([, rev]) => rev),
  refStarts: new Float64Array(steps.length),
  against: new Uint8Array(steps.length),
  trimmedBefore: 0,
  trimmedAfter: 0,
})

// upper >1>2>3>4, lower >1<4>2>3: 4 is a 50 bp node the lower lane turns
// and moves
const upper = fragment('HG002#1#chr1', [
  [1, 0],
  [2, 0],
  [3, 0],
  [4, 0],
])
const lower = fragment('HG002#2#chr1', [
  [1, 0],
  [4, 1],
  [2, 0],
  [3, 0],
])

test('a shared run under the minimum is counted as dropped, not drawn', () => {
  const { records, droppedBases } = sharedNodeAligner(nodes)(lower, upper)
  expect(
    records.map(({ strand, sharedBases }) => [strand, sharedBases]),
  ).toEqual([['+', 4500]])
  expect(droppedBases).toBe(50)
})

test('a lower minimum draws it as a reverse-strand record and drops nothing', () => {
  const { records, droppedBases } = sharedNodeAligner(nodes, 10)(lower, upper)
  expect(
    records.map(({ queryStart, queryEnd, targetStart, targetEnd, strand }) => [
      `${queryStart}-${queryEnd}`,
      `${targetStart}-${targetEnd}`,
      strand,
    ]),
  ).toEqual([
    ['0-4550', '0-4500', '+'],
    ['2000-2050', '4500-4550', '-'],
  ])
  expect(droppedBases).toBe(0)
})

test('walks sharing no node draw nothing and drop nothing', () => {
  const elsewhere = fragment('HG003#1#chr1', [[4, 0]])
  expect(sharedNodeAligner(nodes)(elsewhere, fragment('x', [[1, 0]]))).toEqual({
    records: [],
    droppedBases: 0,
  })
})

test('a node one walk passes more often pairs off one pass to one pass while the other walk has a pass left', () => {
  const thrice = fragment('HG002#1#chr1', [
    [1, 0],
    [2, 0],
    [2, 0],
    [2, 0],
    [3, 0],
  ])
  const twice = fragment('HG002#2#chr1', [
    [1, 0],
    [2, 0],
    [2, 0],
    [3, 0],
  ])
  const { records, droppedBases } = sharedNodeAligner(nodes)(thrice, twice)
  expect(
    records.map(({ strand, sharedBases }) => [strand, sharedBases]),
  ).toEqual([['+', 5000]])
  expect(droppedBases).toBe(0)
  expect(records[0]!.edits.filter(([op]) => op === 'I')).toEqual([['I', 500]])
})
