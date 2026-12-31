import { WalkFile } from '@gmod/gfa-tabix'
import { firstValueFrom } from 'rxjs'
import { toArray } from 'rxjs/operators'

import GfaTabixAdapter from '../GfaTabixAdapter/GfaTabixAdapter.ts'
import tabixSchema from '../GfaTabixAdapter/configSchema.ts'
import Adapter from './GfaWalksSyntenyAdapter.ts'
import configSchema from './configSchema.ts'
import { appendEdit } from './sharedNodePairs.ts'
import { coarseCigar } from './walkLanes.ts'

import type { LaneFeatureOptions } from '../synteny/lanePairs.ts'
import type { PairEdit } from './sharedNodePairs.ts'
import type { Feature } from '@jbrowse/core/util'
import type { SyntenyMate } from '@jbrowse/synteny-core'

// Lanes read from an events file's paths, which hold each haplotype's walk less its
// changes under 1,000 bp, are held here to the ones the walk file beside it gives
const local = (path: string) => ({
  localPath: path,
  locationType: 'LocalPathLocation',
})
const fixture = (name: string) =>
  require.resolve(`../GfaTabixAdapter/test_data/walks8/${name}`)

function slotsFor(name: string, events: string | undefined) {
  const reference = name === 'wide' ? 'R' : 'GRCh38'
  const walks = fixture(`${name}.${reference}.walks.gz`)
  return {
    walksLocation: local(walks),
    walksIndex: local(`${walks}.idx`),
    assemblyNames: ['hg38'],
    assemblyNameToPanSN: { hg38: reference },
    ...(events
      ? {
          eventsLocation: local(fixture(events)),
          eventsIndex: local(`${fixture(events)}.idx`),
        }
      : {}),
  }
}

const eventsOf = (name: string) =>
  `${name}.${name === 'wide' ? 'R' : 'GRCh38'}.walks.gz.events.gz`

const adapterOf = (
  name: string,
  slots: Record<string, unknown> = {},
  events: string | undefined = eventsOf(name),
) => new Adapter(configSchema.create({ ...slotsFor(name, events), ...slots }))

const refNameOf = (name: string) =>
  ({ wide: 'c', tpsab1: 'chr16' })[name] ?? 'chr1'

const read = (
  adapter: Adapter,
  name: string,
  [start, end]: readonly [number, number],
  opts: LaneFeatureOptions = {},
) =>
  firstValueFrom(
    adapter
      .getFeaturesInMultipleRegions(
        [{ refName: refNameOf(name), assemblyName: 'hg38', start, end }],
        { readsLanesAgainstAnchor: true, clipToRegion: true, ...opts },
      )
      .pipe(toArray()),
  )

const mateOf = (f: Feature) => f.get('mate') as SyntenyMate

const placeOf = (f: Feature) =>
  [
    f.get('type'),
    `${f.get('assemblyName')} ${f.get('refName')}:${f.get('start')}-${f.get('end')}`,
    f.get('strand') === -1 ? '-' : '+',
    `${mateOf(f).assemblyName} ${mateOf(f).refName}:${mateOf(f).start}-${mateOf(f).end}`,
    f.get('spansWindow') ? `gap ${f.get('assemblyGapBp')}` : '',
  ].join(' ')

const places = (found: Feature[]) => found.map(placeOf).sort()

const coarse = { lodTier: 'coarse' } as const

