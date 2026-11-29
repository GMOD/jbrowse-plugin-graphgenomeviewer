#!/usr/bin/env node
//
// Opens loci on the hosted HPRC config with a candidate dist standing in for
// the published bundle, the walk graph track at its default settings beside
// the gene track, and pans each eight times by a quarter of the window. Fails
// where, within one cut, the scale or the track height differs between the
// moment after a pan and the drawing settled, or the track height changes at
// any step; and where any of these does not hold:
//
// - no re-cut while the view stays inside the cut before it, at one zoom
// - within one cut, the node positions and the drawing's vertical offset are
//   the same step to step
// - the locus opened afresh at the last view is cut at that view's wide
//   snapped cut, twice the snapped cut, three snap levels across
// - a cut handed over to mid-pan draws the positions a fresh open draws where
//   that open makes the same cut
// - the session saved at the last view and reopened draws the same cut, fold,
//   scale, height and positions
// - over six zooms in by a square root of two, the fold the cut holds stays
//   within twice the fold the view asks for, either way, and the key's "not
//   drawn" threshold and the graph's fold are that fold
// - a hand-over morphs, and no morph is running once the drawing settles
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
  {
    name: 'chr7-102451348',
    loc: 'chr7:102,451,348-102,551,348',
    width: 3000,
    zoom: true,
  },
  { name: 'chr18-20851485', loc: 'chr18:20,851,485-20,921,479', width: 1400 },
  { name: 'LPA', loc: 'chr6:160,525,001-160,665,000', width: 1400 },
  { name: 'KIR', loc: 'chr19:54,720,000-54,860,000', width: 1400 },
  { name: 'chr15-23213108', loc: 'chr15:23,213,108-23,313,108', width: 3000 },
]
const PANS = 8
const ZOOMS = 6
// the plugin's FOLD_PX and HOLD_TIMES
const FOLD_PX = 10
const HOLD_TIMES = 2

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

function graphDisplay() {
  return window.JBrowseSession.views
    .flatMap(view => (view.tracks ?? []).flatMap(track => track.displays))
    .find(display => display.type === 'LinearGraphDisplay')
}

const read = page =>
  page.evaluate(source => {
    const display = new Function(`return (${source})()`)()
    const view = window.JBrowseSession.views[0]
    const cut = display.graphRegion
    const blocks = view.initialized ? view.dynamicBlocks.contentBlocks : []
    const block = blocks.reduce(
      (best, b) =>
        best && best.end - best.start >= b.end - b.start ? best : b,
      undefined,
    )
    const region =
      block?.displayedRegionIndex === undefined
        ? block
        : view.displayedRegions[block.displayedRegionIndex]
    let hash = 2166136261
    const positions = display.layoutResult?.nodePositions ?? {}
    for (const id of Object.keys(positions).sort()) {
      const text =
        id +
        positions[id].map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(';')
      for (let i = 0; i < text.length; i++) {
        hash = Math.imul(hash ^ text.charCodeAt(i), 16777619) >>> 0
      }
    }
    const threshold = (display.graphKey ?? [])
      .flatMap(section => section.entries.map(entry => entry.text))
      .map(text => /not drawn: .*?(?:than|under) ([\d,]+) bp/.exec(text)?.[1])
      .find(digits => digits !== undefined)
    return {
      region: view.coarseVisibleLocStrings,
      window: block && {
        refName: block.refName,
        start: block.start,
        end: block.end,
        bpPerPx: view.bpPerPx,
        span: view.bpPerPx * view.width,
        width: view.width,
        regionStart: region.start,
        regionEnd: region.end,
      },
      cut: cut ? `${cut.refName}:${cut.start}-${cut.end}` : undefined,
      cutStart: cut?.start,
      cutEnd: cut?.end,
      cutRung: display.cutRung,
      cutFoldBp: display.cutFoldBp,
      foldedBelowBp: display.foldedBelowBp,
      graphFoldBp: display.graph?.threadFold?.belowBp,
      keyFoldBp:
        threshold === undefined
          ? undefined
          : Number(threshold.replace(/,/g, '')),
      height: display.height,
      scale: display.scale,
      translateY: display.translateY,
      morphing: display.morphing,
      hash: hash.toString(16),
      error: display.error ? String(display.error) : undefined,
    }
  }, graphDisplay.toString())

