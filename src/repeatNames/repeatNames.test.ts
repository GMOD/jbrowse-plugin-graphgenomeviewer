import { outLineAlignments, repeatName } from '@jbrowse/bandage-core/repeatName'

import { adapterAlignment, adapterAlignments } from './adapterAlignments'
import { siteNameCarriers, siteNameOf } from './repeatNames'
import kir from './test_data/kir-HG00128-2.json'
import ltr5 from './test_data/ltr5-HG00097-1.json'
import mixed from './test_data/mixed-HG00097-1.json'
import sva from './test_data/sva-HG00642-2.json'

import type { AssemblyHubs } from '../assemblyHubs/assemblyHubs'

// Each fixture is a carrier's stretch and the rmsk.bb rows over it as UCSC
// serves them, each row's description beside the feature JBrowse's
// BigBedAdapter makes of it (its featureData run over the cached rows)
interface Fixture {
  path: string
  start: number
  end: number
  rows: { description: string; feature: Record<string, unknown> }[]
}

const features = (fixture: Fixture) => fixture.rows.map(row => row.feature)
const named = (fixture: Fixture) => {
  const alignments = adapterAlignments(features(fixture))
  return alignments && repeatName(alignments, fixture.start, fixture.end)
}

const HUBS: AssemblyHubs = {
  source: 'UCSC GenArk',
  haplotypes: {
    'HG00642#2': {
      assembly: 'GCA_042028155.1',
      repeats:
        'https://hgdownload.soe.ucsc.edu/hubs/GCA/042/028/155/GCA_042028155.1/bbi/GCA_042028155.1_HG00642_mat_hprc_f2.rmsk.bb',
    },
  },
}

describe('the alignments of the features BigBedAdapter reads', () => {
  test.each([
    ['sva', sva],
    ['ltr5', ltr5],
    ['mixed', mixed],
    ['kir', kir],
  ])(
    '%s: are the first .out line of each feature’s description',
    (_, fixture: Fixture) => {
      expect(fixture.rows.length).toBeGreaterThan(0)
      expect(adapterAlignments(features(fixture))).toEqual(
        outLineAlignments(
          fixture.rows.map(row => ({
            description: row.description.split(',')[0] ?? '',
          })),
        ),
      )
    },
  )

  test('are of features that hold more than one line too, whose later lines the adapter drops', () => {
    const multi = sva.rows.filter(row => row.description.includes(','))
    expect(multi.length).toBeGreaterThan(0)
    expect(
      adapterAlignments(multi.map(row => row.feature))?.map(a => a.end),
    ).toEqual([26047757])
  })

  test('are none where any feature lacks a field, holds a field that is no integer, or aligns past its own extent', () => {
    const [feature = {}] = features(sva)
    const without = (field: string) =>
      Object.fromEntries(Object.entries(feature).filter(([k]) => k !== field))
    for (const field of [
      'query_begin',
      'query_end',
      'matching_repeat_name',
      'matching_repeat_class',
      'start',
      'end',
    ]) {
      expect(adapterAlignment(without(field))).toBeUndefined()
      expect(
        adapterAlignments([...features(sva).slice(1), without(field)]),
      ).toBeUndefined()
    }
    expect(
      adapterAlignment({ ...feature, query_begin: '12.5' }),
    ).toBeUndefined()
    expect(adapterAlignment({ ...feature, matching_repeat_name: '' })).toBe(
      undefined,
    )
    expect(
      adapterAlignment({ ...feature, query_begin: String(feature.start) }),
    ).toBeUndefined()
    expect(
      adapterAlignment({ ...feature, query_end: Number(feature.end) + 1 }),
    ).toBeUndefined()
    expect(adapterAlignment(feature)).toBeDefined()
  })
})

describe('a site named from BigBedAdapter’s features', () => {
  test('the lead SVA_F insertion at chr2:25,999,420 reads its chip and hover', () => {
    const name = named(sva)
    const [site] = siteNameCarriers(
      {
        nodes: [
          {
            id: 'n',
            carriers: [
              { path: 'HG00097#1#CM094061.1', start: 0, bp: 2921 },
              { path: sva.path, start: sva.start, bp: sva.end - sva.start },
            ],
          },
        ],
      },
      ['n', 'n'],
      HUBS,
      8,
    )
    expect(site?.carrier).toEqual({
      path: sva.path,
      start: sva.start,
      bp: 2921,
    })
    expect(
      name && site && siteNameOf(site.carrier, name, site.hub.assembly),
    ).toEqual({
      chip: '2.9 kb · SVA_F · HG00642#2',
      lines: [
        'RepeatMasker: SVA_F, Retroposon/SVA',
        'More than half of its 2,921 bp',
        'HG00642#2#CM086618.1:26,051,785-26,054,705',
        'Assembly GCA_042028155.1',
        'Other haplotypes here are not named',
      ],
    })
  })

  test('a plain LTR5_Hs is named, and a stretch of many families and a KIR stretch are not', () => {
    expect(named(ltr5)?.family).toBe('LTR5_Hs')
    expect(named(mixed)).toBeUndefined()
    expect(named(kir)).toBeUndefined()
  })
})
