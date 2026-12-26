import { WalkFile } from '@gmod/gfa-tabix'
import { graphTablesGFA } from '@jbrowse/bandage-core/gfa/graphTables'
import { walkRowsOf } from '@jbrowse/bandage-core/layout/walkRowRuns'
import { walkRows } from '@jbrowse/bandage-core/layout/walkRows'
import { loadGraph } from '@jbrowse/bandage-core/pipeline'
import PluginManager from '@jbrowse/core/PluginManager'
import { readConfObject } from '@jbrowse/core/configuration'
import { firstValueFrom } from 'rxjs'
import { toArray } from 'rxjs/operators'

import { PairTargetError } from '../synteny/lanePairs.ts'
import Adapter from './GfaWalksSyntenyAdapter.ts'
import configSchema from './configSchema.ts'
import GfaWalksSyntenyAdapterF from './index.ts'
import {
  anchorAligner,
  bubblesAsMismatches,
  lanePairAligner,
  passingFeature,
} from './walkLanes.ts'

import type { LaneFeatureOptions } from '../synteny/lanePairs.ts'
import type { PairChain } from './sharedNodePairs.ts'
import type { WalkDeparture } from '@gmod/gfa-tabix'
import type { SyntenyMate } from '@jbrowse/synteny-core'

// Four walks over a 3.6 kb reference of six 600 bp nodes, in 1 kb tiles
// (GfaTabixAdapter/walkFiles.test.ts builds on the same files):
//   W GRCh38  0 chr1 >1>2>3>4>5>6
//   W HG002   1 chr1 >1>2>7>4>5>6   7 (550 bp) replaces 3
//   W HG002   2 chr1 >1>2>3>4>8>6   8 (20 bp) replaces 5
//   W HG00097 1 chr1 >1>2>3>4>5>6
const fixture = (name: string, reference = 'GRCh38') =>
  require.resolve(
    `../GfaTabixAdapter/test_data/walks8/${name}.${reference}.walks.gz`,
  )

function makeAdapter(
  slots: Record<string, unknown> = {},
  name = 'header',
  reference = 'GRCh38',
) {
  const local = (path: string) => ({
    localPath: path,
    locationType: 'LocalPathLocation',
  })
  const walks = fixture(name, reference)
  return new Adapter(
    configSchema.create({
      walksLocation: local(walks),
      walksIndex: local(`${walks}.idx`),
      assemblyNames: ['hg38'],
      assemblyNameToPanSN: { hg38: reference },
      ...slots,
    }),
  )
}

const window = { refName: 'chr1', assemblyName: 'hg38', start: 0, end: 3600 }

const feats = (adapter: Adapter, opts: Record<string, unknown> = {}) =>
  firstValueFrom(adapter.getFeatures(window, opts as never).pipe(toArray()))

const mateOf = (f: { get: (k: string) => unknown }) =>
  f.get('mate') as SyntenyMate

const summary = (f: { get: (k: string) => unknown }) => ({
  lane: mateOf(f).assemblyName,
  refName: f.get('refName'),
  start: f.get('start'),
  end: f.get('end'),
  mate: `${mateOf(f).refName}:${mateOf(f).start}-${mateOf(f).end}`,
  cigar: f.get('CIGAR'),
})

test('the anchor window answers one record per haplotype, on the reference with the haplotype as its mate', async () => {
  const found = (await feats(makeAdapter())).map(summary)
  expect(found.sort((a, b) => a.lane.localeCompare(b.lane))).toEqual([
    {
      lane: 'HG00097#1',
      refName: 'chr1',
      start: 0,
      end: 3600,
      mate: 'chr1:0-3600',
      cigar: '3600=',
    },
    {
      lane: 'HG002#1',
      refName: 'chr1',
      start: 0,
      end: 3600,
      mate: 'chr1:0-3550',
      cigar: '1200=550I600D1800=',
    },
    {
      lane: 'HG002#2',
      refName: 'chr1',
      start: 0,
      end: 3600,
      mate: 'chr1:0-3020',
      cigar: '2400=20I600D600=',
    },
  ])
})

test('a lane whose walk the cut left as length only says so in the description of its records, which state no identity, and the other lanes say nothing and keep theirs', async () => {
  const read = WalkFile.prototype.getCutForRange
  const cut = vi
    .spyOn(WalkFile.prototype, 'getCutForRange')
    .mockImplementation(async function (this: WalkFile, ...args) {
      const result = await read.apply(this, args)
      return {
        ...result,
        abridged: {
          ...result.abridged,
          walks: [
            {
              name: 'HG002#1#chr1',
              haplotype: 'HG002#1',
              bp: 550,
              fragmentBp: 550,
              status: 'tooLarge' as const,
            },
          ],
        },
      }
    })
  const found = await feats(makeAdapter())
  cut.mockRestore()
  expect(
    Object.fromEntries(
      found.map(f => [mateOf(f).assemblyName, f.get('description')]),
    ),
  ).toEqual({
    'HG00097#1': undefined,
    'HG002#1': 'HG002#1: 550 bp not read',
    'HG002#2': undefined,
  })
  expect(
    Object.fromEntries(
      found.map(f => [
        mateOf(f).assemblyName,
        ['identity', 'numMatches', 'blockLen'].map(
          key => f.get(key) !== undefined,
        ),
      ]),
    ),
  ).toEqual({
    'HG00097#1': [true, true, true],
    'HG002#1': [false, false, false],
    'HG002#2': [true, true, true],
  })
  expect(found.map(summary)).toEqual((await feats(makeAdapter())).map(summary))
})

