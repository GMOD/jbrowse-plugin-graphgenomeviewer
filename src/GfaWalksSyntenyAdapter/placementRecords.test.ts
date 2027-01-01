import {
  arrayStretches,
  laneRecords,
  placementRecords,
} from './placementRecords.ts'
import { arrayFeature } from './walkLanes.ts'

import type { ReferenceN } from '../referenceGaps.ts'
import type { PairChain } from './sharedNodePairs.ts'
import type { LaneDeparture } from './walkLanes.ts'
import type { MovedCopy } from '@gmod/gfa-tabix'

// Reference >1>2>3>4, four 100 bp nodes from 0 to 400; node 9 is 40 bp of a
// haplotype's own and node 8 25 bp
const node = (start: number, end: number, rank: number) => ({
  refName: rank === 0 ? 'ref' : 'ctg',
  start,
  end,
  rank,
  passes: rank === 0 ? 1 : 0,
  onWindow: rank === 0,
})
const nodes = new Map([
  [1, node(0, 100, 0)],
  [2, node(100, 200, 0)],
  [3, node(200, 300, 0)],
  [4, node(300, 400, 0)],
  [8, node(0, 25, 1)],
  [9, node(0, 40, 1)],
])

// Each step as its node, whether it runs against the reference, and its place
// on the reference, undefined for an own step
const fragment = (steps: [number, number, number?][]) => ({
  name: 'HG002#1#ctg',
  fragStart: 0,
  hapStart: 0,
  hapEnd: 0,
  ids: Int32Array.from(steps, ([id]) => id),
  rev: Uint8Array.from(steps, ([, against]) => against),
  refStarts: Float64Array.from(steps, ([, , at]) => at ?? Number.NaN),
  against: Uint8Array.from(steps, ([, against]) => against),
  trimmedBefore: 0,
  trimmedAfter: 0,
})

const drawn = (chains: PairChain[]) =>
  chains.map(
    ({ queryStart, queryEnd, targetStart, targetEnd, strand, edits }) => ({
      query: `${queryStart}-${queryEnd}`,
      target: `${targetStart}-${targetEnd}`,
      strand,
      cigar: edits.map(([op, len]) => `${len}${op}`).join(''),
    }),
  )

// Every fixture read on its own is also read as a lane, which with no node
// the reference passes twice must give the same records and no array
const records = (steps: [number, number, number?][]) => {
  const placed = drawn(placementRecords(nodes)(fragment(steps)))
  const [lane] = laneRecords(nodes)([fragment(steps)])
  expect(drawn(lane!.chains)).toEqual(placed)
  expect(lane!.arrays).toEqual([])
  return placed
}

test('a haplotype following the reference is one forward record', () => {
  expect(
    records([
      [1, 0, 0],
      [2, 0, 100],
      [3, 0, 200],
      [4, 0, 300],
    ]),
  ).toEqual([{ query: '0-400', target: '0-400', strand: '+', cigar: '400=' }])
})

test('a haplotype running the reference backwards is one reverse record, read along the reference', () => {
  expect(
    records([
      [4, 1, 300],
      [3, 1, 200],
      [2, 1, 100],
      [1, 1, 0],
    ]),
  ).toEqual([{ query: '0-400', target: '0-400', strand: '-', cigar: '400=' }])
})

test('own steps between two steps on the reference are an insertion', () => {
  expect(
    records([
      [1, 0, 0],
      [9, 0],
      [8, 0],
      [2, 0, 100],
    ]),
  ).toEqual([
    { query: '0-265', target: '0-200', strand: '+', cigar: '100=65I100=' },
  ])
})

test('reference a run steps over is a deletion, in either direction', () => {
  expect(
    records([
      [1, 0, 0],
      [4, 0, 300],
    ]),
  ).toEqual([
    { query: '0-200', target: '0-400', strand: '+', cigar: '100=200D100=' },
  ])
  expect(
    records([
      [4, 1, 300],
      [9, 0],
      [2, 1, 100],
    ]),
  ).toEqual([
    {
      query: '0-240',
      target: '100-400',
      strand: '-',
      cigar: '100=40I100D100=',
    },
  ])
})

