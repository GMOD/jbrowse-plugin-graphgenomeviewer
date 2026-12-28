import { layoutEngine } from '@jbrowse/bandage-core/layoutEngines'
import PluginManager from '@jbrowse/core/PluginManager'
import { isRpcResult } from '@jbrowse/core/util/librpc'

import GetSubgraph from '../GetSubgraph'
import GetWalkLines from '../GetWalkLines'
import Adapter from '../GfaTabixAdapter/GfaTabixAdapter.ts'
import configSchema from '../GfaTabixAdapter/configSchema.ts'
import { ggvSpec } from '../graphSpec/hostSpec'
import stateModelFactory from './viewModel'

import type { SubgraphCutOptions } from '../GetSubgraph'
import type { EngineRequest } from '@jbrowse/bandage-core/pipeline'

const mockRpcCall = vi.fn()
const addWidget = vi.fn()
const mockSession = {
  tracks: [] as Record<string, unknown>[],
  rpcManager: { call: mockRpcCall },
  assemblyManager: {
    has: () => false,
    get: () => undefined,
    assemblyList: [],
  },
  configuration: {},
  widgets: new Map(),
  addWidget,
  showWidget: () => {},
}

vi.mock('@jbrowse/core/util', async importOriginal => ({
  ...(await importOriginal<Record<string, unknown>>()),
  getSession: () => mockSession,
  getRpcSessionId: () => 'test',
}))

const worker: { adapter: Adapter | undefined } = { adapter: undefined }
vi.mock('../adapterImplementing', () => ({
  adapterImplementing: () =>
    Promise.resolve({ adapter: worker.adapter, name: 'GfaTabixAdapter' }),
}))
vi.mock('../adapterImplementing.ts', () => ({
  adapterImplementing: () =>
    Promise.resolve({ adapter: worker.adapter, name: 'GfaTabixAdapter' }),
}))

// the session's assembly has no sequence
vi.mock('../referenceGaps.ts', () => ({ readReferenceGaps: vi.fn() }))

// The 60 kb reference of walkFiles.test.ts: A#1 skips 5 kb at 20,000 and B#1 the
// same, which it has at 40,000 by the list of moved copies, where it adds 3 kb
const WALKS = require
  .resolve('../GfaTabixAdapter/test_data/walks8/wide.R.walks.gz')
  .replace('wide.R.walks.gz', '')
const local = (path: string) => ({
  localPath: `${WALKS}${path}`,
  locationType: 'LocalPathLocation',
})
const slots = {
  type: 'GfaTabixAdapter',
  walksLocation: local('wide.R.walks.gz'),
  walksIndex: local('wide.R.walks.gz.idx'),
  movedCopiesLocation: local('wide.R.moved-copies.v1.bed.gz'),
}
const LINES = { eventsLocation: local('wide.R.walks.gz.events.gz') }
// of a walk file with other lines
const OTHERS = { eventsLocation: local('events.GRCh38.walks.gz.events.gz') }

const region = { refName: 'c', assemblyName: 'R', start: 0, end: 60_000 }

// A view of its own, whose cap on a region is 20 kb, over a track with `own` slots.
// GetSubgraph and GetWalkLines themselves answer it, cloned as postMessage does
function openView({
  own = {},
  threshold = 1000,
  at = region,
  limits = { bp: 20_000 },
}: {
  own?: object
  threshold?: number | 'auto'
  at?: typeof region
  limits?: { bp?: number }
} = {}) {
  const adapter = { ...slots, ...own }
  mockSession.tracks = [
    { type: 'GraphTrack', trackId: 'walks', assemblyNames: ['R'], adapter },
  ]
  worker.adapter = new Adapter(configSchema.create(adapter))
  const pluginManager = new PluginManager([])
  const methods = {
    GetSubgraph: new GetSubgraph(pluginManager),
    GetWalkLines: new GetWalkLines(pluginManager),
  }
  mockRpcCall.mockImplementation(
    async (_sid: unknown, name: string, args: Record<string, unknown>) => {
      if (name === 'GraphComputeLayout') {
        return layoutEngine(args as unknown as EngineRequest)
      }
      const method = methods[name as keyof typeof methods] as
        | { execute: (args: unknown) => Promise<unknown> }
        | undefined
      if (!method) {
        throw new Error(`Unexpected RPC: ${name}`)
      }
      const sent = await method.execute({
        sessionId: 'test',
        adapterConfig: args.adapterConfig,
        region: args.region,
        opts: args.opts,
      })
      return structuredClone(isRpcResult(sent) ? sent.value : sent)
    },
  )
  return stateModelFactory().create({
    type: 'GraphGenomeView',
    loadedTrackId: 'walks',
    loadedRegion: at,
    spec: ggvSpec({
      layout: { mode: 'anchored' },
      transform: [{ type: 'fold', threshold }],
      data: { limits },
    }),
  })
}