test('a pair of lanes says which of them was read as length only, and states no identity', async () => {
  const read = WalkFile.prototype.getCutForRange
  const cut = vi
    .spyOn(WalkFile.prototype, 'getCutForRange')
    .mockImplementation(async function (this: WalkFile, ...args) {
      const result = await read.apply(this, args)
      return {
        ...result,
        abridged: {
          ...result.abridged,
          walks: [
            {
              name: 'HG002#1#chr1',
              haplotype: 'HG002#1',
              bp: 550,
              fragmentBp: 550,
              status: 'tooLarge' as const,
            },
          ],
        },
      }
    })
  const said = async (queryAssemblyName: string, targetAssemblyName: string) =>
    (await feats(makeAdapter(), { queryAssemblyName, targetAssemblyName })).map(
      f => [f.get('description'), f.get('identity') === undefined],
    )
  const [first, second, neither] = await Promise.all([
    said('HG002#1', 'HG002#2'),
    said('HG002#2', 'HG002#1'),
    said('HG002#2', 'HG00097#1'),
  ])
  cut.mockRestore()
  expect(first).toEqual([['HG002#1: 550 bp not read', true]])
  expect(second).toEqual(first)
  expect(neither).toEqual([[undefined, false]])
})

test("an assembly mapped to a diploid's sample names neither of its two lanes, which keep their own, and answers a fetch for it by name", async () => {
  const adapter = makeAdapter({
    assemblyNameToPanSN: { hg38: 'GRCh38', hg002: 'HG002', na: 'HG00097' },
  })
  const { lanes } = await adapter.getHeader()
  expect(lanes.map(lane => lane.name)).toEqual(['na', 'HG002#1', 'HG002#2'])
  const lanesOf = async (opts = {}) =>
    (await feats(adapter, opts)).map(f => mateOf(f).assemblyName).sort()
  expect(await lanesOf()).toEqual(['HG002#1', 'HG002#2', 'na'])
  for (const asked of [
    { targetAssemblyName: 'hg002' },
    // as a display showing the lanes its track's assemblyNames lists asks
    { haplotypes: ['hg002'] },
  ]) {
    expect(await lanesOf(asked)).toEqual(['hg002', 'hg002'])
  }
  expect(await lanesOf({ haplotypes: ['HG002#2'] })).toEqual(['HG002#2'])
})

test('an anchor the walk file names under no prefix says to map it, rather than drawing no lanes', async () => {
  await expect(feats(makeAdapter({ assemblyNameToPanSN: {} }))).rejects.toThrow(
    /hg38 chr1 is not in this graph's index/,
  )
})

test('a fetch for some haplotypes answers those lanes in the order asked, named by the assembly mapped to them', async () => {
  const adapter = makeAdapter({
    assemblyNameToPanSN: { hg38: 'GRCh38', 'HG002.2': 'HG002#2' },
  })
  const found = await feats(adapter, { haplotypes: ['HG002.2', 'HG00097'] })
  expect(found.map(f => mateOf(f).assemblyName)).toEqual([
    'HG002.2',
    'HG00097#1',
  ])
})

test('a fetch for some haplotypes reads them against a reference walk named without a haplotype', async () => {
  const found = await feats(makeAdapter({}, 'twopart'), {
    haplotypes: ['HG002#1'],
  })
  expect(found.map(summary)).toEqual([
    {
      lane: 'HG002#1',
      refName: 'chr1',
      start: 0,
      end: 3600,
      mate: 'chr1:0-3550',
      cigar: '1200=550I600D1800=',
    },
  ])
})

test('a target assembly keeps only that lane', async () => {
  const found = await feats(makeAdapter(), { targetAssemblyName: 'HG002#1' })
  expect(found.map(f => mateOf(f).assemblyName)).toEqual(['HG002#1'])
})

test('a target assembly outside the lanes asked for answers nothing', async () => {
  const found = await feats(makeAdapter(), {
    haplotypes: ['HG00097'],
    targetAssemblyName: 'HG002#1',
  })
  expect(found).toEqual([])
})

test('a lane pair is read inside the anchor window, on the query lane with the target lane as its mate', async () => {
  const found = await feats(makeAdapter(), {
    queryAssemblyName: 'HG002#1',
    targetAssemblyName: 'HG002#2',
  })
  expect(found).toHaveLength(1)
  const [pair] = found
  expect(pair!.get('assemblyName')).toBe('HG002#1')
  expect(summary(pair!)).toEqual({
    lane: 'HG002#2',
    refName: 'chr1',
    start: 0,
    end: 3550,
    mate: 'chr1:0-3020',
    cigar: '1200=600I550D600=20I600D600=',
  })
  expect(pair!.get('numMatches')).toBe(2400)
})

test('a batch of lane pairs answers each pair what it answers alone', async () => {
  const adapter = makeAdapter()
  const pairs = [
    { queryAssemblyName: 'HG002#1', targetAssemblyName: 'HG002#2' },
    { queryAssemblyName: 'HG002#2', targetAssemblyName: 'HG00097#1' },
  ]
  const batch = await feats(adapter, { lanePairs: pairs })
  const alone = (
    await Promise.all(pairs.map(pair => feats(adapter, pair)))
  ).flat()
  expect(batch.map(summary)).toEqual(alone.map(summary))
  expect(batch).toHaveLength(2)
})