test('a second pass over reference the run has passed starts a record of its own', () => {
  expect(
    records([
      [1, 0, 0],
      [2, 0, 100],
      [3, 0, 200],
      [2, 0, 100],
      [3, 0, 200],
      [4, 0, 300],
    ]),
  ).toEqual([
    { query: '0-300', target: '0-300', strand: '+', cigar: '300=' },
    { query: '300-600', target: '100-400', strand: '+', cigar: '300=' },
  ])
})

test('a haplotype leaving the reference and rejoining it the same way is one record', () => {
  expect(
    records([
      [1, 0, 0],
      [9, 0],
      [3, 0, 200],
      [4, 0, 300],
    ]),
  ).toEqual([
    { query: '0-340', target: '0-400', strand: '+', cigar: '100=40I100D200=' },
  ])
})

test('a haplotype rejoining the reference turned is a record either side, its own steps between under neither', () => {
  expect(
    records([
      [1, 0, 0],
      [9, 0],
      [3, 1, 200],
      [2, 1, 100],
      [8, 0],
      [4, 0, 300],
    ]),
  ).toEqual([
    { query: '0-100', target: '0-100', strand: '+', cigar: '100=' },
    { query: '140-340', target: '100-300', strand: '-', cigar: '200=' },
    { query: '365-465', target: '300-400', strand: '+', cigar: '100=' },
  ])
})

test('own steps before the first step on the reference and after the last are under no record', () => {
  expect(
    records([
      [9, 0],
      [2, 0, 100],
      [3, 0, 200],
      [8, 0],
    ]),
  ).toEqual([
    { query: '40-240', target: '100-300', strand: '+', cigar: '200=' },
  ])
})

test('a step on a node the reference passes twice takes the pass the walk file gives it', () => {
  expect(
    records([
      [1, 0, 0],
      [2, 0, 300],
      [4, 0, 400],
    ]),
  ).toEqual([
    { query: '0-300', target: '0-500', strand: '+', cigar: '100=200D200=' },
  ])
})

test('a fragment with no step on the reference has no record', () => {
  expect(records([[9, 0]])).toEqual([])
})

// The same reference with nodes 2 and 3 each passed twice by it
const twice = new Map(
  Array.from(nodes, ([id, value]) => [
    id,
    id === 2 || id === 3 ? { ...value, passes: 2 } : value,
  ]),
)

const lane = (...fragments: [number, number, number?][][]) =>
  laneRecords(twice)(fragments.map(fragment)).map(({ chains, arrays }) => ({
    chains: drawn(chains),
    arrays: arrays.map(
      ({ queryStart, queryEnd, targetStart, targetEnd, strand, ...rest }) => ({
        query: `${queryStart}-${queryEnd}`,
        target: `${targetStart}-${targetEnd}`,
        strand,
        ...rest,
      }),
    ),
  }))

test('a step back beside a node the reference passes twice is one array record with exact ends, and the flanks stay matches', () => {
  expect(
    lane([
      [1, 0, 0],
      [2, 0, 100],
      [3, 0, 200],
      [2, 0, 100],
      [3, 0, 200],
      [4, 0, 300],
    ]),
  ).toEqual([
    {
      chains: [
        { query: '0-100', target: '0-100', strand: '+', cigar: '100=' },
        { query: '500-600', target: '300-400', strand: '+', cigar: '100=' },
      ],
      arrays: [
        {
          query: '100-500',
          target: '100-300',
          strand: '+',
          placedBp: 400,
          againstBp: 0,
          hapWalks: 2,
          refWalks: 2,
        },
      ],
    },
  ])
})

