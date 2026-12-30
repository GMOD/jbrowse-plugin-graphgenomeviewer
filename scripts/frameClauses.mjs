import { inflateSync } from 'node:zlib'

// What a track's frame promises, read off the page and held to by the
// clauses below, which both gates share. Under the frame 'view' the
// reference in view, and every counted node and every link between counted
// nodes whose stretch of the reference meets the view, are whole inside the
// pads, a link as the drawing curves it; the scale is the largest that fits
// them with the rest eased in by FRAME_EASE; a pan changes it no faster than
// that ease allows (rateLimit). A drawing on the ruler (onRuler) is held to the
// ruler across, within a px, and to all of this down alone, its scale down no
// more than its scale across. Under either frame a drawn line's ink stops
// only at an edge a reader sees (inkProblems), and the track's frame setting
// agrees with the frame it draws.
//
// The stretches are worked out here, not taken from the plugin's frame code:
// a reference node's is its own bp, an allele's runs between the reference
// nodes it reaches within four hops, a node deeper than that takes its
// neighbour's (as core's countedNodes places them), and a link's runs between
// the ends it joins.

// the plugin's FRAME_EASE
export const FRAME_EASE = { x: 1, y: 0.5 }

// px a point may lie past a pad, and the eased reach past the room
const SLACK_PX = 1