// lanepairs, a 5.5 kb reference of 2 kb flanks around three 500 bp nodes,
// in 1 kb tiles:
//   W GRCh38  0 chr1 >1>2>3>4>5
//   W HG002   1 chr1 >1>2>3>4>5
//   W HG002   2 chr1 >1<4<3<2>5           the middle three inverted
//   W HG00097 1 chr1 >1>2>6>2>6>2>3>4>5   2 three times, 6 a 30 bp spacer
test('a lane pair matches through a copy-number array, states the copies no record pairs, and draws an inversion between the lanes as a reverse-strand record', async () => {
  const found = await firstValueFrom(
    makeAdapter({}, 'lanepairs')
      .getFeatures(
        { ...window, end: 5500 },
        {
          lanePairs: [
            { queryAssemblyName: 'HG002#1', targetAssemblyName: 'HG002#2' },
            { queryAssemblyName: 'HG002#1', targetAssemblyName: 'HG00097#1' },
          ],
        },
      )
      .pipe(toArray()),
  )
  expect(
    found.map(f => ({
      ...summary(f),
      strand: f.get('strand'),
      matches: f.get('numMatches'),
    })),
  ).toEqual([
    {
      lane: 'HG002#2',
      refName: 'chr1',
      start: 0,
      end: 5500,
      mate: 'chr1:0-5500',
      cigar: '2000=1500I1500D2000=',
      strand: 1,
      matches: 4000,
    },
    {
      lane: 'HG002#2',
      refName: 'chr1',
      start: 2000,
      end: 3500,
      mate: 'chr1:2000-3500',
      cigar: '1500=',
      strand: -1,
      matches: 1500,
    },
    {
      lane: 'HG00097#1',
      refName: 'chr1',
      start: 0,
      end: 5500,
      mate: 'chr1:0-6560',
      cigar: '2500=1060I3000=',
      strand: 1,
      matches: 5500,
    },
    {
      lane: 'HG00097#1',
      refName: 'chr1',
      start: 0,
      end: 0,
      mate: 'chr1:0-0',
      cigar: undefined,
      strand: undefined,
      matches: undefined,
    },
  ])
  expect(
    found
      .filter(f => f.get('type') === 'withoutRibbon')
      .map(f => [
        f.get('repeatBpWithoutRibbon'),
        f.get('mateRepeatBpWithoutRibbon'),
      ]),
  ).toEqual([[0, 1000]])
})

test('a lane pair without its target lane is refused', async () => {
  await expect(
    feats(makeAdapter(), { queryAssemblyName: 'HG002#1' }),
  ).rejects.toThrow(PairTargetError)
})

test('a window on a haplotype lane answers nothing', async () => {
  const found = await firstValueFrom(
    makeAdapter()
      .getFeatures({ ...window, assemblyName: 'HG002#1' })
      .pipe(toArray()),
  )
  expect(found).toEqual([])
})

// gfa-to-tabix --walks --tile 1000 of twenty 1 kb reference nodes; every
// haplotype but HG003 leaves the reference at 2000 and rejoins it at 5000, a
// departure spanning the window:
//   W GRCh38 0      chr1 >1>2>3>...>20
//   W HG002  1      ctg  >1>2>6>...>20
//   W HG004  1      ctg  <20<...<6<2<1     the same walk backwards
//   W HG003  1      ctg  >1>2>3>...>20
//   W HG007  1      ctg  >1>2>6>...>20     a W line starting at 100,000
//   W HG005  1      ctg  >1>2>99>6>...>20  500 bp of node 99 of its own
const skipWindow = { ...window, start: 3100, end: 3900 }
const skipFeats = (opts: Record<string, unknown> = {}, name = 'skipfollow') =>
  firstValueFrom(
    makeAdapter({}, name)
      .getFeaturesInMultipleRegions([skipWindow], opts as never)
      .pipe(toArray()),
  )
const skipSummary = (f: { get: (k: string) => unknown }) => ({
  ...summary(f),
  strand: f.get('strand'),
  spansWindow: f.get('spansWindow'),
})
const departure = (lane: string, mate: string, strand: number) => ({
  lane,
  refName: 'chr1',
  start: skipWindow.start,
  end: skipWindow.end,
  mate,
  cigar: undefined,
  strand,
  spansWindow: true,
})
const departures = [
  departure('HG002#1', 'ctg:2000-2000', 1),
  departure('HG004#1', 'ctg:15000-15000', -1),
  departure('HG005#1', 'ctg:2000-2500', 1),
  departure('HG007#1', 'ctg:102000-102000', 1),
]

test('a haplotype whose departure spans the window is one spansWindow record of the window, its mate its own sequence between the ends', async () => {
  const found = await skipFeats()
  expect(found.map(skipSummary)).toEqual([
    {
      lane: 'HG003#1',
      refName: 'chr1',
      start: 2000,
      end: 5000,
      mate: 'ctg:2000-5000',
      cigar: '3000=',
      strand: 1,
      spansWindow: undefined,
    },
    ...departures,
  ])
  expect(found[1]!.get('identity')).toBeUndefined()
})

test("the display's clip passes the record of a departure through whole", async () => {
  const found = await skipFeats({
    haplotypes: ['HG002'],
    clipToRegion: true,
    splitAtGapBp: 10_000,
  })
  expect(found.map(skipSummary)).toEqual([departures[0]])
})