test('a turn beside a node the reference passes twice is an array on the strand most of its bases take, a tie forward', () => {
  const strandOf = (steps: [number, number, number?][]) =>
    lane(steps)[0]!.arrays.map(({ target, strand, againstBp, placedBp }) => ({
      target,
      strand,
      againstBp,
      placedBp,
    }))
  expect(
    strandOf([
      [1, 1, 0],
      [2, 1, 100],
      [3, 0, 200],
    ]),
  ).toEqual([{ target: '0-300', strand: '-', againstBp: 200, placedBp: 300 }])
  expect(
    strandOf([
      [2, 0, 100],
      [3, 1, 200],
    ]),
  ).toEqual([{ target: '100-300', strand: '+', againstBp: 100, placedBp: 200 }])
})

test("one fragment's stretch makes an array of another fragment's clean run in the same lane, and leaves other lanes alone", () => {
  const clean: [number, number, number?][] = [
    [1, 0, 0],
    [2, 0, 100],
    [3, 0, 200],
    [4, 0, 300],
  ]
  const [, other] = lane(
    [
      [1, 0, 0],
      [2, 0, 100],
      [3, 0, 200],
      [2, 0, 100],
    ],
    clean,
  )
  expect(other).toMatchObject({
    chains: [
      { query: '0-100', target: '0-100', cigar: '100=' },
      { query: '300-400', target: '300-400', cigar: '100=' },
    ],
    arrays: [{ query: '100-300', target: '100-300' }],
  })
  expect(lane(clean)).toEqual([
    {
      chains: [{ query: '0-400', target: '0-400', strand: '+', cigar: '400=' }],
      arrays: [],
    },
  ])
})

test('spans that touch stay two stretches, and overlapping ones merge', () => {
  expect(
    arrayStretches([
      { start: 200, end: 300 },
      { start: 100, end: 200 },
      { start: 350, end: 450 },
      { start: 400, end: 500 },
    ]),
  ).toEqual([
    { start: 100, end: 200 },
    { start: 200, end: 300 },
    { start: 350, end: 500 },
  ])
})

test('a run leaving a stretch and coming back to it is two arrays with matches between', () => {
  const [, back] = lane(
    [
      [2, 0, 100],
      [2, 0, 100],
    ],
    [
      [2, 0, 100],
      [4, 0, 300],
      [1, 0, 0],
      [2, 0, 100],
    ],
  )
  expect(back).toMatchObject({
    chains: [
      { query: '100-200', target: '300-400', cigar: '100=' },
      { query: '200-300', target: '0-100', cigar: '100=' },
    ],
    arrays: [
      { query: '0-100', target: '100-200' },
      { query: '300-400', target: '100-200' },
    ],
  })
})

test('an array record is a band with no CIGAR and no identity, on the reference with the haplotype as its mate', () => {
  const [read] = laneRecords(twice)([
    fragment([
      [2, 0, 100],
      [3, 1, 200],
      [2, 1, 100],
    ]),
  ])
  const feature = arrayFeature({
    record: read!.arrays[0]!,
    query: { ...fragment([]), hapStart: 1000 },
    assemblyName: 'hg38',
    refName: 'chr1',
    targetName: 'GRCh38#0#chr1',
    mateAssemblyName: 'HG002#1',
  })
  expect({
    type: feature.get('type'),
    cigar: feature.get('CIGAR'),
    identity: feature.get('identity'),
    start: feature.get('start'),
    end: feature.get('end'),
    strand: feature.get('strand'),
    mate: feature.get('mate'),
  }).toEqual({
    type: 'array',
    cigar: undefined,
    identity: undefined,
    start: 100,
    end: 300,
    strand: -1,
    mate: {
      refName: 'ctg',
      start: 1000,
      end: 1300,
      assemblyName: 'HG002#1',
    },
  })
})

