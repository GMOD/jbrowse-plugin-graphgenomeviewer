#!/usr/bin/env node
//
// Reshoots the figures in img/ on jbrowse.org's hosted JBrowse, with this
// checkout's dist/ standing in for the published bundle. FIGURES holds every
// one, each `{ session, act?, config?, dir? }`: the session spec, what to do
// before the shot, the config, the HPRC demo's reading HPRC_WALKS unless it
// names another, and the directory the figure lives in, img/ unless it names
// another.
//
// A figure is 1400 px wide unless it names a `width`.
//
// Usage:
//   node scripts/shoot-figures.mjs                 # every figure, into its dir
//   node scripts/shoot-figures.mjs force_mhc --out /tmp/figs
//   node scripts/shoot-figures.mjs --compare /tmp/diffs   # old | new | diff
//   node scripts/shoot-figures.mjs force_kiv2 --svg /tmp/svg   # + Export SVG
//   node scripts/shoot-figures.mjs --legends /tmp/keys   # + each legend at 2x
//
// Every figure is a linear view, the graph as one of its tracks or as a view
// opened under it, so each reads against the genes and annotations at their
// bp. A figure on local data names a config under FIXTURES, which serves
// test_data/ from the same host, and DOCS serves docs/ the same way, so a
// docs config's figures show its tracks before they land. A figure with no
// host to read against names a bandage-figure `spec` instead, which core's CLI
// draws as an SVG.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { parseArgs } from 'node:util'

import {
  HPRC_CONFIG,
  gotoHosted,
  hprcConfigReadingWalks,
  launchBrowser,
  waitGraphPainted,
} from './hostedBrowser.mjs'
import { candidateServer } from './serveCandidate.mjs'
import { NEWEST_HOST } from './hostReleases.mjs'

const FIXTURES = '/__figure_fixtures__/'
const FIXTURES_URL = `https://jbrowse.org${FIXTURES}`
const DOCS = '/__figure_docs__/'
const MAIZE_CONFIG = `https://jbrowse.org${DOCS}maize/config.json`
// The pangenome pages' own config, each haplotype an assembly with its genes
const PANGENOME_CONFIG = 'https://jbrowse.org/pangenome/hprc-grch38/config.json'
const GENES = 'hg38_ncbiRefSeq_ucsc'
const RGFA = 'hprc_minigraph_segments'
const LANES = 'hprc_v2_1_walk_lanes'
const MICB_EXONS = {
  refName: 'chr6',
  assemblyName: 'hg38',
  start: 31505400,
  end: 31507400,
}
const HAPLOTYPES = [
  'HG00097.1',
  'HG00099.1',
  'HG00128.1',
  'HG00133.1',
  'HG01109.1',
  'HG01123.1',
  'HG01960.1',
  'HG02055.1',
]

const sleep = ms => new Promise(r => setTimeout(r, ms))

const KIV2_LOC = 'chr6:160,525,000-160,655,000'
const KIV2_ARRAY_LOC = 'chr6:160,614,798-160,647,758'
// ggbandage's KIV-2 locus with its 30 kb of context either side
const KIV2_FLANKED = {
  refName: 'chr6',
  assemblyName: 'hg38',
  start: 160_586_003,
  end: 160_676_753,
}
const MHC_LOC = 'chr6:32,510,000-32,600,000'
const MICB_LOC = 'chr6:31,505,400-31,507,400'
const GSTM1_LOC = 'chr1:109,670,000-109,705,000'
const C4_LOC = 'chr6:31,978,000-32,045,000'
const GSTT1_LOC = 'chr22:23,985,000-24,020,000'
const CFHR_LOC = 'chr1:196,745,000-196,860,000'
const SAMPLES = HAPLOTYPES.map(h => h.split('.')[0])

const GENE_TRACK = {
  trackId: GENES,
  type: 'LinearBasicDisplay',
  transcripts: { mode: 'representative' },
  compactness: 'compact',
  height: 60,
}
const VNTR_TRACK = {
  trackId: 'hprc_curated_vntrs',
  type: 'LinearBasicDisplay',
  height: 45,
}
const BUBBLE_TRACK = {
  trackId: 'hprc_minigraph_bubbles',
  type: 'LinearBasicDisplay',
  compactness: 'compact',
  height: 70,
}
// The multiple alignment from the gbz graph's Minigraph-Cactus build, whose
// rows carry the walks' own names, so a lane of the walks a figure draws reads
// row for row against the graph. The adapter's samples pick the rows because a
// display's row focus covers the first label with its chip. The KIV-2 figures
// leave it out: across the VNTR it truncates or empties rows, HG02055.1 near
// blank where its walk carries 39 kb more.
const MAF = 'hprc_v2_1_mc_grch38_maf'
function mafLane(samples) {
  return {
    trackId: MAF,
    type: 'LinearMafDisplay',
    coverage: { show: false },
    sessionTrack: {
      type: 'MafTrack',
      trackId: MAF,
      name: 'HPRC release 2 alignment',
      assemblyNames: ['hg38'],
      adapter: {
        type: 'BgzipMafAdapter',
        uri: 'https://s3-us-west-2.amazonaws.com/human-pangenomics/pangenomes/freeze/release2/minigraph-cactus/v2.1/hprc-v2.1-mc-grch38/hprc-v2.1-mc-grch38.full.maf.gz',
        samples,
      },
    },
  }
}
// The callset's phased rows of the cut's haplotypes, first and labelled as the
// graph names its walks, the lane tall enough for them alone and the rest of
// the 464 scrolled below. A row focus would narrow the rows the same way but
// cover the first label with its chip.
function phasedRow(haplotype) {
  const [sample, n] = haplotype.split('.')
  return `${sample} HP${n}`
}
const CALLSET_ROW_PX = 18
const CALLSET_CHIP_PX = 22
function callsetLane(haplotypes, rowPx = CALLSET_ROW_PX) {
  return {
    trackId: 'hprc2_pgbi_grch38',
    type: 'LinearVariantDisplay',
    records: { show: false },
    rows: {
      sort: haplotypes.map(phasedRow),
      labels: Object.fromEntries(haplotypes.map(h => [phasedRow(h), h])),
      step: rowPx,
      axis: { tree: false },
    },
    height: haplotypes.length * rowPx + CALLSET_CHIP_PX,
  }
}
const CALLSET_TRACK = callsetLane(HAPLOTYPES)
const bothHaplotypes = samples => samples.flatMap(s => [`${s}.1`, `${s}.2`])