describe('lanes read from the paths lie where the walk file puts them', () => {
  test.each([
    ['assemblygap', [0, 20_000]],
    ['assemblygap', [10_000, 20_000]],
    ['assemblygap', [3100, 3900]],
    ['inversion', [0, 55_000]],
    ['inversion', [22_000, 40_000]],
    ['lanepairs', [0, 5500]],
    ['twopart', [0, 5000]],
    ['wide', [0, 60_000]],
    ['wide', [22_000, 60_000]],
  ] as const)('%s over %j', async (name, window) => {
    const [fine, folded] = await Promise.all([
      read(adapterOf(name), name, window),
      read(adapterOf(name), name, window, coarse),
    ])
    // the walk file also lists the gaps on both sides of a piece that runs past
    // the window at both ends, where no other piece is here to be told from it
    const [start, end] = window
    const placed = new Set(
      fine.filter(f => !f.get('spansWindow')).map(f => mateOf(f).assemblyName),
    )
    const drawn = fine.filter(
      f =>
        !f.get('spansWindow') ||
        !placed.has(mateOf(f).assemblyName) ||
        (f.get('start') > start && f.get('start') < end) ||
        (f.get('end') > start && f.get('end') < end),
    )
    expect(drawn.length).toBeGreaterThan(0)
    expect(places(folded)).toEqual(places(drawn))
  })

  test.each([
    ['assemblygap', [1200, 3600]],
    ['assemblygap', [3500, 5500]],
    ['tpsab1', [1_231_000, 1_240_000]],
    ['tpsab1', [1_240_000, 1_250_000]],
    ['wide', [0, 22_000]],
    ['wide', [22_000, 60_000]],
  ] as const)(
    '%s over %j, whose edge a skip crosses, up to the edge',
    async (name, window) => {
      const reference = { laneRibbons: 'reference' }
      const spans = async (opts: LaneFeatureOptions) =>
        (await read(adapterOf(name, reference), name, window, opts))
          .filter(f => !f.get('spansWindow'))
          .map(f => [mateOf(f).assemblyName, f.get('start'), f.get('end')])
          .sort()
      const [fine, folded] = await Promise.all([spans({}), spans(coarse)])
      expect(folded).toEqual(fine)
      expect(fine.length).toBeGreaterThan(0)
    },
  )

  // A skips 500 bp at 40,000, of which the file says only that they are somewhere
  // from 25,000 on
  test('but for where a window cuts a stretch with changes folded away in it, by no more than their bases', async () => {
    const endOf = async (opts: LaneFeatureOptions) => {
      const found = await read(adapterOf('wide'), 'wide', [26_000, 38_000], {
        haplotypes: ['A#1'],
        ...opts,
      })
      return found.map(f => [mateOf(f).start, mateOf(f).end])
    }
    const [[fine], [folded]] = await Promise.all([endOf({}), endOf(coarse)])
    expect(fine).toEqual([20_800, 32_800])
    expect(folded![0]! - fine![0]!).toBeGreaterThan(-500)
    expect(folded![0]! - fine![0]!).toBeLessThanOrEqual(0)
    expect(folded![1]! - fine![1]!).toBeGreaterThan(-500)
    expect(folded![1]! - fine![1]!).toBeLessThanOrEqual(0)
  })
})

test('a record of a path has the changes of 1,000 bp or more in a coarse CIGAR, the bases of the others in its runs, and no identity', async () => {
  const found = await read(adapterOf('wide'), 'wide', [0, 60_000], {
    ...coarse,
    haplotypes: ['A#1'],
    clipToRegion: false,
  })
  expect(
    found.map(f => ({
      place: placeOf(f),
      coarseCigar: f.get('coarseCigar'),
      CIGAR: f.get('CIGAR'),
      identity: f.get('identity'),
      numMatches: f.get('numMatches'),
    })),
  ).toMatchInlineSnapshot(`
    [
      {
        "CIGAR": undefined,
        "coarseCigar": "20000:19800M5000D35000:34500M",
        "identity": undefined,
        "numMatches": undefined,
        "place": "match hg38 c:0-60000 + A#1 a:0-54300 ",
      },
    ]
  `)
})

test('two lanes read from the paths are joined where both are on the reference, a skip they share left out', async () => {
  const lanePairs = [{ queryAssemblyName: 'B#1', targetAssemblyName: 'A#1' }]
  const [fine, folded] = await Promise.all([
    read(adapterOf('wide'), 'wide', [0, 60_000], { lanePairs }),
    read(adapterOf('wide'), 'wide', [0, 60_000], { lanePairs, ...coarse }),
  ])
  expect(places(folded)).toEqual(places(fine))
  expect(folded.length).toBeGreaterThan(0)
})

test('an inversion between two lanes is a record of its own from the paths too', async () => {
  const lanePairs = [
    { queryAssemblyName: 'HG002#1', targetAssemblyName: 'HG002#2' },
  ]
  const [fine, folded] = await Promise.all([
    read(adapterOf('lanepairs'), 'lanepairs', [0, 5500], { lanePairs }),
    read(adapterOf('lanepairs'), 'lanepairs', [0, 5500], {
      lanePairs,
      ...coarse,
    }),
  ])
  expect(folded.map(f => f.get('strand'))).toContain(-1)
  expect(places(folded)).toEqual(places(fine))
})