const calls = (name: string) =>
  mockRpcCall.mock.calls.filter(([, method]) => method === name)
const asked = () =>
  calls('GetSubgraph').map(
    ([, , args]) => (args as { opts: SubgraphCutOptions }).opts.lines,
  )

beforeEach(() => {
  mockRpcCall.mockReset()
  addWidget.mockReset()
  console.warn = vi.fn()
  console.error = vi.fn()
})

test('a region over the bp cap is drawn from the lines of the events file, with the list of moved copies in its labels', async () => {
  const model = openView({ own: LINES })
  await model.load()
  expect(model.error).toBeUndefined()
  expect(calls('GetWalkLines')).toHaveLength(1)
  expect(asked()).toEqual(['only'])
  expect(model.graph?.threadEvents?.map(event => event.label)).toEqual([
    'skips 5 kb, 2 haplotypes; 1 of them may have it near by',
    'adds 3 kb, 1 haplotype',
  ])
  expect(model.graph?.threadFold?.uncounted).toBe(true)
  // asked for again, only the region is read again
  await model.load()
  expect(calls('GetWalkLines')).toHaveLength(1)
  expect(asked()).toEqual(['only', 'only'])
})

test.each([
  ['names no events file', {}, 0, /^Region too large \(60 kb\)/],
  [
    'has an events file of another walk file',
    OTHERS,
    1,
    /max 20 kb\)\. The events file, .* another walk file/,
  ],
])(
  'a region over the bp cap is refused where the track %s, and nothing is cut',
  async (_, own, questions, message) => {
    const model = openView({ own })
    await model.load()
    expect((model.error as Error).message).toMatch(message)
    expect(calls('GetWalkLines')).toHaveLength(questions)
    expect(asked()).toEqual([])
  },
)

test('a region over the bp cap is refused under a fold smaller than the lines have, and where nothing states a fold', async () => {
  for (const threshold of [500, 'auto'] as const) {
    const model = openView({ own: LINES, threshold })
    await model.load()
    expect((model.error as Error).message).toMatch(/max 20 kb/)
    expect(asked()).toEqual([])
    mockRpcCall.mockReset()
  }
})

test('a region under the cap is read from the walk file, and nothing is asked of the events file', async () => {
  const model = openView({ own: LINES, limits: {} })
  await model.load()
  expect(calls('GetWalkLines')).toHaveLength(0)
  expect(asked()).toEqual(['instead'])
  expect(model.graph?.threadFold?.uncounted).toBeUndefined()
  expect(model.graph?.hiddenSites).toHaveLength(2)
})

test('a region under the cap that holds too much to read from the walk file is drawn from the lines, and refused as before without them', async () => {
  const limits = {}
  const drawn = openView({ own: { ...LINES, walkByteBudget: 10 }, limits })
  await drawn.load()
  expect(drawn.error).toBeUndefined()
  expect(drawn.graph?.threadFold?.uncounted).toBe(true)
  for (const own of [{}, OTHERS]) {
    const refused = openView({ own: { ...own, walkByteBudget: 10 }, limits })
    await refused.load()
    expect(refused.graph).toBeUndefined()
    expect(refused.error).toMatchObject({ name: 'NodeLimitError' })
  }
})

test('the details of a reference node drawn from lines state no depth, which would count the haplotypes drawn through it', async () => {
  const depths = async (limits: { bp?: number }) => {
    addWidget.mockReset()
    const model = openView({ own: LINES, limits })
    await model.load()
    for (const node of model.graph?.nodes ?? []) {
      model.showNodeDetails(node.id)
    }
    return addWidget.mock.calls.map(
      ([, , { featureData }]) =>
        (featureData as { depth?: number; rank?: number }).depth,
    )
  }
  const exact = await depths({})
  expect(exact).toEqual([4, 2, 4, 4, 1])
  const lines = await depths({ bp: 20_000 })
  expect(lines).toEqual([undefined, undefined, undefined, undefined, 1])
})

test('why graph-fold draws no graph of the lines is the error shown, and nothing is cut in its place', async () => {
  const model = openView({ own: LINES })
  const { adapter } = worker
  const read = adapter!.getSubgraphLines.bind(adapter)
  const cut = vi.spyOn(adapter!, 'getSubgraph')
  vi.spyOn(adapter!, 'getSubgraphLines').mockImplementation(
    async (at, opts) => {
      const lines = await read(at, opts)
      return lines && { runs: { ...lines.runs, revisited: 3 } }
    },
  )
  await model.load()
  expect((model.error as Error).message).toMatch(
    /^No graph is drawn here: the reference passes 3 nodes of the graph more than once/,
  )
  expect(model.graph).toBeUndefined()
  expect(cut).not.toHaveBeenCalled()
})