const progress = { color: { field: 'progress' } }

// haplotypes folded to threads, drawn thick: what a GGV view draws unless its
// spec says otherwise, stated so the spec draws the same in any host
const THREADS = {
  transform: [{ type: 'fold', threshold: 'auto' }],
  nodes: {
    encoding: {
      color: { field: 'position' },
      strokeWidth: {
        field: 'depth',
        scale: { type: 'linear', range: [1, 14] },
      },
    },
  },
}

function graphView(spec, props) {
  return {
    type: 'GraphGenomeView',
    displayName: 'hg38',
    ...props,
    spec: {
      nodes: { encoding: { color: { field: 'position' } } },
      genes: { data: { track: GENES } },
      ...spec,
    },
  }
}

function linearView(loc, tracks, below = [], assembly = 'hg38') {
  return {
    sessionTracks: tracks.flatMap(t => t.sessionTrack ?? []),
    views: [
      {
        type: 'LinearGenomeView',
        assembly,
        loc,
        tracks: tracks.map(({ sessionTrack, ...track }) => track),
      },
      ...below,
    ],
  }
}

// the gene track, any others, then the graph track under them
function trackView(loc, graphDisplay, above = [], below = []) {
  return linearView(
    loc,
    [GENE_TRACK, ...above, { type: 'LinearGraphDisplay', ...graphDisplay }],
    below,
  )
}

const MAIZE_LOC = 'chr8:250,000-445,000'
const MAIZE_ROW_PX = 14
const MAIZE_FOUNDERS = 25
const MAIZE_SV_FILTER =
  "jexl:svType(feature) == 'INS' || svType(feature) == 'DEL'"
const MAIZE_SHARED_ROWS = [
  'HP301',
  'Ky21',
  'Tx303',
  'Oh43',
  'M162W',
  'Mo18W',
  'CML52',
  'NC350',
]
// B73's genes and TEs, then the tracks given
function maizeView(loc, tracks) {
  return linearView(
    loc,
    [
      { trackId: 'b73_genes', type: 'LinearBasicDisplay', height: 50 },
      { trackId: 'b73_te', type: 'LinearBasicDisplay', height: 60 },
      ...tracks,
    ],
    [],
    'B73',
  )
}
// The founders' insertions and deletions, a row each, kept to the rows given
// under the chip that counts them
function maizeVariants(rowPx, kept) {
  return {
    trackId: 'maize_nam_variants',
    type: 'LinearVariantDisplay',
    filter: [MAIZE_SV_FILTER],
    rows: {
      ...(kept ? { kept, sort: kept } : {}),
      step: rowPx,
      axis: { tree: false },
    },
    height: (kept?.length ?? MAIZE_FOUNDERS) * rowPx + (kept ? 20 : 0),
  }
}

const kiv2Force = {
  trackId: RGFA,
  layout: { mode: 'force' },
  nodes: { encoding: { color: { field: 'position' } } },
  data: { limits: { bp: 143000 } },
  height: 400,
  heightMode: 'grow',
}
const kiv2Lanes = {
  trackId: LANES,
  layout: { mode: 'force' },
  nodes: { encoding: { color: { field: 'position' } } },
  data: { haplotypes: HAPLOTYPES },
}
// The closed and open bubble figures show the array's loops, which FMMM spreads
// where the track's default, stress, hangs them under a straight reference
const kiv2Loops = {
  ...kiv2Force,
  layout: { mode: 'force', engine: 'fmmm' },
  bubbles: { show: true },
}
const forceKiv2Track = trackView(KIV2_LOC, kiv2Force, [VNTR_TRACK])

// GSTM1 and its neighbours in a graph view of its own, under the gene track
// the graph reads
function gstm1View(spec) {
  return linearView(
    GSTM1_LOC,
    [GENE_TRACK],
    [
      graphView(
        {
          ...THREADS,
          data: { haplotypes: HAPLOTYPES },
          layout: { mode: 'force' },
          height: 380,
          ...spec,
        },
        {
          loadedTrackId: LANES,
          loadedRegion: {
            refName: 'chr1',
            assemblyName: 'hg38',
            start: 109_670_000,
            end: 109_705_000,
          },
        },
      ),
    ],
  )
}

// Points at the graph track's longest allele through its drawn midpoint, as a
// reader would, so the strip boxes its span between its flanks
async function hoverLongestAllele(page) {
  const target = await page.evaluate(() => {
    const display = window.JBrowseSession.views[0].tracks
      .map(t => t.displays[0])
      .find(d => d.type === 'LinearGraphDisplay')
    const node = display.graph.nodes
      .filter(n => n.stable?.rank > 0)
      .reduce((a, b) => (b.length > a.length ? b : a))
    const points = display.nodePositions[node.id]
    const p = points[Math.floor(points.length / 2)]
    const r = document
      .querySelector(
        '[data-testid="linear-graph-display"] [data-testid="graph-genome-canvas"]',
      )
      .getBoundingClientRect()
    return {
      x: r.x + p.x * display.scaleX + display.translateX,
      y: r.y + p.y * display.scaleY + display.translateY,
    }
  })
  await page.mouse.move(target.x, target.y)
}

