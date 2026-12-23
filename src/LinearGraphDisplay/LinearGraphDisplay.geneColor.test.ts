import { EXON_COLOR } from '@jbrowse/bandage-core/genes/exonOutline'
import { cssAbgr } from '@jbrowse/bandage-core/grammar/scale'
import { render } from '@testing-library/react'
import { createElement } from 'react'

import GenePins from '../GraphGenomeView/components/GenePins'
import { drawnLegendSections } from '../GraphGenomeView/legendSections'
import { forceGraph, wait } from './displayTestSupport'

const RED = '#d62728'
const GREY = '#9a9a9a'
const PLAIN = { nodes: { encoding: { color: { value: '#c9ced6' } } } }
const BY_PREFIX = {
  field: "jexl:substring(feature.name || '', 0, 3)",
  scale: { domain: ['ins'], range: [RED], unknown: GREY },
  legend: { title: 'Gene name' },
}

async function colored({
  lane = {},
  genes = {},
  nodes = PLAIN,
}: {
  lane?: Record<string, unknown>
  genes?: Record<string, unknown>
  nodes?: Record<string, unknown>
}) {
  const { view, pane } = await forceGraph({
    display: { ...nodes, ...(Object.keys(genes).length > 0 ? { genes } : {}) },
    geneLaneColor: lane,
  })
  await wait(0)
  const inks = () =>
    Object.fromEntries(
      pane.genePins.map(({ gene }) => [
        gene.name,
        pane.geneColors?.inkOf(gene),
      ]),
    )
  const key = () =>
    drawnLegendSections(pane)
      .find(section => section.testid === 'graph-gene-legend')
      ?.rows.map(({ label }) => label)
  const markup = () => {
    const { container, unmount } = render(
      createElement(GenePins, { model: pane }),
    )
    const html = container.innerHTML
    unmount()
    return html
  }
  return { view, pane, inks, key, markup }
}

const ink = (css: string) => cssAbgr(css)

test('a gene track with the stock colour leaves the gold outlines', async () => {
  const { pane, key, markup } = await colored({})
  expect(pane.genePins.map(pin => pin.gene.name)).toEqual(['IS1', 'insB5'])
  expect(pane.geneColors).toBe(undefined)
  expect(markup()).toContain(EXON_COLOR)
  expect(key()).toEqual(['gene'])
})

test("the genes take the gene track's own colour: a constant, a callback, or a field's listed values", async () => {
  const value = await colored({ lane: { value: 'tomato' } })
  expect(value.inks()).toEqual({ IS1: ink('#ff6347'), insB5: ink('#ff6347') })
  expect(value.markup()).not.toContain(EXON_COLOR)

  const callback = await colored({
    lane: { value: `jexl:feature.type=='gene'?'${RED}':'grey'` },
  })
  expect(callback.inks()).toEqual({ IS1: ink('#808080'), insB5: ink(RED) })
  expect(callback.key()).toEqual(['colored as in K12 genes'])

  const field = await colored({ lane: BY_PREFIX })
  expect(field.inks()).toEqual({ IS1: ink(GREY), insB5: ink(RED) })
  expect(field.key()).toEqual(['Gene name', 'ins', 'other'])
})

test('a track whose colours follow the values it has loaded keeps the gold outlines', async () => {
  expect((await colored({ lane: { field: 'type' } })).pane.geneColors).toBe(
    undefined,
  )
  expect(
    (await colored({ lane: { field: 'score', scale: { scheme: 'viridis' } } }))
      .pane.geneColors,
  ).toBe(undefined)
})

test("the graph track's own genes.encoding.color wins over the gene track's", async () => {
  const stated = await colored({
    lane: { value: 'tomato' },
    genes: { encoding: { color: { value: '#1f77b4' } } },
  })
  expect(stated.inks()).toEqual({ IS1: ink('#1f77b4'), insB5: ink('#1f77b4') })

  const byField = await colored({ genes: { encoding: { color: BY_PREFIX } } })
  expect(byField.pane.specProblems).toEqual([])
  expect(byField.inks()).toEqual({ IS1: ink(GREY), insB5: ink(RED) })
  expect(byField.key()).toEqual(['Gene name', 'ins', 'other'])
})

test("a colour picked on the gene track's lane is the graph's while the lane is shown", async () => {
  const { view, inks } = await colored({ lane: { value: RED } })
  view.showTrack('K12_genes')
  const lane = view.tracks.at(-1)!.displays[0]!.configuration as unknown as {
    encoding: { color: { setSlot: (slot: string, value: unknown) => void } }
  }
  lane.encoding.color.setSlot('value', '#1f77b4')
  expect(inks()).toEqual({ IS1: ink('#1f77b4'), insB5: ink('#1f77b4') })
})

test('the genes fill nodes of one colour, and outline nodes whose colours tell something', async () => {
  const lane = { value: RED }
  expect((await colored({ lane })).pane.geneColors?.filled).toBe(true)
  const ramp = { nodes: { encoding: { color: { field: 'position' } } } }
  expect((await colored({ lane, nodes: ramp })).pane.geneColors?.filled).toBe(
    false,
  )
})

test("the SVG export draws the genes in the track's colours", async () => {
  const { pane } = await colored({ lane: BY_PREFIX })
  const svg = pane.figure()
  expect(svg).toContain('stroke="rgba(214,39,40,1)"')
  expect(svg).not.toContain(EXON_COLOR)
})