// gfa-to-tabix --walks --tile 1000 --gaps of skipfollow's twenty 1 kb
// reference nodes, each haplotype's contig in W lines with 100 bp between them,
// listed as N but for HG007's:
//   W HG002 1 ctg >1>2       | >6>...>20
//   W HG005 1 ctg >1>2>99    | >3>...>20   500 bp of node 99 of its own
//   W HG006 1 ctg >1>2       | <5<4<3 | >6>...>20
//   W HG007 1 ctg >1>2       | >6>...>20   not listed
//   W HG003 1 ctg >1>2>3>...>20
describe("a gap in a haplotype's assembly", () => {
  const read = (
    [start, end]: readonly [number, number],
    opts: LaneFeatureOptions = { readsLanesAgainstAnchor: true },
  ) =>
    firstValueFrom(
      makeAdapter({}, 'assemblygap')
        .getFeaturesInMultipleRegions([{ ...window, start, end }], {
          clipToRegion: true,
          splitAtGapBp: 10_000,
          ...opts,
        })
        .pipe(toArray()),
    )
  const lifted = (found: Awaited<ReturnType<typeof read>>) =>
    found
      .filter(f => f.get('spansWindow'))
      .map(f => [
        mateOf(f).assemblyName,
        f.get('start'),
        f.get('end'),
        `${mateOf(f).start}-${mateOf(f).end}`,
        f.get('assemblyGapBp'),
      ])

  test('a display that reads lanes against the reference gets a record of each one over its window, with how many N it holds, and none of a break with no N listed', async () => {
    expect(lifted(await read([0, 20_000]))).toEqual([
      ['HG002#1', 2000, 5000, '2000-2100', 100],
      ['HG005#1', 2000, 2000, '2000-2600', 100],
      ['HG006#1', 2000, 5000, '2000-2100', 100],
      ['HG006#1', 2000, 5000, '5100-5200', 100],
    ])
    expect(lifted(await read([10_000, 20_000]))).toEqual([])
  })

  test('the records of the pieces either side stay as they are without one', async () => {
    const pieces = (found: Awaited<ReturnType<typeof read>>, lane: string) =>
      found
        .filter(f => !f.get('spansWindow') && mateOf(f).assemblyName === lane)
        .map(f => ({ ...summary(f), lane: '', keys: Object.keys(f.toJSON()) }))
    const found = await read([0, 20_000])
    expect(pieces(found, 'HG002#1')).toHaveLength(2)
    expect(pieces(found, 'HG002#1')).toEqual(pieces(found, 'HG007#1'))
  })

  test('a window inside one says so where the same break with no N listed is a departure alone', async () => {
    const inside = [
      ['HG002#1', 2000, 5000, '2000-2100', 100],
      ['HG007#1', 3100, 3900, '2000-2100', undefined],
    ]
    const ofBoth = (found: Awaited<ReturnType<typeof read>>) =>
      lifted(found).filter(([lane]) => lane === 'HG002#1' || lane === 'HG007#1')
    expect(ofBoth(await read([3100, 3900]))).toEqual(inside)
    expect(ofBoth(await read([3100, 3900], {}))).toEqual(inside)
  })

  test('a display that does not say it reads lanes gets none for a haplotype its window places', async () => {
    expect(lifted(await read([0, 20_000], {}))).toEqual([])
  })
})

// gfa-to-tabix --walks --tile 1000 --gaps of twenty 1 kb reference nodes, a |
// where a haplotype's contig goes on in another W line:
//   W HG002 1 ctg  >1>2 | >6>...>20             the graph lacks 10,571 bp
//   W HG003 1 ctg  >1>...>20
//   W HG004 1 ctg  >1>2>6>...>20>1>2>7>...>20   passes twice
//   W HG005 1 ctgA >1>2>7>...>20
//   W HG005 1 ctgB >3>8>...>20
//   W HG006 1 ctg  >1>2<20<...<7                turns round
//   W HG007 1 ctg  >1>2 | >6>...>20             1100 bp, 100 of them N
describe("where a haplotype's contig leaves the reference", () => {
  const read = async (
    [start, end]: readonly [number, number],
    opts: LaneFeatureOptions,
    ...file: string[]
  ) => {
    const [name = 'lanebreaks', reference = 'GRCh38'] = file
    const found = await firstValueFrom(
      makeAdapter({}, name, reference)
        .getFeaturesInMultipleRegions([{ ...window, start, end }], {
          readsLanesAgainstAnchor: true,
          clipToRegion: true,
          splitAtGapBp: 10_000,
          ...opts,
        })
        .pipe(toArray()),
    )
    return found
      .filter(f => f.get('spansWindow'))
      .map(f => {
        const { start, end, assemblyGapBp, missingBp } = f.toJSON()
        return {
          lane: `${mateOf(f).assemblyName} ${mateOf(f).refName}`,
          stretch: [start, end],
          ...(assemblyGapBp === undefined ? {} : { assemblyGapBp }),
          ...(missingBp === undefined ? {} : { missingBp }),
        }
      })
  }
  const readsLaneBreaks = true

  test('a display that reads breaks gets one for each place the graph lacks some of the contig, with how much, and one with N says how many N alone', async () => {
    expect(await read([0, 20_000], { readsLaneBreaks })).toEqual([
      { lane: 'HG002#1 ctg', stretch: [2000, 5000], missingBp: 10_571 },
      { lane: 'HG007#1 ctg', stretch: [2000, 5000], assemblyGapBp: 100 },
    ])
  })

  // it would take one for reference deleted across its whole window
  test('one that does not say so gets the gap in the assembly alone', async () => {
    expect(await read([0, 20_000], {})).toEqual([
      { lane: 'HG007#1 ctg', stretch: [2000, 5000], assemblyGapBp: 100 },
    ])
  })

  test('over a window a haplotype has no step in, it is one record of the window, or of a gap in its assembly there, whatever the display reads', async () => {
    const stretch = [3100, 3900]
    const records = [
      { lane: 'HG002#1 ctg', stretch, missingBp: 10_571 },
      { lane: 'HG004#1 ctg', stretch },
      { lane: 'HG005#1 ctgA', stretch },
      { lane: 'HG006#1 ctg', stretch },
      { lane: 'HG007#1 ctg', stretch: [2000, 5000], assemblyGapBp: 100 },
    ]
    expect(await read([3100, 3900], { readsLaneBreaks })).toEqual(records)
    expect(await read([3100, 3900], {})).toEqual(records)
  })

  test('and one of each window, where one jump passes over two', async () => {
    const found = await firstValueFrom(
      makeAdapter({}, 'lanebreaks')
        .getFeaturesInMultipleRegions(
          [
            { ...window, start: 3100, end: 3900 },
            { ...window, start: 4100, end: 4900 },
          ],
          { readsLanesAgainstAnchor: true, haplotypes: ['HG002'] },
        )
        .pipe(toArray()),
    )
    expect(found.map(f => [f.get('start'), f.get('end')])).toEqual([
      [3100, 3900],
      [4100, 4900],
    ])
    expect(new Set(found.map(f => f.id())).size).toBe(2)
  })

  // each passes over the window with its contig whole, and lacks none of the
  // reference: the one has each copy the reference has, which the writer placed
  // on later ones, and the other is off it where the graph lacks the reference
  test.each([
    ['copies', [2100, 2900]],
    ['hole', [3500, 4500]],
  ] as const)(
    'states no length for a haplotype that passes over a window of %s',
    async (name, stretch) => {
      const records = await read(stretch, { readsLaneBreaks }, name, 'R')
      expect(records).toContainEqual({ lane: 'H1#1 ctg', stretch })
    },
  )
})

