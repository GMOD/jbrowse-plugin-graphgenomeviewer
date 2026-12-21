#!/usr/bin/env node
//
// Opens wide views of the hosted HPRC walk graph, cut for every haplotype, with
// a candidate dist standing in for the published bundle, and fails where the
// page's main thread is held longer than --limit ms by any one task between
// the track asking for its cut and its graph being drawn. A fold of 464
// haplotypes over the cut an 800 kb view holds takes seconds, so one made on
// the main thread freezes the page; plugin 13.15.0 held it 10.5 s at chr12.
//
// Fails too where the graph is not drawn, is cut for fewer haplotypes than the
// file names, or is not a fold to threads, since a view that folds nothing has
// nothing to measure. --verbose lists each long task and when it fell.
//
// Usage:
//   node scripts/main-thread-gate.mjs --dist dist
//   node scripts/main-thread-gate.mjs --published
//   node scripts/main-thread-gate.mjs --dist dist --only 800kb --verbose
//
import { parseArgs } from 'node:util'

import { HPRC_CONFIG, gotoHosted, launchBrowser } from './hostedBrowser.mjs'
import { NEWEST_HOST } from './hostReleases.mjs'
import { candidateServer } from './serveCandidate.mjs'

const TRACK = 'hprc_v2_1_walks'
const LOCI = [
  { name: 'chr12-200kb', loc: 'chr12:65,900,000-66,100,000' },
  { name: 'chr12-800kb', loc: 'chr12:65,600,000-66,400,000' },
]

const { values } = parseArgs({
  options: {
    dist: { type: 'string', default: 'dist' },
    published: { type: 'boolean', default: false },
    only: { type: 'string', default: '' },
    limit: { type: 'string', default: '2000' },
    verbose: { type: 'boolean', default: false },
    timeout: { type: 'string', default: '120000' },
  },
})
const limit = Number(values.limit)

// The hosted config, its walk graph cut for every haplotype
const config = await (await fetch(HPRC_CONFIG)).json()
const track = config.tracks.find(t => t.trackId === TRACK)
if (!track) {
  throw new Error(`${HPRC_CONFIG} has no track ${TRACK}`)
}
delete track.adapter.defaultHaplotypes
const serve = candidateServer(
  values.published ? '/nonexistent' : values.dist,
  {},
  { [new URL(HPRC_CONFIG).pathname]: config },
)

// Records every long task, and when the display first asks for a cut and first
// has its graph on screen
function watch() {
  const seen = { tasks: [] }
  window.mainThreadGate = seen
  new PerformanceObserver(list => {
    for (const { startTime, duration } of list.getEntries()) {
      seen.tasks.push({ startTime, duration })
    }
  }).observe({ type: 'longtask', buffered: true })
  const look = () => {
    const display = window.JBrowseSession?.views[0]?.tracks[0]?.displays[0]
    if (display?.cutRegion) {
      seen.asked ??= performance.now()
    }
    if (display?.displayPhase === 'ready' && display.graph) {
      seen.drawn ??= performance.now()
    }
    if (seen.drawn === undefined) {
      setTimeout(look, 10)
    }
  }
  look()
}

async function measure({ name, loc }) {
  const browser = await launchBrowser()
  try {
    const page = await browser.newPage()
    await page.setViewport({ width: 1900, height: 900 })
    const served = await serve(page)
    await page.evaluateOnNewDocument(watch)
    const session = {
      views: [
        { type: 'LinearGenomeView', assembly: 'hg38', loc, tracks: [TRACK] },
      ],
    }
    await gotoHosted(
      page,
      NEWEST_HOST,
      `config=${encodeURIComponent(HPRC_CONFIG)}&session=spec-${encodeURIComponent(JSON.stringify(session))}`,
    )
    await page.waitForFunction(
      () => {
        const display = window.JBrowseSession?.views[0]?.tracks[0]?.displays[0]
        return window.mainThreadGate.drawn !== undefined || !!display?.error
      },
      { timeout: Number(values.timeout), polling: 200 },
    )
    const read = await page.evaluate(() => {
      const { tasks, asked, drawn } = window.mainThreadGate
      const display = window.JBrowseSession.views[0].tracks[0].displays[0]
      const held = tasks.filter(
        t => t.startTime + t.duration >= asked && t.startTime <= drawn,
      )
      return {
        error: display.error && String(display.error),
        drawnMs: drawn - asked,
        longest: held.reduce((most, t) => Math.max(most, t.duration), 0),
        tasks: held.map(t => [
          Math.round(t.startTime - asked),
          Math.round(t.duration),
        ]),
        haplotypes: display.graph?.threadFold?.haplotypes,
        nodes: display.graph?.nodes.length,
      }
    })
    const problems = [
      ...(read.error ? [`did not draw: ${read.error}`] : []),
      ...(read.haplotypes > 400
        ? []
        : [`folds ${read.haplotypes ?? 'no'} haplotypes, not every one`]),
      ...(read.longest <= limit
        ? []
        : [
            `the main thread is held ${Math.round(read.longest)} ms, over ${limit}`,
          ]),
      ...(values.published || served.length > 0
        ? []
        : ['the candidate bundle was never loaded']),
    ]
    if (values.verbose) {
      console.log(name, 'tasks [ms after the cut, ms long]', read.tasks)
    }
    return {
      problems,
      line: `${name}: longest task ${Math.round(read.longest)} ms, drawn ${Math.round(read.drawnMs)} ms after the cut was asked for, ${read.nodes} nodes from ${read.haplotypes} haplotypes`,
    }
  } catch (e) {
    return { problems: [String(e)], line: `${name}: no measurement` }
  } finally {
    await browser.close()
  }
}

const only = new RegExp(values.only)
const results = await Promise.all(
  LOCI.filter(({ name }) => only.test(name)).map(measure),
)
for (const { line, problems } of results) {
  console.log(line)
  for (const problem of problems) {
    console.log(`  FAILED ${problem}`)
  }
}
if (results.length === 0 || results.some(r => r.problems.length > 0)) {
  process.exitCode = 1
}