// Runs in the page: what the clauses read of the display `source` returns.
// `previous` is the framed window an earlier read took, for the rate clause.
export function frameStateIn(source, previous) {
  const ease = { x: 1, y: 0.5 }
  const d = new Function(`return (${source})()`)()
  const v = window.JBrowseSession.views[0]
  const layout = d.layoutResult
  window.gateIds ??= new WeakMap()
  window.gateNextId ??= 0
  if (layout && !window.gateIds.has(layout)) {
    window.gateIds.set(layout, ++window.gateNextId)
  }
  const layoutId = layout ? window.gateIds.get(layout) : undefined
  const graph = d.graph
  const held = d.followsWindow ? d.heldLayout : undefined
  const blocks = v.initialized ? v.dynamicBlocks.contentBlocks : []
  const block = blocks.reduce(
    (best, b) => (best && best.end - best.start >= b.end - b.start ? best : b),
    undefined,
  )
  const toScreen = p => ({
    x: p.x * d.scaleX + d.translateX,
    y: p.y * d.scaleY + d.translateY,
  })
  const own = id => (id.endsWith('-') ? '-' : '+')
  const readsOwn = (id, strand) => (strand ?? own(id)) === own(id)
  const positions = layout?.nodePositions ?? {}
  // each link as the drawing curves it, sampled along its curves, once the
  // drawing is built at the scale shown; undefined mid-gesture, before it is
  const batch = d.buildViewSettled ? d.drawnBatch : undefined
  const curvePoint = (c, t) => {
    const u = 1 - t
    return {
      x:
        u * u * u * c.x0 +
        3 * u * u * t * c.cx0 +
        3 * u * t * t * c.cx1 +
        t * t * t * c.x1,
      y:
        u * u * u * c.y0 +
        3 * u * u * t * c.cy0 +
        3 * u * t * t * c.cy1 +
        t * t * t * c.y1,
    }
  }
  const drawnLink = i => {
    const run = batch?.edgeCurveRuns.get(i)
    const points = []
    for (let k = 0; run && k < run.count; k++) {
      for (const c of batch.edgeCurves[run.start + k].curves) {
        for (let t = 0; t <= 1; t += 1 / 64) {
          points.push(curvePoint(c, t))
        }
      }
    }
    return points
  }

  const base = {
    frame: d.frame,
    framesView: d.framesView,
    trackFit: d.trackFit,
    paneWidth: d.paneWidth,
    buildSettled: !!batch,
    scale: d.scaleX,
    scaleY: d.scaleY,
    translateX: d.translateX,
    translateY: d.translateY,
    layoutId,
    onRuler: d.rulerFrame !== undefined,
  }
  const cut = held?.region ?? d.graphRegion
  if (!held || !layout || !graph || !block || !cut) {
    return base
  }
  if (
    block.refName !== cut.refName ||
    block.end <= cut.start ||
    block.start >= cut.end
  ) {
    return { ...base, waiting: true }
  }

  const shown = block.end - block.start
  const start = Math.max(
    cut.start,
    Math.min(block.start, cut.end - Math.min(shown, cut.end - cut.start)),
  )
  const seen = { start, end: Math.min(cut.end, start + shown) }
  const pads = d.followPads
  const box = { width: d.drawingWidth, height: d.canvasHeight }
  const room = {
    x: box.width - pads.padLeft - pads.padRight,
    y: box.height - pads.padTop - pads.padBottom,
  }
  const pxPerBp = room.x / (v.bpPerPx * v.width)
  const outside = (s, e) => Math.max(0, seen.start - e, s - seen.end)

  const byId = new Map(graph.nodes.map(n => [n.id, n]))
  const backbone = n => n?.stable?.rank === 0
  const near = new Map()
  const link = (a, b) => {
    const list = near.get(a) ?? []
    list.push(b)
    near.set(a, list)
  }
  for (const { from, to } of graph.edges) {
    link(from, to)
    link(to, from)
  }
  const spans = new Map()
  for (const n of graph.nodes) {
    if (backbone(n)) {
      spans.set(n.id, { start: n.stable.start, end: n.stable.start + n.length })
    } else {
      const reached = new Set([n.id])
      let frontier = [n.id]
      let minEnd = Infinity
      let maxStart = -Infinity
      for (let hop = 0; hop < 4 && frontier.length > 0; hop++) {
        const next = []
        for (const id of frontier) {
          for (const m of near.get(id) ?? []) {
            if (!reached.has(m)) {
              reached.add(m)
              const other = byId.get(m)
              if (backbone(other)) {
                minEnd = Math.min(minEnd, other.stable.start + other.length)
                maxStart = Math.max(maxStart, other.stable.start)
              } else {
                next.push(m)
              }
            }
          }
        }
        frontier = next
      }
      if (minEnd !== Infinity) {
        spans.set(n.id, {
          start: Math.min(minEnd, maxStart),
          end: Math.max(minEnd, maxStart),
        })
      }
    }
  }
  let frontier = [...spans.keys()]
  while (frontier.length > 0) {
    const next = []
    for (const id of frontier) {
      for (const m of near.get(id) ?? []) {
        if (!spans.has(m)) {
          spans.set(m, spans.get(id))
          next.push(m)
        }
      }
    }
    frontier = next
  }
  const joined = (id, side) => {
    const n = byId.get(id)
    const forwards = own(id) === (n?.stable?.strand ?? '+')
    return backbone(n)
      ? (side === 'start') === forwards
        ? { start: n.stable.start, end: n.stable.start }
        : {
            start: n.stable.start + n.length,
            end: n.stable.start + n.length,
          }
      : spans.get(id)
  }

  // every point that counts toward the frame, with how far its stretch lies
  // outside the view, and the part that must be whole
  const points = []
  const along = (p, bp) => {
    const f = (bp - p.bp0) / (p.bp1 - p.bp0)
    return { x: p.x0 + (p.x1 - p.x0) * f, y: p.y0 + (p.y1 - p.y0) * f }
  }
  for (const p of held.profile.pieces) {
    const cuts = [seen.start, seen.end].filter(bp => p.bp0 < bp && bp < p.bp1)
    for (const bp of [p.bp0, p.bp1, ...cuts]) {
      points.push({
        kind: 'reference',
        at: along(p, bp),
        away: outside(bp, bp),
      })
    }
  }
  const counted = held.counted
  let linksInView = 0
  let linkPoints = 0
  // each stretch's start with how far its drawing reaches, in layout units
  const entries = []
  const extent = line => {
    const xs = line.map(p => p.x)
    const ys = line.map(p => p.y)
    return Math.max(
      xs.reduce((a, b) => Math.max(a, b), -Infinity) -
        xs.reduce((a, b) => Math.min(a, b), Infinity),
      ys.reduce((a, b) => Math.max(a, b), -Infinity) -
        ys.reduce((a, b) => Math.min(a, b), Infinity),
    )
  }
  for (const n of graph.nodes) {
    const span = spans.get(n.id)
    if (counted.has(n.id) && !backbone(n) && span) {
      entries.push({ bp: span.start, size: extent(positions[n.id] ?? []) })
      for (const at of positions[n.id] ?? []) {
        points.push({
          kind: `node ${n.id}`,
          at,
          away: outside(span.start, span.end),
        })
      }
    }
  }
  graph.edges.forEach((edge, i) => {
    const a = counted.has(edge.from)
      ? joined(
          edge.from,
          readsOwn(edge.from, edge.fromStrand) ? 'end' : 'start',
        )
      : undefined
    const b = counted.has(edge.to)
      ? joined(edge.to, readsOwn(edge.to, edge.toStrand) ? 'start' : 'end')
      : undefined
    if (a && b) {
      const away = outside(Math.min(a.start, b.start), Math.max(a.end, b.end))
      const drawn = drawnLink(i)
      linksInView += away === 0 ? 1 : 0
      linkPoints += drawn.length
      for (const at of drawn) {
        points.push({ kind: `link ${edge.from}>${edge.to}`, at, away })
      }
      entries.push({ bp: Math.min(a.start, b.start), size: extent(drawn) })
    }
  })

  // how far from the ruler the drawing puts what the view shows of the
  // reference
  const ruler = d.hostBpFrame
  let offRuler = 0
  for (const p of held.profile.pieces) {
    for (const bp of [p.bp0, p.bp1, seen.start, seen.end]) {
      if (p.bp0 <= bp && bp <= p.bp1 && outside(bp, bp) === 0 && ruler) {
        const at = bp * ruler.scale + ruler.translateX
        offRuler = Math.max(offRuler, Math.abs(toScreen(along(p, bp)).x - at))
      }
    }
  }

  const cutOff = []
  const reach = { x: [Infinity, -Infinity], y: [Infinity, -Infinity] }
  for (const { kind, at, away } of points) {
    const s = toScreen(at)
    if (
      away === 0 &&
      ((!base.onRuler &&
        (s.x < pads.padLeft - 1 || s.x > box.width - pads.padRight + 1)) ||
        s.y < pads.padTop - 1 ||
        s.y > box.height - pads.padBottom + 1)
    ) {
      cutOff.push(`${kind} at ${s.x.toFixed(0)},${s.y.toFixed(0)}`)
    }
    for (const axis of ['x', 'y']) {
      const drawn = at[axis] * (axis === 'x' ? d.scaleX : d.scaleY)
      reach[axis][0] = Math.min(
        reach[axis][0],
        drawn + ease[axis] * away * pxPerBp,
      )
      reach[axis][1] = Math.max(
        reach[axis][1],
        drawn - ease[axis] * away * pxPerBp,
      )
    }
  }

  // the reference's drawn travel, in layout units, between two views' ends
  const travel = (a, b) => {
    const lo = Math.min(a, b)
    const hi = Math.max(a, b)
    const sum = { x: 0, y: 0 }
    for (const p of held.profile.pieces) {
      const l = Math.max(lo, p.bp0)
      const h = Math.min(hi, p.bp1)
      if (h > l) {
        const f = (h - l) / (p.bp1 - p.bp0)
        sum.x += Math.abs(p.x1 - p.x0) * f
        sum.y += Math.abs(p.y1 - p.y0) * f
      }
    }
    return sum
  }
  const moved =
    previous && previous.layoutId === layoutId
      ? {
          bp: Math.abs(seen.start - previous.seen.start),
          start: travel(previous.seen.start, seen.start),
          end: travel(previous.seen.end, seen.end),
        }
      : undefined

  return {
    ...base,
    seen,
    room,
    pxPerBp,
    counted: counted.size,
    held: points.filter(p => p.away === 0).length,
    linksInView,
    linkPoints,
    // of what the frame keeps whole, the stretch drawn largest that starts
    // past the view's right end, within a view's width of it and in the cut
    entry: entries
      .filter(e => e.bp > seen.end && e.bp < seen.end + shown && e.bp < cut.end)
      .reduce((a, b) => (a && a.size >= b.size ? a : b), undefined)?.bp,
    cutOff: cutOff.slice(0, 5),
    cutOffCount: cutOff.length,
    offRuler,
    reach: {
      x: reach.x[1] - reach.x[0],
      y: reach.y[1] - reach.y[0],
    },
    moved: moved && {
      bp: moved.bp,
      x: Math.max(moved.start.x, moved.end.x),
      y: Math.max(moved.start.y, moved.end.y),
    },
  }
}