describe('the record of a haplotype with no step in the window', () => {
  const departure = (
    name: string,
    hapStart: number,
    ownBp: number,
    missingBp: number,
    [leavePos, rejoinPos]: readonly [number, number],
    nBp?: number,
    [leaveReversed, rejoinReversed] = [false, false],
  ): WalkDeparture => ({
    name,
    hapStart,
    ownBp,
    missingBp,
    ...(nBp === undefined ? {} : { nBp }),
    leavePos,
    leaveReversed,
    leavePasses: 1,
    rejoinPos,
    rejoinReversed,
    rejoinPasses: 1,
    fromSteps: false,
  })
  const read = (
    departures: WalkDeparture[],
    [start, end]: readonly [number, number],
  ) => {
    const { mate, ...record } = passingFeature({
      departures,
      region: { refName: 'chr', assemblyName: 'ref', start, end },
      mateAssemblyName: 'lane',
    }).toJSON() as Record<string, unknown> & {
      mate: { start: number; end: number }
    }
    return {
      stretch: [record.start, record.end],
      assemblyGapBp: record.assemblyGapBp,
      missingBp: record.missingBp,
      own: [mate.start, mate.end],
    }
  }

  // HPRC NA20503#2 at chr16:15,065,298: its shortest pass skips 120 kb with all
  // of the contig there, and the 362 kb of contig another pass lacks holds that
  // 120 kb at 99.86%
  test('says what the graph lacks on any pass over the window, not on the shortest alone', () => {
    const contig = 'NA20503#2#CM102485.1'
    const passes = [
      departure(
        contig,
        15_011_050,
        361_611,
        361_611,
        [14_815_991, 16_352_790],
        undefined,
        [false, true],
      ),
      departure(
        contig,
        16_543_884,
        1116,
        0,
        [15_150_181, 15_030_415],
        undefined,
        [true, true],
      ),
      departure(
        contig,
        16_641_637,
        102_414,
        63_301,
        [14_933_832, 16_399_768],
        undefined,
        [true, false],
      ),
    ]
    const window = [15_065_298, 15_115_298] as const
    const record = {
      stretch: window,
      assemblyGapBp: undefined,
      // of the next shortest, the shortest one that lacks any
      missingBp: 63_301,
      own: [16_543_884, 16_545_000],
    }
    expect(read(passes, window)).toEqual(record)
    expect(read(passes.toReversed(), window)).toEqual(record)
  })

  // dog chrX:59,171,996: the shortest of three passes is whole
  test('says that the assembly has a gap on any pass, before what the graph lacks', () => {
    const contig = 'Boxer_Tasha_canFam6#1#chrX'
    expect(
      read(
        [
          departure(
            contig,
            47_638_133,
            115_077,
            115_077,
            [57_027_777, 61_688_808],
            75,
          ),
          departure(
            contig,
            48_033_154,
            107_948,
            107_948,
            [61_968_818, 57_033_161],
            250,
          ),
          departure(contig, 50_137_287, 5049, 0, [59_168_072, 59_207_312]),
        ],
        [59_171_996, 59_203_388],
      ),
    ).toEqual({
      // the gap's own ends, so that it holds a second window inside it too
      stretch: [57_027_777, 61_688_808],
      assemblyGapBp: 75,
      missingBp: undefined,
      own: [47_638_133, 47_753_210],
    })
  })

  test('says so of a gap on a longer pass than one with contig the graph lacks', () => {
    expect(
      read(
        [
          departure('s#1#c', 0, 5000, 5000, [900, 2100]),
          departure('s#1#c', 9000, 300, 100, [100, 8000], 100),
        ],
        [1000, 2000],
      ),
    ).toMatchObject({ assemblyGapBp: 100, missingBp: undefined })
  })

  // dog chrX:6.0 Mb in the file written with no list of gaps: the 100 bases are N
  test('says neither, nor how much reference it is off, where the file states neither', () => {
    expect(
      read(
        [
          departure(
            'ShibaInu_2026#1#chrX',
            5_587_433,
            100,
            0,
            [5_627_451, 6_575_326],
          ),
        ],
        [6_000_000, 6_100_000],
      ),
    ).toEqual({
      stretch: [6_000_000, 6_100_000],
      assemblyGapBp: undefined,
      missingBp: undefined,
      own: [5_587_433, 5_587_533],
    })
  })
})

// HG008 passes node 2 against the reference, >1<2>6
test('a walk passing the node it leaves at inverted runs the way it rejoins the reference', async () => {
  const found = await skipFeats({ haplotypes: ['HG008'] }, 'skipinv')
  expect(found.map(skipSummary)).toEqual([
    departure('HG008#1', 'ctg:2000-2000', 1),
  ])
})

test('a departing haplotype outside the lanes asked for opens no lane', async () => {
  const found = await skipFeats({ haplotypes: ['HG003'] })
  expect(found.map(f => mateOf(f).assemblyName)).toEqual(['HG003#1'])
})

