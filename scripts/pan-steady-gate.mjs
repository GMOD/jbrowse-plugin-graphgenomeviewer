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
//   the same step to step, the cut fetched once and laid out once
// - the locus opened afresh at the last view is cut at that view's wide
//   snapped cut, twice the snapped cut, three snap levels across
// - a cut handed over to mid-pan draws the positions a fresh open draws where
//   that open makes the same cut
// - the session saved at the last view and reopened draws the same cut, fold,
//   scale, height and positions; where the cut held at the last view is that
//   view's own wide cut a fresh cut looks the same, and the gate says so
// - over six zooms in by a square root of two and six back out, at two loci,
//   the fold the cut holds stays within twice the fold the view asks for,
//   either way, the key's "not drawn" threshold and the graph's fold are that
//   fold, and the fold is held over at least one step each way
// - at each step the band behind the drawn reference spans what the view
//   shows of it, to a bp
// - a hand-over morphs, and no morph is running once the drawing settles
// A value a clause reads that the page does not state fails it.
//
// Usage:
//   node scripts/pan-steady-gate.mjs --dist dist
//   node scripts/pan-steady-gate.mjs --dist dist --only 'LPA|chr18'
//   node scripts/pan-steady-gate.mjs --dist dist --record states.json
//
import { writeFileSync } from 'node:fs'
import { parseArgs } from 'node:util'

import {
  HPRC_CONFIG,
  gotoHosted,
  launchBrowser,
  waitGraphPainted,
} from './hostedBrowser.mjs'
import {
  freshProblems,
  handoverProblems,
  sessionBites,
  sessionProblems,
  steadyProblems,
  zoomProblems,
} from './panSteadyClauses.mjs'
import { candidateServer } from './serveCandidate.mjs'

const LOCI = [
  {
    name: 'chr7-102451348',
    loc: 'chr7:102,451,348-102,551,348',
    width: 3000,
    zoom: true,
  },
  {
    name: 'chr18-20851485',
    loc: 'chr18:20,851,485-20,921,479',
    width: 1400,
    zoom: true,
  },
  { name: 'LPA', loc: 'chr6:160,525,001-160,665,000', width: 1400 },
  { name: 'KIR', loc: 'chr19:54,720,000-54,860,000', width: 1400 },
  { name: 'chr15-23213108', loc: 'chr15:23,213,108-23,313,108', width: 3000 },
]
const PANS = 8
const ZOOMS = 6

const { values } = parseArgs({
  options: {
    dist: { type: 'string', default: 'dist' },
    only: { type: 'string', default: '' },
    timeout: { type: 'string', default: '300000' },
    record: { type: 'string', default: '' },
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
    window.gateIds ??= new WeakMap()
    window.gateNextId ??= 0
    const idOf = object => {
      if (object && !window.gateIds.has(object)) {
        window.gateIds.set(object, ++window.gateNextId)
      }
      return object ? window.gateIds.get(object) : undefined
    }
    const band = display.viewHalo ?? []
    const pieces = display.heldReference?.pieces ?? []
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
      graphId: idOf(display.graph),
      layoutId: idOf(display.layoutResult),
      bandStart: band.reduce((m, p) => Math.min(m, p.bp0), Infinity),
      bandEnd: band.reduce((m, p) => Math.max(m, p.bp1), -Infinity),
      referenceStart: pieces.length
        ? pieces.reduce((m, p) => Math.min(m, p.bp0), Infinity)
        : undefined,
      referenceEnd: pieces.length
        ? pieces.reduce((m, p) => Math.max(m, p.bp1), -Infinity)
        : undefined,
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

const loci = LOCI.filter(({ name }) => new RegExp(values.only).test(name))
const failed = []
const records = {}

// the page's state after each of ZOOMS zooms by a square root of two, in or
// out about the centre
async function zoomed(page, way) {
  const states = [await read(page)]
  for (let i = 1; i <= ZOOMS; i++) {
    await page.evaluate(inward => {
      const view = window.JBrowseSession.views[0]
      view.zoomTo(
        inward ? view.bpPerPx / Math.SQRT2 : view.bpPerPx * Math.SQRT2,
        view.width / 2,
      )
    }, way === 'in')
    await settled(page)
    states.push(await read(page))
  }
  return states
}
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
    let problems = steadyProblems(steps)

    const saved = await page.evaluate(() =>
      JSON.stringify({ session: window.JBrowseSession }),
    )
    const reopened = await readOpened(
      browser,
      `config=${encodeURIComponent(HPRC_CONFIG)}&session=json-${encodeURIComponent(saved)}`,
      width,
    )
    problems = problems.concat(sessionProblems(last, reopened))
    const notes = sessionBites(last)
      ? []
      : [
          `session clause does not bite: ${last.cut} is the last view's own wide cut`,
        ]

    const fresh = await readOpened(browser, locQuery(last.region), width)
    problems = problems.concat(freshProblems(fresh))
    const handoverPairs = []
    const handovers = steps.filter(
      (s, i) => i > 0 && s.settled.cut !== steps[i - 1].settled.cut,
    )
    for (const { settled: step } of handovers) {
      const there =
        step.region === last.region
          ? fresh
          : await readOpened(browser, locQuery(step.region), width)
      handoverPairs.push({ step, fresh: there })
      problems = problems.concat(handoverProblems(step, there))
    }

    const zooms = { in: [], out: [] }
    if (zoom) {
      const page = await opened(browser, locQuery(loc), width)
      zooms.in = await zoomed(page, 'in')
      zooms.out = await zoomed(page, 'out')
      await page.close()
      problems = problems
        .concat(zoomProblems(zooms.in, 'in'))
        .concat(zoomProblems(zooms.out, 'out'))
    }
    records[name] = {
      steps,
      reopened,
      fresh,
      handovers: handoverPairs,
      zooms,
    }
    console.log(
      [
        problems.length > 0 ? 'FAIL' : 'ok  ',
        name,
        `cuts ${new Set(steps.map(s => s.settled.cut)).size}`,
        `hand-overs ${handovers.length}`,
        `heights ${[...new Set(steps.map(s => s.settled.height))].join('/')}`,
        ...(zoom
          ? [
              `zoom folds in ${zooms.in.map(z => z.cutFoldBp).join('/')} out ${zooms.out.map(z => z.cutFoldBp).join('/')}`,
            ]
          : []),
        ...notes,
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
    ? `pan-steady gate: ${failed.length} of ${loci.length} loci fail: ${failed.join(', ')}`
    : `pan-steady gate: all ${loci.length} loci steady`,
)
process.exitCode = failed.length > 0 || loci.length === 0 ? 1 : 0
