import { parseSamplesTsv } from '@jbrowse/core/util/samplesTsv'

import { columnValueOf, groupsByColumn, metadataColumns } from './sampleColumns'

const TSV = [
  'name\tpopulation\tsuperpopulation',
  'GRCh38\t\t',
  'A\tYRI\tAFR',
  'B\tGBR\tEUR',
  'A\tCEU\tEUR',
  'C#1\tMXL',
  '',
].join('\r\n')

test('a samples TSV keys rows by its first column, the first of a repeat kept', () => {
  const rows = parseSamplesTsv(
    TSV,
    undefined,
    'samples.tsv',
    'the walks',
  ).sources
  expect(rows.map(r => r.name)).toEqual(['GRCh38', 'A', 'B', 'C#1'])
  expect(rows[1]).toEqual({
    name: 'A',
    population: 'YRI',
    superpopulation: 'AFR',
  })
  expect(rows[3]).toEqual({ name: 'C#1', population: 'MXL' })
  expect(metadataColumns(rows)).toEqual(['population', 'superpopulation'])
  expect(metadataColumns(undefined)).toEqual([])
})

describe('grouping', () => {
  const table = parseSamplesTsv(
    TSV,
    undefined,
    'samples.tsv',
    'the walks',
  ).sources
  const walks = [
    { sample: 'B', haplotype: 'B#1' },
    { sample: 'D', haplotype: 'D#1' },
    { sample: 'A', haplotype: 'A#2' },
    { sample: 'C', haplotype: 'C#1' },
    { sample: 'A', haplotype: 'A#1' },
  ]
  const grouped = (field: string, sort?: string[]) => {
    const valueOf = columnValueOf(field, table)
    return groupsByColumn(
      walks,
      walk => valueOf(walk.haplotype, walk.sample),
      { field, sort },
      walk => walk.sample,
    ).map(({ key, title, members }) => [
      key,
      title,
      members.map(walk => walk.haplotype),
    ])
  }

  test('groups sort by value, keep the order their walks came in and count samples, and walks with no value go last', () => {
    expect(grouped('superpopulation')).toEqual([
      ['AFR', 'AFR · 1 sample', ['A#2', 'A#1']],
      ['EUR', 'EUR · 1 sample', ['B#1']],
      ['', 'superpopulation: none · 2 samples', ['D#1', 'C#1']],
    ])
  })

  test('a haplotype row in the table wins over its sample, and a sort leads the order', () => {
    expect(grouped('population', ['MXL']).map(([key]) => key)).toEqual([
      'MXL',
      'GBR',
      'YRI',
      '',
    ])
    expect(grouped('population', ['MXL'])[0]?.[2]).toEqual(['C#1'])
  })
})
