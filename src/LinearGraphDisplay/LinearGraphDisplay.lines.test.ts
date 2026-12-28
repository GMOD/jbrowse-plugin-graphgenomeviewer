import {
  SETTLE_MS,
  WIDTH_PX,
  createEnvironment,
  fakeRenderer,
  wait,
} from './displayTestSupport'

import type { SubgraphCutOptions, SubgraphRegion } from '../GetSubgraph'
import type { LinearGraphDisplayModel } from './model'

const CONTIG = 200_000_000

// What GetWalkLines answers for the track: its lines' floor, that it has none, or
// why the events file could not be used
type Lines = { floor: number } | 'none' | Error | Promise<{ floor: number }>

const LINES: Lines = { floor: 1000 }

interface Asked {
  region: SubgraphRegion
  opts: SubgraphCutOptions
}

// A track over `windowBp` at `at`, whose cuts over `refuseAbove` bp are refused as
// ones graph-fold will not draw, those of the coarse pair too with `refuseCoarse`
async function wideTrack({
  lines = LINES,
  windowBp = 40_000_000,
  track = 'walk-events',
  display = {},
  refuseAbove = Infinity,
  refuseCoarse = false,
} = {}) {
  const env = createEnvironment({ paths: 'twins', contig: CONTIG })
  const answer = env.rpcCall.getMockImplementation()!
  const state = { lines, refuseAbove }
  env.rpcCall.mockImplementation((sid, method, args) => {
    return method === 'GetWalkLines'
      ? state.lines instanceof Error
        ? Promise.reject(state.lines)
        : Promise.resolve(state.lines === 'none' ? undefined : state.lines)
      : method === 'GetSubgraph' &&
          args.region.end - args.region.start > state.refuseAbove &&
          (refuseCoarse || args.opts?.tier !== 'coarse')
        ? Promise.reject(
            Object.assign(new Error('No graph is drawn here: too many steps'), {
              name: 'LinesRefusedError',
              regionTooLarge: true,
            }),
          )
        : answer(sid, method, args)
  })
  const { view } = env
  const goTo = async (start: number, bp: number) => {
    view.zoomTo(bp / WIDTH_PX)
    view.scrollTo(start / view.bpPerPx)
    await wait(SETTLE_MS)
  }
  view.zoomTo(windowBp / WIDTH_PX)
  view.scrollTo(80_000_000 / view.bpPerPx)
  view.showTrack(track, {}, { type: 'LinearGraphDisplay', ...display })
  const pane = view.tracks[0]!.displays[0] as LinearGraphDisplayModel
  pane.startRenderingBackend(fakeRenderer())
  await wait(SETTLE_MS)
  const calls = (name: string) =>
    env.rpcCall.mock.calls.flatMap(([, method, args]) =>
      method === name ? [args as unknown as Asked] : [],
    )
  return {
    ...env,
    state,
    pane,
    goTo,
    questions: () => calls('GetWalkLines').length,
    reads: () =>
      calls('GetSubgraph').map(({ region, opts }) => ({
        bp: region.end - region.start,
        lines: opts.lines,
        foldBelowBp: opts.foldBelowBp,
        ...(opts.tier ? { tier: opts.tier } : {}),
      })),
  }
}

beforeEach(() => {
  console.error = vi.fn()
})

