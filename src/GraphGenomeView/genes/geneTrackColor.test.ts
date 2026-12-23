import { geneColors } from '@jbrowse/bandage-core/genes/geneColor'
import { cssAbgr } from '@jbrowse/bandage-core/grammar/scale'
import PluginManager from '@jbrowse/core/PluginManager'
import SimpleFeature from '@jbrowse/core/util/simpleFeature'
import {
  colorConfigSchema,
  colorSnapshotOf,
} from '@jbrowse/display-kit/colorConfigSchema'

import { geneModelsFrom } from './geneFeatures'
import {
  statedGeneColor,
  trackGeneColor,
  withColorValue,
} from './geneTrackColor'

import type { GeneColorSource } from './geneTrackColor'

const { jexl } = new PluginManager([])
const RED = '#d62728'
const GOLDENROD = '#daa520'
const NO_VALUE = '#808080'

type Attributes = Record<string, unknown>
const at = (uniqueId: string, type: string, attributes: Attributes = {}) => ({
  uniqueId,
  type,
  refName: 'chr',
  start: 0,
  end: 100,
  strand: 1,
  ...attributes,
})
const coding = (id: string, attributes: Attributes, cds: Attributes = {}) => ({
  ...at(id, 'mRNA', attributes),
  subfeatures: [
    at(`${id}-utr`, 'five_prime_UTR', { end: 10 }),
    at(`${id}-cds`, 'CDS', { start: 10, ...cds }),
  ],
})
const gene = (
  attributes: Attributes,
  ...subfeatures: ReturnType<typeof at>[]
) =>
  new SimpleFeature({
    ...at('g', 'gene', { name: 'lacZ', ...attributes }),
    subfeatures,
  })

function inkOf(source: GeneColorSource | undefined, features: SimpleFeature[]) {
  const models = withColorValue(geneModelsFrom(features), source)
  expect(models).toHaveLength(1)
  return (
    source &&
    geneColors(
      { genes: { encoding: { color: source.channel } } },
      false,
    )?.inkOf(models[0]!)
  )
}
const mirrored = (color: Attributes, ...features: SimpleFeature[]) =>
  inkOf(
    trackGeneColor(
      colorSnapshotOf(colorConfigSchema.create(color)),
      'genes',
      jexl,
    ),
    features,
  )
const listed = (field: string, ...domain: string[]) => ({
  field,
  scale: { domain, range: [RED, '#1f77b4'] },
})

test("a field is read off the gene's transcripts before the gene", () => {
  expect(
    mirrored(
      listed('transcript_type', 'coding'),
      gene({}, coding('t', { transcript_type: 'coding' })),
    ),
  ).toBe(cssAbgr(RED))
  expect(
    mirrored(listed('type', 'mRNA', 'gene'), gene({}, coding('t', {}))),
  ).toBe(cssAbgr(RED))
  expect(
    mirrored(
      listed('biotype', 'coding'),
      gene({ biotype: 'coding' }, coding('t', {})),
    ),
  ).toBe(cssAbgr(RED))
  expect(
    mirrored(
      listed('group', 'lac'),
      gene({}, coding('t', {}, { group: 'lac' })),
    ),
  ).toBe(undefined)
  expect(mirrored(listed('type', 'gene'), gene({}, at('cds', 'CDS')))).toBe(
    cssAbgr(RED),
  )
})

test("a gene whose transcripts the track gives several colours is gold, and so is one of the track's own dealing", () => {
  const two = gene(
    {},
    coding('a', { transcript_type: 'coding' }),
    coding('b', { transcript_type: 'nmd' }),
  )
  expect(mirrored(listed('transcript_type', 'coding', 'nmd'), two)).toBe(
    undefined,
  )
  expect(
    mirrored(
      listed('biotype', 'coding'),
      gene({ biotype: 'tRNA' }, coding('t', {})),
    ),
  ).toBe(undefined)
})

test('a BED track gives one feature per transcript, and each is read', () => {
  const row = (uniqueId: string, group: string) =>
    new SimpleFeature(at(uniqueId, 'mRNA', { name: 'AMY1C', group }))
  const color = listed('group', 'a', 'b')
  expect(mirrored(color, row('1', 'a'), row('2', 'a'))).toBe(cssAbgr(RED))
  expect(mirrored(color, row('1', 'a'), row('2', 'b'))).toBe(undefined)
})

test("a gene with no value takes the track's own colour for one", () => {
  const plain = gene({}, coding('t', {}))
  const identity = { field: 'mycolor', scale: { type: 'identity' } }
  expect(mirrored(identity, plain)).toBe(cssAbgr(GOLDENROD))
  expect(
    mirrored(identity, gene({}, coding('t', { mycolor: '#00ff00' }))),
  ).toBe(cssAbgr('#00ff00'))
  expect(mirrored({ value: 'jexl:feature.nope' }, plain)).toBe(
    cssAbgr(NO_VALUE),
  )
  expect(mirrored({ value: 'jexl:nofunc(feature)' }, plain)).toBe(
    cssAbgr(NO_VALUE),
  )
})

test('a callback is read off the coding parts, not the gene', () => {
  const byType = `jexl:feature.type=='CDS'?'${RED}':'grey'`
  expect(mirrored({ value: byType }, gene({}, coding('t', {})))).toBe(
    cssAbgr(RED),
  )
  expect(mirrored({ value: byType }, gene({}))).toBe(cssAbgr('#808080'))
  const byGroup = `jexl:feature.group=='a'?'${RED}':'blue'`
  expect(
    mirrored(
      { value: byGroup },
      gene(
        {},
        coding('a', {}, { group: 'a' }),
        coding('b', {}, { group: 'b' }),
      ),
    ),
  ).toBe(undefined)
})

test('a field named gene is the attribute, on the track and on the graph track', () => {
  const lacZ = gene({ gene: 'b0344' }, coding('t', {}))
  const color = {
    field: 'gene',
    scale: { domain: ['b0344'], range: [RED], unknown: '#0000ff' },
  }
  expect(mirrored(color, lacZ)).toBe(cssAbgr(RED))
  expect(inkOf(statedGeneColor(color, jexl), [lacZ])).toBe(cssAbgr(RED))
})

test("a colour the graph states by `gene` reads the name of a gene with no such attribute, and the track's own does not", () => {
  const named = gene({ name: 'IS1' }, coding('t', {}))
  const color = {
    field: 'gene',
    scale: { domain: ['IS1'], range: [RED], invalid: NO_VALUE },
  }
  expect(inkOf(statedGeneColor(color, jexl), [named])).toBe(cssAbgr(RED))
  expect(mirrored(color, named)).toBe(cssAbgr(NO_VALUE))
})

test('an expression names itself in no key, and one that does not compile is named and colours nothing', () => {
  const field = "jexl:feature.biotype + ''"
  const scale = { domain: ['a'], range: [RED] }
  const setting = colorSnapshotOf(colorConfigSchema.create({ field, scale }))
  expect(trackGeneColor(setting, 'genes', jexl)?.channel.legend).toEqual({
    title: 'gene colors',
    invalid: 'no value',
  })
  expect(
    statedGeneColor({ field, scale, legend: { title: 'Biotype' } }, jexl)
      .channel.legend,
  ).toEqual({ title: 'Biotype', invalid: 'no value' })

  const broken = statedGeneColor({ field: 'jexl:feature.(', scale }, jexl)
  expect(broken.problem).toMatch(
    /^genes\.encoding\.color\.field does not compile/,
  )
  expect(inkOf(broken, [gene({})])).toBe(undefined)
})