// GfaTabixAdapter/walkFiles.test.ts's skip: HG002#1 >1>2>9>10 over ten
// 10 bp reference nodes in 10 bp tiles, with its steps either side of the
// window in the cut
test('a named haplotype skipping the window is one record of the window', async () => {
  const found = await firstValueFrom(
    makeAdapter({}, 'skip')
      .getFeatures(
        { ...window, start: 31, end: 60 },
        { haplotypes: ['HG002#1'] },
      )
      .pipe(toArray()),
  )
  expect(found.map(skipSummary)).toEqual([
    {
      lane: 'HG002#1',
      refName: 'chr1',
      start: 31,
      end: 60,
      mate: 'ctg:20-20',
      cigar: undefined,
      strand: 1,
      spansWindow: true,
    },
  ])
})

test('clipToRegion cuts a record to the window on both axes', async () => {
  const found = await firstValueFrom(
    makeAdapter()
      .getFeaturesInMultipleRegions([{ ...window, start: 700, end: 1100 }], {
        clipToRegion: true,
        haplotypes: ['HG00097#1'],
      })
      .pipe(toArray()),
  )
  expect(found).toHaveLength(1)
  expect(found[0]!.get('start')).toBe(700)
  expect(found[0]!.get('end')).toBe(1100)
  expect(mateOf(found[0]!)).toMatchObject({ start: 700, end: 1100 })
})

test('the header declares every haplotype but the anchor as a lane', async () => {
  const header = await makeAdapter({
    assemblyNameToPanSN: { hg38: 'GRCh38', 'HG002.1': 'HG002#1' },
  }).getHeader()
  expect(header).toMatchObject({
    hasCoarseTier: false,
    anchorAssemblyName: 'hg38',
  })
  expect(header.lanes).toEqual([
    { name: 'HG00097#1', label: 'HG00097#1', group: 'HG00097' },
    { name: 'HG002.1', label: 'HG002#1', group: 'HG002' },
    { name: 'HG002#2', label: 'HG002#2', group: 'HG002' },
  ])
})

test('a header from no samples sheet states no lane or anchor colour', async () => {
  const header = await makeAdapter().getHeader()
  expect(header).not.toHaveProperty('anchorColor')
  expect(header.lanes.some(lane => 'color' in lane)).toBe(false)
})

test("each lane's colour and the anchor's are their rows' in the samples sheet", async () => {
  const header = await makeAdapter({
    assemblyNameToPanSN: { hg38: 'GRCh38', 'HG002.1': 'HG002#1' },
    samplesTsvLocation: {
      localPath: require.resolve('./test_data/lane_colors.tsv'),
      locationType: 'LocalPathLocation',
    },
  }).getHeader()
  expect(header.anchorColor).toBe('#555555')
  expect(header.lanes).toEqual([
    { name: 'HG00097#1', label: 'HG00097#1', group: 'HG00097' },
    { name: 'HG002.1', label: 'HG002#1', group: 'HG002', color: '#2a9fd0' },
    { name: 'HG002#2', label: 'HG002#2', group: 'HG002', color: '#d0302a' },
  ])
})

test('a samples sheet that fails to read leaves the lanes uncoloured', async () => {
  const header = await makeAdapter({
    samplesTsvLocation: {
      localPath: '/no/such/samples.tsv',
      locationType: 'LocalPathLocation',
    },
  }).getHeader()
  expect(header).not.toHaveProperty('anchorColor')
  expect(header.lanes.length).toBeGreaterThan(0)
  expect(header.lanes.some(lane => 'color' in lane)).toBe(false)
})

test("the anchor's contigs are its refNames, and a lane lists none", async () => {
  const adapter = makeAdapter()
  expect(await adapter.getRefNames({ assemblyName: 'hg38' })).toEqual(['chr1'])
  expect(await adapter.getRefNames({ assemblyName: 'HG002#1' })).toEqual([])
})

test('getSubgraph cuts the window with the reference walk first', async () => {
  const cut = await makeAdapter().getSubgraph(window, {
    haplotypes: ['HG002#1'],
  })
  const walks = graphTablesGFA(cut)
    .split('\n')
    .filter(line => line.startsWith('W\t'))
    .map(line => line.split('\t').slice(1, 4).join('#'))
  expect(walks).toEqual(['GRCh38#0#chr1', 'HG002#1#chr1'])
})

test('the lanes read no link, and the graph cut takes the links it is handed', async () => {
  const cut = vi.spyOn(WalkFile.prototype, 'getCutForRange')
  const adapter = makeAdapter()
  await feats(adapter)
  expect(cut.mock.calls.map(c => c[3]?.links)).toEqual(['none'])
  await adapter.getSubgraph(window)
  await adapter.getSubgraph(window, { links: 'between' })
  expect(cut.mock.calls.map(c => c[3]?.links)).toEqual([
    'none',
    'walked',
    'between',
  ])
  cut.mockRestore()
})

test('a window past the step budget fails as a zoom-in notice for lanes naming how far to zoom', async () => {
  await expect(
    feats(makeAdapter({ walkStepBudget: 20 })),
  ).rejects.toMatchObject({
    name: 'NodeLimitError',
    message: expect.stringMatching(/^Zoom in about [\d.]+×.* to see lanes$/),
  })
})

test('walksUri names the walk file and its directory', () => {
  const config = configSchema.create({
    walksUri: 'hprc.GRCh38',
    baseUri: 'https://example.com/',
  })
  expect(readConfObject(config, 'walksLocation')).toMatchObject({
    uri: 'hprc.GRCh38.walks.gz',
  })
  expect(readConfObject(config, 'walksIndex')).toMatchObject({
    uri: 'hprc.GRCh38.walks.gz.idx',
  })
})

test("the adapter type expands walksUri with the schema's preprocessor", () => {
  const pluginManager = new PluginManager()
  GfaWalksSyntenyAdapterF(pluginManager)
  pluginManager.createPluggableElements()
  const { normalizeSnapshot } = pluginManager.getAdapterType(
    'GfaWalksSyntenyAdapter',
  )
  expect(normalizeSnapshot?.({ walksUri: 'hprc.GRCh38' })).toMatchObject({
    walksLocation: { uri: 'hprc.GRCh38.walks.gz' },
  })
})