describe('a lane named on the list of moved copies', () => {
  const listed = (haplotype: string) => [
    {
      start: 100,
      end: 300,
      copies: [{ start: 400, end: 400 }],
      haplotypes: [haplotype],
    },
  ]
  // node 5 stands past node 4, and node 7 is a 200 bp copy of 2 and 3
  const withCopy = new Map(nodes)
    .set(5, node(400, 500, 0))
    .set(7, node(0, 200, 1))
  const read = (steps: [number, number, number?][], haplotype = 'HG002#1') =>
    drawn(
      laneRecords(withCopy, { listed: listed(haplotype) })([
        fragment(steps),
      ])[0]!.chains,
    )

  test('has a record either side of the stretch it skips and of its own copy, over neither', () => {
    const forward: [number, number, number?][] = [
      [1, 0, 0],
      [4, 0, 300],
      [7, 0],
      [5, 0, 400],
    ]
    expect(read(forward)).toEqual([
      { query: '0-100', target: '0-100', strand: '+', cigar: '100=' },
      { query: '100-200', target: '300-400', strand: '+', cigar: '100=' },
      { query: '400-500', target: '400-500', strand: '+', cigar: '100=' },
    ])
    expect(read(forward, 'HG003#1')).toEqual([
      {
        query: '0-500',
        target: '0-500',
        strand: '+',
        cigar: '100=200D100=200I100=',
      },
    ])
  })

  test('has the same where it runs against the reference', () => {
    expect(
      read([
        [5, 1, 400],
        [7, 0],
        [4, 1, 300],
        [1, 1, 0],
      ]),
    ).toEqual([
      { query: '0-100', target: '400-500', strand: '-', cigar: '100=' },
      { query: '300-400', target: '300-400', strand: '-', cigar: '100=' },
      { query: '400-500', target: '0-100', strand: '-', cigar: '100=' },
    ])
  })

  test('keeps the skips that reach past the stretch, the additions off the copy, and those of under 50 bp at it', () => {
    expect(
      read([
        [1, 0, 0],
        [5, 0, 400],
      ]),
    ).toEqual([
      { query: '0-200', target: '0-500', strand: '+', cigar: '100=300D100=' },
    ])
    expect(
      read([
        [1, 0, 0],
        [7, 0],
        [2, 0, 100],
        [3, 0, 200],
        [4, 0, 300],
        [9, 0],
        [5, 0, 400],
      ]),
    ).toEqual([
      {
        query: '0-740',
        target: '0-500',
        strand: '+',
        cigar: '100=200I300=40I100=',
      },
    ])
  })
})