// Every clause a framed state is held to on its own
export function frameProblems(s, where) {
  const name = where ? `${where}: ` : ''
  const framesView = s.frame === 'view' && s.trackFit === 'fit'
  return [
    ...(s.framesView === framesView
      ? []
      : [
          `${name}frames by the view ${s.framesView}, where one region sized ${s.trackFit} with frame ${s.frame} should be ${framesView}`,
        ]),
    ...(s.framesView && !s.waiting
      ? s.seen === undefined
        ? [`${name}framed by the view with no held cut or window to frame`]
        : [
            ...(s.held > 0 ? [] : [`${name}nothing in view to hold whole`]),
            ...(s.buildSettled && s.linksInView > 0 && s.linkPoints === 0
              ? [
                  `${name}${s.linksInView} counted links in view and no point of any drawn link checked`,
                ]
              : []),
            ...(s.cutOffCount > 0
              ? [
                  `${name}${s.cutOffCount} points of what meets the view lie outside the pads: ${s.cutOff.join('; ')}`,
                ]
              : []),
            ...(s.onRuler && !(s.offRuler <= SLACK_PX)
              ? [
                  `${name}the reference lies ${s.offRuler?.toFixed(1)} px off the ruler`,
                ]
              : []),
            ...((s.onRuler || s.reach.x <= s.room.x + SLACK_PX) &&
            s.reach.y <= s.room.y + SLACK_PX
              ? []
              : [
                  `${name}eased reach ${s.reach.x.toFixed(1)} x ${s.reach.y.toFixed(1)} px overflows the room ${s.room.x} x ${s.room.y}`,
                ]),
            // a drawing with no height, one bar, is as large as any at every scale
            ...((s.onRuler
              ? s.scaleY >= s.scale * (1 - 1e-9) || s.reach.y <= SLACK_PX
              : s.reach.x >= s.room.x - SLACK_PX) ||
            s.reach.y >= s.room.y - SLACK_PX
              ? []
              : [
                  `${name}eased reach ${s.reach.x.toFixed(1)} x ${s.reach.y.toFixed(1)} px fills neither side of the room ${s.room.x} x ${s.room.y}: drawn smaller than the frame allows`,
                ]),
          ]
      : []),
  ]
}