test('a window over the bp cap is read from the lines at its own fold, one under it from the walk file, and each zoom across it reads anew', async () => {
  const { pane, goTo, reads, questions } = await wideTrack()
  expect(pane.regionTooLarge).toBe(false)
  expect(pane.displayPhase).toBe('ready')
  expect(reads()).toHaveLength(1)
  const [wide] = reads()
  expect(wide!.lines).toBe('only')
  expect(wide!.bp).toBeGreaterThan(40_000_000)
  expect(wide!.foldBelowBp).toBe(pane.cutFoldBp)
  expect(wide!.foldBelowBp).toBeGreaterThanOrEqual(400_000)
  expect(pane.foldedBelowBp).toBe(wide!.foldBelowBp)

  await goTo(90_000_000, 2_000_000)
  const near = reads().at(-1)!
  expect(reads()).toHaveLength(2)
  expect(near.lines).not.toBe('only')
  expect(near.bp).toBeLessThanOrEqual(5_000_000)
  expect(near.foldBelowBp).toBeLessThan(41_000)
  expect(pane.foldedBelowBp).toBe(near.foldBelowBp)

  await goTo(80_000_000, 80_000_000)
  const far = reads().at(-1)!
  expect(reads()).toHaveLength(3)
  expect(far.lines).toBe('only')
  expect(far.foldBelowBp).toBeGreaterThanOrEqual(800_000)
  expect(pane.foldedBelowBp).toBe(far.foldBelowBp)
  // the file was asked once what its lines fold at
  expect(questions()).toBe(1)
}, 30_000)

test('a whole chromosome is cut once', async () => {
  const { pane, reads } = await wideTrack({ windowBp: CONTIG })
  expect(reads()).toEqual([
    { bp: CONTIG, lines: 'only', foldBelowBp: pane.cutFoldBp },
  ])
  expect(pane.graph?.threadFold?.haplotypes).toBe(3)
})

test('a track is asked what its lines fold at only for a window over the cap, and one with no events file never', async () => {
  const near = await wideTrack({ windowBp: 2_000_000 })
  expect(near.reads().length).toBeGreaterThan(0)
  expect(near.questions()).toBe(0)
  const none = await wideTrack({ track: 'walk-indexed' })
  expect(none.questions()).toBe(0)
  expect(none.reads()).toEqual([])
  expect(none.pane.regionTooLarge).toBe(true)
})

test('an events file without lines leaves the cap and its notice as they were', async () => {
  const { pane, goTo, reads, questions } = await wideTrack({ lines: 'none' })
  const none = await wideTrack({ track: 'walk-indexed' })
  expect(pane.displayPhase).toBe('tooLarge')
  expect(pane.regionTooLargeReason).toBe(
    'Region too large for a graph cut (40 Mb, max 5 Mb)',
  )
  expect(none.pane.regionTooLargeReason).toBe(pane.regionTooLargeReason)
  expect(reads()).toEqual([])
  await goTo(20_000_000, 60_000_000)
  expect(questions()).toBe(1)
  await goTo(20_000_000, 2_000_000)
  expect(reads().every(read => read.bp <= 5_000_000)).toBe(true)
  expect(pane.hasGraph).toBe(true)
}, 30_000)

test('an events file of another walk file is said beside the cap, and asked of again once the view has been under it', async () => {
  const { pane, goTo, state, reads, questions } = await wideTrack({
    lines: new Error('The events file was built from another walk file'),
  })
  expect(pane.regionTooLargeReason).toMatch(
    /max 5 Mb\)\. The events file, .* built from another walk file$/,
  )
  expect(reads()).toEqual([])
  await goTo(20_000_000, 60_000_000)
  expect(questions()).toBe(1)
  state.lines = LINES
  await goTo(20_000_000, 2_000_000)
  await goTo(20_000_000, 60_000_000)
  expect(questions()).toBe(2)
  expect(reads().at(-1)?.lines).toBe('only')
  expect(pane.regionTooLarge).toBe(false)
}, 30_000)

test('the window is loading, and neither too large nor ready, until the events file has answered', async () => {
  let answer = (_: { floor: number }) => {}
  const { pane, reads } = await wideTrack({
    lines: new Promise(resolve => {
      answer = resolve
    }),
  })
  expect(pane.displayPhase).toBe('loading')
  expect(pane.regionTooLarge).toBe(false)
  expect(pane.svgReady).toBe(false)
  expect(reads()).toEqual([])
  answer({ floor: 1000 })
  await wait(SETTLE_MS)
  expect(pane.displayPhase).toBe('ready')
  expect(reads()).toHaveLength(1)
}, 30_000)

