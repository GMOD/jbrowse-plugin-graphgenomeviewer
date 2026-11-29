#!/usr/bin/env node
//
// Opens loci on the hosted HPRC config with a candidate dist standing in for
// the published bundle, the walk graph track at its default sizing beside the
// gene track, and fails unless at each the drawing runs past neither the
// track's top nor its bottom and the track is no taller than growMaxHeight.
// Each line prints the scale drawn beside the one `fixed` draws from the
// track's default height.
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

const LOCI = [
  { name: 'chr7-102451348', loc: 'chr7:102,451,348-102,551,348', width: 3000 },
  { name: 'chr15-23213108', loc: 'chr15:23,213,108-23,313,108', width: 3000 },
  { name: 'LPA', loc: 'chr6:160,525,001-160,665,000', width: 1400 },
  { name: 'KIR', loc: 'chr19:54,720,000-54,860,000', width: 1400 },
  { name: 'chr18-20851485', loc: 'chr18:20,851,485-20,921,479', width: 1400 },
]

const DEFAULT_TRACK_HEIGHT = 300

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

const measure = page =>
  page.evaluate(source => {
    const display = new Function(`return (${source})()`)()
    const marks = display.followsWindow ? display.edgeMarks : undefined
    return {
      trackFit: display.trackFit,
      height: display.height,
      canvasHeight: display.canvasHeight,
      growMaxHeight: display.growMaxHeight,
      scale: display.scale,
      nodes: display.graph?.nodes.length ?? 0,
      top: marks ? marks.top.length : undefined,
      bottom: marks ? marks.bottom.length : undefined,
      error: display.error ? String(display.error) : undefined,
    }
  }, graphDisplay.toString())

// `fixed` from the track's default height, raised as the track raises it to
// hold its key
async function fixedAtDefault(page) {
  await page.evaluate(
    (source, height) => {
      const display = new Function(`return (${source})()`)()
      display.setHeightMode('fixed')
      display.setHeight(Math.max(height, Math.ceil(display.canvasFloor)))
    },
    graphDisplay.toString(),
    DEFAULT_TRACK_HEIGHT,
  )
  await sleep(2000)
  return page.evaluate(source => {
    const display = new Function(`return (${source})()`)()
    return { scale: display.heldScale, height: display.height }
  }, graphDisplay.toString())
}

function problemsOf(m) {
  return [
    ...(m.error ? [`error: ${m.error}`] : []),
    ...(m.nodes === 0 ? ['nothing drawn'] : []),
    ...(m.top === undefined ? ['not placed by its window'] : []),
    ...(m.top > 0 ? [`${m.top} runs past the top`] : []),
    ...(m.bottom > 0 ? [`${m.bottom} runs past the bottom`] : []),
    ...(m.canvasHeight > m.growMaxHeight
      ? [`${m.canvasHeight} px tall, over ${m.growMaxHeight}`]
      : []),
  ]
}

const loci = LOCI.filter(({ name }) => new RegExp(values.only).test(name))
const failed = []
for (const { name, loc, width } of loci) {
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
    const fixed = await fixedAtDefault(page)
    const problems = problemsOf(m)
    console.log(
      [
        problems.length > 0 ? 'FAIL' : 'ok  ',
        name,
        `trackFit ${m.trackFit}`,
        `height ${m.canvasHeight}/${m.growMaxHeight}`,
        `scale ${m.scale?.toFixed(4)}`,
        `fixed ${fixed.scale?.toFixed(4)} at ${fixed.height}`,
        `marks top ${m.top} bottom ${m.bottom}`,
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
    : `pane-fit gate: all ${loci.length} loci drawn whole`,
)
process.exitCode = failed.length > 0 || loci.length === 0 ? 1 : 0