test('the adapter type declares lanes, lane pairs and the graph cut', () => {
  const pluginManager = new PluginManager()
  GfaWalksSyntenyAdapterF(pluginManager)
  pluginManager.createPluggableElements()
  expect(
    pluginManager.getAdapterType('GfaWalksSyntenyAdapter').adapterCapabilities,
  ).toEqual([
    'getSubgraph',
    'headerLanes',
    'lanePairsOnAnchor',
    'lanePairBatches',
  ])
})

test('a short balanced bubble is mismatches, in either order, and any other stays a gap', () => {
  expect(
    bubblesAsMismatches([
      ['=', 10],
      ['I', 1],
      ['D', 1],
      ['=', 5],
      ['D', 3],
      ['I', 3],
      ['=', 5],
      ['I', 2],
      ['D', 7],
      ['=', 5],
      ['I', 51],
      ['D', 51],
    ]),
  ).toEqual([
    ['=', 10],
    ['X', 1],
    ['=', 5],
    ['X', 3],
    ['=', 5],
    ['I', 2],
    ['D', 7],
    ['=', 5],
    ['I', 51],
    ['D', 51],
  ])
})

// Reference >1>2>3, a haplotype that passes node 2 three times, and one that
// runs the other way
const repeatNodes = new Map(
  [1, 2, 3, 4].map(id => [
    id,
    {
      refName: 'ref',
      start: id * 1000,
      end: id * 1000 + (id === 4 ? 30 : 500),
      rank: 0,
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
const cigar = (edits: [string, number][]) =>
  edits.map(([op, len]) => `${len}${op}`).join('')
const reference = fragment('ref', [
  [1, 0],
  [2, 0],
  [3, 0],
])

test('a haplotype with further copies of a collapsed node aligns one pass against the reference, the others an insertion', () => {
  const align = anchorAligner(repeatNodes)
  const [chain, ...rest] = align(
    fragment('hap', [
      [1, 0],
      [2, 0],
      [4, 0],
      [2, 0],
      [4, 0],
      [2, 0],
      [3, 0],
    ]),
    reference,
  )
  expect(rest).toEqual([])
  expect(chain).toMatchObject({
    queryStart: 0,
    queryEnd: 2560,
    targetStart: 0,
    targetEnd: 1500,
    strand: '+',
    sharedBases: 1500,
  })
  expect(
    chain!.edits.reduce((sum, [op, n]) => sum + (op === 'I' ? n : 0), 0),
  ).toBe(1060)
})

// 20 kb flanks 1 and 3 around a 12 kb node 2 and a 5 kb node 4, which a
// haplotype passes reversed
const copyNodes = new Map(
  [
    [1, 20_000],
    [2, 12_000],
    [3, 20_000],
    [4, 5_000],
  ].map(([id, length]) => [
    id!,
    {
      refName: 'ref',
      start: 0,
      end: length!,
      rank: 0,
      passes: 1,
      onWindow: true,
    },
  ]),
)

test('the anchor window offers a reversed copy of 10 kb or more beside the first record, and none shorter', () => {
  const align = anchorAligner(copyNodes)
  const strands = (steps: [number, number][], target: [number, number][]) =>
    align(fragment('hap', steps), fragment('ref', target)).map(
      ({ strand, sharedBases }) => [strand, sharedBases],
    )
  expect(
    strands(
      [
        [1, 0],
        [2, 1],
        [4, 0],
        [3, 0],
      ],
      [
        [1, 0],
        [4, 0],
        [2, 0],
        [3, 0],
      ],
    ),
  ).toEqual([
    ['+', 45_000],
    ['-', 12_000],
  ])
  expect(
    strands(
      [
        [1, 0],
        [4, 1],
        [2, 0],
        [3, 0],
      ],
      [
        [1, 0],
        [4, 0],
        [2, 0],
        [3, 0],
      ],
    ),
  ).toEqual([['+', 52_000]])
})

test('a haplotype running against the reference is a reverse-strand record', () => {
  const align = anchorAligner(repeatNodes)
  const [chain] = align(
    fragment('hap', [
      [3, 1],
      [4, 0],
      [2, 1],
      [1, 1],
    ]),
    reference,
  )
  expect(chain).toMatchObject({
    queryStart: 0,
    queryEnd: 1530,
    targetStart: 0,
    targetEnd: 1500,
    strand: '-',
  })
  expect(cigar(chain!.edits)).toBe('1000=30I500=')
})

// Two lanes over 2 kb flanks and three 500 bp nodes, the second lane running
// the middle three backwards: >1>2>3>4>5 against >1<4<3<2>5
const inversionNodes = new Map(
  [1, 2, 3, 4, 5].map(id => [
    id,
    {
      refName: 'ref',
      start: id * 10_000,
      end: id * 10_000 + (id === 1 || id === 5 ? 2000 : 500),
      rank: 0,
      passes: 1,
      onWindow: true,
    },
  ]),
)
const upperLane = fragment('HG002#1#chr1', [
  [1, 0],
  [2, 0],
  [3, 0],
  [4, 0],
  [5, 0],
])
const invertedLane = fragment('HG002#2#chr1', [
  [1, 0],
  [4, 1],
  [3, 1],
  [2, 1],
  [5, 0],
])
const drawn = (chains: PairChain[]) =>
  chains.map(
    ({ queryStart, queryEnd, targetStart, targetEnd, strand, edits }) => ({
      query: `${queryStart}-${queryEnd}`,
      target: `${targetStart}-${targetEnd}`,
      strand,
      cigar: cigar(edits),
    }),
  )

test('an inversion between two lanes is a reverse-strand record of its own beside the co-linear chain, and against the reference an insertion beside a deletion', () => {
  const chain = {
    query: '0-5500',
    target: '0-5500',
    strand: '+',
    cigar: '2000=1500I1500D2000=',
  }
  expect(
    drawn(lanePairAligner(inversionNodes)(invertedLane, upperLane)),
  ).toEqual([
    chain,
    { query: '2000-3500', target: '2000-3500', strand: '-', cigar: '1500=' },
  ])
  expect(drawn(anchorAligner(inversionNodes)(invertedLane, upperLane))).toEqual(
    [chain],
  )
})

// The same shape at a size the multi-way display names: 20 kb flanks around
// a 15 kb stretch the haplotype runs backwards
const largeInversionNodes = new Map(
  [1, 2, 3, 4, 5].map(id => [
    id,
    {
      refName: 'ref',
      start: id * 100_000,
      end: id * 100_000 + (id === 1 || id === 5 ? 20_000 : 5000),
      rank: 0,
      passes: 1,
      onWindow: true,
    },
  ]),
)

test('a walk turned against the reference for 10 kb or more gains a reverse-strand record of the turned stretch beside its own', () => {
  expect(
    drawn(anchorAligner(largeInversionNodes)(invertedLane, upperLane)),
  ).toEqual([
    {
      query: '0-55000',
      target: '0-55000',
      strand: '+',
      cigar: '20000=15000I15000D20000=',
    },
    {
      query: '20000-35000',
      target: '20000-35000',
      strand: '-',
      cigar: '15000=',
    },
  ])
})

// gfa-to-tabix --walks --refs GRCh38 --tile 10000 over 20 kb flanks and three
// 5 kb nodes:
//   W GRCh38  0 chr1 >1>2>3>4>5
//   W HG002   1 chr1 >1<4<3<2>5
//   W HG00097 1 chr1 >1>2>3>4>5
test('the anchor window answers a haplotype turned against the reference with a reverse-strand record of the turned stretch', async () => {
  const records = await firstValueFrom(
    makeAdapter({}, 'inversion')
      .getFeatures({ ...window, end: 55_000 }, {})
      .pipe(toArray()),
  )
  expect(
    records
      .filter(f => mateOf(f).assemblyName !== 'HG00097#1')
      .map(f => ({
        strand: f.get('strand'),
        start: f.get('start'),
        end: f.get('end'),
      })),
  ).toEqual([
    { strand: 1, start: 0, end: 55_000 },
    { strand: -1, start: 20_000, end: 35_000 },
  ])
})

test('a walk turned for under 10 kb, or reversed whole, keeps its one record', () => {
  expect(
    drawn(anchorAligner(inversionNodes)(invertedLane, upperLane)),
  ).toHaveLength(1)
  const reversed = fragment('HG002#3#chr1', [
    [5, 1],
    [4, 1],
    [3, 1],
    [2, 1],
    [1, 1],
  ])
  expect(
    drawn(anchorAligner(largeInversionNodes)(reversed, upperLane)),
  ).toEqual([
    {
      query: '0-55000',
      target: '0-55000',
      strand: '-',
      cigar: '55000=',
    },
  ])
})

test.each([
  ['the whole reference', window],
  ['a window inside it', { ...window, start: 1300, end: 2300 }],
])(
  "a walk-rows cut's whole walks are walkRows over the parsed cut, over %s",
  async (_, region) => {
    const cut = await makeAdapter({ walkStepBudget: 1 }).getSubgraph(region, {
      walkRows: true,
    })
    const runs = walkRowsOf(cut.walkRowRuns!)
    const bars = walkRows(loadGraph(cut, 'cut'), region)!
    expect(runs.reference).toEqual(bars.reference)
    expect(runs.rows.filter(r => r.complete)).toEqual(
      bars.rows.filter(r => r.complete),
    )
  },
)

// `grape#chr1` states no haplotype, and the header lists it as `grape`
test('a lane of paths named by sample and contig alone goes by the name the header lists, however it is asked for', async () => {
  const walks =
    require.resolve('../GfaTabixAdapter/test_data/walks8/twofield.peach.walks.gz')
  const local = (path: string) => ({
    localPath: path,
    locationType: 'LocalPathLocation',
  })
  const adapter = new Adapter(
    configSchema.create({
      walksLocation: local(walks),
      walksIndex: local(`${walks}.idx`),
      assemblyNames: ['peach'],
    }),
  )
  const { lanes } = await adapter.getHeader()
  expect(lanes.map(lane => lane.name)).toEqual(['cacao', 'grape'])
  const lanesOf = async (opts: Record<string, unknown> = {}) =>
    (
      await firstValueFrom(
        adapter
          .getFeatures({ ...window, assemblyName: 'peach' }, opts as never)
          .pipe(toArray()),
      )
    )
      .map(f => mateOf(f).assemblyName)
      .sort()
  expect(await lanesOf()).toEqual(['cacao', 'grape'])
  expect(await lanesOf({ readsLanesAgainstAnchor: true })).toEqual([
    'cacao',
    'grape',
  ])
  expect(await lanesOf({ haplotypes: ['grape'] })).toEqual(['grape'])
})

// Open track guesses `final` as the reference of yeast.final.walks.gz
test("a reference mapped to a sample the walk file has nothing of is read under the assembly's own name, and is no lane of its own", async () => {
  const adapter = makeAdapter({
    assemblyNames: ['GRCh38'],
    assemblyNameToPanSN: { GRCh38: 'final' },
  })
  const { lanes } = await adapter.getHeader()
  expect(lanes.map(lane => lane.name)).toEqual([
    'HG00097#1',
    'HG002#1',
    'HG002#2',
  ])
  expect(await adapter.getRefNames({ assemblyName: 'GRCh38' })).toEqual([
    'chr1',
  ])
  const features = await firstValueFrom(
    adapter.getFeatures({ ...window, assemblyName: 'GRCh38' }).pipe(toArray()),
  )
  expect(features).toHaveLength(3)
})
