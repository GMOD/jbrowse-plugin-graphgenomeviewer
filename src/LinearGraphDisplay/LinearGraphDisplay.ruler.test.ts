import { readFileSync } from 'node:fs'

import {
  drawnAlongStable,
  isBackbone,
} from '@jbrowse/bandage-core/anchoredNodes'
import { strandSides } from '@jbrowse/bandage-core/util/geometry'
import SimpleFeature from '@jbrowse/core/util/simpleFeature'

import { hostWindow } from '../GraphGenomeView/host'
import {
  createEnvironment,
  screenXOf,
  fakeRenderer,
  wait,
  REF,
  SETTLE_MS,
} from './displayTestSupport'

import type { LinearGraphDisplayModel } from './model'
import type { AnchoredNode } from '@jbrowse/bandage-core/anchoredNodes'

// Four loci of HPRC release 2's graph as the hosted track draws them, each a
// cut of its haplotypes' walks folded at 10 px: a node a stretch of GRCh38 or
// of a haplotype, a link where some walk goes, no walks. genes.tsv is NCBI
// RefSeq's genes over the four cuts, by contig, start, end, name and exons
const FIXTURES = 'test_data/on_ruler'
const LOCI = [
  { name: 'rhd', contig: 'chr1', start: 25_255_000, end: 25_345_000 },
  { name: 'c4', contig: 'chr6', start: 31_972_000, end: 32_062_000 },
  { name: 'gstm1', contig: 'chr1', start: 109_670_000, end: 109_720_000 },
  { name: 'cyp2d6', contig: 'chr22', start: 42_115_000, end: 42_140_000 },
]
type Locus = (typeof LOCI)[number]
const WIDTHS = [1440, 900]
const CONTIG_BP = 250_000_000
// how far from the ruler a point of the reference may be drawn
const SLACK_PX = 3

interface Gene {
  name: string
  start: number
  end: number
  exons: { start: number; end: number }[]
}

function genesOf(locus: Locus) {
  return readFileSync(`${FIXTURES}/genes.tsv`, 'utf8')
    .trim()
    .split('\n')
    .map(line => line.split('\t'))
    .filter(
      ([contig, start]) =>
        contig === locus.contig && Math.abs(Number(start) - locus.start) < 1e6,
    )
    .map(([, start, end, name = '', exons = '']): Gene => ({
      name,
      start: Number(start),
      end: Number(end),
      exons: exons.split(',').map(e => {
        const [from, to] = e.split('-').map(Number)
        return { start: from!, end: to! }
      }),
    }))
}

// the locus in a track `width` px wide, laid out by the engine it ships with,
// on the test session's one contig
async function drawnAt(locus: Locus, width: number) {
  const gfa = readFileSync(`${FIXTURES}/${locus.name}.gfa`, 'utf8').replaceAll(
    `SN:Z:${locus.contig}\t`,
    `SN:Z:${REF}\t`,
  )
  const genes = genesOf(locus)
  const env = createEnvironment({
    contig: CONTIG_BP,
    gfa,
    runsEngine: true,
    geneLaneFilter: [],
    genes: genes.map(
      ({ exons, ...gene }) =>
        new SimpleFeature({
          ...gene,
          uniqueId: gene.name,
          refName: REF,
          type: 'gene',
          subfeatures: exons.map((exon, i) => ({
            ...exon,
            uniqueId: `${gene.name}-${i}`,
            refName: REF,
            type: 'exon',
          })),
        }),
    ),
  })
  const { view } = env
  view.setWidth(width)
  view.zoomTo((locus.end - locus.start) / width)
  view.scrollTo(locus.start / view.bpPerPx)
  view.showTrack('graph-bare')
  const pane = view.tracks[0]!.displays[0] as LinearGraphDisplayModel
  pane.startRenderingBackend(fakeRenderer())
  await wait(SETTLE_MS)
  pane.setLegendSize({ width: 600, height: 80 })
  await wait(0)
  const rulerX = (bp: number) =>
    (view.displayedRegions[0]!.reversed ? CONTIG_BP - bp : bp) / view.bpPerPx -
    view.offsetPx
  const inView = (px: number) => px >= 0 && px <= width
  return { ...env, pane, genes, rulerX, inView }
}
type Drawn = Awaited<ReturnType<typeof drawnAt>>

const spanOf = (node: AnchoredNode) => ({
  start: node.stable.start,
  end: node.stable.start + node.length,
})

// every reference node's two ends, as the bp and the point they are drawn at
function referenceEnds({ pane }: Drawn) {
  return pane.graph!.nodes.filter(isBackbone).flatMap(node => {
    const line = pane.nodePositions![node.id]!
    const { start, end } = spanOf(node)
    const [a, b] = drawnAlongStable(node) ? [start, end] : [end, start]
    return [
      { bp: a, x: pane.toScreen(line[0]!).x },
      { bp: b, x: pane.toScreen(line.at(-1)!).x },
    ]
  })
}

// bases a tenth of the view apart, where the reference draws them
function acrossView({ pane, view }: Drawn) {
  const { start, end } = hostWindow(view)!
  return Array.from({ length: 9 }, (_, i) => {
    const bp = start + ((end - start) * (i + 1)) / 10
    return { bp, x: screenXOf(pane, bp)! }
  })
}

