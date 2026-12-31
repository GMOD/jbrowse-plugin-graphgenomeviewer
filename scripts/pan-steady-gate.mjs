#!/usr/bin/env node
//
// Opens loci on the hosted HPRC config with a candidate dist standing in for
// the published bundle, the walk graph track at its default settings (or
// framed as --frame says) beside the gene track, and pans each eight times by
// a quarter of the window, in five moves each, reading the frame after every
// move. Fails where, within one cut, the scale or the track height differs
// between the moment after a pan and the drawing settled, or the track height
// changes at any step; and where any of these does not hold:
//
// - no re-cut while the view stays inside the cut before it, at one zoom
// - within one cut, the node positions are the same step to step, the cut
//   fetched once and laid out once; framed by the whole cut, the scale and
//   the drawing's vertical offset are the same too
// - framed by the view, at every read: the reference in view and every
//   counted node and link whose stretch of the reference meets the view lie
//   whole inside the pads, links as the drawing curves them once it is built,
//   and the scale is the largest at which the eased reach fits
//   (frameClauses.mjs)
// - framed by the view, a pan of 1 px at a time across the place where the
//   variant drawn largest within a view's width past the view comes into it
//   changes the scale no faster per px than FRAME_EASE allows, at least one
//   step compared
// - at every settled step, along each node's line on screen, the ink stops
//   only at an edge a reader sees: the track's, the rule or border setting
//   the key apart, or the reference strip
// - the locus opened afresh at the last view is cut at that view's wide
//   snapped cut, twice the snapped cut, three snap levels across
// - a cut handed over to mid-pan draws the positions a fresh open draws where
//   that open makes the same cut
// - the session saved at the last step whose held cut is not that view's own
//   wide cut (else the last) and reopened draws the same cut, fold, frame,
//   scale, offsets, height and positions; where no step's is, a fresh cut
//   looks the same, and the gate says so
// - over six zooms in by a square root of two and six back out, at two loci,
//   the fold the cut holds stays within twice the fold the view asks for,
//   either way, the graph's fold is that fold, no key line states a fold, and
//   the fold is held over at least one step each way
// - a hand-over morphs, and no morph is running once the drawing settles
// A value a clause reads that the page does not state fails it.
//
// A step settles once the display has woken on the view's window, the graph
// is painted, the network rests, no morph runs and the states read stop
// changing; the loci run side by side, each in a browser of its own.
//
// Usage:
//   node scripts/pan-steady-gate.mjs --dist dist
//   node scripts/pan-steady-gate.mjs --dist dist --jobs 1
//   node scripts/pan-steady-gate.mjs --dist dist --only 'LPA|chr18'
//   node scripts/pan-steady-gate.mjs --dist dist --record states.json
//   node scripts/pan-steady-gate.mjs --dist dist --frame cut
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
  frameProblems,
  frameStateIn,
  inkProblems,
  rateLimit,
} from './frameClauses.mjs'
import {
  freshProblems,
  handoverProblems,
  sessionBites,
  sessionProblems,
  steadyProblems,
  zoomProblems,
} from './panSteadyClauses.mjs'
import { candidateServer } from './serveCandidate.mjs'
import { NEWEST_HOST } from './hostReleases.mjs'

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
const ENTRY_STEPS = 24
const MOVES = 5
const ZOOMS = 6

const { values } = parseArgs({
  options: {
    dist: { type: 'string', default: 'dist' },
    only: { type: 'string', default: '' },
    timeout: { type: 'string', default: '300000' },
    record: { type: 'string', default: '' },
    jobs: { type: 'string', default: String(LOCI.length) },
    frame: { type: 'string', default: '' },
  },
})
const expectedFrame = values.frame || 'view'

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
          transcripts: { mode: 'representative' },
          compactness: 'compact',
          height: 60,
        },
        {
          type: 'LinearGraphDisplay',
          trackId: 'hprc_v2_1_walks',
          data: { haplotypes: [] },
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
    let hash = 2166136261
    const positions = display.layoutResult?.nodePositions ?? {}
    const ids = Object.keys(positions).sort()
    for (const id of ids) {
      const text =
        id +
        positions[id].map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(';')
      for (let i = 0; i < text.length; i++) {
        hash = Math.imul(hash ^ text.charCodeAt(i), 16777619) >>> 0
      }
    }
    const keyTexts = display.graphKey?.flatMap(section =>
      section.entries.map(entry => entry.text),
    )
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
      keyFoldLines: keyTexts?.filter(text =>
        /under [\d.,]+ (bp|kb|Mb)\b/.test(text),
      ),
      height: display.height,
      scale: display.scale,
      translateY: display.translateY,
      morphing: display.morphing,
      hash: ids.length > 0 ? hash.toString(16) : undefined,
      graphId: idOf(display.graph),
      layoutId: idOf(display.layoutResult),
      // on the ruler, the px a base of the reference is drawn: its layouts have
      // units of their own, so two of one stretch differ in scale alone
      pxPerBase: display.rulerFrame
        ? display.scaleX * display.layoutResult.ruled.unit
        : undefined,
      error: display.error ? String(display.error) : undefined,
    }
  }, graphDisplay.toString())