// Points at the first allele the graph view draws inside an exon: the box
// whose reference span, between its flanks, lies in one of the gene's exons
// and is shortest
async function hoverExonVariant(page) {
  const target = await page.evaluate(() => {
    const view = window.JBrowseSession.views[1]
    const r = document
      .querySelector(
        `[data-testid="view-container-${view.id}"] [data-testid="graph-genome-canvas"]`,
      )
      .getBoundingClientRect()
    const exons = view.backboneGenes.flatMap(g => g.exons)
    const hits = new Map()
    for (let sx = 0; sx < r.width; sx += 2) {
      for (let sy = 0; sy < r.height; sy += 3) {
        const id = view.tubeMapNodeAt(sx, sy)
        if (id && !hits.has(id)) {
          hits.set(id, { sx, sy, span: view.nodeSpan(id) })
        }
      }
    }
    const inExon = [...hits.values()]
      .filter(
        h =>
          h.span &&
          exons.some(e => h.span.start >= e.start && h.span.end <= e.end),
      )
      .sort(
        (a, b) =>
          a.span.end - a.span.start - (b.span.end - b.span.start) ||
          a.sx - b.sx,
      )
    const hit = inExon[0]
    return hit ? { x: r.x + hit.sx, y: r.y + hit.sy } : undefined
  })
  if (!target) {
    throw new Error('no allele inside an exon to hover')
  }
  await page.mouse.move(target.x, target.y)
}

const cfhrSamples = trackView(
  CFHR_LOC,
  {
    trackId: LANES,
    layout: { mode: 'tubemapref' },
    data: { haplotypes: SAMPLES },
    transform: [{ type: 'fold', threshold: 1000 }, { type: 'merge' }],
    facet: { field: 'sample' },
    height: 900,
  },
  [callsetLane(bothHaplotypes(SAMPLES), 14)],
)

// the first six samples of each superpopulation in the demo's sample table
const POPULATION_SAMPLES = [
  ...['HG02257', 'HG02486', 'HG02615', 'HG03139', 'HG03209', 'NA18879'],
  ...['HG01074', 'HG01081', 'HG01175', 'HG01243', 'HG01361', 'HG01433'],
  ...['HG00408', 'HG00423', 'HG02165', 'NA18943', 'NA18945', 'NA19087'],
  ...['HG00097', 'HG00320', 'HG00323', 'HG01530', 'NA20503', 'NA20752'],
  ...['HG02602', 'HG02698', 'HG03704', 'HG03834', 'HG03942', 'HG04160'],
]

const POPULATION_CALLSET = callsetLane(bothHaplotypes(POPULATION_SAMPLES), 4)

const cfhrPopulations = trackView(
  CFHR_LOC,
  {
    trackId: LANES,
    layout: { mode: 'tubemapref' },
    data: { haplotypes: POPULATION_SAMPLES },
    transform: [{ type: 'fold', threshold: 1000 }, { type: 'merge' }],
    facet: { field: 'superpopulation' },
    height: 1250,
  },
  [POPULATION_CALLSET],
)

const c4Bundled = trackView(
  C4_LOC,
  {
    trackId: LANES,
    layout: { mode: 'tubemapref' },
    data: { haplotypes: POPULATION_SAMPLES },
    transform: [{ type: 'fold', threshold: 1000 }, { type: 'merge' }],
    tubes: { stat: 'route' },
    height: 700,
  },
  [POPULATION_CALLSET],
)

// Points at the box `sample`'s panel draws over `bp` of the linear view, as a
// reader would at a gene above it
function hoverPanelBox(sample, bp) {
  return async page => {
    const target = await page.evaluate(
      (name, at) => {
        const view = window.JBrowseSession.views[0]
        const display = view.tracks
          .map(t => t.displays[0])
          .find(d => d.type === 'LinearGraphDisplay')
        const panel = display.tubeMapPanelViews.find(p =>
          p.label.startsWith(name),
        )
        const r = document
          .querySelector(
            '[data-testid="linear-graph-display"] [data-testid="graph-genome-canvas"]',
          )
          .getBoundingClientRect()
        const sx =
          view.bpToPx({ refName: display.graphRegion.refName, coord: at })
            .offsetPx - view.offsetPx
        for (let sy = panel.top; sy < panel.bottom; sy += 2) {
          if (display.tubeMapNodeAt(sx, sy)) {
            return { x: r.x + sx, y: r.y + sy }
          }
        }
        return undefined
      },
      sample,
      bp,
    )
    if (!target) {
      throw new Error(`no box in ${sample}'s panel at ${bp}`)
    }
    await page.mouse.move(target.x, target.y)
  }
}

// Points at the tube of the route `member` takes, in the column over `bp`, so
// its hover lists every haplotype on that route
function hoverRoute(member, bp) {
  return async page => {
    const target = await page.evaluate(
      (name, at) => {
        const view = window.JBrowseSession.views[0]
        const display = view.tracks
          .map(t => t.displays[0])
          .find(d => d.type === 'LinearGraphDisplay')
        const r = document
          .querySelector(
            '[data-testid="linear-graph-display"] [data-testid="graph-genome-canvas"]',
          )
          .getBoundingClientRect()
        const sx =
          view.bpToPx({ refName: display.graphRegion.refName, coord: at })
            .offsetPx - view.offsetPx
        for (let sy = 0; sy < r.height; sy += 1) {
          const tube = display.tubeAt(sx, sy)
          const path = tube && display.hoverGraph?.paths?.[tube.track]
          if (path?.members?.some(m => m.startsWith(name))) {
            return { x: r.x + sx, y: r.y + sy }
          }
        }
        return undefined
      },
      member,
      bp,
    )
    if (!target) {
      throw new Error(`no tube of ${member}'s route at ${bp}`)
    }
    await page.mouse.move(target.x, target.y)
  }
}