test('a zoom out over the cap from a window drawn is loading while the events file is asked, with that drawing not to be exported', async () => {
  let answer = (_: { floor: number }) => {}
  const { pane, goTo } = await wideTrack({
    windowBp: 2_000_000,
    lines: new Promise(resolve => {
      answer = resolve
    }),
  })
  expect(pane.displayPhase).toBe('ready')
  await goTo(80_000_000, 40_000_000)
  expect(pane.hasGraph).toBe(true)
  expect(pane.displayPhase).toBe('loading')
  expect(pane.svgReady).toBe(false)
  answer({ floor: 1000 })
  await wait(SETTLE_MS)
  expect(pane.displayPhase).toBe('ready')
}, 30_000)

test.each([
  [
    'drawing',
    (pane: LinearGraphDisplayModel) => {
      pane.setDrawing('bandage')
    },
  ],
  [
    'layout',
    (pane: LinearGraphDisplayModel) => {
      pane.setLayoutMode('tubemapref')
    },
  ],
])(
  'a %s that folds no threads, chosen over a window under the cap in a cut held from the lines, cuts no more than the cap',
  async (_, choose) => {
    const { pane, goTo, reads } = await wideTrack({ windowBp: 6_000_000 })
    await goTo(81_000_000, 4_500_000)
    expect(reads()).toHaveLength(1)
    expect(reads()[0]!.bp).toBeGreaterThan(5_000_000)
    choose(pane)
    await wait(SETTLE_MS)
    expect(reads()).toHaveLength(2)
    expect(reads()[1]!.bp).toBeLessThanOrEqual(5_000_000)
  },
  30_000,
)

test('a layout or a drawing that folds no threads is too large for the window, and the threads come back with no further read', async () => {
  const { pane, reads } = await wideTrack()
  const threads = pane.graph?.threadFold
  expect(threads).toBeDefined()
  for (const [leave, back] of [
    [
      () => {
        pane.setLayoutMode('tubemapref')
      },
      () => {
        pane.setLayoutMode('force')
      },
    ],
    [
      () => {
        pane.setDrawing('bandage')
      },
      () => {
        pane.setDrawing('threads')
      },
    ],
  ] as const) {
    leave()
    await wait(SETTLE_MS)
    expect(pane.displayPhase).toBe('tooLarge')
    back()
    await wait(SETTLE_MS)
    expect(pane.displayPhase).toBe('ready')
    expect(pane.graph?.threadFold).toBe(threads)
    expect(reads()).toHaveLength(1)
  }
}, 30_000)

test('a cut of the window alone, as an anchored layout makes, is not read whole from the walk file for a drawing that folds no threads', async () => {
  const { pane, reads } = await wideTrack({
    display: { layout: { mode: 'anchored' } },
  })
  expect(pane.cutRung).toBe('window')
  expect(reads()).toHaveLength(1)
  pane.setDrawing('bandage')
  await wait(SETTLE_MS)
  expect(pane.displayPhase).toBe('tooLarge')
  expect(reads()).toHaveLength(1)
})

test('threads chosen again over another window than the one they were left at are read for it', async () => {
  const { pane, goTo, reads } = await wideTrack()
  pane.setDrawing('bandage')
  await wait(SETTLE_MS)
  await goTo(10_000_000, 20_000_000)
  expect(pane.displayPhase).toBe('tooLarge')
  pane.setDrawing('threads')
  await wait(SETTLE_MS)
  expect(pane.displayPhase).toBe('ready')
  expect(reads()).toHaveLength(2)
  expect(pane.graphRegion).toEqual(pane.cutRegion)
  expect(pane.graphRegion!.start).toBeLessThanOrEqual(10_000_000)
}, 30_000)

test('a zoom in after a layout that folds no threads draws nothing of the fold held before it', async () => {
  const { pane, goTo, reads } = await wideTrack({ windowBp: 6_000_000 })
  pane.setLayoutMode('tubemapref')
  await wait(SETTLE_MS)
  expect(pane.regionTooLarge).toBe(true)
  // by less than the zoom that would fold anew
  await goTo(81_000_000, 4_900_000)
  expect(reads()).toHaveLength(2)
  expect(reads().at(-1)!.lines).not.toBe('only')
  expect(reads().at(-1)!.bp).toBeLessThanOrEqual(5_000_000)
}, 30_000)

