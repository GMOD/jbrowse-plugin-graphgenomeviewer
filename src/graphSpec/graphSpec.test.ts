import { getConf } from '@jbrowse/core/configuration'
import { getSnapshot } from '@jbrowse/mobx-state-tree'

import { configSpec } from './configSpec'
import { RETIRED_SPELLINGS } from './retiredSpellings'
import { specWith, withSamples } from './specPath'
import { restoredView } from '../GraphGenomeView/modelTestSupport'
import { configSchemaFactory } from '../LinearGraphDisplay/configSchema'
import {
  SETTLE_MS,
  WIDTH_PX,
  createEnvironment,
  fakeRenderer,
  wait,
} from '../LinearGraphDisplay/displayTestSupport'

import type { RetiredName } from './retiredSpellings'
import type { LinearGraphDisplayModel } from '../LinearGraphDisplay/model'

const FOLD = { type: 'fold', threshold: 'auto' }

const LIFTED: Record<RetiredName, readonly [unknown, unknown]> = {
  layoutMode: ['force', { layout: { mode: 'force' } }],
  layoutEngine: ['stress', { layout: { engine: 'stress' } }],
  layoutQuality: [3, { layout: { quality: 3 } }],
  linearLayout: [true, { layout: { linear: true } }],
  bubbleSpread: ['compress', { layout: { spread: 'compress' } }],
  encoding: [
    {
      color: { value: 'grey' },
      site: {
        thickness: { field: 'reaching' },
        lightness: { field: 'reaching' },
        ticks: { field: 'lengths' },
      },
    },
    {
      nodes: { encoding: { color: { value: '#a0a0a0' } } },
      sites: {
        encoding: {
          strokeWidth: { field: 'reaching' },
          lightness: { field: 'reaching' },
        },
        ticks: { show: true },
      },
    },
  ],
  color: [
    { field: 'rank' },
    {
      nodes: {
        encoding: { color: { field: 'rank', scale: { scheme: 'rank' } } },
      },
    },
  ],
  size: [
    4,
    {
      nodes: { encoding: { strokeWidth: { value: 4 } } },
      links: { encoding: { strokeWidth: { value: 2 } } },
    },
  ],
  connectorThickness: [
    5,
    { links: { encoding: { strokeWidth: { value: 5 } } } },
  ],
  layers: [
    { paths: true, lengths: false, walkRibbons: true, referenceStrip: false },
    {
      paths: { show: true },
      labels: { lengths: { show: false } },
      rows: { ribbons: { show: true } },
      strip: { show: false },
    },
  ],
  lineEnds: ['stop', { ends: { show: false } }],
  drawing: ['bandage', { transform: [] }],
  sites: ['open', { transform: [{ ...FOLD, sites: 'open' }] }],
  openSites: [
    [{ leaves: 1, rejoins: 2 }],
    { transform: [{ ...FOLD, sites: [{ leaves: 1, rejoins: 2 }] }] },
  ],
  tubeMapFold: [1000, { transform: [{ type: 'fold', threshold: 1000 }] }],
  tubeMapRoutes: ['bundled', { tubes: { stat: 'route' } }],
  tubeMapColorBy: [
    'sample',
    { tubes: { encoding: { color: { field: 'sample' } } } },
  ],
  key: ['overlay', { legend: { placement: 'overlay' } }],
  walkLayers: [
    [{ walk: 'HG1', color: { field: 'reference', scheme: 'rainbow' } }],
    {
      walks: [
        {
          name: 'HG1',
          encoding: {
            color: { field: 'position', scale: { scheme: 'rainbow' } },
          },
        },
      ],
    },
  ],
  geneTrackId: ['genes', { genes: { data: { track: 'genes' } } }],
  repeatTrackId: ['repeats', { repeats: { data: { track: 'repeats' } } }],
  repeatKey: ['chr1:1-10', { repeats: { key: 'chr1:1-10' } }],
  referencePath: ['HG1', { data: { reference: 'HG1' } }],
  subgraphHaplotypes: [
    ['HG1', 'HG2'],
    { data: { haplotypes: ['HG1', 'HG2'] } },
  ],
  expandedWalks: [['HG1'], { data: { expand: ['HG1'] } }],
  subgraphContext: [2, { data: { context: 2 } }],
  maxGraphNodes: [5000, { data: { limits: { nodes: 5000 } } }],
  maxRegionBp: [100_000, { data: { limits: { bp: 100_000 } } }],
  paneHeight: [300, { height: 300 }],
  hover: ['everything', { hover: 'everything' }],
  links: ['between', { data: { links: 'between' } }],
  facet: ['walk', { facet: { field: 'walk' } }],
  rows: [
    { kept: 'lifted', order: 'shared' },
    { rows: { kept: ['lifted'], sort: 'shared' } },
  ],
  walks: [[{ walk: 'HG1' }], { walks: [{ name: 'HG1' }] }],
}

test.each(Object.entries(LIFTED))(
  'the retired %s lifts to the spec member the grammar names',
  (name, [stated, lifted]) => {
    expect(RETIRED_SPELLINGS[name as RetiredName](stated)).toEqual(lifted)
  },
)

test('every retired spelling has a case above', () => {
  expect(Object.keys(LIFTED).sort()).toEqual(
    Object.keys(RETIRED_SPELLINGS).sort(),
  )
})

async function displayWith(config: Record<string, unknown>) {
  const { view } = createEnvironment()
  view.zoomTo(60_000 / WIDTH_PX)
  view.scrollTo(1_000_000 / view.bpPerPx)
  view.showTrack('graph', {}, { type: 'LinearGraphDisplay', ...config })
  const display = view.tracks[0]!.displays[0] as LinearGraphDisplayModel
  display.startRenderingBackend(fakeRenderer())
  await wait(SETTLE_MS)
  return display
}