// shaded light to dark along the walk, as syng_c4's spec draws it
function syngThread(name, scheme) {
  return {
    name,
    encoding: { color: { field: 'progress', scale: { scheme } } },
  }
}

const FIGURES = {
  // ggbandage's syng_overlay, from the same GFA: HG01978#2 goes round the ring
  // three times, a thread per copy
  syng_c4: { spec: 'test_data/syng/c4.json' },
  // The README's headline: syng_c4's graph and walks opened under the callset
  // rows of the same two haplotypes. HG01952#1's threads cut across the HERV-K
  // loop where its row shows a 6.4 kb deletion in C4A and in C4B. Narrow
  // enough that GitHub's column keeps the labels legible.
  syng_c4_view: {
    session: linearView(
      'chr6:31,972,047-32,055,647',
      [GENE_TRACK, callsetLane(['HG01978.2', 'HG01952.1'])],
      [
        graphView(
          {
            ...THREADS,
            layout: { mode: 'force' },
            data: { reference: 'grch38#chr6:31972046-32055647' },
            walks: [
              syngThread('grch38#chr6:31972046-32055647', 'grey'),
              syngThread('HG01978#2#JAGYVR010000046.1:2470802-2587140', 'blue'),
              syngThread(
                'HG01952#1#JAHAME010000044.1:28380191-28451052',
                'orange',
              ),
            ],
            height: 340,
          },
          {
            gfaLocation: {
              uri: `${FIXTURES_URL}syng/c4.syng.gfa.gz`,
              locationType: 'UriLocation',
            },
          },
        ),
      ],
    ),
    width: 1000,
  },
  force_kiv2_hover: { session: forceKiv2Track, act: hoverLongestAllele },
  force_kiv2_bubbles: {
    session: trackView(KIV2_LOC, kiv2Loops, [VNTR_TRACK, BUBBLE_TRACK]),
  },
  // six of the eight lack GSTM1; the strip pales HG00133's missing stretch, and
  // the synteny view under it reads HG00133 against GRCh38 from the same graph,
  // its deletion a wedge pinched to a point on HG00133's contig
  force_gstm1_walk: {
    session: trackView(
      GSTM1_LOC,
      {
        trackId: LANES,
        layout: { mode: 'force' },
        nodes: { encoding: { color: { field: 'position' } } },
        data: { haplotypes: HAPLOTYPES },
        walks: [{ name: 'HG00133#1#CM090045.1' }],
        height: 320,
      },
      [mafLane(HAPLOTYPES)],
      [
        {
          type: 'LinearSyntenyView',
          tracks: [LANES],
          collapseEmptyRows: true,
          views: [
            { assembly: 'hg38', loc: GSTM1_LOC, tracks: [GENE_TRACK] },
            {
              assembly: 'HG00133.1',
              loc: 'CM090045.1:109,741,100-109,757,750',
            },
          ],
        },
      ],
    ),
  },
  // three routes through GSTM1: HG01960 through GRCh38's copy, HG00133 past
  // it, and HG03041 round a copy of its own the graph never merged with it
  force_gstm1_three_ways: {
    session: trackView(
      GSTM1_LOC,
      {
        trackId: LANES,
        layout: { mode: 'force' },
        data: { haplotypes: ['HG01960.1', 'HG00133.1', 'HG03041#2'] },
        walks: [
          { name: 'HG01960#1#CM088644.1' },
          { name: 'HG00133#1#CM090045.1' },
          { name: 'HG03041#2#CM088727.1' },
        ],
        facet: { field: 'walk' },
        height: 640,
      },
      [mafLane(['HG01960.1', 'HG00133.1', 'HG03041.2'])],
    ),
  },
  force_kiv2_open: {
    session: trackView(KIV2_LOC, kiv2Loops, [VNTR_TRACK]),
    // opens the largest bubble in the window, the KIV-2 array
    act: page =>
      page.evaluate(() => {
        const display = window.JBrowseSession.views[0].tracks
          .map(t => t.displays[0])
          .find(d => d.type === 'LinearGraphDisplay')
        const [array] = [...display.bubbles].sort(
          (a, b) => b.segmentCount - a.segmentCount,
        )
        display.toggleBubble(array)
      }),
  },
  // each walk takes its own loops through the array: HG01960 skips GRCh38's
  force_kiv2_facet: {
    session: trackView(
      KIV2_ARRAY_LOC,
      {
        ...kiv2Lanes,
        walks: [
          { name: 'GRCh38#0#chr6' },
          { name: 'HG00097#1#JBIRDD010000043.1' },
          { name: 'HG01960#1#JBHIHM010000036.1' },
          { name: 'HG00133#1#CM090050.1' },
        ],
        facet: { field: 'walk', columns: 2 },
        height: 760,
      },
      [VNTR_TRACK],
      [
        {
          type: 'LinearSyntenyView',
          tracks: [LANES],
          collapseEmptyRows: true,
          views: [
            { assembly: 'hg38', loc: KIV2_ARRAY_LOC, tracks: [VNTR_TRACK] },
            {
              assembly: 'HG00133.1',
              loc: 'CM090050.1:162,064,651-162,216,062',
            },
          ],
        },
      ],
    ),
  },
  // one cut of GSTM1 with the session's genes and without: the gold outlines
  // and names are the RefSeq track's exons, placed on the nodes that carry
  // them, and the hover's gene line goes with them
  genes_gstm1: { session: gstm1View({ genes: { data: { track: GENES } } }) },
  genes_gstm1_off: { session: gstm1View({ genes: { show: false } }) },
  // a gene GRCh38 lacks, on the loop of the haplotypes that have it
  genes_gstt1_loop: {
    config: PANGENOME_CONFIG,
    session: trackView(GSTT1_LOC, { trackId: RGFA }),
  },
  // ggbandage's kiv2_overlay: three walks lifted together, each shaded along
  // itself, in a view of the array and 30 kb of flank either side, so the
  // reference runs in straight before the loops. Compressed node lengths keep
  // HG00133's extra copies from dwarfing the rest.
  force_kiv2_overlay: {
    session: linearView(
      'chr6:160,586,004-160,676,753',
      [GENE_TRACK, VNTR_TRACK],
      [
        graphView(
          {
            ...THREADS,
            data: { haplotypes: ['HG00133#2', 'HG00097#1'] },
            layout: { mode: 'force', spread: 'compress' },
            walks: [
              { name: 'GRCh38#0#chr6', encoding: progress },
              { name: 'HG00133#2#CM090065.1', encoding: progress },
              { name: 'HG00097#1#JBIRDD010000043.1', encoding: progress },
            ],
            height: 560,
          },
          { loadedTrackId: LANES, loadedRegion: KIV2_FLANKED },
        ),
      ],
    ),
  },
  walk_rows_kiv2: {
    session: trackView(
      KIV2_ARRAY_LOC,
      {
        ...kiv2Lanes,
        layout: { mode: 'walkrows' },
        repeats: { data: { track: 'hprc_curated_vntrs' } },
        height: 300,
      },
      [VNTR_TRACK],
    ),
    // Reads in full each walk the cut left abridged, where reading every walk
    // in full did not fit, then the Repeat picker lists the arrays the repeat
    // track has over the cut
    act: async page => {
      await page.evaluate(() => {
        const display = window.JBrowseSession.views[0].tracks
          .map(t => t.displays[0])
          .find(d => d.type === 'LinearGraphDisplay')
        display.wantWalks(
          display.walkRowBars.rows
            .filter(row => row.abridgedSteps || row.unloadedBp)
            .map(row => row.name),
        )
      })
      await page.waitForFunction(
        () =>
          !window.JBrowseSession.views[0].tracks
            .map(t => t.displays[0])
            .find(d => d.type === 'LinearGraphDisplay')
            .walkRowBars?.rows.some(row => row.abridgedSteps || row.unloadedBp),
        { timeout: 180_000 },
      )
      await page.waitForFunction(
        () =>
          window.JBrowseSession.views[0].tracks
            .map(t => t.displays[0])
            .find(d => d.type === 'LinearGraphDisplay')?.repeatChoices.length >
          0,
        { timeout: 60_000 },
      )
      await page.evaluate(() => {
        const display = window.JBrowseSession.views[0].tracks
          .map(t => t.displays[0])
          .find(d => d.type === 'LinearGraphDisplay')
        display.setRepeatKey(display.repeatChoices[0].key)
      })
    },
  },
  // a panel per sample, both haplotypes beside the reference: HG01109,
  // HG01123, HG01960 and HG02055 lack CFHR3 and CFHR1 on both, the other four
  // carry them
  tube_map_cfhr_samples: { session: cfhrSamples },
  // the reference's CFHR3-CFHR1 box hovered in HG01960's panel: each title
  // counts its haplotypes through it, 2 of 2 for the carriers and 0 of 2 for
  // the four without
  tube_map_cfhr_samples_hover: {
    session: cfhrSamples,
    act: hoverPanelBox('HG01960', 196_826_000),
  },
  // a panel per superpopulation, six samples each, CFHR1's box hovered in
  // AFR's: each title counts its haplotypes through it
  tube_map_cfhr_populations_hover: {
    session: cfhrPopulations,
    act: hoverPanelBox('AFR', 196_826_000),
  },
  // the RCCX module's 60 haplotypes as a tube per route: 35 take one, skipping
  // C4B's HERV-K, and the thin tubes skip or add a whole module
  tube_map_c4_bundled: { session: c4Bundled },
  // HG00320's and HG03139's route hovered where it skips GRCh38's second
  // module: one C4 gene
  tube_map_c4_bundled_hover: {
    session: c4Bundled,
    act: hoverRoute('HG00320#1', 32_005_000),
  },
  // one map, each route a stack of its superpopulations' strands
  tube_map_c4_routes_by_population: {
    session: trackView(
      C4_LOC,
      {
        trackId: LANES,
        layout: { mode: 'tubemapref' },
        data: { haplotypes: POPULATION_SAMPLES },
        transform: [{ type: 'fold', threshold: 1000 }, { type: 'merge' }],
        tubes: {
          stat: 'route',
          encoding: { color: { field: 'superpopulation' } },
        },
        height: 700,
      },
      [POPULATION_CALLSET],
    ),
  },
  // every haplotype its own tube, ordered route by route and by population
  tube_map_c4_grouped_by_population: {
    session: trackView(
      C4_LOC,
      {
        trackId: LANES,
        layout: { mode: 'tubemapref' },
        data: { haplotypes: POPULATION_SAMPLES },
        transform: [{ type: 'fold', threshold: 1000 }, { type: 'merge' }],
        tubes: {
          sort: 'route',
          encoding: { color: { field: 'superpopulation' } },
        },
        height: 900,
      },
      [POPULATION_CALLSET],
    ),
  },
  tube_map_micb_track: {
    session: trackView(
      MICB_LOC,
      {
        trackId: LANES,
        layout: { mode: 'tubemap' },
        data: { haplotypes: HAPLOTYPES },
        height: 360,
      },
      [mafLane(HAPLOTYPES)],
    ),
  },
  tube_map_micb_ref: {
    session: trackView(
      MICB_LOC,
      {
        trackId: LANES,
        layout: { mode: 'tubemapref' },
        data: { haplotypes: HAPLOTYPES },
        height: 420,
      },
      [mafLane(HAPLOTYPES)],
    ),
  },
  // hovering one of HG00133's genotype cells keeps its tube and greys the rest
  tube_map_micb_row_hover: {
    session: trackView(
      MICB_LOC,
      {
        trackId: LANES,
        layout: { mode: 'tubemapref' },
        data: { haplotypes: HAPLOTYPES },
        height: 420,
      },
      [CALLSET_TRACK],
    ),
    act: hoverCallsetCell('HG00133 HP1'),
  },
  // the cut opened as a view under the linear view it came from; hovering a
  // variant's box in the view bands its bp in the linear view
  tube_map_micb: {
    session: linearView(
      MICB_LOC,
      [GENE_TRACK, CALLSET_TRACK],
      [
        graphView(
          {
            data: { haplotypes: HAPLOTYPES },
            layout: { mode: 'tubemap' },
            transform: [{ type: 'merge' }],
            height: 360,
          },
          { loadedTrackId: LANES, loadedRegion: MICB_EXONS },
        ),
      ],
    ),
    act: hoverExonVariant,
  },
  // HG01071's 47 kb allele comes in between HLA-DRB5 and HLA-DRB6
  // sequenceTubeMap's cactus graph with the NA12879 reads over nodes 240..280,
  // each read's mismatches marked
  tube_map_reads: {
    config: `${FIXTURES_URL}cactus/config.json`,
    session: linearView(
      'ref:23,555-23,615',
      [
        {
          type: 'LinearGraphDisplay',
          trackId: 'cactus_gbz',
          layout: { mode: 'tubemapref' },
          height: 520,
        },
      ],
      [],
      'cactus',
    ),
  },
  force_mhc: {
    session: trackView(
      MHC_LOC,
      {
        trackId: RGFA,
        layout: { mode: 'force' },
        nodes: { encoding: { color: { field: 'position' } } },
        extent: 'view',
        height: 420,
      },
      [mafLane(HAPLOTYPES)],
    ),
    act: hoverLongestAllele,
  },
  // every founder's insertions and deletions at B73's bp above its walk, the
  // window stopping short of the build's 450 kb end, where founder sequence
  // past B73's slice reads as one insertion in nearly every row
  walk_rows_variants: {
    dir: 'docs/maize',
    config: MAIZE_CONFIG,
    session: maizeView(MAIZE_LOC, [
      maizeVariants(MAIZE_ROW_PX),
      {
        trackId: 'maize_nam_clip',
        type: 'LinearGraphDisplay',
        layout: { mode: 'walkrows' },
        height: 560,
      },
    ]),
  },
  // HP301, Ky21 and Tx303 carry one insertion at 421 kb, Oh43 and M162W one
  // at 413 kb, Mo18W and CML52 another there; NC350 carries neither. Each row
  // boxes its founder's own TEs, so the insertions read as opie and fourf
  shared_insertions: {
    dir: 'docs/maize',
    config: MAIZE_CONFIG,
    session: maizeView('chr8:410,000-425,000', [
      maizeVariants(20, MAIZE_SHARED_ROWS),
      {
        trackId: 'maize_nam_clip',
        type: 'LinearGraphDisplay',
        layout: { mode: 'walkrows' },
        rows: { kept: ['B73', ...MAIZE_SHARED_ROWS] },
        genes: { data: { track: 'b73_te' } },
        height: 360,
      },
    ]),
  },
  force_founders: {
    dir: 'docs/maize',
    config: MAIZE_CONFIG,
    session: maizeView(MAIZE_LOC, [
      maizeVariants(MAIZE_ROW_PX),
      {
        trackId: 'maize_nam_clip',
        type: 'LinearGraphDisplay',
        layout: { mode: 'force', engine: 'fmmm' },
        extent: 'view',
        height: 600,
      },
    ]),
  },
}

