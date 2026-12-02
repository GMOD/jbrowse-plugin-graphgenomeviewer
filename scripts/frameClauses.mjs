// What a track's frame promises, read off the page by frameStateIn and held
// to by the clauses below, which both gates share. Under the frame 'view' the
// reference in view, and every counted node and every link between counted
// nodes whose stretch of the reference meets the view, are whole inside the
// pads; the scale is the largest that fits them with the rest eased in by
// FRAME_EASE; a pan changes it no faster than that ease allows; and the same
// view frames the same however it was reached. Under either frame no drawn
// line stops inside the track short of its edges and of the key over it,
// where what was loaded goes on; the track menu's own state agrees with the
// frame it draws.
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
    x: p.x * d.scale + d.translateX,
    y: p.y * d.scale + d.translateY,
  })
  const own = id => (id.endsWith('-') ? '-' : '+')
  const readsOwn = (id, strand) => (strand ?? own(id)) === own(id)
  const positions = layout?.nodePositions ?? {}
  const routes = layout?.deletionRoutes ?? {}
  const linkLine = (edge, i) => {
    const from = positions[edge.from]
    const to = positions[edge.to]
    return routes[i]?.length
      ? routes[i]
      : from?.length && to?.length
        ? [
            readsOwn(edge.from, edge.fromStrand) ? from.at(-1) : from[0],
            readsOwn(edge.to, edge.toStrand) ? to[0] : to.at(-1),
          ]
        : []
  }

  // Where a drawn line stops short of the track while the sequence goes on.
  // Read off the page, not the display's clip getters: the part of the
  // drawing's canvas left to see is its box inside every clipping ancestor
  // (the track's own edges), less its CSS clip-path inset and mask; a line
  // that leaves that part anywhere but at the track's edges, and not under
  // an opaque element stacked over the canvas (the key's paper) or the
  // painted reference strip, ends where nothing ends
  const falseEnds = []
  const canvas = document.querySelector('[data-testid="graph-genome-canvas"]')
  if (layout && graph && canvas) {
    const page = canvas.getBoundingClientRect()
    let track = { x0: page.left, y0: page.top, x1: page.right, y1: page.bottom }
    for (let el = canvas.parentElement; el; el = el.parentElement) {
      const style = getComputedStyle(el)
      if (style.overflowX !== 'visible' || style.overflowY !== 'visible') {
        const r = el.getBoundingClientRect()
        track = {
          x0: Math.max(track.x0, r.left),
          y0: Math.max(track.y0, r.top),
          x1: Math.min(track.x1, r.right),
          y1: Math.min(track.y1, r.bottom),
        }
      }
    }
    const style = getComputedStyle(canvas)
    const inset = /inset\(([^)]*)\)/.exec(style.clipPath)
    const [top, right, bottom, left] = (() => {
      const v = inset ? inset[1].split(/\s+/).map(parseFloat) : [0]
      return [v[0], v[1] ?? v[0], v[2] ?? v[0], v[3] ?? v[1] ?? v[0]]
    })()
    const mask = style.maskImage || style.webkitMaskImage || 'none'
    const masked = mask === 'none' ? null : /([\d.]+)px/.exec(mask)
    const seen = {
      x0: Math.max(track.x0, page.left + left),
      y0: Math.max(
        track.y0,
        page.top + top,
        page.top + (masked ? +masked[1] : 0),
      ),
      x1: Math.min(track.x1, page.right - right),
      y1: Math.min(track.y1, page.bottom - bottom),
    }
    // an element stacked over the canvas, among the pane's own, with an opaque
    // fill at a point
    const area = canvas.parentElement
    const zOf = el => Number(getComputedStyle(el).zIndex) || 0
    const canvasZ = zOf(canvas)
    const paneChild = el => {
      let c = el
      while (c && c.parentElement !== area) {
        c = c.parentElement
      }
      return c
    }
    const paperOver = (x, y) =>
      document.elementsFromPoint(x, y).some(el => {
        const child = area.contains(el) ? paneChild(el) : undefined
        const bg = getComputedStyle(el).backgroundColor
        const alpha = /rgba\([^)]*,\s*([\d.]+)\)/.exec(bg)
        return (
          !!child &&
          child !== canvas &&
          zOf(child) > canvasZ &&
          bg.startsWith('rgb') &&
          (!alpha || +alpha[1] === 1)
        )
      })
    const strip = document.querySelector(
      '[data-testid="graph-reference-strip"]',
    )
    const stripInk = strip?.getContext('2d')
    const stripBox = strip?.getBoundingClientRect()
    const SLACK = 1.5
    const covered = (x, y) =>
      [
        [0, 0],
        [-SLACK, 0],
        [SLACK, 0],
        [0, -SLACK],
        [0, SLACK],
      ].some(([dx, dy]) => paperOver(x + dx, y + dy)) ||
      (!!stripInk &&
        [-SLACK, 0, SLACK].some(dy => {
          const sx = Math.round(
            ((x - stripBox.left) * strip.width) / stripBox.width,
          )
          const sy = Math.round(
            ((y + dy - stripBox.top) * strip.height) / stripBox.height,
          )
          return (
            sx >= 0 &&
            sy >= 0 &&
            sx < strip.width &&
            sy < strip.height &&
            stripInk.getImageData(sx, sy, 1, 1).data[3] > 0
          )
        }))
    const atTrackEdge = (x, y) =>
      Math.abs(x - track.x0) <= 0.5 ||
      Math.abs(x - track.x1) <= 0.5 ||
      Math.abs(y - track.y0) <= 0.5 ||
      Math.abs(y - track.y1) <= 0.5
    const onPage = p => ({
      x: page.left + p.x * d.scale + d.translateX,
      y: page.top + p.y * d.scale + d.translateY,
    })
    const lines = [
      ...Object.entries(positions).map(([id, line]) => [`node ${id}`, line]),
      ...graph.edges.map((edge, i) => [
        `link ${edge.from}>${edge.to}`,
        linkLine(edge, i),
      ]),
    ]
    const edges = [
      ['x', seen.x0],
      ['x', seen.x1],
      ['y', seen.y0],
      ['y', seen.y1],
    ]
    for (const [name, line] of lines) {
      const ends = []
      for (let i = 1; i < line.length; i++) {
        const a = onPage(line[i - 1])
        const b = onPage(line[i])
        for (const [axis, at] of edges) {
          const other = axis === 'x' ? 'y' : 'x'
          if ((a[axis] - at) * (b[axis] - at) < 0) {
            const f = (at - a[axis]) / (b[axis] - a[axis])
            const q = {
              [axis]: at,
              [other]: a[other] + (b[other] - a[other]) * f,
            }
            const within =
              q.x >= seen.x0 - 0.5 &&
              q.x <= seen.x1 + 0.5 &&
              q.y >= seen.y0 - 0.5 &&
              q.y <= seen.y1 + 0.5
            if (within && !atTrackEdge(q.x, q.y) && !covered(q.x, q.y)) {
              ends.push(q)
            }
          }
        }
      }
      if (ends.length > 0) {
        const q = ends[0]
        falseEnds.push(
          `${name} at ${(q.x - page.left).toFixed(0)},${(q.y - page.top).toFixed(0)}`,
        )
      }
    }
  }
  const base = {
    frame: d.frame,
    framesView: d.framesView,
    trackFit: d.trackFit,
    paneWidth: d.paneWidth,
    falseEnds: falseEnds.slice(0, 5),
    falseEndCount: falseEnds.length,
    scale: d.scale,
    translateX: d.translateX,
    translateY: d.translateY,
    layoutId,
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
  for (const n of graph.nodes) {
    const span = spans.get(n.id)
    if (counted.has(n.id) && !backbone(n) && span) {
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
      for (const at of linkLine(edge, i)) {
        points.push({ kind: `link ${edge.from}>${edge.to}`, at, away })
      }
    }
  })

  const cutOff = []
  const reach = { x: [Infinity, -Infinity], y: [Infinity, -Infinity] }
  for (const { kind, at, away } of points) {
    const s = toScreen(at)
    if (
      away === 0 &&
      (s.x < pads.padLeft - 1 ||
        s.x > box.width - pads.padRight + 1 ||
        s.y < pads.padTop - 1 ||
        s.y > box.height - pads.padBottom + 1)
    ) {
      cutOff.push(`${kind} at ${s.x.toFixed(0)},${s.y.toFixed(0)}`)
    }
    for (const axis of ['x', 'y']) {
      const drawn = at[axis] * d.scale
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
    cutOff: cutOff.slice(0, 5),
    cutOffCount: cutOff.length,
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
    ...(s.falseEndCount > 0
      ? [
          `${name}${s.falseEndCount} lines stop inside the track, short of its edges and of anything over them, where what was loaded goes on: ${s.falseEnds.join('; ')}`,
        ]
      : []),
    ...(s.framesView && !s.waiting
      ? s.seen === undefined
        ? [`${name}framed by the view with no held cut or window to frame`]
        : [
            ...(s.held > 0 ? [] : [`${name}nothing in view to hold whole`]),
            ...(s.cutOffCount > 0
              ? [
                  `${name}${s.cutOffCount} points of what meets the view lie outside the pads: ${s.cutOff.join('; ')}`,
                ]
              : []),
            ...(s.reach.x <= s.room.x + SLACK_PX &&
            s.reach.y <= s.room.y + SLACK_PX
              ? []
              : [
                  `${name}eased reach ${s.reach.x.toFixed(1)} x ${s.reach.y.toFixed(1)} px overflows the room ${s.room.x} x ${s.room.y}`,
                ]),
            ...(s.reach.x >= s.room.x - SLACK_PX ||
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
  const s = Math.max(a.scale, b.scale)
  const pan = b.moved.bp * b.pxPerBp
  return Math.max(
    (2 * (s * b.moved.x + FRAME_EASE.x * pan)) / b.room.x,
    (2 * (s * b.moved.y + FRAME_EASE.y * pan)) / b.room.y,
  )
}

// Each step of a pan over one held layout, framed by the view, against
// rateLimit; and how many steps the limit was under 1 for, where it can fail
export function rateProblems(reads, where) {
  let bites = 0
  const problems = []
  reads.forEach((b, i) => {
    const a = reads[i - 1]
    if (a && b.moved && a.framesView && b.framesView) {
      const limit = rateLimit(a, b)
      const ratio = Math.min(a.scale, b.scale) / Math.max(a.scale, b.scale)
      bites += limit < 1 ? 1 : 0
      if (ratio < 1 - limit - 1e-9) {
        problems.push(
          `${where} read ${i}: scale ${a.scale.toFixed(4)} then ${b.scale.toFixed(4)} over ${b.moved.bp.toFixed(0)} bp, faster than the ease allows (${(1 - ratio).toFixed(3)} > ${limit.toFixed(3)})`,
        )
      }
    }
  })
  return { problems, bites }
}

const close = (a, b, tolerance) =>
  a !== undefined && b !== undefined && Math.abs(a - b) <= tolerance

// The same view, cut and layout framed the same however it was reached
export function sameFrameProblems(a, b, what) {
  const sameView =
    a.window &&
    b.window &&
    Math.abs(a.window.start - b.window.start) <= 1 &&
    Math.abs(a.window.end - b.window.end) <= 1
  return a.cut !== b.cut || a.hash !== b.hash || !sameView
    ? []
    : close(a.scale, b.scale, 1e-3 * Math.abs(a.scale)) &&
        close(a.translateX, b.translateX, 1) &&
        close(a.translateY, b.translateY, 1)
      ? []
      : [
          `${what}: the same view framed at scale ${a.scale} (${a.translateX}, ${a.translateY}) and ${b.scale} (${b.translateX}, ${b.translateY})`,
        ]
}