// The most a pan from `a` to `b` may change the scale, as a fraction: the
// reach at a fixed scale moves by at most twice what one point's term moves,
// its drawn place by s times the reference's travel at the view's ends and its
// pull by the ease times the pan, and the reach is convex in the scale and 0
// at 0, so the scale at which it fits the room moves by at most that over the
// room
export function rateLimit(a, b) {
  const s = Math.max(a.scaleY, b.scaleY)
  const pan = b.moved.bp * b.pxPerBp
  return Math.max(
    b.onRuler ? 0 : (2 * (s * b.moved.x + FRAME_EASE.x * pan)) / b.room.x,
    (2 * (s * b.moved.y + FRAME_EASE.y * pan)) / b.room.y,
  )
}

// Runs in the page: the track's box, each node's drawn line, the edges a
// reader sees there, what covers a line on purpose (a label's backing), and
// what a rule or border sets apart from the drawing (a key's own column or
// box), all in page px. The edges are the track's own, every painted border
// and rule over the drawing, and the reference strip's band.
export function inkSceneIn(source) {
  const d = new Function(`return (${source})()`)()
  const canvas = document.querySelector('[data-testid="graph-genome-canvas"]')
  const layout = d.layoutResult
  if (!canvas || !layout) {
    return undefined
  }
  // page px, as a screenshot's clip takes them, whatever the window's scroll
  const rectOf = el => {
    const r = el.getBoundingClientRect()
    return {
      left: r.left + window.scrollX,
      right: r.right + window.scrollX,
      top: r.top + window.scrollY,
      bottom: r.bottom + window.scrollY,
      width: r.width,
      height: r.height,
    }
  }
  const box = rectOf(canvas)
  let track = { x0: box.left, y0: box.top, x1: box.right, y1: box.bottom }
  for (let el = canvas.parentElement; el; el = el.parentElement) {
    const style = getComputedStyle(el)
    if (style.overflowX !== 'visible' || style.overflowY !== 'visible') {
      const r = rectOf(el)
      track = {
        x0: Math.max(track.x0, r.left),
        y0: Math.max(track.y0, r.top),
        x1: Math.min(track.x1, r.right),
        y1: Math.min(track.y1, r.bottom),
      }
    }
  }
  const area = canvas.parentElement
  const seen = c => {
    const m = /rgba?\(([^)]*)\)/.exec(c)
    const v = m ? m[1].split(',').map(Number) : [0, 0, 0, 0]
    return (v[3] ?? 1) > 0 && Math.min(v[0], v[1], v[2]) < 240
  }
  const edges = [
    { x: track.x0 },
    { x: track.x1 },
    { y: track.y0 },
    { y: track.y1 },
  ]
  const covers = []
  const apart = []
  for (const el of area.querySelectorAll('*')) {
    const style = getComputedStyle(el)
    const r = rectOf(el)
    if (r.width > 0 && r.height > 0) {
      if (r.width <= 2 && seen(style.backgroundColor)) {
        edges.push({ x: (r.left + r.right) / 2, y0: r.top, y1: r.bottom })
        apart.push({ x0: r.left, y0: r.top, x1: track.x1, y1: r.bottom })
      }
      if (
        parseFloat(style.borderLeftWidth) > 0 &&
        seen(style.borderLeftColor)
      ) {
        apart.push({ x0: r.left, y0: r.top, x1: r.right, y1: r.bottom })
      }
      for (const [side, at] of [
        ['Left', { x: r.left, y0: r.top, y1: r.bottom }],
        ['Right', { x: r.right, y0: r.top, y1: r.bottom }],
        ['Top', { y: r.top, x0: r.left, x1: r.right }],
        ['Bottom', { y: r.bottom, x0: r.left, x1: r.right }],
      ]) {
        if (
          parseFloat(style[`border${side}Width`]) > 0 &&
          seen(style[`border${side}Color`])
        ) {
          edges.push(at)
        }
      }
      const bg = /rgba\([^)]*,\s*([\d.]+)\)/.exec(style.backgroundColor)
      if (bg && +bg[1] > 0 && +bg[1] < 1) {
        covers.push({ x0: r.left, y0: r.top, x1: r.right, y1: r.bottom })
      }
    }
  }
  const strip = document.querySelector('[data-testid="graph-reference-strip"]')
  const band = strip ? rectOf(strip).top + 12 : -Infinity
  const runs = d.drawnBatch?.nodeStrokeRuns
  const lines = Object.entries(layout.nodePositions).map(([id, line]) => ({
    id,
    drawn: (runs?.get(id)?.count ?? 0) > 0,
    points: line.map(p => ({
      x: box.left + p.x * d.scaleX + d.translateX,
      y: box.top + p.y * d.scaleY + d.translateY,
    })),
  }))
  return { track, edges, covers, apart, band, lines }
}

