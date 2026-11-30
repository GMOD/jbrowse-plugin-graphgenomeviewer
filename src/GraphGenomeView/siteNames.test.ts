import { WALK_CONTEXT, WalkFile } from '@gmod/gfa-tabix'
import { layoutEngine } from '@jbrowse/bandage-core/layoutEngines'

import { mockRpcCall, mockSession } from './modelTestMocks'
import stateModelFactory from './viewModel'
import { siteNameOf } from '../repeatNames/repeatNames'

import type { EngineRequest } from '@jbrowse/bandage-core/pipeline'

vi.mock('@jbrowse/core/util', async () =>
  (await import('./modelTestMocks')).coreUtilMock(),
)

// Twelve 500 bp reference nodes over chr1:0-6000, where HG002#1 leaves after
// node 3 for 4 kb of its own and rejoins before node 9
const walks =
  require.resolve('../GfaTabixAdapter/test_data/walks8/rejoin.GRCh38.walks.gz')
const region = { refName: 'chr1', assemblyName: 'hg38', start: 0, end: 6000 }
const SVA_F = {
  family: 'SVA_F',
  className: 'Retroposon/SVA',
  bp: 3600,
  of: 4000,
}

beforeEach(() => {
  mockSession.assemblyNames = ['hg38']
  mockRpcCall.mockReset()
  mockRpcCall.mockImplementation(
    async (_sid: unknown, method: string, args: EngineRequest) =>
      method === 'GetSubgraph'
        ? {
            runs: await new WalkFile({ walksPath: walks }).getRunsForRange(
              'chr1',
              0,
              6000,
              { context: WALK_CONTEXT, contained: true },
            ),
          }
        : method === 'GraphComputeLayout'
          ? layoutEngine(args)
          : Promise.reject(new Error(`Unexpected RPC: ${method}`)),
  )
})

afterEach(() => {
  mockSession.assemblyNames = []
})

async function drawn() {
  const model = stateModelFactory().create({
    type: 'GraphGenomeView',
    layoutMode: 'auto',
  })
  model.setWidth(1600)
  await model.cutSubgraph({ type: 'GfaTabixAdapter' }, region, {}, 500)
  model.refitView()
  return model
}

test('a fold of runs gives the site its carrier, where its own sequence starts on its contig and how long it is', async () => {
  const model = await drawn()
  const sites = model.graph?.nodes.filter(node => node.site) ?? []
  expect(sites.map(node => node.carriers)).toEqual([
    [{ path: 'HG002#1#chr1', start: expect.any(Number), bp: 4000 }],
  ])
})

test('a named site’s size label tries its chip before its length, the hover gives its lines, and the next cut drops them', async () => {
  const model = await drawn()
  const node = model.graph?.nodes.find(n => n.carriers?.length)
  const carrier = node?.carriers?.[0]
  expect(model.nodeNames).toBeUndefined()
  expect(model.overlayLabels.sizes.map(label => label.text)).toContain('4 kb')
  const named = carrier && siteNameOf(carrier, SVA_F, 'GCA_000002.1')
  model.setSiteNames(new Map(node && named ? [[node.id, named]] : []))
  expect(model.nodeNames?.get(node?.id ?? '')).toBe('4 kb · SVA_F · HG002#1')
  expect(model.overlayLabels.sizes.map(label => label.text)).toContain(
    '4 kb · SVA_F · HG002#1',
  )
  expect(model.siteNameLines(node?.id ?? '')).toEqual([
    'RepeatMasker: SVA_F, Retroposon/SVA',
    'More than half of its 4,000 bp',
    `HG002#1#chr1:${((carrier?.start ?? 0) + 1).toLocaleString('en-US')}-${((carrier?.start ?? 0) + 4000).toLocaleString('en-US')}`,
    'Assembly GCA_000002.1',
    'Other haplotypes here are not named',
  ])
  await model.cutSubgraph({ type: 'GfaTabixAdapter' }, region, {}, 500)
  expect(model.nodeNames).toBeUndefined()
  expect(model.siteNameLines(node?.id ?? '')).toEqual([])
})