test('why graph-fold draws no graph of the lines is shown, and a window twice as wide, folded further, is tried', async () => {
  const { pane, goTo, state, reads } = await wideTrack({ refuseAbove: 0 })
  expect(pane.displayPhase).toBe('error')
  expect((pane.error as Error).message).toBe(
    'No graph is drawn here: too many steps',
  )
  const tried = reads().length
  state.refuseAbove = Infinity
  // near the same width, the refusal stands
  await goTo(82_000_000, 44_000_000)
  expect(reads()).toHaveLength(tried)
  expect(pane.error).toBeDefined()
  await goTo(40_000_000, 90_000_000)
  expect(reads()).toHaveLength(tried + 1)
  expect(pane.error).toBeUndefined()
  expect(pane.hasGraph).toBe(true)
}, 30_000)

test('a whole chromosome refused is not read a second time for the same region', async () => {
  const { pane, reads } = await wideTrack({ windowBp: CONTIG, refuseAbove: 0 })
  expect(reads()).toHaveLength(1)
  expect(pane.displayPhase).toBe('error')
  expect((pane.error as Error).message).toMatch(/too many steps/)
})

test('a window refused draws nothing of the one before it', async () => {
  const { pane, goTo, state } = await wideTrack({ windowBp: 2_000_000 })
  expect(pane.hasGraph).toBe(true)
  state.refuseAbove = 5_000_000
  await goTo(20_000_000, 60_000_000)
  expect(pane.displayPhase).toBe('error')
  expect(pane.svgReady).toBe(true)
  expect(pane.graphViewSpec).toBeUndefined()
  expect(pane.hasGraph).toBe(false)
  // nor of a narrower one gone back to between
  await goTo(20_000_000, 2_000_000)
  expect(pane.hasGraph).toBe(true)
  await goTo(20_000_000, 60_000_000)
  expect((pane.error as Error).message).toMatch(/too many steps/)
  expect(pane.hasGraph).toBe(false)
  // and other options than those refused may fit
  state.refuseAbove = Infinity
  pane.setSubgraphHaplotypes(['HG1'])
  await wait(SETTLE_MS)
  expect(pane.displayPhase).toBe('ready')
}, 30_000)

test('a fold stated under what the lines have keeps the cap', async () => {
  const { pane, reads } = await wideTrack({
    display: { transform: [{ type: 'fold', threshold: 500 }] },
  })
  expect(pane.regionTooLarge).toBe(true)
  expect(reads()).toEqual([])
})

test('a fold stated over a window drawn from the lines reads them again at that size', async () => {
  const { pane, reads } = await wideTrack()
  pane.writeSpec(['transform'], [{ type: 'fold', threshold: 2_000_000 }])
  await wait(SETTLE_MS)
  expect(reads().at(-1)!.foldBelowBp).toBe(2_000_000)
  expect(pane.foldedBelowBp).toBe(2_000_000)
  pane.writeSpec(['transform'], [{ type: 'fold', threshold: 'auto' }])
  await wait(SETTLE_MS)
  expect(pane.foldedBelowBp).toBeLessThan(1_000_000)
  pane.writeSpec(['transform'], [{ type: 'fold', threshold: 500 }])
  await wait(SETTLE_MS)
  expect(pane.displayPhase).toBe('tooLarge')
}, 30_000)

test('a graph genome view opened from a window drawn from lines states the fold, and keeps the cap that sends it to them', async () => {
  const { pane } = await wideTrack()
  const { spec, loadedRegion } = pane.graphViewSpec!
  expect(loadedRegion.end - loadedRegion.start).toBe(40_000_000)
  expect(spec.transform).toEqual([{ type: 'fold', threshold: pane.cutFoldBp }])
  expect(spec.data?.limits?.bp).toBe(5_000_000)
})