describe("a skip across the window's edge", () => {
  const strands = { '+': false, '-': true }
  // a walk that leaves the reference at one end of 200-300 for the other, with 40 bp
  // of its own in its place, read as far as that
  const leaves = (
    strand: '+' | '-',
    side: 'left' | 'right',
    more: Partial<LaneDeparture> = {},
  ) => {
    const reversed = strands[strand]
    const before = (side === 'right') === reversed
    const steps: [number, number, number?][] =
      side === 'right'
        ? [
            [1, 0, 0],
            [2, 0, 100],
          ]
        : [[4, 0, 300]]
    const walked = steps.map(([id, , at]): [number, number, number?] => [
      id,
      reversed ? 1 : 0,
      at,
    ])
    const read = {
      ...fragment(reversed ? walked.reverse() : walked),
      hapStart: 1000,
    }
    const length = steps.length * 100
    const departure = {
      name: read.name,
      hapStart: before ? 1000 - (more.ownBp ?? 40) : 1000 + length,
      ownBp: 40,
      leavePos: reversed ? 300 : 200,
      leaveReversed: reversed,
      rejoinPos: reversed ? 200 : 300,
      rejoinReversed: reversed,
      ...more,
    }
    return { read, departures: [departure] }
  }
  const drawnOver = (
    window: { start: number; end: number },
    { read, departures }: ReturnType<typeof leaves>,
    listed: MovedCopy[] = [],
  ) =>
    drawn(
      laneRecords(nodes, { window, departures, listed })([read])[0]!.chains,
    )[0]!
  const right = { start: 0, end: 260 }
  const left = { start: 240, end: 400 }

  // the 60 of 100 bp that are sure to be skipped are the low ones on the haplotype
  test('is a deletion up to the edge at the end of the record beside it', () => {
    expect(drawnOver(right, leaves('+', 'right'))).toEqual({
      query: '0-200',
      target: '0-260',
      strand: '+',
      cigar: '200=60D',
    })
    expect(drawnOver(right, leaves('-', 'right'))).toEqual({
      query: '-40-200',
      target: '0-260',
      strand: '-',
      cigar: '200=40I60D',
    })
  })

  test('is one from the edge at the start of the record past it', () => {
    expect(drawnOver(left, leaves('+', 'left'))).toEqual({
      query: '-40-100',
      target: '240-400',
      strand: '+',
      cigar: '40I60D100=',
    })
    expect(drawnOver(left, leaves('-', 'left'))).toEqual({
      query: '0-100',
      target: '240-400',
      strand: '-',
      cigar: '60D100=',
    })
  })

  // What JBrowse colors of a change at 200-300: as many bases as it skips or adds
  // more than it has of the other, a skip from the low end of the haplotype's bases
  // and an addition after as many as it skips
  const colored = (
    [from, to]: [number, number],
    own: number,
    strand: '+' | '-',
  ) => {
    const skipped = to - from
    const less = Math.max(0, skipped - own)
    return {
      skips: strand === '+' ? [from, from + less] : [to - less, to],
      adds: Math.max(0, own - skipped),
    }
  }
  const clip = ([a, b]: number[], lo: number, hi: number) => {
    const at = [Math.max(a!, lo), Math.min(b!, hi)]
    return at[1]! > at[0]! ? at : []
  }

  test('has the same colored in any window that cuts it as where it is whole', () => {
    for (const strand of ['+', '-'] as const) {
      for (const ownBp of [0, 1, 15, 40, 70, 99, 100, 101, 130, 400]) {
        const whole = colored([200, 300], ownBp, strand)
        for (let edge = 201; edge < 300; edge += 7) {
          const views = [
            { side: 'right', window: { start: 0, end: edge } },
            { side: 'left', window: { start: edge, end: 400 } },
          ] as const
          const seen = views.map(({ side, window }) => {
            const { cigar, target } = drawnOver(
              window,
              leaves(strand, side, { ownBp }),
            )
            const bp = (op: string) =>
              [...cigar.matchAll(/(\d+)([=ID])/g)]
                .filter(m => m[2] === op)
                .reduce((sum, m) => sum + Number(m[1]), 0)
            const [start, end] = target.split('-').map(Number)
            const change: [number, number] =
              side === 'right' ? [200, end!] : [start!, 300]
            expect(change[1] - change[0]).toBe(bp('D'))
            const { skips, adds } = colored(change, bp('I'), strand)
            expect(clip(skips, 0, 400)).toEqual(
              clip(whole.skips, window.start, window.end),
            )
            return adds
          })
          // and the addition in one of the two windows
          expect(seen.toSorted((a, b) => a - b)).toEqual([0, whole.adds])
        }
      }
    }
  })

  test('that ends on the edge is whole, with the bases the haplotype has in its place', () => {
    const start = { start: 200, end: 400 }
    expect(drawnOver(start, leaves('+', 'left'))).toEqual({
      query: '-40-100',
      target: '200-400',
      strand: '+',
      cigar: '40I100D100=',
    })
    expect(
      drawnOver({ start: 0, end: 300 }, leaves('+', 'right')),
    ).toMatchObject({ target: '0-300', cigar: '200=40I100D' })
  })

  test('ends the record at the edge where the step past it was read too, and that step has one of its own', () => {
    const steps: [number, number, number?][] = [
      [1, 0, 0],
      [9, 0],
      [4, 0, 300],
    ]
    const over = (window: { start: number; end: number }) =>
      drawn(laneRecords(nodes, { window })([fragment(steps)])[0]!.chains)
    expect(over({ start: 0, end: 150 })).toEqual([
      { query: '0-100', target: '0-150', strand: '+', cigar: '100=50D' },
      { query: '140-240', target: '300-400', strand: '+', cigar: '100=' },
    ])
    expect(over({ start: 0, end: 300 })).toEqual([
      {
        query: '0-240',
        target: '0-400',
        strand: '+',
        cigar: '100=40I200D100=',
      },
    ])
  })

  test('is on the record it was made from, where the haplotype passes the place twice', () => {
    // both passes end at 200, and only the second leaves for 300 from there
    const twice = fragment([
      [1, 0, 0],
      [2, 0, 100],
      [9, 0],
      [1, 0, 0],
      [2, 0, 100],
    ])
    const read = { ...twice, hapStart: 1000 }
    const departures = [
      {
        name: read.name,
        hapStart: 1440,
        ownBp: 40,
        leavePos: 200,
        leaveReversed: false,
        rejoinPos: 300,
        rejoinReversed: false,
      },
    ]
    expect(
      drawn(
        laneRecords(nodes, { window: right, departures })([read])[0]!.chains,
      ),
    ).toEqual([
      { query: '0-200', target: '0-200', strand: '+', cigar: '200=' },
      { query: '240-440', target: '0-260', strand: '+', cigar: '200=60D' },
    ])
  })

  test('is at both ends of a record that has one at each, and in its length at neither', () => {
    const read = { ...fragment([[2, 0, 100]]), hapStart: 1000 }
    const skip = {
      name: read.name,
      ownBp: 0,
      leaveReversed: false,
      rejoinReversed: false,
    }
    const departures = [
      { ...skip, hapStart: 1000, leavePos: 0, rejoinPos: 100 },
      { ...skip, hapStart: 1100, leavePos: 200, rejoinPos: 300 },
    ]
    const [chain, ...rest] = laneRecords(nodes, {
      window: { start: 50, end: 260 },
      departures,
    })([read])[0]!.chains
    expect(rest).toEqual([])
    expect(drawn([chain!])).toEqual([
      { query: '0-100', target: '50-260', strand: '+', cigar: '50D100=60D' },
    ])
    expect(drawn([chain!.aligned!])).toEqual([
      { query: '0-100', target: '100-200', strand: '+', cigar: '100=' },
    ])
  })

  test('is left out where the list of moved copies names it', () => {
    const listed = (haplotype: string) => [
      { start: 200, end: 300, copies: [], haplotypes: [haplotype] },
    ]
    const skip = leaves('+', 'right')
    const without = {
      query: '0-200',
      target: '0-200',
      strand: '+',
      cigar: '200=',
    }
    expect(drawnOver(right, skip, listed('HG002#1'))).toEqual(without)
    expect(drawnOver(right, skip, listed('HG003#1')).cigar).toBe('200=60D')
    const steps: [number, number, number?][] = [
      [1, 0, 0],
      [2, 0, 100],
      [4, 0, 300],
    ]
    expect(
      drawn(
        laneRecords(nodes, { window: right, listed: listed('HG002#1') })([
          fragment(steps),
        ])[0]!.chains,
      )[0],
    ).toEqual(without)
  })

  test.each([
    ['a gap in the assembly', { nBp: 30, missingBp: 30 }],
    ['contig the graph left out', { missingBp: 30 }],
    ['a turn', { rejoinReversed: true }],
    ['a jump back', { rejoinPos: 100 }],
  ])('is not read into %s', (_, more) => {
    expect(drawnOver(right, leaves('+', 'right', more)).cigar).toBe('200=')
  })
})

