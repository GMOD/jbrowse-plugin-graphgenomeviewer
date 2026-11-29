#!/usr/bin/env node
//
// Opens loci on the hosted HPRC config with a candidate dist standing in for
// the published bundle, the walk graph track at its default settings, and
// pans each eight times by a quarter of the window. Fails where, within one
// cut, the scale or the track height differs between the moment after a pan
// and the drawing settled; where the track height changes at any step; or
// where a fresh load of the last region differs from the panned-to state in
// cut, scale or height. Prints the largest ratio between the scales of two
// cuts in turn, which it does not judge: each cut is a layout of its own.
//
// Usage:
//   node scripts/pan-steady-gate.mjs --dist dist
//   node scripts/pan-steady-gate.mjs --dist dist --only 'LPA|chr18'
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
  { name: 'chr18-20851485', loc: 'chr18:20,851,485-20,921,479', width: 1400 },
  { name: 'LPA', loc: 'chr6:160,525,001-160,665,000', width: 1400 },
  { name: 'chr15-23213108', loc: 'chr15:23,213,108-23,313,108', width: 3000 },
]
const PANS = 8

const { values } = parseArgs({
  options: {
    dist: { type: 'string', default: 'dist' },
    only: { type: 'string', default: '' },
    timeout: { type: 'string', default: '300000' },
  },
})

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
const same = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a))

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

const read = page =>
  page.evaluate(() => {
    const display = window.JBrowseSession.views
      .flatMap(view => (view.tracks ?? []).flatMap(track => track.displays))
      .find(d => d.type === 'LinearGraphDisplay')
    const view = window.JBrowseSession.views[0]
    const cut = display.graphRegion
    return {
      region: view.coarseVisibleLocStrings,
      cut: cut ? `${cut.refName}:${cut.start}-${cut.end}` : undefined,
      height: display.height,
      scale: display.scale,
      error: display.error ? String(display.error) : undefined,
    }
  })

async function opened(browser, loc, width) {
  const page = await browser.newPage()
  await page.setViewport({ width, height: 1500, deviceScaleFactor: 1 })
  await candidateServer(values.dist)(page)
  const session = encodeURIComponent(JSON.stringify(sessionOf(loc)))
  await gotoHosted(
    page,
    'main',
    `config=${encodeURIComponent(HPRC_CONFIG)}&session=spec-${session}`,
  )
  await sleep(3000)
  await settled(page)
  return page
}

async function settled(page) {
  await sleep(1500)
  await waitGraphPainted(page, Number(values.timeout))
  await page
    .waitForNetworkIdle({ idleTime: 2000, timeout: 180_000 })
    .catch(() => {})
  await sleep(2000)
}

function problemsOf(steps, fresh) {
  const problems = []
  const start = steps[0].settled
  steps.forEach(({ atOnce, settled: s }, i) => {
    if (s.error) {
      problems.push(`step ${i}: ${s.error}`)
    }
    if (atOnce && atOnce.cut === s.cut && !same(atOnce.scale, s.scale)) {
      problems.push(`step ${i}: scale ${atOnce.scale} then ${s.scale}`)
    }
    if (atOnce && atOnce.height !== s.height) {
      problems.push(`step ${i}: height ${atOnce.height} then ${s.height}`)
    }
    if (s.height !== start.height) {
      problems.push(`step ${i}: height ${s.height}, began ${start.height}`)
    }
    const before = steps[i - 1]?.settled
    if (before && before.cut === s.cut && !same(before.scale, s.scale)) {
      problems.push(
        `step ${i}: scale ${before.scale} then ${s.scale} in one cut`,
      )
    }
  })
  const last = steps.at(-1).settled
  if (fresh.cut !== last.cut) {
    problems.push(`fresh load cut ${fresh.cut}, panned ${last.cut}`)
  }
  if (!same(fresh.scale, last.scale)) {
    problems.push(`fresh load scale ${fresh.scale}, panned ${last.scale}`)
  }
  if (fresh.height !== last.height) {
    problems.push(`fresh load height ${fresh.height}, panned ${last.height}`)
  }
  return problems
}

function largestRecut(steps) {
  let ratio = 1
  for (let i = 1; i < steps.length; i++) {
    const a = steps[i - 1].settled
    const b = steps[i].settled
    if (a.cut !== b.cut) {
      ratio = Math.max(ratio, a.scale / b.scale, b.scale / a.scale)
    }
  }
  return ratio
}

const loci = LOCI.filter(({ name }) => new RegExp(values.only).test(name))
const failed = []
for (const { name, loc, width } of loci) {
  const browser = await launchBrowser({
    pipe: true,
    protocolTimeout: 1_200_000,
    args: [
      '--no-sandbox',
      '--enable-unsafe-swiftshader',
      '--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessRespectPreflightResults',
    ],
  })
  try {
    const page = await opened(browser, loc, width)
    const steps = [{ atOnce: undefined, settled: await read(page) }]
    for (let i = 1; i <= PANS; i++) {
      await page.evaluate(() => {
        const view = window.JBrowseSession.views[0]
        view.horizontalScroll(view.width / 4)
      })
      const atOnce = await read(page)
      await settled(page)
      steps.push({ atOnce, settled: await read(page) })
    }
    const fresh = await read(
      await opened(browser, steps.at(-1).settled.region, width),
    )
    const problems = problemsOf(steps, fresh)
    console.log(
      [
        problems.length > 0 ? 'FAIL' : 'ok  ',
        name,
        `cuts ${new Set(steps.map(s => s.settled.cut)).size}`,
        `heights ${[...new Set(steps.map(s => s.settled.height))].join('/')}`,
        `largest re-cut scale ratio ${largestRecut(steps).toFixed(2)}`,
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
    ? `pan-steady gate: ${failed.length} of ${loci.length} loci fail: ${failed.join(', ')}`
    : `pan-steady gate: all ${loci.length} loci steady`,
)
process.exitCode = failed.length > 0 || loci.length === 0 ? 1 : 0