// where each link that leaves the reference is drawn leaving it: a skip's and
// an inversion's two feet, and a loop's
function feet({ pane }: Drawn) {
  const { graph, nodeById } = pane
  const { batch } = pane.buildDrawing(undefined, false)!
  return graph!.edges.flatMap((edge, i) => {
    const run = batch.edgeCurveRuns.get(i)
    const curves = run
      ? batch.edgeCurves
          .slice(run.start, run.start + run.count)
          .flatMap(stroke => stroke.curves)
      : []
    const first = curves[0]
    const last = curves.at(-1)
    const sides = strandSides(edge)
    const footOf = (id: string, side: 'start' | 'end', x: number) => {
      const node = nodeById!.get(id)!
      const span = isBackbone(node) && spanOf(node)
      return span
        ? [
            {
              edge: `${edge.from} ${edge.to}`,
              bp:
                (side === 'end') === drawnAlongStable(node)
                  ? span.end
                  : span.start,
              x: pane.toScreen({ x, y: 0 }).x,
            },
          ]
        : []
    }
    return first && last
      ? [
          ...footOf(edge.from, sides.from, first.x0),
          ...footOf(edge.to, sides.to, last.x1),
        ]
      : []
  })
}

const worst = (
  points: { bp: number; x: number }[],
  drawn: Drawn,
  atLeast = 4,
) => {
  const shown = points.filter(p => drawn.inView(drawn.rulerX(p.bp)))
  expect(shown.length).toBeGreaterThanOrEqual(atLeast)
  return shown.reduce(
    (most, p) => Math.max(most, Math.abs(p.x - drawn.rulerX(p.bp))),
    0,
  )
}

// each exon's outline ends, against the exon's own bp
function exonEnds({ pane, genes }: Drawn) {
  const exonsOf = new Map(genes.map(g => [g.name, g.exons]))
  return pane.genePins
    .filter(pin => pin.onReference)
    .flatMap(pin => {
      const drawnEnds = pin.exonsByNode.flatMap(({ stretches }) =>
        stretches.flatMap(line => [
          pane.toScreen(line[0]!).x,
          pane.toScreen(line.at(-1)!).x,
        ]),
      )
      return exonsOf.get(pin.gene.name)!.flatMap(({ start, end }) =>
        [start, end].map(bp => ({
          bp,
          near: (x: number) =>
            drawnEnds.reduce(
              (best, at) => (Math.abs(at - x) < Math.abs(best - x) ? at : best),
              Infinity,
            ),
        })),
      )
    })
}

// the ends of the reference's nodes, what leaves it and the exons on it
function expectOnRuler(drawn: Drawn, atLeast?: number) {
  const exons = exonEnds(drawn).map(({ bp, near }) => ({
    bp,
    x: near(drawn.rulerX(bp)),
  }))
  for (const points of [referenceEnds(drawn), feet(drawn), exons]) {
    expect(worst(points, drawn, atLeast)).toBeLessThan(SLACK_PX)
  }
}

for (const locus of LOCI) {
  for (const width of WIDTHS) {
    test(`${locus.name}, ${width} px wide: the reference, what leaves it and its genes' exons lie under the ruler, and no gene wholly outside the view is named or outlined`, async () => {
      const drawn = await drawnAt(locus, width)
      const { pane, genes, inView } = drawn
      expectOnRuler(drawn)

      const meetsView = (name: string) => {
        const gene = genes.find(g => g.name === name)!
        return gene.end > locus.start && gene.start < locus.end
      }
      const outlined = pane.exonOutlines
        .filter(({ onReference, stretches }) =>
          onReference
            ? stretches.flat().some(p => inView(pane.toScreen(p).x))
            : false,
        )
        .map(({ gene }) => gene.name)
      expect(outlined.length).toBeGreaterThan(0)
      expect(outlined.filter(name => !meetsView(name))).toEqual([])
      const named = pane.overlayLabels.genes.map(
        label => label.item.pin.gene.name,
      )
      expect(named.length).toBeGreaterThan(0)
      expect(named.filter(name => !meetsView(name))).toEqual([])
    }, 30_000)
  }
}

test.each(LOCI.flatMap(locus => WIDTHS.map(width => ({ locus, width }))))(
  '$locus.name, $width px wide: a pan and a zoom leave every bp under the ruler at each step, before and after a new cut lands, and so does a view flipped',
  async ({ locus, width }) => {
    const drawn = await drawnAt(locus, width)
    const { view, pane, cuts } = drawn
    const onRuler = () => {
      expect(worst(acrossView(drawn), drawn)).toBeLessThan(SLACK_PX)
    }
    const heights: number[] = []
    for (let step = 0; step < 40; step++) {
      view.horizontalScroll(width / 72)
      onRuler()
      heights.push(pane.translateY)
    }
    // the reference slides up or down no faster than it is panned
    for (const [i, y] of heights.entries()) {
      expect(Math.abs(y - (heights[i - 1] ?? y))).toBeLessThan(20)
    }
    // half the view on, it may show few of them
    expectOnRuler(drawn, 0)
    view.horizontalScroll((-40 * width) / 72)
    const cut = cuts.length
    for (const factor of [1.1, 1.3, 1.3, 1.3, 1 / 2, 1 / 1.3, 1 / 1.3]) {
      view.zoomTo(view.bpPerPx / factor, width / 2)
      onRuler()
      await wait(SETTLE_MS)
      onRuler()
      expectOnRuler(drawn, 0)
    }
    expect(cuts.length).toBeGreaterThan(cut)
    view.horizontallyFlip()
    view.centerAt((locus.start + locus.end) / 2, REF, 0)
    await wait(SETTLE_MS)
    expect(pane.hostReversed).toBe(true)
    onRuler()
    expectOnRuler(drawn)
  },
  60_000,
)