// A PNG's pixels, from 8-bit RGB or RGBA, non-interlaced, as a screenshot is
function decodePng(png) {
  const width = png.readUInt32BE(16)
  const height = png.readUInt32BE(20)
  const channels = png[25] === 6 ? 4 : 3
  const chunks = []
  for (let at = 8; at < png.length;) {
    const length = png.readUInt32BE(at)
    if (png.toString('ascii', at + 4, at + 8) === 'IDAT') {
      chunks.push(png.subarray(at + 8, at + 8 + length))
    }
    at += length + 12
  }
  const raw = inflateSync(Buffer.concat(chunks))
  const stride = width * channels
  const out = Buffer.alloc(height * stride)
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)]
    for (let x = 0; x < stride; x++) {
      const v = raw[y * (stride + 1) + 1 + x]
      const a = x >= channels ? out[y * stride + x - channels] : 0
      const b = y > 0 ? out[(y - 1) * stride + x] : 0
      const c =
        x >= channels && y > 0 ? out[(y - 1) * stride + x - channels] : 0
      const p = a + b - c
      const pa = Math.abs(p - a)
      const pb = Math.abs(p - b)
      const pc = Math.abs(p - c)
      const predicted = [
        0,
        a,
        b,
        (a + b) >> 1,
        pa <= pb && pa <= pc ? a : pb <= pc ? b : c,
      ][filter]
      out[y * stride + x] = (v + predicted) & 255
    }
  }
  return { width, height, channels, data: out }
}

const PAINT_WAIT_MS = 30_000

const clipOf = track => ({
  x: Math.floor(track.x0),
  y: Math.floor(track.y0),
  width: Math.ceil(track.x1 - track.x0),
  height: Math.ceil(track.y1 - track.y0),
})
const STEADY_TRIES = 20
const STEADY_GAP_MS = 500

