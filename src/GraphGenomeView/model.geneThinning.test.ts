import { layoutLabels } from '@jbrowse/bandage-core/labelLayout'
import { readConfObject } from '@jbrowse/core/configuration'
import { types } from '@jbrowse/mobx-state-tree'

import {
  GENE_NAME_BIN_PX,
  THIN_GENE_NAMES_BP_PER_PX,
  geneHoverLine,
} from './genes/geneNameThinning'
import { mockRpcCall, mockSession } from './modelTestMocks'
import stateModelFactory from './viewModel'

vi.mock('@jbrowse/core/util', async () =>
  (await import('./modelTestMocks')).coreUtilMock(),
)
vi.mock(import('@jbrowse/core/configuration'), async importOriginal =>
  (await import('./modelTestMocks')).configurationMock(await importOriginal()),
)
vi.mock('@jbrowse/core/util/io', async () =>
  (await import('./modelTestMocks')).ioMock(),
)

// GRCh38 walks forty 50 kb nodes over chr7:0-2,000,000, a gene in the middle
// of each, alternately 20 and 30 kb long
const NODES = 40
const NODE_BP = 50_000
const GFA = [
  ...Array.from({ length: NODES }, (_, i) => `S\tr${i}\t*\tLN:i:${NODE_BP}`),
  ...Array.from(
    { length: NODES - 1 },
    (_, i) => `L\tr${i}\t+\tr${i + 1}\t+\t0M`,
  ),
  `W\tGRCh38\t0\tchr7\t0\t${NODES * NODE_BP}\t${Array.from(
    { length: NODES },
    (_, i) => `>r${i}`,
  ).join('')}`,
  '',
].join('\n')
const GENES = Array.from({ length: NODES }, (_, i) => {
  const half = i % 2 === 0 ? 10_000 : 15_000
  const mid = i * NODE_BP + NODE_BP / 2
  return {
    type: 'gene',
    name: `GENE${i}`,
    refName: 'chr7',
    start: mid - half,
    end: mid + half,
    strand: 1,
    subfeatures: [{ type: 'exon', start: mid - 1000, end: mid + 1000 }],
  }
})

const WIDE_BP_PER_PX = 1300

const bySlot = (obj: Record<string, unknown>, key?: unknown) => obj[String(key)]
const adapterOnly = (obj: Record<string, unknown>, key?: unknown) =>
  key === 'adapter' ? obj.adapter : undefined

beforeEach(() => {
  vi.mocked(readConfObject).mockImplementation(bySlot)
  mockSession.assemblyNames = ['hg38']
  mockSession.tracks = [
    { trackId: 'graph', assemblyNames: [], adapter: {} },
    {
      trackId: 'refseq',
      name: 'RefSeq genes',
      assemblyNames: ['hg38'],
      adapter: { type: 'Gff3TabixAdapter', which: 'hg38' },
    },
  ]
  mockRpcCall.mockReset()
  mockRpcCall.mockImplementation((_sid: unknown, method: string) =>
    method === 'GetSubgraph'
      ? Promise.resolve(GFA)
      : method === 'CoreGetFeatures'
        ? Promise.resolve(GENES)
        : Promise.reject(new Error(`Unexpected RPC: ${method}`)),
  )
})

afterEach(() => {
  vi.mocked(readConfObject).mockImplementation(adapterOnly)
  mockSession.tracks = []
  mockSession.assemblyNames = []
})

async function drawn() {
  const model = types.model({ view: stateModelFactory() }).create({
    view: {
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
      loadedTrackId: 'graph',
    },
  }).view
  model.setWidth(1600)
  await model.cutSubgraph(
    {},
    { refName: 'chr7', assemblyName: 'hg38', start: 0, end: NODES * NODE_BP },
  )
  await model.loadOwnGenes()
  // the whole cut across the pane, as a fit draws it
  model.setTransform(1 / WIDE_BP_PER_PX, 0, model.translateY)
  return model
}

// What the label layout places given every gene, as before thinning
const unthinned = (model: Awaited<ReturnType<typeof drawn>>) =>
  layoutLabels(
    new Proxy(model.labelSource, {
      get: (source, key): unknown =>
        key === 'genePins' ? model.genePins : Reflect.get(source, key),
    }),
  )

test("a wide view names at most one gene a bin and its key counts every gene the pane draws, the rest a node's hover counts", async () => {
  const model = await drawn()
  expect(model.drawnBpPerPx).toBeGreaterThanOrEqual(THIN_GENE_NAMES_BP_PER_PX)
  expect(model.genePins).toHaveLength(NODES)
  const before = unthinned(model)
  const after = model.overlayLabels
  const chips = after.genes.map(chip => chip.text)
  const bins = new Set(
    after.genes.map(chip =>
      Math.floor(
        (chip.item.pin.at.x * Math.abs(model.axisScale.scaleX)) /
          GENE_NAME_BIN_PX,
      ),
    ),
  )
  expect(bins.size).toBe(chips.length)
  expect(chips.length).toBeLessThan(before.genes.length)
  // the longer gene of each bin
  for (const chip of after.genes) {
    const { gene } = chip.item.pin
    expect(gene.end - gene.start).toBe(30_000)
  }
  expect(after.genesNamed).toEqual({
    named: chips.length,
    of: before.genesNamed?.of,
    deeper: expect.any(Number),
  })
  expect(before.genesNamed?.of).toBe(NODES)
  expect(model.genesForDeeperZoom).toBeGreaterThan(0)
  // every gene keeps its exon outline
  expect(new Set(model.exonOutlines.map(s => s.key)).size).toBeGreaterThan(
    NODES - 1,
  )
  // a gene with no chip is counted on its node's hover
  const unnamed = model.genePins.find(pin => !chips.includes(pin.gene.name))!
  const [node] = [...unnamed.nodeIds]
  expect(geneHoverLine(model.genePins, node!, model.genesNotNamed)).toBe(
    `${unnamed.gene.name} (1 not named at this zoom)`,
  )
  expect(model.genesNotNamed.size).toBe(NODES - chips.length)
})

test('zoomed in past the wide threshold, every gene the labels find room for is named as before', async () => {
  const model = await drawn()
  model.zoom(4, 800, 100)
  expect(model.drawnBpPerPx).toBeLessThan(THIN_GENE_NAMES_BP_PER_PX)
  expect(model.geneNameThinning.unnamed).toEqual([])
  expect(model.overlayLabels.genes.map(chip => chip.text)).toEqual(
    unthinned(model).genes.map(chip => chip.text),
  )
})