async function opened(browser, query, width) {
  const page = await browser.newPage()
  await page.setViewport({ width, height: 1500, deviceScaleFactor: 1 })
  await candidateServer(values.dist)(page)
  await gotoHosted(page, 'main', query)
  await sleep(3000)
  await settled(page)
  return page
}

// a fresh page's settled state, the page closed
async function readOpened(browser, query, width) {
  const page = await opened(browser, query, width)
  const state = await read(page)
  await page.close()
  return state
}

const locQuery = loc =>
  `config=${encodeURIComponent(HPRC_CONFIG)}&session=spec-${encodeURIComponent(JSON.stringify(sessionOf(loc)))}`

async function settled(page) {
  await sleep(1500)
  await waitGraphPainted(page, Number(values.timeout))
  await page
    .waitForNetworkIdle({ idleTime: 2000, timeout: 180_000 })
    .catch(() => {})
  await sleep(2000)
}

// settles the page, noting whether a morph ran on the way
async function settledWatching(page) {
  let done = false
  let morphed = false
  const watch = (async () => {
    while (!done) {
      morphed =
        (await page
          .evaluate(
            source => new Function(`return (${source})()`)()?.morphing === true,
            graphDisplay.toString(),
          )
          .catch(() => false)) || morphed
      await sleep(25)
    }
  })()
  await settled(page)
  done = true
  await watch
  return morphed
}

const snapLevel = span => 2 ** (Math.ceil(Math.log2(span) * 2 - 1e-9) / 2)

function wideCut(w) {
  const level = snapLevel(w.span) * HOLD_TIMES
  const centre = Math.round((w.start + w.end) / level) * (level / 2)
  const start = Math.max(w.regionStart, Math.round(centre - 0.75 * level))
  const end = Math.min(w.regionEnd, Math.round(centre + 0.75 * level))
  return `${w.refName}:${start}-${end}`
}

const inside = (cut, w) =>
  cut.cutStart <= w.window.start + 1 && w.window.end <= cut.cutEnd + 1

function steadyProblems(steps) {
  const problems = []
  const start = steps[0].settled
  steps.forEach(({ atOnce, settled: s, morphed }, i) => {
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
    if (
      before &&
      before.window.bpPerPx === s.window.bpPerPx &&
      inside(before, s) &&
      before.cut !== s.cut
    ) {
      problems.push(
        `step ${i}: re-cut ${before.cut} to ${s.cut} with the view inside it`,
      )
    }
    if (before && before.cut === s.cut && before.hash !== s.hash) {
      problems.push(
        `step ${i}: positions ${before.hash} then ${s.hash} in one cut`,
      )
    }
    if (
      before &&
      before.cut === s.cut &&
      !same(before.translateY, s.translateY)
    ) {
      problems.push(
        `step ${i}: translateY ${before.translateY} then ${s.translateY} in one cut`,
      )
    }
    if (before && before.cut !== s.cut && !morphed) {
      problems.push(`step ${i}: no morph into ${s.cut}`)
    }
    if (s.morphing) {
      problems.push(`step ${i}: still morphing once settled`)
    }
  })
  return problems
}

function freshProblems(fresh) {
  const wide = fresh.window && wideCut(fresh.window)
  return fresh.cut === wide
    ? []
    : [
        `fresh open at ${fresh.region} cut ${fresh.cut} (${fresh.cutRung}), its wide cut ${wide}`,
      ]
}