test('a display config written with the old slots reads back as the new spec', async () => {
  const display = await displayWith({
    layoutMode: 'ordered',
    layoutEngine: 'stress',
    encoding: {
      color: { value: 'uniform' },
      site: { thickness: { field: 'haplotypes' } },
    },
    size: 4,
    layers: { bubbles: true, lengths: false },
    lineEnds: 'stop',
    drawing: 'threads',
    key: 'overlay',
    links: 'between',
    walks: [{ walk: 'HG1', color: { value: '#d95f02' } }],
    rows: { order: 'shared', kept: 'lifted' },
  })
  expect(display.hostSpec).toMatchObject({
    layout: { mode: 'ordered', engine: 'stress' },
    nodes: {
      encoding: { color: { value: '#3498db' }, strokeWidth: { value: 4 } },
    },
    sites: { encoding: { strokeWidth: { field: 'haplotypes' } } },
    bubbles: { show: true },
    labels: { lengths: { show: false } },
    ends: { show: false },
    legend: { placement: 'overlay' },
    data: { links: 'between' },

    walks: [{ name: 'HG1', encoding: { color: { value: '#d95f02' } } }],
    rows: { kept: ['lifted'], sort: 'shared' },
  })
  expect(display.specProblems).toEqual([])
})

test('a display config whose old walkLayers slot names a walk reads back in walks', async () => {
  const display = await displayWith({ walkLayers: [{ walk: 'HG1' }] })
  expect(display.hostSpec.walks).toEqual([{ name: 'HG1' }])
})

test('a LinearGraphDisplay session holding old pane props writes them to the config on attach', async () => {
  const display = await displayWith({
    layoutQuality: 3,
    tubeMapFold: 50,
    subgraphHaplotypes: ['HG1'],
  })
  expect(getConf(display, ['layout', 'quality'])).toBe(3)
  expect(getConf(display, 'transform')).toEqual([
    { type: 'fold', threshold: 50 },
  ])
  expect(getConf(display, ['data', 'haplotypes'])).toEqual(['HG1'])
  expect(display.retiredState).toBeUndefined()
})

test('a graph genome view snapshot with the old flat props loads with them lifted into spec', () => {
  const view = restoredView({
    layoutMode: 'ordered',
    layoutQuality: 2,
    color: { value: 'grey' },
    hover: 'off',
    subgraphHaplotypes: ['HG1'],
    spec: { layout: { quality: 4 } },
  })
  expect(getSnapshot(view).spec).toEqual({
    layout: { mode: 'ordered', quality: 4 },
    nodes: { encoding: { color: { value: '#a0a0a0' } } },
    hover: 'off',
    data: { haplotypes: ['HG1'] },
  })
})

test.each([
  [{ layout: { mood: 'ordered' } }, 'mood'],
  [{ layout: { mode: 'sideways' } }, 'sideways'],
])(
  'a graph genome view snapshot whose spec is %j is refused naming %s',
  (spec, named) => {
    expect(() => restoredView({ spec })).toThrow(named)
  },
)

test('withSamples adds the sample table beside a facet or tube colour naming a column, and leaves any other spec as it is', () => {
  const table = { url: 'samples.tsv' }
  expect(
    withSamples({ facet: { field: 'population' } }, 'samples.tsv'),
  ).toEqual({
    facet: { field: 'population' },
    data: { samples: table },
  })
  expect(
    withSamples(
      { tubes: { encoding: { color: { field: 'population' } } } },
      'samples.tsv',
    ),
  ).toMatchObject({ data: { samples: table } })
  const own = {
    facet: { field: 'population' },
    data: { samples: { url: 'a' } },
  }
  expect(withSamples(own, 'samples.tsv')).toBe(own)
  const built = { facet: { field: 'walk' } }
  expect(withSamples(built, 'samples.tsv')).toBe(built)
  const column = { facet: { field: 'population' } }
  expect(withSamples(column, undefined)).toBe(column)
})

test('specWith writes a value at its path, unsets it with undefined and drops what that empties, and refuses what the grammar lacks', () => {
  const spec = specWith({}, ['layout', 'quality'], 3)
  expect(spec).toEqual({ layout: { quality: 3 } })
  expect(specWith(spec, ['layout', 'mode'], 'ordered')).toEqual({
    layout: { quality: 3, mode: 'ordered' },
  })
  expect(specWith(spec, ['layout', 'quality'], undefined)).toEqual({})
  expect(() => specWith(spec, ['layout', 'mode'], 'sideways')).toThrow(
    'sideways',
  )
  expect(
    specWith({}, ['facet', 'field'], 'population', 'samples.tsv'),
  ).toMatchObject({ data: { samples: { url: 'samples.tsv' } } })
})

test('configSpec reads the slots a config states, a facet column beside the sample table, and names a slot the reader refuses', () => {
  const config = configSchemaFactory().create({
    type: 'LinearGraphDisplay',
    displayId: 'spec',
    layout: { mode: 'ordered' },
    facet: { field: 'population' },
  })
  const withTable = configSpec(config, 'samples.tsv')
  expect(withTable.problems).toEqual([])
  expect(withTable.spec).toMatchObject({
    layout: { mode: 'ordered' },
    facet: { field: 'population' },
    data: { samples: { url: 'samples.tsv' } },
  })
  const without = configSpec(config)
  expect(without.spec.layout?.mode).toBe('ordered')
  expect(without.spec.facet).toBeUndefined()
  expect(without.problems.map(problem => problem.path)).toEqual(['facet.field'])
})
