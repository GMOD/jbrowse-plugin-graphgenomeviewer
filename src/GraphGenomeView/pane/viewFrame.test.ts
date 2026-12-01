import { expect, test } from 'vitest'

import { FRAME_EASE, frameParts, viewFrame, widestPart } from './viewFrame'

import type { Graph, LayoutResult } from '@jbrowse/bandage-core/types'

const PADS = { padLeft: 10, padTop: 30, padRight: 10, padBottom: 10 }
const BOX = { width: 1020, height: 440 }
const ROOM = { x: 1000, y: 400 }
const CUT = { start: 0, end: 4000 }

const windowAt = (start: number, span = 1000) => ({
  refName: 'chr1',
  assemblyName: 'ref',
  start,
  end: start + span,
  bpPerPx: span / BOX.width,
  span,
  regionStart: 0,
  regionEnd: 4000,
})

function partsOf(
  at: (bp: number) => { x: number; y: number },
  allele?: { x: number; y: number }[],
) {
  const bps = Array.from({ length: 161 }, (_, i) => i * 25)
  const pieces = bps.slice(1).map((bp1, i) => {
    const bp0 = bps[i]!
    const a = at(bp0)
    const b = at(bp1)
    return { bp0, bp1, x0: a.x, x1: b.x, y0: a.y, y1: b.y }
  })
  const reference = (id: string, start: number, length: number) => ({
    id,
    name: id,
    length,
    depth: 1,
    stable: { refName: 'chr1', start, rank: 0 },
  })
  const graph: Graph = {
    name: 'g',
    nodes: [
      reference('r1', 0, 1500),
      reference('r2', 1600, 2400),
      { id: 'a', name: 'a', length: 300, depth: 1 },
    ],
    edges: [
      { from: 'r1', to: 'a', fromStrand: '+', toStrand: '+' },
      { from: 'a', to: 'r2', fromStrand: '+', toStrand: '+' },
    ],
  }
  const layout: LayoutResult = { nodePositions: { a: allele ?? [] } }
  return frameParts(
    graph,
    layout,
    { pieces, ends: [] },
    new Set(['r1', 'r2', 'a']),
  )
}

const turn = (bp: number) => (bp / 4000) * Math.PI * 1.7
const curled = (bp: number) => ({
  x: 300 * Math.cos(turn(bp)),
  y: 300 * Math.sin(turn(bp)),
})
const straight = (bp: number) => ({ x: bp / 4, y: 7 })
const loop = [
  { x: -300, y: 150 },
  { x: -500, y: 260 },
  { x: -260, y: 190 },
]

const frameAt = (
  parts: ReturnType<typeof partsOf>,
  start: number,
  span?: number,
) => viewFrame(parts, CUT, windowAt(start, span), BOX, PADS)!

test('a straight reference keeps the ruler scale and place', () => {
  const parts = partsOf(straight)
  for (const start of [0, 700, 3000]) {
    const { scale, translateX } = frameAt(parts, start)
    expect(scale).toBeCloseTo(4)
    expect((start / 4) * scale + translateX).toBeCloseTo(PADS.padLeft)
  }
})

test('the reference in the window, and an allele that meets it, are whole in the pads', () => {
  const parts = partsOf(curled, loop)
  for (let start = 0; start <= 3000; start += 50) {
    const t = frameAt(parts, start)
    const points = [
      ...Array.from({ length: 41 }, (_, i) => curled(start + i * 25)),
      ...(start <= 1600 && start + 1000 >= 1500 ? loop : []),
    ]
    for (const p of points) {
      const x = p.x * t.scale + t.translateX
      const y = p.y * t.scale + t.translateY
      expect(x).toBeGreaterThanOrEqual(PADS.padLeft - 0.01)
      expect(x).toBeLessThanOrEqual(BOX.width - PADS.padRight + 0.01)
      expect(y).toBeGreaterThanOrEqual(PADS.padTop - 0.01)
      expect(y).toBeLessThanOrEqual(BOX.height - PADS.padBottom + 0.01)
    }
  }
})

test('a pan changes the scale no faster than the ease over the room, as a site enters too', () => {
  const parts = partsOf(curled, loop)
  const fastest = 2 * Math.max(FRAME_EASE.x / ROOM.x, FRAME_EASE.y / ROOM.y)
  for (let start = 0; start < 3000; start += 1) {
    const a = frameAt(parts, start)
    const b = frameAt(parts, start + 1)
    expect(Math.abs(Math.log(b.scale / a.scale))).toBeLessThanOrEqual(
      fastest * 1.001,
    )
  }
})

test('a zoom in inside the cut never draws it smaller, and draws it larger where it is curled', () => {
  const parts = partsOf(curled, loop)
  const scales = [0, 1, 2, 3, 4].map(i => {
    const span = 1000 / Math.SQRT2 ** i
    return frameAt(parts, 2000 - span / 2, span).scale
  })
  scales.slice(1).forEach((scale, i) => {
    expect(scale).toBeGreaterThan(scales[i]! * 1.02)
  })
})

test('a window past the cut frames the cut end', () => {
  const parts = partsOf(curled, loop)
  expect(frameAt(parts, 3400)).toEqual(frameAt(parts, 3000))
})

test('the widest part holds any window of its span', () => {
  const parts = partsOf(curled)
  const { w, h } = widestPart(parts, 1000)
  for (let start = 0; start <= 3000; start += 100) {
    const at = Array.from({ length: 41 }, (_, i) => curled(start + i * 25))
    for (const a of at) {
      for (const b of at) {
        expect(a.x - b.x).toBeLessThanOrEqual(w + 1e-6)
        expect(a.y - b.y).toBeLessThanOrEqual(h + 1e-6)
      }
    }
  }
})