// The curated VNTR track paints its array goldenrod, the colour exons take
// on the graph
async function recolorAnnotations(page) {
  await page.evaluate(() => {
    for (const view of window.JBrowseSession.views) {
      for (const track of view.tracks ?? []) {
        if (track.configuration.trackId === 'hprc_curated_vntrs') {
          track.displays[0].setColorValue('rgb(110,110,110)')
        }
      }
    }
  })
}

// A lane's rows in the order the graph's walk rows or key list the walks, so
// the two read top to bottom alike: the MAF names a walk's row `HG00097.1`,
// the phased callset `HG00097 HP1`, a callset by sample `HG00097`. A drawing
// with neither keeps the lane's own order. A lane's rows are `drawnRows` on
// JBrowse main and `sources` on the releases before it.
async function orderLaneRowsByKey(page) {
  await page.waitForFunction(
    () =>
      window.JBrowseSession.views[0].tracks
        .map(t => t.displays[0])
        .filter(d =>
          ['LinearMafDisplay', 'LinearVariantDisplay'].includes(d.type),
        )
        .every(d => (d.drawnRows ?? d.sources)?.length > 0),
    { timeout: 180_000 },
  )
  await page.evaluate(() => {
    const displays = window.JBrowseSession.views[0].tracks.map(
      t => t.displays[0],
    )
    const graph = displays.find(d => d.type === 'LinearGraphDisplay')
    const callsetRows = (sample, n) => [`${sample} HP${n}`, sample]
    const spellings = {
      LinearMafDisplay: (sample, n) => [`${sample}.${n}`],
      LinearVariantDisplay: callsetRows,
    }
    for (const lane of displays) {
      const spell = spellings[lane.type]
      if (graph && spell) {
        const rows = new Set((lane.drawnRows ?? lane.sources).map(s => s.name))
        const walks = graph.walkRowBars?.rows ?? graph.pathLegend
        const order = walks.flatMap(({ name }) => {
          const [sample, n] = name.split('#')
          const row = spell(sample, Number(n)).find(r => rows.has(r))
          return row ? [{ name: row }] : []
        })
        if (order.length > 0) {
          lane.setRowOrder(order)
        }
      }
    }
  })
}