function handoverProblems(step, fresh) {
  return fresh.cut !== step.cut
    ? [
        `hand-over to ${step.cut} at ${step.region}: a fresh open there cuts ${fresh.cut}`,
      ]
    : fresh.hash !== step.hash
      ? [
          `hand-over to ${step.cut}: positions ${step.hash}, a fresh open's ${fresh.hash}`,
        ]
      : []
}

function sessionProblems(panned, reopened) {
  const differs = ['cut', 'cutFoldBp', 'height', 'hash'].filter(
    key => panned[key] !== reopened[key],
  )
  return [
    ...differs.map(
      key => `reopened session ${key} ${reopened[key]}, saved ${panned[key]}`,
    ),
    ...(same(panned.scale, reopened.scale)
      ? []
      : [`reopened session scale ${reopened.scale}, saved ${panned.scale}`]),
  ]
}

function zoomProblems(zooms) {
  return zooms.flatMap((z, i) => {
    const want = (FOLD_PX * snapLevel(z.window.span)) / z.window.width
    const ratio = z.cutFoldBp / want
    return [
      ...(ratio > 0.5 && ratio < 2
        ? []
        : [
            `zoom ${i}: fold ${z.cutFoldBp} held where the view wants ${want.toFixed(1)}`,
          ]),
      ...(z.keyFoldBp === z.cutFoldBp && z.graphFoldBp === z.cutFoldBp
        ? []
        : [
            `zoom ${i}: key says ${z.keyFoldBp} bp and the graph folds ${z.graphFoldBp} bp, the cut holds ${z.cutFoldBp}`,
          ]),
    ]
  })
}

const loci = LOCI.filter(({ name }) => new RegExp(values.only).test(name))
const failed = []
for (const { name, loc, width, zoom } of loci) {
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
    const page = await opened(browser, locQuery(loc), width)
    const steps = [{ atOnce: undefined, settled: await read(page) }]
    for (let i = 1; i <= PANS; i++) {
      await page.evaluate(() => {
        const view = window.JBrowseSession.views[0]
        view.horizontalScroll(view.width / 4)
      })
      const atOnce = await read(page)
      const morphed = await settledWatching(page)
      steps.push({ atOnce, settled: await read(page), morphed })
    }
    const last = steps.at(-1).settled
    const problems = steadyProblems(steps)

    const saved = await page.evaluate(() =>
      JSON.stringify({ session: window.JBrowseSession }),
    )
    const reopened = await readOpened(
      browser,
      `config=${encodeURIComponent(HPRC_CONFIG)}&session=json-${encodeURIComponent(saved)}`,
      width,
    )
    problems.push(...sessionProblems(last, reopened))

    const fresh = await readOpened(browser, locQuery(last.region), width)
    problems.push(...freshProblems(fresh))
    const handovers = steps.filter(
      (s, i) => i > 0 && s.settled.cut !== steps[i - 1].settled.cut,
    )
    for (const { settled: step } of handovers) {
      const there =
        step.region === last.region
          ? fresh
          : await readOpened(browser, locQuery(step.region), width)
      problems.push(...handoverProblems(step, there))
    }

    const zooms = []
    if (zoom) {
      const zoomed = await opened(browser, locQuery(loc), width)
      zooms.push(await read(zoomed))
      for (let i = 1; i <= ZOOMS; i++) {
        await zoomed.evaluate(() => {
          const view = window.JBrowseSession.views[0]
          view.zoomTo(view.bpPerPx / Math.SQRT2, view.width / 2)
        })
        await settled(zoomed)
        zooms.push(await read(zoomed))
      }
      problems.push(...zoomProblems(zooms))
    }
    console.log(
      [
        problems.length > 0 ? 'FAIL' : 'ok  ',
        name,
        `cuts ${new Set(steps.map(s => s.settled.cut)).size}`,
        `hand-overs ${handovers.length}`,
        `heights ${[...new Set(steps.map(s => s.settled.height))].join('/')}`,
        ...(zoom
          ? [`zoom folds ${zooms.map(z => z.cutFoldBp).join('/')}`]
          : []),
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
