#!/usr/bin/env node
//
// Opens loci on the hosted HPRC and mouse configs with a candidate dist standing
// in for the published bundle, the walk graph track at its default settings (or
// framed as --frame says) beside the gene track, and fails unless at each the
// track is sized `fit` at its configured default height and frames as it
// should, the ink of no drawn line stops short of an edge a reader sees,
// the scale is no lower than the floor recorded for the locus (one with none
// must lie on the ruler, which gives the scale),
// and (paneFitClauses.mjs, frameClauses.mjs): framed by the whole cut, no
// node the scale counts (bandage-core's countedNodes) runs past the track's
// top or bottom; framed by the view, the reference in view and every counted
// node and link whose stretch of the reference meets it are whole inside the
// pads, at the largest scale the eased frame allows. Each line prints the scale drawn
// beside the one `fixed` draws in the same height, and how many nodes the
// scale leaves out run past an edge.
//
// Usage:
//   node scripts/pane-fit-gate.mjs --dist dist
//   node scripts/pane-fit-gate.mjs --dist dist --only 'LPA|chr18'
//   node scripts/pane-fit-gate.mjs --dist dist --record measured.json
//   node scripts/pane-fit-gate.mjs --dist dist --frame cut
//
import { writeFileSync } from 'node:fs'
import { parseArgs } from 'node:util'

import {
  HPRC_CONFIG,
  gotoHosted,
  launchBrowser,
  waitGraphPainted,
} from './hostedBrowser.mjs'
import { frameProblems, frameStateIn, inkProblems } from './frameClauses.mjs'
import { paneFitProblems } from './paneFitClauses.mjs'
import { candidateServer } from './serveCandidate.mjs'
import { NEWEST_HOST } from './hostReleases.mjs'

const HPRC = {
  config: HPRC_CONFIG,
  assembly: 'hg38',
  genes: 'hg38_ncbiRefSeq_ucsc',
  graph: 'hprc_v2_1_walks',
}
const MOUSE = {
  config: 'https://jbrowse.org/pangenome/mouse-mm39/config.json',
  assembly: 'mm39',
  genes: 'mm39_ncbiRefSeq_ucsc',
  graph: 'mouse_minigraph_segments',
}

// Each floor is nine tenths of the scale bandage-core 31.7.0 draws under
// stress, the track's default engine, at 520 px with oneEnded nodes left out of
// the scale, over the wide cut a force track holds: `cut` framed by the whole cut, `view` framed by the view
const LOCI = [
  {
    name: 'chr7-102451348',
    loc: 'chr7:102,451,348-102,551,348',
    width: 3000,
    floors: { cut: 1.635, view: 1.634 },
  },
  {
    name: 'chr15-23213108',
    loc: 'chr15:23,213,108-23,313,108',
    width: 3000,
    // `view` is nine tenths of what bandage-core 34.3.0 draws, 1.7736, where 34.2.0 drew 2.7690. A scale is px per unit
    // of the layout, and 34.3.0's skips that run past the read no longer stretch the layout, so its units grew: on
    // screen the same reference takes 1.4 times the px
    floors: { cut: 1.72, view: 1.596 },
  },
  {
    name: 'LPA',
    loc: 'chr6:160,525,001-160,665,000',
    width: 1400,
    floors: { cut: 3.731, view: 3.709 },
  },
  {
    name: 'KIR',
    loc: 'chr19:54,720,000-54,860,000',
    width: 1400,
    floors: { cut: 1.548, view: 1.496 },
  },
  {
    name: 'chr18-20851485',
    loc: 'chr18:20,851,485-20,921,479',
    width: 1400,
    floors: { cut: 1.183, view: 0.82 },
  },
  // one strain alone goes on past the cut's reference, with sequence of its own
  {
    name: 'Myo5a',
    loc: 'chr9:75,065,001-75,125,000',
    width: 1400,
    from: MOUSE,
    floors: {},
  },
]

