#!/usr/bin/env node
//
// Opens loci on the hosted HPRC config with a candidate dist standing in for
// the published bundle, the walk graph track at its default settings beside
// the gene track, and lists every drawn line end that no drawn link or other
// line meets, inside the pane: whether a tip is drawn at it, and what the
// walk file's runs for the same cut say of it, read here from the hosted file
// and not from the drawing. Fails where a tipped end is not proven to lead on
// outside the loaded region, a proven one has no tip, or a tip stands at an
// end something meets. Shares no code with bandage-core's
// renderer/looseEnds.ts, which decides the tips.
//
// A plant proves it fails: `--plant stop` draws with line ends stopped, so
// every proven end lacks its tip; `--plant mark` adds a tip in the page at the
// start of the middle reference node, an end a link meets.
//
// Usage:
//   node scripts/check-line-ends.mjs --dist dist
//   node scripts/check-line-ends.mjs --dist dist --only chr18 --out rows.jsonl
//   node scripts/check-line-ends.mjs --dist dist --plant stop
//
import { writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'

import { CUT_PRESETS, WalkFile } from '@gmod/gfa-tabix'

import {
  HPRC_CONFIG,
  HPRC_WALKS,
  gotoHosted,
  launchBrowser,
  waitGraphPainted,
} from './hostedBrowser.mjs'
import { candidateServer } from './serveCandidate.mjs'
import { NEWEST_HOST } from './hostReleases.mjs'

const LOCI = [
  { name: 'chr18', loc: 'chr18:20,921,496-20,991,490' },
  { name: 'chr15', loc: 'chr15:23,213,129-23,313,129' },
  { name: 'smn', loc: 'chr5:70,900,000-71,050,000' },
]
const KINDS = ['beyond', 'elsewhere', 'edge', 'nowhere']
const GOES_ON = new Set([
  'haplotype leaves or rejoins GRCh38 outside the loaded region',
  'reference goes on outside the loaded region',
])

const { values } = parseArgs({
  options: {
    dist: { type: 'string', default: 'dist' },
    only: { type: 'string', default: '' },
    out: { type: 'string' },
    plant: { type: 'string' },
  },
})

const fileHandles = createRequire(
  fileURLToPath(import.meta.resolve('@gmod/gfa-tabix')),
)
const { RemoteFile } = await import(
  pathToFileURL(fileHandles.resolve('generic-filehandle2')).href
)
const walks = new WalkFile({
  walksFilehandle: new RemoteFile(`${HPRC_WALKS}.walks.gz`),
  idxFilehandle: new RemoteFile(`${HPRC_WALKS}.walks.gz.idx`),
})

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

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

async function settle(page) {
  await sleep(1500)
  await waitGraphPainted(page, 300_000)
  await page
    .waitForNetworkIdle({ idleTime: 2000, timeout: 180_000 })
    .catch(() => {})
  await sleep(2000)
  await waitGraphPainted(page, 300_000)
}

// What the drawing holds, in css px of the page: each drawn node's line and
// weight, where each drawn link's strokes start and end, the tips drawn, the
// cut and the pane
const drawn = (page, plant) =>
  page.evaluate(plant => {
    const d = window.JBrowseSession.views
      .flatMap(v => (v.tracks ?? []).flatMap(t => t.displays))
      .find(x => x.type === 'LinearGraphDisplay')
    const canvas = [...document.querySelectorAll('canvas')]
      .map(c => c.getBoundingClientRect())
      .find(
        r =>
          Math.abs(r.width - d.paneWidth) < 2 &&
          Math.abs(r.height - d.canvasHeight) < 2,
      )
    const onPage = p => {
      const s = d.toScreen(p)
      return { x: canvas.x + s.x, y: canvas.y + s.y }
    }
    const b = d.drawnBatch
    const byId = new Map((d.graph?.nodes ?? []).map(n => [n.id, n]))
    const positions = d.layoutResult?.nodePositions ?? {}
    const nodes = [...b.nodeStrokeRuns].map(([id, r]) => ({
      id,
      name: byId.get(id)?.name,
      stable: byId.get(id)?.stable ?? null,
      half: b.nodeStrokes
        .slice(r.start, r.start + r.count)
        .reduce((h, s) => Math.max(h, s.thickness), 0),
      line: (positions[id] ?? []).map(onPage),
    }))
    const linkEnds = [...b.edgeCurveRuns].flatMap(([, r]) =>
      b.edgeCurves.slice(r.start, r.start + r.count).flatMap(e => {
        const first = e.curves[0]
        const last = e.curves.at(-1)
        return first && last
          ? [
              onPage({ x: first.x0, y: first.y0 }),
              onPage({ x: last.x1, y: last.y1 }),
            ]
          : []
      }),
    )
    const tips = (b.looseEnds ?? []).map(e => ({
      node: e.node,
      tip: onPage(e.tip),
    }))
    if (plant === 'mark') {
      const onReference = nodes
        .filter(n => n.stable && n.line.length > 1)
        .sort((x, y) => x.stable.start - y.stable.start)
      const middle = onReference[Math.floor(onReference.length / 2)]
      if (middle) {
        tips.push({ node: middle.id, tip: middle.line[0], planted: true })
      }
    }
    const cut = d.graphRegion
    return {
      cut: { refName: cut.refName, start: cut.start, end: cut.end },
      pane: {
        x: canvas.x,
        y: canvas.y,
        width: canvas.width,
        height: canvas.height,
      },
      nodes,
      linkEnds,
      tips,
    }
  }, plant ?? null)

// What the runs of the same cut say: each walk end's kind and breakpoint,
// the reference's first and last node, how far the read holds it past the
// drawn stretch, and the sequence's extent from the file's table
async function runsOf(cut) {
  const header = await walks.getHeader()
  const contig = cut.refName.startsWith('chr')
    ? cut.refName
    : `chr${cut.refName}`
  const name = await walks.getSequenceName(header.references[0], contig)
  const runs = await walks.getRunsForRange(name, cut.start, cut.end, {
    ...CUT_PRESETS.browser,
    contained: true,
  })
  const units = (await walks.getUnits(name)).filter(u => u.kind === 'tile')
  const w = runs.walks
  const r = w.names.indexOf(runs.refName)
  const ends = w.names.flatMap((_, p) =>
    ['before', 'after'].map(side => ({
      kind: KINDS[w[side].kinds[p]],
      pos: w[side].pos[p],
    })),
  )
  const names = runs.reference.names
  const last = names.length - 1
  return {
    drawn: runs.drawn,
    ends,
    reference: {
      first: names[0],
      last: names[last],
      start: runs.reference.starts[0],
      end: runs.reference.starts[last] + runs.reference.lengths[last],
      trimmedBefore: w.trimmedBefore[r],
      trimmedAfter: w.trimmedAfter[r],
      sequenceStart: units[0]?.start ?? 0,
      sequenceEnd: units.reduce((e, u) => Math.max(e, u.end), 0),
    },
  }
}

// a folded node's reference node names: `a~b` stands for the reference's
// nodes a to b, `a` for a alone
const memberRange = name => {
  const m = /^(\d+)(?:~(\d+))?[+-]?$/.exec(name ?? '')
  return m ? [m[1], m[2] ?? m[1]] : undefined
}

function classify(tip, other, data) {
  const open = /^open:(\d+):(left|right):(\d+):(\d+)[+-]?$/.exec(
    tip.node.name ?? '',
  )
  const range = memberRange(tip.node.name)
  const ref = data.reference
  if (open) {
    const pos = Number(open[4])
    const past = pos < data.drawn.start || pos > data.drawn.end
    const stated = data.ends.filter(e => e.kind === 'beyond' && e.pos === pos)
    return other.free
      ? { class: 'unknown', detail: 'both ends of the branch are free' }
      : past && stated.length > 0
        ? {
            class:
              'haplotype leaves or rejoins GRCh38 outside the loaded region',
            detail: `${stated.length} walk ends beyond at ${pos}, drawn ${data.drawn.start}-${data.drawn.end}`,
          }
        : { class: 'unknown', detail: `no walk end beyond at ${pos}` }
  }
  if (range) {
    const isFirst = range[0] === ref.first
    const isLast = range[1] === ref.last
    const side =
      isFirst && isLast
        ? tip.index === 0
          ? 'start'
          : 'end'
        : isFirst
          ? 'start'
          : isLast
            ? 'end'
            : undefined
    const goesOn =
      side === 'start'
        ? ref.trimmedBefore > 0 || ref.sequenceStart < ref.start
        : side === 'end' && (ref.trimmedAfter > 0 || ref.sequenceEnd > ref.end)
    const ends =
      side === 'start'
        ? ref.start <= ref.sequenceStart
        : side === 'end' && ref.end >= ref.sequenceEnd
    return !side
      ? { class: 'unknown', detail: 'a free end inside the reference' }
      : goesOn
        ? {
            class: 'reference goes on outside the loaded region',
            detail: `${side}: read holds ${side === 'start' ? ref.trimmedBefore : ref.trimmedAfter} bp past it; sequence ${ref.sequenceStart}-${ref.sequenceEnd}, drawn ${ref.start}-${ref.end}`,
          }
        : ends
          ? { class: 'true end of the sequence', detail: side }
          : { class: 'unknown', detail: `${side}: nothing read past it` }
  }
  const stops = data.ends.filter(e => e.kind === 'nowhere').length
  return stops > 0
    ? {
        class: 'true end of the sequence',
        detail: `${stops} walk ends stop inside the window with nothing read past`,
      }
    : { class: 'unknown', detail: 'no walk end the runs state matches' }
}

function check(locus, shot, data) {
  const inPane = p =>
    p.x >= shot.pane.x &&
    p.x <= shot.pane.x + shot.pane.width &&
    p.y >= shot.pane.y &&
    p.y <= shot.pane.y + shot.pane.height
  const ends = shot.nodes.flatMap(node =>
    node.line.length < 2
      ? []
      : [
          { node, index: 0, at: node.line[0] },
          { node, index: 1, at: node.line.at(-1) },
        ],
  )
  // a link's end or another line's end meets an end when it lies within
  // reach of it and nearer it than the line's other end
  const met = end => {
    const reach = Math.max(3, end.node.half + 2)
    const far = end.index === 0 ? end.node.line.at(-1) : end.node.line[0]
    const near = at =>
      dist(at, end.at) <= reach && dist(at, end.at) < dist(at, far)
    return (
      shot.linkEnds.some(near) ||
      ends.some(e => e.node.id !== end.node.id && near(e.at))
    )
  }
  for (const end of ends) {
    end.free = !met(end)
  }
  const used = new Set()
  const rows = ends
    .filter(end => end.free && inPane(end.at))
    .map(end => {
      const other = ends.find(
        e => e.node.id === end.node.id && e.index !== end.index,
      )
      const at = shot.tips.findIndex(
        t => t.node === end.node.id && dist(t.tip, end.at) <= 1,
      )
      if (at >= 0) {
        used.add(at)
      }
      const said = classify(end, other, data)
      const tipped = at >= 0
      const ok = tipped === GOES_ON.has(said.class)
      return {
        locus,
        node: end.node.id,
        end: end.at,
        halfWidth: end.node.half,
        tipped,
        ...said,
        ok,
        ...(ok
          ? {}
          : {
              why: tipped
                ? 'tipped but not proven to lead on'
                : 'proven to lead on but no tip',
            }),
      }
    })
  const stray = shot.tips.flatMap((t, k) =>
    used.has(k) || !inPane(t.tip)
      ? []
      : [
          {
            locus,
            node: t.node,
            end: t.tip,
            tipped: true,
            class: 'not a free end',
            ok: false,
            why: 'a tip stands at an end a drawn link or line meets',
          },
        ],
  )
  return [...rows, ...stray]
}

const browser = await launchBrowser({
  executablePath: '/usr/bin/google-chrome',
  pipe: true,
  protocolTimeout: 1_200_000,
  args: [
    '--no-sandbox',
    '--enable-unsafe-swiftshader',
    '--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessRespectPreflightResults',
  ],
})
let rows = []
try {
  for (const locus of LOCI.filter(l => new RegExp(values.only).test(l.name))) {
    const context = await browser.createBrowserContext()
    const page = await context.newPage()
    await page.setViewport({ width: 1400, height: 1400 })
    await candidateServer(values.dist)(page)
    await gotoHosted(
      page,
      NEWEST_HOST,
      `config=${encodeURIComponent(HPRC_CONFIG)}&session=spec-${encodeURIComponent(JSON.stringify(sessionOf(locus.loc)))}`,
    )
    await settle(page)
    if (values.plant === 'stop') {
      await page.evaluate(() => {
        window.JBrowseSession.views
          .flatMap(v => (v.tracks ?? []).flatMap(t => t.displays))
          .find(x => x.type === 'LinearGraphDisplay')
          .setShown(['ends'], false)
      })
      await settle(page)
    }
    const shot = await drawn(page, values.plant)
    const found = check(locus.name, shot, await runsOf(shot.cut))
    const red = found.filter(row => !row.ok)
    const tally = {}
    for (const row of found) {
      const key = `${row.class}|${row.tipped ? 'tipped' : 'no tip'}`
      tally[key] = (tally[key] ?? 0) + 1
    }
    console.log(
      locus.name,
      'free ends in pane',
      found.length,
      'red',
      red.length,
      JSON.stringify(tally),
    )
    rows = rows.concat(found)
    await context.close()
  }
} finally {
  await browser.close()
}
if (values.out) {
  writeFileSync(
    values.out,
    rows.map(row => JSON.stringify(row)).join('\n') + '\n',
  )
}
const failures = rows.filter(row => !row.ok).length
console.log(failures === 0 ? 'GREEN' : `RED ${failures}`)
process.exit(failures === 0 ? 0 : 1)