// Points at a cell of one haplotype's callset row, so the lane publishes that
// row and the graph lifts its walk. The rows start `rowsTopOffset` down the
// display, under its records band.
function hoverCallsetCell(row) {
  return async page => {
    const lane = await page.evaluate(
      (name, rowPx) => {
        const display = window.JBrowseSession.views[0].tracks
          .map(t => t.displays[0])
          .find(d => d.type === 'LinearVariantDisplay')
        const r = document
          .querySelector('[data-testid="variant-display"]')
          .getBoundingClientRect()
        const index = (display.drawnRows ?? display.sources).findIndex(
          s => s.name === name,
        )
        return {
          x: r.x,
          width: r.width,
          y: r.y + display.rowsTopOffset + (index + 0.5) * rowPx,
        }
      },
      row,
      CALLSET_ROW_PX,
    )
    for (let x = 0; x < lane.width; x += 1) {
      await page.mouse.move(lane.x + x, lane.y)
      const name = await page.evaluate(
        () => window.JBrowseSession.hovered?.hoverFeature?.name,
      )
      if (name === row) {
        return
      }
    }
    throw new Error(`no cell of ${row} to hover`)
  }
}

// The pixels two shots of a figure differ by, and a strip of old, new and the
// differing pixels in red, drawn on a blank page of the browser at hand
async function compareShots(browser, before, after) {
  const page = await browser.newPage()
  try {
    return await page.evaluate(
      async (a, b) => {
        const load = src =>
          new Promise((resolve, reject) => {
            const img = new Image()
            img.onload = () => resolve(img)
            img.onerror = reject
            img.src = `data:image/png;base64,${src}`
          })
        const [old, next] = await Promise.all([load(a), load(b)])
        const pixels = img => {
          const c = new OffscreenCanvas(img.width, img.height)
          const ctx = c.getContext('2d')
          ctx.drawImage(img, 0, 0)
          return ctx.getImageData(0, 0, img.width, img.height)
        }
        const w = Math.max(old.width, next.width)
        const h = Math.max(old.height, next.height)
        const pa = pixels(old)
        const pb = pixels(next)
        const diff = new ImageData(w, h)
        let changed = 0
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const inA = x < old.width && y < old.height
            const inB = x < next.width && y < next.height
            const ia = (y * old.width + x) * 4
            const ib = (y * next.width + x) * 4
            const delta =
              inA && inB
                ? Math.max(
                    Math.abs(pa.data[ia] - pb.data[ib]),
                    Math.abs(pa.data[ia + 1] - pb.data[ib + 1]),
                    Math.abs(pa.data[ia + 2] - pb.data[ib + 2]),
                  )
                : 255
            const o = (y * w + x) * 4
            if (delta > 30) {
              changed++
              diff.data.set([220, 30, 30, 255], o)
            } else {
              const v = inB ? 255 - (255 - pb.data[ib]) / 4 : 255
              diff.data.set([v, v, v, 255], o)
            }
          }
        }
        if (changed === 0) {
          return { changed }
        }
        const strip = new OffscreenCanvas(w * 3 + 20, h)
        const ctx = strip.getContext('2d')
        ctx.fillStyle = '#000'
        ctx.fillRect(0, 0, strip.width, h)
        ctx.drawImage(old, 0, 0)
        ctx.drawImage(next, w + 10, 0)
        ctx.putImageData(diff, 2 * w + 20, 0)
        const blob = await strip.convertToBlob({ type: 'image/png' })
        const bytes = new Uint8Array(await blob.arrayBuffer())
        let binary = ''
        for (const byte of bytes) {
          binary += String.fromCharCode(byte)
        }
        return {
          changed,
          size:
            old.width === next.width && old.height === next.height
              ? undefined
              : `${old.width}x${old.height} -> ${next.width}x${next.height}`,
          strip: btoa(binary),
        }
      },
      before.toString('base64'),
      after.toString('base64'),
    )
  } finally {
    await page.close()
  }
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    out: { type: 'string' },
    dist: { type: 'string', default: 'dist' },
    version: { type: 'string', default: NEWEST_HOST },
    compare: { type: 'string' },
    svg: { type: 'string' },
    legends: { type: 'string' },
  },
})
const unspecified = fs
  .readdirSync('img')
  .map(file => path.parse(file).name)
  .filter(name => !FIGURES[name])