describe('a departure that skips a run of N of the reference', () => {
  const window = { start: 0, end: 400 }
  const everywhere = (...gaps: [number, number][]) => ({
    gaps,
    start: 0,
    end: Infinity,
  })
  const over = (
    steps: [number, number, number?][],
    referenceN: ReferenceN,
    more: { window?: typeof window; listed?: MovedCopy[] } = {},
  ) =>
    drawn(
      laneRecords(nodes, { window, referenceN, ...more })([fragment(steps)])[0]!
        .chains,
    )
  const skips: [number, number, number?][] = [
    [1, 0, 0],
    [9, 0],
    [4, 0, 300],
  ]
  const eitherSide = [
    { query: '0-100', target: '0-100', strand: '+', cigar: '100=' },
    { query: '140-240', target: '300-400', strand: '+', cigar: '100=' },
  ]

  test.each([
    ['inside it', [150, 250]],
    ['at its start', [50, 180]],
    ['at its end', [180, 350]],
    ['over it all', [50, 350]],
    ['of a base of it', [90, 101]],
  ] as [string, [number, number]][])(
    'is stated by no record, neither what it skips nor the bases in its place, with the run %s',
    (_, run) => {
      expect(over(skips, everywhere(run))).toEqual(eitherSide)
    },
  )

  test('is stated by none where the haplotype runs against the reference', () => {
    expect(
      over(
        [
          [4, 1, 300],
          [9, 0],
          [1, 1, 0],
        ],
        everywhere([150, 250]),
      ),
    ).toEqual([
      { query: '0-100', target: '300-400', strand: '-', cigar: '100=' },
      { query: '140-240', target: '0-100', strand: '-', cigar: '100=' },
    ])
  })

  test('leaves the departures beside it as they are, and one that only touches a run', () => {
    const steps: [number, number, number?][] = [
      [1, 0, 0],
      [8, 0],
      [3, 0, 200],
      [9, 0],
      [4, 0, 300],
    ]
    const whole = [
      {
        query: '0-365',
        target: '0-400',
        strand: '+',
        cigar: '100=25I100D100=40I100=',
      },
    ]
    // over bases the haplotype walks, up to where it leaves and from where it is back
    const beside = everywhere([20, 100], [200, 210], [290, 310])
    expect(over(steps, beside)).toEqual(whole)
    expect(over(steps, everywhere([120, 140]))).toEqual([
      { query: '0-100', target: '0-100', strand: '+', cigar: '100=' },
      {
        query: '125-365',
        target: '200-400',
        strand: '+',
        cigar: '100=40I100=',
      },
    ])
  })

  test('ends the same records where the list of moved copies names it too', () => {
    const listed = [
      { start: 100, end: 300, copies: [], haplotypes: ['HG002#1'] },
    ]
    expect(over(skips, everywhere(), { listed })).toEqual(eitherSide)
    expect(over(skips, everywhere([150, 250]), { listed })).toEqual(eitherSide)
  })

  describe("across the window's edge", () => {
    const right = { start: 0, end: 160 }
    const read = fragment([[1, 0, 0]])
    const departure: LaneDeparture = {
      name: read.name,
      hapStart: 100,
      ownBp: 40,
      leavePos: 100,
      leaveReversed: false,
      rejoinPos: 300,
      rejoinReversed: false,
    }
    // with the walk's next step read, and without it
    const ends = (
      referenceN: ReferenceN,
      more: Partial<LaneDeparture> = {},
    ) => [
      over(skips, referenceN, { window: right })[0]!.cigar,
      drawn(
        laneRecords(nodes, {
          window: right,
          referenceN,
          departures: [{ ...departure, ...more }],
        })([read])[0]!.chains,
      )[0]!.cigar,
    ]

    test('is judged by all it skips, past the window too', () => {
      expect(ends(everywhere([200, 250]))).toEqual(['100=', '100='])
      expect(ends(everywhere([120, 140]))).toEqual(['100=', '100='])
      expect(ends(everywhere([310, 350]))).toEqual(['100=60D', '100=60D'])
    })

    test('is not stated where part of what it skips was not looked for N', () => {
      const looked = (end: number) => ({ gaps: [], start: 0, end })
      expect(ends(looked(160))).toEqual(['100=', '100='])
      expect(ends(looked(300))).toEqual(['100=60D', '100=60D'])
    })

    test('is not stated over a gap in the assembly, with or without N there', () => {
      const gap = { nBp: 40, missingBp: 40 }
      expect(ends(everywhere(), gap)[1]).toBe('100=')
      expect(ends(everywhere([200, 250]), gap)[1]).toBe('100=')
    })
  })
})