const { values } = parseArgs({
  options: {
    dist: { type: 'string', default: 'dist' },
    only: { type: 'string', default: '' },
    timeout: { type: 'string', default: '300000' },
    record: { type: 'string', default: '' },
    frame: { type: 'string', default: '' },
  },
})
const expectedFrame = values.frame || 'view'

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

const sessionOf = (loc, { assembly, genes, graph }) => ({
  views: [
    {
      type: 'LinearGenomeView',
      assembly,
      loc,
      tracks: [
        {
          trackId: genes,
          type: 'LinearBasicDisplay',
          transcripts: { mode: 'representative' },
          compactness: 'compact',
          height: 60,
        },
        {
          type: 'LinearGraphDisplay',
          trackId: graph,
          data: { haplotypes: [] },
          ...(values.frame ? { frame: values.frame } : {}),
        },
      ],
    },
  ],
})

function graphDisplay() {
  return window.JBrowseSession.views
    .flatMap(view => (view.tracks ?? []).flatMap(track => track.displays))
    .find(display => display.type === 'LinearGraphDisplay')
}

// Each node whose line crosses the pane's top, under the reference strip, or
// its bottom inside the drawing's width, as the nodes the scale counts and
// the others
function measureIn(source) {
  const display = new Function(`return (${source})()`)()
  const held = display.followsWindow ? display.heldLayout : undefined
  const { scaleX, scaleY, translateX, translateY, drawingWidth } = display
  const edges = {
    top: display.referenceStripZonePx,
    bottom: display.canvasHeight,
  }
  // on the ruler, each allele wider on screen than FLAT_WIDE_PX and of more bases
  // than it is wide on the reference, that hangs no FLAT_DEEP_PX clear of it
  const flatLoops = d => {
    const lines = d.layoutResult?.nodePositions ?? {}
    const pxPerBp = Math.abs(d.hostBpFrame?.scale ?? 0)
    return (d.graph?.nodes ?? []).flatMap(n => {
      const line = lines[n.id] ?? []
      if (n.stable?.rank === 0 || line.length === 0) {
        return []
      }
      const low = (f, from) => line.reduce((m, p) => Math.min(m, f(p)), from)
      const wide =
        (-low(p => -p.x, Infinity) - low(p => p.x, Infinity)) * scaleX
      const deep = -low(p => -Math.abs(p.y), Infinity) * scaleY
      // as deep as an arc of its own length to scale, or an arch, stands over
      // that width, up to two lanes
      // between its feet, with the link of 2 px at each
      const longer = (n.length * pxPerBp) / (wide + 4)
      const due = Math.min(
        28,
        wide / 4,
        wide * Math.sqrt((3 / 8) * Math.max(0, longer - 1)),
      )
      return wide > 100 && longer > 1 && deep < due - 1
        ? [
            `${n.id} (${n.length} bp) ${deep.toFixed(0)} px deep over ${wide.toFixed(0)}`,
          ]
        : []
    })
  }
  const crossed = { top: new Set(), bottom: new Set(), other: new Set() }
  for (const [id, points] of Object.entries(
    display.layoutResult?.nodePositions ?? {},
  )) {
    for (let i = 1; i < points.length; i++) {
      const ax = points[i - 1].x * scaleX + translateX
      const ay = points[i - 1].y * scaleY + translateY
      const bx = points[i].x * scaleX + translateX
      const by = points[i].y * scaleY + translateY
      for (const [edge, y] of Object.entries(edges)) {
        const x = ax + ((bx - ax) * (y - ay)) / (by - ay)
        if ((ay - y) * (by - y) < 0 && x >= 0 && x <= drawingWidth) {
          crossed[held?.counted?.has(id) ? edge : 'other'].add(id)
        }
      }
    }
  }
  return {
    framesView: display.framesView,
    trackFit: display.trackFit,
    height: display.height,
    scale: scaleY,
    across: scaleX,
    onRuler: display.rulerFrame !== undefined,
    flat: display.rulerFrame ? flatLoops(display) : [],
    nodes: display.graph?.nodes.length ?? 0,
    counted: held?.counted?.size,
    countedTop: crossed.top.size,
    countedBottom: crossed.bottom.size,
    clipped: crossed.other.size,
    error: display.error ? String(display.error) : undefined,
  }
}