if (positionals.length === 0 && unspecified.length > 0) {
  throw new Error(`img/ holds figures with no spec: ${unspecified.join(', ')}`)
}
const names = positionals.length > 0 ? positionals : Object.keys(FIGURES)
const unknown = names.filter(name => !FIGURES[name])
if (unknown.length > 0) {
  throw new Error(
    `no figure ${unknown.join(', ')}: ${Object.keys(FIGURES).join(', ')}`,
  )
}
const hprcConfig = await hprcConfigReadingWalks()

// The spec's SVG on a white page, at the width core drew it
async function specShot(context, spec) {
  const svg = execFileSync('node_modules/.bin/bandage-figure', [spec], {
    maxBuffer: 1 << 28,
  }).toString()
  const page = await context.newPage()
  await page.setContent(`<body style="margin:0;background:#fff">${svg}</body>`)
  const figure = await page.$('svg')
  return Buffer.from(await figure.screenshot())
}

// Each graph pane's legend box, at twice the screen's scale: a clip's own
// `scale` only enlarges the 1x pixels, so the page itself renders at 2x
async function shootLegends(page, name) {
  await page.setViewport({ ...page.viewport(), deviceScaleFactor: 2 })
  await sleep(1500)
  const boxes = await page.evaluate(() =>
    [
      ...new Set(
        [...document.querySelectorAll('[data-testid^="graph-"]')]
          .filter(el => el.dataset.testid.endsWith('-legend'))
          .map(el => el.parentElement),
      ),
    ].map(el => {
      const r = el.getBoundingClientRect()
      return { x: r.x, y: r.y, width: r.width, height: r.height }
    }),
  )
  fs.mkdirSync(values.legends, { recursive: true })
  for (const [i, clip] of boxes.entries()) {
    fs.writeFileSync(
      path.join(values.legends, `${name}${i ? `-${i}` : ''}.png`),
      await page.screenshot({ clip, captureBeyondViewport: false }),
    )
  }
}

