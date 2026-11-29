#!/usr/bin/env node
//
// Opens loci on the hosted HPRC config with a candidate dist standing in for
// the published bundle, the walk graph track at its default settings beside
// the gene track, and fails unless at each the track is sized `fit` at its
// configured default height, no node the scale counts (bandage-core's
// countedNodes) runs past the track's top or bottom, every other node that
// does carries an edge mark where it crosses, and the scale is no lower than
// the floor recorded for the locus. Each line prints the scale drawn beside
// the one `fixed` draws in the same height.
//
// Usage:
//   node scripts/pane-fit-gate.mjs --dist dist
//   node scripts/pane-fit-gate.mjs --dist dist --only 'LPA|chr18'
//
import { parseArgs } from 'node:util'

import {
  HPRC_CONFIG,
  gotoHosted,
  launchBrowser,
  waitGraphPainted,
} from './hostedBrowser.mjs'
import { candidateServer } from './serveCandidate.mjs'

// `floor` is nine tenths of the scale the first green run drew, at 520 px
// with oneEnded nodes left out of the scale
const LOCI = [
  {
    name: 'chr7-102451348',
    loc: 'chr7:102,451,348-102,551,348',
    width: 3000,
    floor: 1.145,
  },
  {
    name: 'chr15-23213108',
    loc: 'chr15:23,213,108-23,313,108',
    width: 3000,
    floor: 2.377,
  },
  {
    name: 'LPA',
    loc: 'chr6:160,525,001-160,665,000',
    width: 1400,
    floor: 1.665,
  },
  {
    name: 'KIR',
    loc: 'chr19:54,720,000-54,860,000',
    width: 1400,
    floor: 0.904,
  },
  {
    name: 'chr18-20851485',
    loc: 'chr18:20,851,485-20,921,479',
    width: 1400,
    floor: 1.44,
  },
]

const DEFAULT_TRACK_HEIGHT = 520
const EDGE_RUN_GAP_PX = 16

const { values } = parseArgs({
  options: {
    dist: { type: 'string', default: 'dist' },
    only: { type: 'string', default: '' },
    timeout: { type: 'string', default: '300000' },
  },
})

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

const sessionOf = loc => ({
  views: [
    {
      type: 'LinearGenomeView',
      assembly: 'hg38',
      loc,
      tracks: [
        {
          trackId: 'hg38_ncbiRefSeq_ucsc',
          type: 'LinearBasicDisplay',
          geneGlyphMode: 'longestCoding',
          displayMode: 'compact',
          height: 60,
        },
        {
          type: 'LinearGraphDisplay',
          trackId: 'hprc_v2_1_walks',
          subgraphHaplotypes: [],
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

// Every crossing of the top or bottom edge by a node the scale does not
// count, as [edge, x], and the edge marks drawn
function measureIn(source, gapPx) {
  const display = new Function(`return (${source})()`)()
  const held = display.followsWindow ? display.heldLayout : undefined
  const counted = display.followsWindow ? display.countedEdgeMarks : undefined
  const marks = display.followsWindow ? display.edgeMarks : undefined
  const { scale, translateX, translateY, drawingWidth } = display
  const top = display.referenceStripZonePx
  const bottom = display.canvasHeight
  const crossings = []
  for (const [id, points] of Object.entries(
    display.layoutResult?.nodePositions ?? {},
  )) {
    if (held?.counted && !held.counted.has(id)) {
      for (let i = 1; i < points.length; i++) {
        const ax = points[i - 1].x * scale + translateX
        const ay = points[i - 1].y * scale + translateY
        const bx = points[i].x * scale + translateX
        const by = points[i].y * scale + translateY
        for (const [edge, y] of [
          ['top', top],
          ['bottom', bottom],
        ]) {
          if ((ay - y) * (by - y) < 0) {
            const x = ax + ((bx - ax) * (y - ay)) / (by - ay)
            if (x >= 0 && x <= drawingWidth) {
              crossings.push({ id, edge, x })
            }
          }
        }
      }
    }
  }
  const unmarked = crossings.filter(
    ({ edge, x }) =>
      !marks?.[edge].some(run => x >= run.x0 - gapPx && x <= run.x1 + gapPx),
  )
  return {
    trackFit: display.trackFit,
    height: display.height,
    scale,
    nodes: display.graph?.nodes.length ?? 0,
    countedTop: counted ? counted.top.length : undefined,
    countedBottom: counted ? counted.bottom.length : undefined,
    clipped: new Set(crossings.map(c => c.id)).size,
    unmarked: unmarked.length,
    marks: marks ? marks.top.length + marks.bottom.length : undefined,
    error: display.error ? String(display.error) : undefined,
  }
}

const measure = page =>
  page.evaluate(measureIn, graphDisplay.toString(), EDGE_RUN_GAP_PX)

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
    return display.heldScale
  }, graphDisplay.toString())
}

function problemsOf(m, floor) {
  return [
    ...(m.error ? [`error: ${m.error}`] : []),
    ...(m.nodes === 0 ? ['nothing drawn'] : []),
    ...(m.trackFit === 'fit' ? [] : [`sized ${m.trackFit}, not fit`]),
    ...(m.height === DEFAULT_TRACK_HEIGHT
      ? []
      : [`${m.height} px tall, not ${DEFAULT_TRACK_HEIGHT}`]),
    ...(m.countedTop === undefined ? ['no counted edge marks'] : []),
    ...(m.countedTop > 0 ? [`counted nodes run past the top`] : []),
    ...(m.countedBottom > 0 ? [`counted nodes run past the bottom`] : []),
    ...(m.unmarked > 0 ? [`${m.unmarked} crossings with no edge mark`] : []),
    ...(m.scale < floor ? [`scale under the floor ${floor}`] : []),
  ]
}

const loci = LOCI.filter(({ name }) => new RegExp(values.only).test(name))
const failed = []
for (const { name, loc, width, floor } of loci) {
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
    await candidateServer(values.dist)(page)
    const session = encodeURIComponent(JSON.stringify(sessionOf(loc)))
    await gotoHosted(
      page,
      'main',
      `config=${encodeURIComponent(HPRC_CONFIG)}&session=spec-${session}`,
    )
    await sleep(3000)
    await waitGraphPainted(page, Number(values.timeout))
    await page
      .waitForNetworkIdle({ idleTime: 3000, timeout: 180_000 })
      .catch(() => {})
    await sleep(3000)
    await waitGraphPainted(page, Number(values.timeout))
    const m = await measure(page)
    const fixed = await fixedInSameHeight(page)
    const problems = problemsOf(m, floor)
    console.log(
      [
        problems.length > 0 ? 'FAIL' : 'ok  ',
        name,
        `${m.trackFit} ${m.height} px`,
        `scale ${m.scale?.toFixed(4)} (floor ${floor})`,
        `fixed ${fixed?.toFixed(4)}`,
        `counted past top ${m.countedTop} bottom ${m.countedBottom}`,
        `uncounted nodes clipped ${m.clipped}, crossings unmarked ${m.unmarked}`,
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
console.log(
  failed.length > 0
    ? `pane-fit gate: ${failed.length} of ${loci.length} loci fail: ${failed.join(', ')}`
    : `pane-fit gate: all ${loci.length} loci fit`,
)
process.exitCode = failed.length > 0 || loci.length === 0 ? 1 : 0