describe('when the walk file is read and when the paths are', () => {
  const window = [0, 60_000] as const
  // a clipped record has its alignment as ops, and no longer says which it was
  const foldsOf = async (adapter: Adapter, opts: LaneFeatureOptions = {}) => {
    const found = await read(adapter, 'wide', window, {
      clipToRegion: false,
      ...opts,
    })
    return found.map(f => f.get('coarseCigar') !== undefined)
  }

  test('zoomed in the walk file, and past a budget of it the paths', async () => {
    expect(await foldsOf(adapterOf('wide'))).toEqual([false, false, false])
    const over = adapterOf('wide', { walkStepBudget: 1 })
    expect(await foldsOf(over)).toEqual([true, true, true])
    expect(places(await read(over, 'wide', window))).toEqual(
      places(await read(adapterOf('wide'), 'wide', window, coarse)),
    )
  })

  test('past a budget with no events file the notice says to zoom in', async () => {
    const over = adapterOf('wide', { walkStepBudget: 1 }, '')
    await expect(read(over, 'wide', window)).rejects.toThrow(/^Zoom in/)
  })

  test('a track with no paths reads the walk file at any zoom and says it has no coarse tier', async () => {
    const without = adapterOf('wide', {}, '')
    expect(await foldsOf(without, coarse)).toEqual([false, false, false])
    expect((await without.getHeader()).hasCoarseTier).toBe(false)
    expect((await adapterOf('wide').getHeader()).hasCoarseTier).toBe(true)
  })

  test('an events file of another walk file, or one that holds no paths, leaves lanes to the walk file, and the console says why of the first', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const others = adapterOf(
      'wide',
      { walkStepBudget: 1 },
      eventsOf('lanepairs'),
    )
    expect((await others.getHeader()).hasCoarseTier).toBe(false)
    expect(warn).toHaveBeenCalledTimes(1)
    await expect(read(others, 'wide', window)).rejects.toThrow(/^Zoom in/)
    await expect(read(others, 'wide', window, coarse)).rejects.toThrow(
      /^Zoom in/,
    )
    warn.mockClear()
    expect((await adapterOf('events').getHeader()).hasCoarseTier).toBe(false)
    expect(warn).not.toHaveBeenCalled()
    warn.mockRestore()
  })
})

test('paths that fail to load are an error, not a notice to zoom in, and leave zoomed-in lanes as they are', async () => {
  const failing = vi
    .spyOn(WalkFile.prototype, 'getLineRunsForRange')
    .mockRejectedValue(new Error('HTTP 503'))
  const adapter = adapterOf('wide')
  await expect(read(adapter, 'wide', [0, 60_000], coarse)).rejects.toThrow(
    'HTTP 503',
  )
  await expect(
    read(adapterOf('wide', { walkStepBudget: 1 }), 'wide', [0, 60_000]),
  ).rejects.toThrow('HTTP 503')
  expect(await read(adapter, 'wide', [0, 60_000])).toHaveLength(3)
  failing.mockRestore()
})

test('the graph display reads the paths and the events of the track as it does through GfaTabixAdapter', async () => {
  const lanes = adapterOf('wide')
  const graph = new GfaTabixAdapter(
    tabixSchema.create(slotsFor('wide', eventsOf('wide'))),
  )
  const region = {
    refName: 'c',
    assemblyName: 'hg38',
    start: 0,
    end: 60_000,
  }
  const [ofLanes, ofGraph] = await Promise.all(
    [lanes, graph].map(async adapter => ({
      header: await adapter.getLinesHeader(),
      events: await adapter.getWalkEvents(region, { level: 'all' }),
      lines: await adapter.getSubgraphLines(region, { foldBelowBp: 1000 }),
    })),
  )
  expect(ofLanes!.header).toEqual({ floor: 1000 })
  expect(ofLanes!.lines).toBeDefined()
  expect(ofLanes).toEqual(ofGraph)
})

test('a run whose two walks differ in length states both, and one with nothing on a side is an indel', () => {
  const edits: PairEdit[] = []
  appendEdit(edits, '=', 1000)
  appendEdit(edits, '=', 500, 480)
  appendEdit(edits, 'I', 2000)
  appendEdit(edits, '=', 300, 320)
  appendEdit(edits, '=', 200, 180)
  appendEdit(edits, 'D', 1500)
  appendEdit(edits, '=', 7, 0)
  expect(edits).toEqual([
    ['=', 1500, 1480],
    ['I', 2000],
    ['=', 500],
    ['D', 1500],
    ['=', 7, 0],
  ])
  expect(coarseCigar(edits)).toBe('1500:1480M2000I500M1500D7D')
})
