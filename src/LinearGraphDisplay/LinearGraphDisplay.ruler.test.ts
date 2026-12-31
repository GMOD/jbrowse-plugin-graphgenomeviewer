import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'

import {
  drawnAlongStable,
  isBackbone,
} from '@jbrowse/bandage-core/anchoredNodes'
import { strandSides } from '@jbrowse/bandage-core/util/geometry'
import SimpleFeature from '@jbrowse/core/util/simpleFeature'
import { autorun } from 'mobx'

import { hostWindow } from '../GraphGenomeView/host'
import { foldedRuns } from '../foldedRuns'
import {
  createEnvironment,
  screenXOf,
  fakeRenderer,
  wait,
  REF,
  SETTLE_MS,
} from './displayTestSupport'

import type { LinearGraphDisplayModel } from './model'
import type { WalkRuns } from '@gmod/gfa-tabix'
import type { AnchoredNode } from '@jbrowse/bandage-core/anchoredNodes'

// Four loci of HPRC release 2's graph as the hosted track draws them, each a
// cut of its haplotypes' walks folded at 10 px: a node a stretch of GRCh38 or
// of a haplotype, a link where some walk goes, no walks. They are read as GFA,
// which is clipped to the cut's window, so nothing of theirs runs on past it.
// Myo5a, of the mouse strains' graph, is the walks' runs as its walk file gives
// them, for the worker's own fold: one strain alone goes on past the reference.
// genes.tsv is NCBI RefSeq's genes over the cuts, by contig, start, end, name
// and exons
const FIXTURES = 'test_data/on_ruler'
const LOCI: {
  name: string
  contig: string
  start: number
  end: number
  // the fewest of the reference's node ends, and of feet, the view shows
  marks?: number
  // the fold of a locus kept as its walks' runs
  foldBp?: number
  // a cut written here in place of a file's
  gfa?: string
}[] = [
  { name: 'rhd', contig: 'chr1', start: 25_255_000, end: 25_345_000 },
  { name: 'c4', contig: 'chr6', start: 31_972_000, end: 32_062_000 },
  { name: 'gstm1', contig: 'chr1', start: 109_670_000, end: 109_720_000 },
  { name: 'cyp2d6', contig: 'chr22', start: 42_115_000, end: 42_140_000 },
  {
    name: 'myo5a',
    contig: 'chr9',
    start: 75_065_000,
    end: 75_125_000,
    // two nodes meet in the view, at one insertion
    marks: 2,
    foldBp: 468,
  },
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

// the answer to the locus's cut, on the test session's one contig
function cutOf({ name, contig, foldBp, gfa }: Locus) {
  if (gfa) {
    return gfa
  }
  if (foldBp === undefined) {
    return readFileSync(`${FIXTURES}/${name}.gfa`, 'utf8').replaceAll(
      `SN:Z:${contig}\t`,
      `SN:Z:${REF}\t`,
    )
  }
  const runs = JSON.parse(
    gunzipSync(readFileSync(`${FIXTURES}/${name}.runs.json.gz`))
      .toString()
      .replaceAll(`#${contig}"`, `#${REF}"`),
  ) as WalkRuns
  const fold = foldedRuns(runs, foldBp)
  if ('refusal' in fold) {
    throw new Error(fold.refusal)
  }
  return { fold }
}

// the locus in a track `width` px wide, laid out by the engine it ships with
async function drawnAt(
  locus: Locus,
  width: number,
  watch?: (pane: LinearGraphDisplayModel) => void,
) {
  const genes = genesOf(locus)
  const env = createEnvironment({
    contig: CONTIG_BP,
    gfa: cutOf(locus),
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
  watch?.(pane)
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

// the ends of the reference's nodes, what leaves it and the exons on it, and
// bases between, as a node with an end past the view is off the ruler inside it
function expectOnRuler(drawn: Drawn, atLeast?: number) {
  const exons = exonEnds(drawn).map(({ bp, near }) => ({
    bp,
    x: near(drawn.rulerX(bp)),
  }))
  for (const points of [
    referenceEnds(drawn),
    feet(drawn),
    exons,
    acrossView(drawn),
  ]) {
    expect(worst(points, drawn, atLeast)).toBeLessThan(SLACK_PX)
  }
}

for (const locus of LOCI) {
  for (const width of WIDTHS) {
    test(`${locus.name}, ${width} px wide: the reference, what leaves it and its genes' exons lie under the ruler, and no gene wholly outside the view is named or outlined`, async () => {
      const drawn = await drawnAt(locus, width)
      const { pane, genes, inView } = drawn
      expectOnRuler(drawn, locus.marks)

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
    expectOnRuler(drawn, locus.marks)
  },
  60_000,
)

const locusNamed = (name: string) => LOCI.find(l => l.name === name)!

// GSTM1's window starts inside a skip of 109,661,274-109,674,856
test('a skip with a foot out of the view has a tip at the edge and says all it skips, and neither jumps nor goes out as the view pans', async () => {
  const drawn = await drawnAt(locusNamed('gstm1'), 1440)
  const { pane, view, rulerX } = drawn
  const seen = () => {
    const { sizes, edgeTips = [] } = pane.overlayLabels
    return {
      label: sizes.find(l => l.text === 'skips 13.6 kb'),
      tip: edgeTips.find(t => t.points[1].x < 5)?.points[1],
    }
  }
  const { label, tip } = seen()
  expect(tip).toBeDefined()
  // over the part in view, which ends at the foot
  expect(label!.x).toBeGreaterThan(0)
  expect(label!.x).toBeLessThan(rulerX(109_674_856))
  let before = seen()
  for (let step = 0; step < 90; step++) {
    view.horizontalScroll(step < 45 ? -1 : 1)
    const now = seen()
    for (const [a, b] of [
      [before.label, now.label],
      [before.tip, now.tip],
    ] as const) {
      expect(Math.hypot(b!.x - a!.x, b!.y - a!.y)).toBeLessThan(5)
    }
    before = now
  }
}, 30_000)

test("each gene with an exon in view is named on one of its own, clear of the pane's edges", async () => {
  for (const [name, wanted] of [
    ['cyp2d6', ['NDUFA6-DT', 'CYP2D6', 'CYP2D7']],
    ['c4', ['DXO', 'WHR1', 'C4A', 'C4B', 'CYP21A2', 'TNXB']],
    ['rhd', ['RHD', 'TMEM50A']],
  ] as const) {
    const { pane, genes, rulerX } = await drawnAt(locusNamed(name), 1440)
    const labels = pane.overlayLabels.genes
    const names = labels.map(l => l.item.pin.gene.name)
    expect(names).toEqual(expect.arrayContaining([...wanted]))
    for (const { item, x, w } of labels.filter(l => l.item.pin.onReference)) {
      expect(x - w / 2).toBeGreaterThanOrEqual(6)
      expect(x + w / 2).toBeLessThanOrEqual(1440 - 6)
      const at = pane.toScreen(item.pin.at).x
      const { exons } = genes.find(g => g.name === item.pin.gene.name)!
      expect(
        exons.some(
          e => at > rulerX(e.start) - SLACK_PX && at < rulerX(e.end) + SLACK_PX,
        ),
      ).toBe(true)
    }
  }
}, 60_000)

test("an inversion's name stands over the part of its arrow in view", async () => {
  const { pane, rulerX } = await drawnAt(locusNamed('rhd'), 1440)
  const label = pane.overlayLabels.sizes.find(l =>
    l.text.startsWith('inversion'),
  )!
  // it turns 25,329,028-25,362,422, and the view ends at 25,345,000
  const half = label.text.length * 2.5
  expect(label.x - half).toBeGreaterThan(rulerX(25_329_028))
  expect(label.x + half).toBeLessThan(1440)
}, 30_000)

// An insertion of 1.4 kb in twelve haplotypes, drawn whole as a view this narrow
// is, one of them with 80 bp more in the middle of it and one with 23 less
const INSERTION: Locus = {
  name: 'insertion',
  contig: REF,
  start: 1_000_000,
  end: 1_001_400,
  gfa: [
    ...(
      [
        ['r1', 700, 1_000_000],
        ['r2', 700, 1_000_700],
        ['a', 700],
        ['more', 80],
        ['b', 50],
        ['most', 23],
        ['c', 600],
      ] as [string, number, number?][]
    ).map(
      ([id, bp, start]) =>
        `S\t${id}\t*\tLN:i:${bp}` +
        (start === undefined ? '' : `\tSN:Z:${REF}\tSO:i:${start}\tSR:i:0`),
    ),
    ...[
      'r1 r2',
      'r1 a',
      'a b',
      'a more',
      'more b',
      'b most',
      'most c',
      'b c',
      'c r2',
    ].map(link => {
      const [from, to] = link.split(' ')
      return `L\t${from}\t+\t${to}\t+\t0M`
    }),
    ...[
      '>r1>r2',
      '>r1>a>more>b>most>c>r2',
      '>r1>a>b>c>r2',
      ...Array.from({ length: 10 }, () => '>r1>a>b>most>c>r2'),
    ].map((walk, i) => `W\tHG${i}\t1\tchr\t0\t*\t${walk}`),
  ].join('\n'),
}

test('small variants of an insertion are left out under the size the drawing folds at, by the zoom itself', async () => {
  const { pane, view } = await drawnAt(INSERTION, 1440)
  const hidden = () =>
    (pane.layoutResult?.leftOut ?? [])
      .map(({ bp }) => bp)
      .toSorted((a, b) => a - b)
  const { collapsed } = pane.buildDrawing(undefined, false)!.batch
  expect(pane.contigThickness).toBe(7)
  expect(pane.forceFit(pane.graph!).ruler!.hides!.px).toBe(collapsed!.smallPx)
  expect(hidden()).toEqual([23, 80])
  const { pxPerBp } = pane.rulerFit!
  const laid = pane.layoutResult
  // to 84 bp, and 76, both within the step of the ruler it is laid out at
  view.zoomTo(1 / 1.05)
  await wait(SETTLE_MS)
  expect(pane.layoutResult).toBe(laid)
  view.zoomTo(1 / 1.15)
  await wait(SETTLE_MS)
  expect(pane.rulerFit!.pxPerBp).toBe(pxPerBp)
  expect(hidden()).toEqual([23])
  pane.setShown(['sites', 'small'], true)
  await wait(SETTLE_MS)
  expect(pane.forceFit(pane.graph!).ruler!.hides).toBeUndefined()
  expect(hidden()).toEqual([])
}, 30_000)

// A zoom out and back while the layout for the first is still in flight: what is
// on screen is as the second wants it, and what then lands is not
test('a layout that lands after the zoom has moved on is laid out again as it is now', async () => {
  const { pane, view } = await drawnAt(INSERTION, 1440)
  const hidden = () =>
    (pane.layoutResult?.leftOut ?? [])
      .map(({ bp }) => bp)
      .toSorted((a, b) => a - b)
  expect(hidden()).toEqual([23, 80])
  const { bpPerPx } = view
  view.zoomTo(1 / 1.15)
  void pane.recomputeLayout()
  view.zoomTo(bpPerPx)
  await wait(SETTLE_MS)
  expect(hidden()).toEqual([23, 80])
  expect(view.bpPerPx).toBe(bpPerPx)
}, 30_000)

// Myo5a's cut folds to threads, which are drawn wider than the nodes of no graph.
// A layout asked for again at the height it was made for is the one it was
test('a graph is laid out once as it lands, though its walks set the width nodes are drawn at', async () => {
  const landed: unknown[] = []
  const { pane } = await drawnAt(locusNamed('myo5a'), 1440, made => {
    autorun(() => {
      if (made.layoutResult && landed.at(-1) !== made.layoutResult) {
        landed.push(made.layoutResult)
        made.setHeight(made.height + 40)
      }
    })
  })
  await wait(SETTLE_MS)
  expect(landed).toEqual([pane.layoutResult])
}, 30_000)