// The linear view and what opened under it, after `act`
async function appShot(context, name) {
  const { session, act, config = HPRC_CONFIG, width = 1400 } = FIGURES[name]
  const page = await context.newPage()
  await page.setViewport({ width, height: 1600 })
  await candidateServer(
    values.dist,
    { [FIXTURES]: 'test_data', [DOCS]: 'docs' },
    hprcConfig,
  )(page)
  await gotoHosted(
    page,
    values.version,
    `config=${encodeURIComponent(config)}&session=spec-${encodeURIComponent(JSON.stringify(session))}`,
  )
  await waitGraphPainted(page, 180_000)
  await recolorAnnotations(page)
  await orderLaneRowsByKey(page)
  if (act) {
    await act(page)
    await sleep(1000)
    await waitGraphPainted(page, 180_000)
  }
  await page
    .waitForNetworkIdle({ idleTime: 1500, timeout: 90_000 })
    .catch(() => {})
  await sleep(2500)
  // a panel that drew nothing is its paper alone, every pixel the first's
  const blankPanels = await page.evaluate(
    () =>
      [...document.querySelectorAll('[data-testid="graph-facet-canvas"]')]
        .map(canvas => {
          const { data } = canvas
            .getContext('2d')
            .getImageData(0, 0, canvas.width, canvas.height)
          return data.some((v, k) => v !== data[k % 4])
        })
        .filter(inked => !inked).length,
  )
  if (blankPanels > 0) {
    throw new Error(`${blankPanels} facet panels drew nothing`)
  }
  const clip = await page.evaluate(() => {
    let x = Infinity
    let y = Infinity
    let right = -Infinity
    let bottom = -Infinity
    for (const el of document.querySelectorAll(
      '[data-testid^="view-container"]',
    )) {
      const r = el.getBoundingClientRect()
      x = Math.min(x, r.x)
      y = Math.min(y, r.y)
      right = Math.max(right, r.right)
      bottom = Math.max(bottom, r.bottom)
    }
    return { x, y, width: right - x, height: bottom - y }
  })
  if (values.svg !== undefined) {
    const svg = await page.evaluate(() =>
      window.JBrowseSession.views[0].exportSvg({ save: false }),
    )
    fs.mkdirSync(values.svg, { recursive: true })
    fs.writeFileSync(path.join(values.svg, `${name}.svg`), svg)
  }
  // captureBeyondViewport resizes the page for the capture, and the pane
  // re-lays out into a blank frame
  const shot = Buffer.from(
    await page.screenshot({ clip, captureBeyondViewport: false }),
  )
  if (values.legends !== undefined) {
    await shootLegends(page, name)
  }
  return shot
}

async function shoot(browser, name) {
  const { spec, dir = 'img' } = FIGURES[name]
  const file = path.join(values.out ?? dir, `${name}.png`)
  const before = fs.existsSync(file) ? fs.readFileSync(file) : undefined
  const context = await browser.createBrowserContext()
  let after
  try {
    after = spec ? await specShot(context, spec) : await appShot(context, name)
  } finally {
    await context.close()
  }
  fs.mkdirSync(path.dirname(file), { recursive: true })
  if (values.compare === undefined || before === undefined) {
    fs.writeFileSync(file, after)
    console.log(`wrote ${file}${before ? '' : ', new'}`)
    return
  }
  const { changed, size, strip } = await compareShots(browser, before, after)
  // an unchanged figure keeps its file, so anti-aliasing noise leaves no diff
  // to commit
  if (changed === 0) {
    console.log(`kept ${file}, unchanged`)
    return
  }
  fs.writeFileSync(file, after)
  fs.mkdirSync(values.compare, { recursive: true })
  fs.writeFileSync(
    path.join(values.compare, `${name}.png`),
    Buffer.from(strip, 'base64'),
  )
  console.log(`wrote ${file}, ${changed} px changed${size ? `, ${size}` : ''}`)
}

const browser = await launchBrowser()
const failed = []
try {
  for (const name of names) {
    try {
      await shoot(browser, name)
    } catch (e) {
      failed.push(name)
      console.log(`FAILED ${name}: ${e instanceof Error ? e.message : e}`)
    }
  }
} finally {
  await browser.close()
}
if (failed.length > 0) {
  process.exitCode = 1
}