// Whether a shot shows anything at all: a capture under load can come back
// as bare paper, which would read as a drawing with no ink
function showsInk(img) {
  for (let i = 0; i < img.data.length; i += img.channels) {
    if (Math.min(img.data[i], img.data[i + 1], img.data[i + 2]) < INK_BELOW) {
      return true
    }
  }
  return false
}

// The track as painted once three shots that show anything, each
// STEADY_GAP_MS after the last, agree, so neither a paint still on its way
// nor a capture that came back blank is read as the drawing. The capture is of
// the viewport as it stands: puppeteer's default shrinks the window to 1 px for
// a clip, on which JBrowse unmounts the view and mounts a new canvas.
async function steadyShot(page, clip) {
  let last
  let agreed = 0
  for (let i = 0; i < STEADY_TRIES && agreed < 3; i++) {
    const next = Buffer.from(
      await page.screenshot({ clip, captureBeyondViewport: false }),
    )
    if (showsInk(decodePng(next))) {
      agreed = last && next.equals(last) ? agreed + 1 : 1
      last = next
    }
    await new Promise(resolve => setTimeout(resolve, STEADY_GAP_MS))
  }
  return last && decodePng(last)
}

const INK_BELOW = 235
const NEAR_PX = 2
const RUN_PX = 8
const AT_EDGE_PX = 3
const LABEL_GAP_PX = 80

// Where a node's drawn line, on screen, stops while its geometry goes on
// inside the track: the screenshot is sampled along each line, and every
// stop must be at an edge the reader sees (the track's, a painted border or
// rule, the reference strip) or a gap a label's backing covers, after which
// the ink goes on. A line hidden under paper with no edge, and one that
// stops in open paper, both fail.
export async function inkProblems(page, source, where) {
  await page.mouse.move(0, 0)
  const painted = await page
    .waitForFunction(
      src => {
        const d = new Function(`return (${src})()`)()
        return !!d && d.geometryPainted && !d.morphing
      },
      { timeout: PAINT_WAIT_MS, polling: 100 },
      source,
    )
    .then(() => true)
    .catch(() => false)
  // the scene read on both sides of the shot, so the shot is of that scene
  const sceneOf = () => page.evaluate(inkSceneIn, source)
  let scene = await sceneOf()
  let img
  for (let i = 0; i < STEADY_TRIES && scene; i++) {
    const clip = clipOf(scene.track)
    img = await steadyShot(page, clip)
    const after = await sceneOf()
    const same = JSON.stringify(after) === JSON.stringify(scene)
    scene = after
    if (same) {
      break
    }
    img = undefined
  }
  if (!scene || !painted || !img) {
    return {
      problems: [
        `${where}: ${scene ? 'the drawing never held still to be read' : 'no drawing to read'}`,
      ],
      stops: 0,
    }
  }
  const { track, edges, covers, apart, band, lines } = scene
  const clip = clipOf(track)
  const ink = (x, y) => {
    for (let dy = -NEAR_PX; dy <= NEAR_PX; dy++) {
      for (let dx = -NEAR_PX; dx <= NEAR_PX; dx++) {
        const px = Math.round(x - clip.x + dx)
        const py = Math.round(y - clip.y + dy)
        if (px >= 0 && py >= 0 && px < img.width && py < img.height) {
          const i = (py * img.width + px) * img.channels
          if (
            Math.min(img.data[i], img.data[i + 1], img.data[i + 2]) < INK_BELOW
          ) {
            return true
          }
        }
      }
    }
    return false
  }
  const inside = p =>
    p.x > track.x0 + 1 &&
    p.x < track.x1 - 1 &&
    p.y > track.y0 + 1 &&
    p.y < track.y1 - 1
  const atEdge = p =>
    p.y <= band + AT_EDGE_PX ||
    edges.some(e =>
      e.x !== undefined
        ? Math.abs(p.x - e.x) <= AT_EDGE_PX &&
          (e.y0 === undefined ||
            (p.y >= e.y0 - AT_EDGE_PX && p.y <= e.y1 + AT_EDGE_PX))
        : Math.abs(p.y - e.y) <= AT_EDGE_PX &&
          (e.x0 === undefined ||
            (p.x >= e.x0 - AT_EDGE_PX && p.x <= e.x1 + AT_EDGE_PX)),
    )
  const covered = p =>
    covers.some(c => p.x >= c.x0 && p.x <= c.x1 && p.y >= c.y0 && p.y <= c.y1)
  const problems = []
  let stops = 0
  const bare = []
  for (const { id, drawn, points } of lines) {
    const samples = []
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1]
      const b = points[i]
      const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y)))
      for (let k = 0; k < n; k++) {
        samples.push({
          x: a.x + ((b.x - a.x) * k) / n,
          y: a.y + ((b.y - a.y) * k) / n,
        })
      }
    }
    const judged = p =>
      inside(p) &&
      !apart.some(r => p.x >= r.x0 && p.x <= r.x1 && p.y >= r.y0 && p.y <= r.y1)
    const runs = [[]]
    for (const p of samples) {
      if (judged(p)) {
        runs.at(-1).push({ ...p, ink: ink(p.x, p.y) })
      } else if (runs.at(-1).length > 0) {
        runs.push([])
      }
    }
    const stopsOn = list => {
      const found = []
      for (let i = 1; i < list.length; i++) {
        if (list[i - 1].ink && !list[i].ink) {
          let j = i
          while (j < list.length && !list[j].ink) {
            j++
          }
          const gap = list.slice(i, j)
          const resumes = j < list.length
          const labelled =
            resumes && gap.length <= LABEL_GAP_PX && gap.every(covered)
          if (gap.length >= RUN_PX && !labelled) {
            found.push(list[i - 1])
          }
        }
      }
      return found
    }
    const open = runs.flat().filter(p => !covered(p))
    if (drawn && open.length >= RUN_PX && !open.some(p => p.ink)) {
      bare.push(`node ${id}`)
    }
    const found = runs.flatMap(run => [
      ...stopsOn(run),
      ...stopsOn([...run].reverse()),
    ])
    for (const q of found) {
      stops++
      if (!atEdge(q)) {
        problems.push(
          `node ${id} stops at ${(q.x - track.x0).toFixed(0)},${(q.y - track.y0).toFixed(0)}`,
        )
      }
    }
  }
  const through = await drawnAboveStrip(page, img, clip, band)
  return {
    problems: [
      ...(problems.length > 0
        ? [
            `${where}: ${problems.length} drawn lines stop inside the track short of any edge a reader sees, where the line goes on: ${problems.slice(0, 5).join('; ')}`,
          ]
        : []),
      ...(bare.length > 0
        ? [
            `${where}: ${bare.length} drawn nodes in the track show no ink along their lines: ${bare.slice(0, 5).join('; ')}`,
          ]
        : []),
      ...(through === undefined
        ? [`${where}: no capture showed the track with its drawing hidden`]
        : []),
      ...(through > STRIP_NOISE_PX
        ? [
            `${where}: the drawing shows at ${through} px above the reference strip's lower edge, through or beside it`,
          ]
        : []),
    ],
    stops,
    through,
  }
}