const frameRead = (page, previous) =>
  page.evaluate(frameStateIn, graphDisplay.toString(), previous)

// a read and the frame read off the page with it
async function readFramed(page, previous) {
  const state = await read(page)
  const frame = await frameRead(page, previous)
  return { ...state, ...frame }
}

// A fresh open picks --frame as the track menu does, into the track's config,
// so a session saved from it keeps the pick; a reopened session carries it.
// Core writes a spec's display settings into each track's config without
// saving them to the session as it saves a menu's edits, so a fresh open
// saves them itself, or a reopened session cuts the track's own haplotypes.
async function opened(browser, query, width) {
  const page = await browser.newPage()
  await page.setViewport({ width, height: 1500, deviceScaleFactor: 1 })
  const served = await candidateServer(values.dist)(page)
  await gotoHosted(page, NEWEST_HOST, query)
  await settled(page)
  if (served.length === 0) {
    throw new Error('the candidate bundle was never loaded')
  }
  if (query.includes('session=spec-')) {
    await page.evaluate(
      (source, frame) => {
        if (frame) {
          new Function(`return (${source})()`)().setFrame(frame)
        }
        for (const track of window.JBrowseSession.views[0].tracks) {
          track.persistConfigurationNow()
        }
      },
      graphDisplay.toString(),
      values.frame,
    )
    await settled(page)
  }
  return page
}

// a fresh page's settled state, the page closed
async function readOpened(browser, query, width) {
  const page = await opened(browser, query, width)
  const state = await readFramed(page)
  await page.close()
  return state
}

const locQuery = loc =>
  `config=${encodeURIComponent(HPRC_CONFIG)}&session=spec-${encodeURIComponent(JSON.stringify(sessionOf(loc)))}`

// The display's settle clock has woken on the window the view shows, so a
// re-cut that window asks for has begun
const wokeOnView = source => {
  try {
    const display = new Function(`return (${source})()`)()
    const view = window.JBrowseSession.views[0]
    const block = view.initialized
      ? view.dynamicBlocks.contentBlocks.reduce(
          (best, b) =>
            best && best.end - best.start >= b.end - b.start ? best : b,
          undefined,
        )
      : undefined
    const seen = display?.settledWindow
    return (
      !!block &&
      !!seen &&
      seen.refName === block.refName &&
      seen.bpPerPx === view.bpPerPx &&
      Math.abs(seen.start - block.start) < 1 &&
      Math.abs(seen.end - block.end) < 1
    )
  } catch {
    return false
  }
}

const atRest = source => {
  const display = new Function(`return (${source})()`)()
  return display?.morphing === false && display.buildViewSettled !== false
}

const STEADY_READS = 3
const STEADY_POLL_MS = 400
const STEADY_TRIES = 15

// read() until it returns the same state STEADY_READS times running, or
// STEADY_TRIES reads pass; a state that never rests is judged as read
async function steadyState(page, last = '', run = 0, tries = 0) {
  const now = JSON.stringify(await read(page))
  const repeats = now === last ? run + 1 : 1
  if (repeats < STEADY_READS && tries < STEADY_TRIES) {
    await sleep(STEADY_POLL_MS)
    await steadyState(page, now, repeats, tries + 1)
  }
}