const measure = page => page.evaluate(measureIn, graphDisplay.toString())

async function fixedInSameHeight(page) {
  await page.evaluate(source => {
    const display = new Function(`return (${source})()`)()
    const height = display.height
    display.setHeightMode('fixed')
    display.setHeight(height)
  }, graphDisplay.toString())
  await sleep(2000)
  return page.evaluate(source => {
    const display = new Function(`return (${source})()`)()
    return display.heldScaleY
  }, graphDisplay.toString())
}

const loci = LOCI.filter(({ name }) => new RegExp(values.only).test(name))
const failed = []
const records = {}
for (const { name, loc, width, from = HPRC, floors } of loci) {
  const browser = await launchBrowser({
    pipe: true,
    protocolTimeout: 1_200_000,
    defaultViewport: { width, height: 1500, deviceScaleFactor: 1 },
    args: [
      '--no-sandbox',
      '--enable-unsafe-swiftshader',
      '--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessRespectPreflightResults',
    ],
  })
  try {
    const page = await browser.newPage()
    const served = await candidateServer(values.dist)(page)
    const session = encodeURIComponent(JSON.stringify(sessionOf(loc, from)))
    await gotoHosted(
      page,
      NEWEST_HOST,
      `config=${encodeURIComponent(from.config)}&session=spec-${session}`,
    )
    await sleep(3000)
    await waitGraphPainted(page, Number(values.timeout))
    await page
      .waitForNetworkIdle({ idleTime: 3000, timeout: 180_000 })
      .catch(() => {})
    await sleep(3000)
    await waitGraphPainted(page, Number(values.timeout))
    const m = await measure(page)
    const framed = await page.evaluate(frameStateIn, graphDisplay.toString())
    const inked = await inkProblems(page, graphDisplay.toString(), 'open')
    const fixed = await fixedInSameHeight(page)
    const problems = [
      ...(served.length > 0 ? [] : ['the candidate bundle was never loaded']),
      ...(framed.frame === expectedFrame
        ? []
        : [`the track frames by ${framed.frame}, not ${expectedFrame}`]),
      ...paneFitProblems(m, floors),
      ...frameProblems(framed),
      ...inked.problems,
    ]
    const floor = m.framesView ? floors.view : floors.cut
    records[name] = { measured: m, framed, inked, floor }
    console.log(
      [
        problems.length > 0 ? 'FAIL' : 'ok  ',
        name,
        `${m.trackFit} ${m.height} px, framed by ${framed.frame}`,
        `scale ${m.scale?.toFixed(4)} (floor ${floor ?? 'none'})`,
        `ink stops ${inked.stops}`,
        `fixed ${fixed?.toFixed(4)}`,
        `counted past top ${m.countedTop} bottom ${m.countedBottom}`,
        `uncounted nodes past an edge ${m.clipped}`,
        ...problems,
      ].join('  '),
    )
    if (problems.length > 0) {
      failed.push(name)
    }
  } catch (e) {
    console.log(`FAIL  ${name}  ${String(e).slice(0, 200)}`)
    failed.push(name)
  } finally {
    await browser.close()
  }
}
if (values.record) {
  writeFileSync(values.record, JSON.stringify(records))
}
console.log(
  failed.length > 0
    ? `pane-fit gate: ${failed.length} of ${loci.length} loci fail: ${failed.join(', ')}`
    : `pane-fit gate: all ${loci.length} loci fit`,
)
process.exitCode = failed.length > 0 || loci.length === 0 ? 1 : 0