const STRIP_NOISE_PX = 3

// The px of two shots of one clip that differ, over rows from to until
function changedPx(a, b, from, until) {
  let changed = 0
  for (let y = from; y < until; y++) {
    for (let x = 0; x < a.width; x++) {
      const i = (y * a.width + x) * a.channels
      const j = (y * b.width + x) * b.channels
      if (
        Math.max(
          Math.abs(a.data[i] - b.data[j]),
          Math.abs(a.data[i + 1] - b.data[j + 1]),
          Math.abs(a.data[i + 2] - b.data[j + 2]),
        ) > 16
      ) {
        changed++
      }
    }
  }
  return changed
}

const showDrawing = (page, shown) =>
  page.evaluate(
    visibility => {
      document.querySelector(
        '[data-testid="graph-genome-canvas"]',
      ).style.visibility = visibility
    },
    shown ? '' : 'hidden',
  )

// How many px above the strip's lower edge change when the drawing's canvas
// is hidden: the strip's lower edge is the drawing's top edge, so none should.
// Undefined where the drawing below the strip is still in the capture, which
// then says nothing about what is above it.
async function drawnAboveStrip(page, img, clip, band) {
  const rows = Math.min(img.height, Math.floor(band - clip.y))
  if (rows <= 0) {
    return 0
  }
  await showDrawing(page, false)
  const bare = await steadyShot(page, clip)
  await showDrawing(page, true)
  return bare && changedPx(img, bare, rows, img.height) > 0
    ? changedPx(img, bare, 0, rows)
    : undefined
}