// What the display holds where a wait gave up, for its message
const stuckState = page =>
  page
    .evaluate(source => {
      const display = new Function(`return (${source})()`)()
      const view = window.JBrowseSession.views[0]
      const window_ = view.dynamicBlocks.contentBlocks.map(
        b => `${b.refName}:${b.start}-${b.end}`,
      )
      const seen = display?.settledWindow
      return {
        phase: display?.displayPhase,
        loading: display?.isLoading,
        blocks: window_,
        settled: seen && `${seen.refName}:${seen.start}-${seen.end}`,
        bpPerPx: [view.bpPerPx, seen?.bpPerPx],
        text: document.body.innerText.match(
          /Computing layout|Laying out|Loading|\d+ nodes/g,
        ),
      }
    }, graphDisplay.toString())
    .catch(e => String(e).slice(0, 100))

async function named(page, label, waiting) {
  try {
    await waiting
  } catch (e) {
    throw new Error(
      `${label}: ${String(e).slice(0, 80)} ${JSON.stringify(await stuckState(page))}`,
      { cause: e },
    )
  }
}

async function settled(page) {
  const timeout = Number(values.timeout)
  await named(
    page,
    'woke on the view',
    page.waitForFunction(
      wokeOnView,
      { timeout, polling: 100 },
      graphDisplay.toString(),
    ),
  )
  await named(page, 'painted', waitGraphPainted(page, timeout))
  await page
    .waitForNetworkIdle({ idleTime: 500, timeout: 180_000 })
    .catch(() => {})
  await page
    .waitForFunction(
      atRest,
      { timeout: 4000, polling: 100 },
      graphDisplay.toString(),
    )
    .catch(() => {})
  await steadyState(page)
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

// Framed by the view, a pan of 1 px at a time across the place where the
// variant drawn largest within a view's width past its right end comes in,
// each step's scale change held to what FRAME_EASE allows for 1 px
// (rateLimit); with no step compared, it fails. Framed by the whole cut, the scale does not move.
async function entered(browser, loc, width) {
  const page = await opened(browser, locQuery(loc), width)
  const source = graphDisplay.toString()
  const first = await frameRead(page)
  const problems = []
  let compared = 0
  let largest = 0
  if (first.framesView && first.entry !== undefined) {
    await page.evaluate(
      (entry, end, steps) => {
        const view = window.JBrowseSession.views[0]
        view.horizontalScroll((entry - end) / view.bpPerPx - steps / 2)
      },
      first.entry,
      first.seen.end,
      ENTRY_STEPS,
    )
    let previous = await frameRead(page)
    for (let i = 0; i < ENTRY_STEPS; i++) {
      await page.evaluate(() => {
        window.JBrowseSession.views[0].horizontalScroll(1)
      })
      const now = await page.evaluate(frameStateIn, source, previous)
      if (
        now.moved &&
        now.moved.bp > 0 &&
        previous.framesView &&
        now.framesView
      ) {
        compared++
        const limit = rateLimit(previous, now)
        const change =
          1 -
          Math.min(previous.scaleY, now.scaleY) /
            Math.max(previous.scaleY, now.scaleY)
        largest = Math.max(largest, change / limit)
        if (change > limit + 1e-9) {
          problems.push(
            `${loc} entry step ${i}: scale ${previous.scaleY.toFixed(4)} then ${now.scaleY.toFixed(4)} over 1 px, faster than the ease allows (${change.toFixed(4)} > ${limit.toFixed(4)})`,
          )
        }
      }
      previous = now
    }
    if (compared === 0) {
      problems.push(
        `${loc}: no 1 px step across a variant's entry was compared`,
      )
    }
  } else if (first.framesView) {
    problems.push(`${loc}: no variant enters within a view's width of the view`)
  }
  await page.close()
  return {
    problems,
    compared,
    note: first.framesView
      ? `${compared} px steps at bp ${first.entry}, at most ${largest.toFixed(2)} of the limit`
      : 'framed by the whole cut',
  }
}

// the page's state after each of ZOOMS zooms by a square root of two, in or
// out about the centre
async function zoomed(page, way) {
  const states = [await readFramed(page)]
  for (let i = 1; i <= ZOOMS; i++) {
    await page.evaluate(inward => {
      const view = window.JBrowseSession.views[0]
      view.zoomTo(
        inward ? view.bpPerPx / Math.SQRT2 : view.bpPerPx * Math.SQRT2,
        view.width / 2,
      )
    }, way === 'in')
    await settled(page)
    states.push(await readFramed(page))
  }
  return states
}
async function gateLocus({ name, loc, width, zoom }) {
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
    const first = await readFramed(page)
    const inks = [await inkProblems(page, graphDisplay.toString(), 'step 0')]
    const reads = [first]
    const steps = [{ atOnce: undefined, settled: first }]
    const sessions = [
      await page.evaluate(() =>
        JSON.stringify({ session: window.JBrowseSession }),
      ),
    ]
    for (let i = 1; i <= PANS; i++) {
      let atOnce
      for (let move = 0; move < MOVES; move++) {
        await page.evaluate(moves => {
          const view = window.JBrowseSession.views[0]
          view.horizontalScroll(view.width / 4 / moves)
        }, MOVES)
        atOnce = await readFramed(page, reads.at(-1))
        reads.push(atOnce)
      }
      const morphed = await settledWatching(page)
      const settledRead = await readFramed(page, reads.at(-1))
      reads.push(settledRead)
      inks.push(await inkProblems(page, graphDisplay.toString(), `step ${i}`))
      steps.push({ atOnce, settled: settledRead, morphed })
      sessions.push(
        await page.evaluate(() =>
          JSON.stringify({ session: window.JBrowseSession }),
        ),
      )
    }
    const last = steps.at(-1).settled
    let problems = [
      ...(first.frame === expectedFrame
        ? []
        : [`the track frames by ${first.frame}, not ${expectedFrame}`]),
      ...steadyProblems(steps),
      ...reads.flatMap((r, i) => frameProblems(r, `read ${i}`)),
      ...inks.flatMap(ink => ink.problems),
    ]

    const savedAt = steps.findLastIndex(s => sessionBites(s.settled))
    const kept = savedAt < 0 ? PANS : savedAt
    const reopened = await readOpened(
      browser,
      `config=${encodeURIComponent(HPRC_CONFIG)}&session=json-${encodeURIComponent(sessions[kept])}`,
      width,
    )
    problems = problems.concat(
      sessionProblems(steps[kept].settled, reopened),
      frameProblems(reopened, 'reopened'),
    )
    const notes = [
      `session saved at step ${kept}`,
      `ink stops ${inks.reduce((n, ink) => n + ink.stops, 0)}`,
      ...(savedAt < 0
        ? [
            `session clause does not bite: every step's held cut is its view's own wide cut`,
          ]
        : []),
    ]

    const fresh = await readOpened(browser, locQuery(last.region), width)
    problems = problems.concat(
      freshProblems(fresh),
      frameProblems(fresh, 'fresh open'),
    )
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
        .concat(
          [...zooms.in, ...zooms.out].flatMap((z, i) =>
            frameProblems(z, `zoom ${i}`),
          ),
        )
    }
    const entry = await entered(browser, loc, width)
    problems = problems.concat(entry.problems)
    notes.push(`entry: ${entry.note}`)
    return {
      name,
      failed: problems.length > 0,
      record: {
        entry,
        reads,
        steps,
        savedAt: kept,
        reopened,
        fresh,
        handovers: handoverPairs,
        zooms,
      },
      line: [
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
    }
  } catch (e) {
    return {
      name,
      failed: true,
      line: `FAIL  ${name}  ${String(e).slice(0, 800)}`,
    }
  } finally {
    await browser.close()
  }
}

// each item run by one of `jobs` runners, the results in the items' order
async function pooled(items, jobs, run) {
  const results = []
  let next = 0
  const runner = async () => {
    while (next < items.length) {
      const i = next++
      results[i] = await run(items[i])
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(jobs, items.length) }, runner),
  )
  return results
}

const results = await pooled(loci, Math.max(1, Number(values.jobs)), gateLocus)
for (const { line } of results) {
  console.log(line)
}
const failed = results.filter(r => r.failed).map(r => r.name)
const records = Object.fromEntries(
  results.filter(r => r.record).map(r => [r.name, r.record]),
)
if (values.record) {
  writeFileSync(values.record, JSON.stringify(records))
}
console.log(
  failed.length > 0
    ? `pan-steady gate: ${failed.length} of ${loci.length} loci fail: ${failed.join(', ')}`
    : `pan-steady gate: all ${loci.length} loci steady`,
)
process.exitCode = failed.length > 0 || loci.length === 0 ? 1 : 0