test('a saved session of a window drawn from lines draws it again', async () => {
  const { pane, view } = await wideTrack()
  const saved = {
    cutRegion: pane.cutRegion,
    cutFoldBp: pane.cutFoldBp,
    cutRung: pane.cutRung,
  }
  view.hideTrack('walk-events')
  const restored = await wideTrack({ display: saved })
  expect(restored.pane.displayPhase).toBe('ready')
  expect(restored.questions()).toBe(1)
  expect(restored.reads()).toEqual([
    {
      bp: saved.cutRegion!.end - saved.cutRegion!.start,
      lines: 'only',
      foldBelowBp: saved.cutFoldBp,
    },
  ])
}, 30_000)

// A track with a coarse pair too, which takes over at 1,000 bp a px: 1 Mb here
const tieredTrack = (opts: Parameters<typeof wideTrack>[0] = {}) =>
  wideTrack({ track: 'walk-events-tiered', ...opts })

describe('on a track that also has a coarse pair', () => {
  test('past its zoom the lines are drawn in its place, under the bp cap as over it, and the walk file short of it', async () => {
    const { pane, goTo, reads, questions } = await tieredTrack({
      windowBp: 400_000,
    })
    expect(reads().at(-1)!.lines).not.toBe('only')
    expect(questions()).toBe(0)
    for (const bp of [2_000_000, 40_000_000, CONTIG]) {
      await goTo(0, bp)
      const read = reads().at(-1)!
      expect(read.lines).toBe('only')
      expect(read.tier).toBeUndefined()
      expect(read.bp).toBeGreaterThanOrEqual(bp)
      expect(pane.cutTier).toBe('fine')
      expect(pane.graph?.threadFold?.haplotypes).toBe(3)
      expect(pane.tierNote).toBeUndefined()
      expect(pane.displayPhase).toBe('ready')
    }
    expect(reads()).toHaveLength(4)
    expect(questions()).toBe(1)
    await goTo(120_000_000, 400_000)
    expect(reads()).toHaveLength(5)
    expect(reads().at(-1)!.lines).not.toBe('only')
    expect(pane.linesCut).toBe(false)
    expect(pane.displayPhase).toBe('ready')
  }, 30_000)

  test('a pan inside a cut of the lines under the bp cap reads nothing', async () => {
    const { goTo, reads } = await tieredTrack({ windowBp: 1_100_000 })
    expect(reads()).toHaveLength(1)
    expect(reads()[0]!.lines).toBe('only')
    expect(reads()[0]!.bp).toBeLessThanOrEqual(5_000_000)
    await goTo(80_100_000, 1_100_000)
    expect(reads()).toHaveLength(1)
  }, 30_000)

  test('the pair is drawn where the events file has no lines, which is asked once', async () => {
    const { pane, goTo, reads, questions } = await tieredTrack({
      lines: 'none',
    })
    expect(reads()).toEqual([expect.objectContaining({ tier: 'coarse' })])
    await goTo(20_000_000, 90_000_000)
    expect(reads().every(read => read.tier === 'coarse')).toBe(true)
    expect(pane.cutTier).toBe('coarse')
    expect(pane.displayPhase).toBe('ready')
    expect(questions()).toBe(1)
  }, 30_000)

  test('the pair is drawn where the events file could not be read, which is asked again only once the view has been under its zoom', async () => {
    const { pane, goTo, state, reads, questions } = await tieredTrack({
      lines: new Error('404'),
    })
    expect(pane.cutTier).toBe('coarse')
    expect(pane.displayPhase).toBe('ready')
    await goTo(20_000_000, 90_000_000)
    expect(questions()).toBe(1)
    expect(reads()).toHaveLength(2)
    state.lines = LINES
    await goTo(20_000_000, 400_000)
    await goTo(20_000_000, 90_000_000)
    expect(questions()).toBe(2)
    expect(reads().at(-1)!.lines).toBe('only')
  }, 30_000)

  test('a drawing or a layout that folds no threads draws the pair, and the threads come back from the lines', async () => {
    const { pane, reads } = await tieredTrack()
    for (const [leave, back] of [
      [
        () => {
          pane.setLayoutMode('tubemapref')
        },
        () => {
          pane.setLayoutMode('force')
        },
      ],
      [
        () => {
          pane.setDrawing('bandage')
        },
        () => {
          pane.setDrawing('threads')
        },
      ],
    ] as const) {
      leave()
      await wait(SETTLE_MS)
      expect(pane.cutTier).toBe('coarse')
      expect(reads().at(-1)!.tier).toBe('coarse')
      expect(pane.displayPhase).toBe('ready')
      back()
      await wait(SETTLE_MS)
      expect(pane.cutTier).toBe('fine')
      expect(pane.graph?.threadFold?.haplotypes).toBe(3)
      expect(pane.displayPhase).toBe('ready')
    }
  }, 30_000)

  test('the pair is drawn where graph-fold refuses the lines, until a window twice as wide or other haplotypes', async () => {
    const { pane, goTo, state, reads } = await tieredTrack({ refuseAbove: 0 })
    expect(pane.displayPhase).toBe('ready')
    expect(pane.error).toBeUndefined()
    expect(pane.cutTier).toBe('coarse')
    const tried = reads().length
    // each cut of the ladder, then the pair
    expect(tried).toBeLessThanOrEqual(4)
    await wait(SETTLE_MS)
    expect(reads()).toHaveLength(tried)
    state.refuseAbove = Infinity
    await goTo(82_000_000, 44_000_000)
    expect(reads().at(-1)!.tier).toBe('coarse')
    await goTo(40_000_000, 90_000_000)
    expect(reads().at(-1)!.lines).toBe('only')
    expect(pane.cutTier).toBe('fine')
    state.refuseAbove = 0
    await goTo(80_000_000, 40_000_000)
    expect(pane.cutTier).toBe('coarse')
    state.refuseAbove = Infinity
    pane.setSubgraphHaplotypes(['HG1'])
    await wait(SETTLE_MS)
    expect(pane.cutTier).toBe('fine')
    expect(reads().at(-1)!.lines).toBe('only')
  }, 30_000)

  test('where the lines and then the pair are refused, neither is tried again', async () => {
    const { pane, reads } = await tieredTrack({
      windowBp: CONTIG,
      refuseAbove: 0,
      refuseCoarse: true,
    })
    const tried = reads().length
    expect(reads().at(-1)!.tier).toBe('coarse')
    await wait(2 * SETTLE_MS)
    expect(reads()).toHaveLength(tried)
    expect(pane.displayPhase).toBe('error')
  }, 30_000)

  test('a session saved over the pair opens on the lines, and one saved over the lines reads them again', async () => {
    const region = {
      refName: 'chr1',
      assemblyName: 'hg38',
      start: 79_000_000,
      end: 83_000_000,
    }
    const saved = { cutRegion: region, cutFoldBp: 20_000, cutRung: 'wide' }
    const pair = await tieredTrack({
      windowBp: 2_000_000,
      display: { ...saved, coarseCut: true },
    })
    expect(pair.pane.cutTier).toBe('fine')
    expect(pair.reads()).toEqual([expect.objectContaining({ lines: 'only' })])
    const lines = await tieredTrack({
      windowBp: 2_000_000,
      display: { ...saved, linesCut: true },
    })
    expect(lines.reads()).toEqual([
      { bp: 4_000_000, lines: 'only', foldBelowBp: 20_000 },
    ])
    expect(lines.pane.displayPhase).toBe('ready')
  }, 30_000)

  test('a graph genome view opens on the window drawn from the lines', async () => {
    const { pane } = await tieredTrack({ windowBp: 2_000_000 })
    expect(pane.graphViewSpec?.spec.transform).toEqual([
      { type: 'fold', threshold: pane.cutFoldBp },
    ])
  })
})
