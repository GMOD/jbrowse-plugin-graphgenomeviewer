import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import {
  BASE_URL,
  PLUGIN_ESM_URL,
  cleanupJBrowse,
  createJBrowsePage,
  launchBrowser,
  setupJBrowse,
  startJBrowseServer,
  waitForAppReady,
  waitForReactMount,
  writeServedFile,
} from './setup'

import type { Browser, Page } from 'puppeteer'

// RUN_E2E=1 pnpm test:e2e test/wideWindow.test.ts
//
// A window over the bp cap, 20 kb here, of a 60 kb walk file. The worker reads the
// lines of the events file beside it, and answers why where there is no graph to draw.
// A track with a coarse pair draws the lines in its place, over a window under the cap too.
// Haplotype lanes are drawn from the lines zoomed out, 30 bp per pixel here
const runE2E = process.env.RUN_E2E === '1'
const FIXTURES = 'src/GfaTabixAdapter/test_data/walks8'
const WALKS = 'wide.R.walks.gz'
const EVENTS = `${WALKS}.events.gz`
// of another walk file
const OTHERS = 'events.GRCh38.walks.gz.events.gz'
const TIER = 'wide.tier'

const served = (name: string) => ({
  uri: `${BASE_URL}/walks/${name}`,
  locationType: 'UriLocation',
})

const track = (trackId: string, events?: string, tiered = false) => ({
  type: 'GraphTrack',
  trackId,
  name: trackId,
  assemblyNames: ['R'],
  adapter: {
    type: 'GfaTabixAdapter',
    walksLocation: served(WALKS),
    ...(events ? { eventsLocation: served(events) } : {}),
    ...(tiered ? { coarse: { uri: served(TIER).uri, aboveBpPerPx: 10 } } : {}),
  },
})

const lanes = (trackId: string, events?: string) => ({
  type: 'GraphTrack',
  trackId,
  name: trackId,
  assemblyNames: ['R'],
  adapter: {
    type: 'GfaWalksSyntenyAdapter',
    walksLocation: served(WALKS),
    assemblyNames: ['R'],
    coarseBpPerPxThreshold: 30,
    ...(events ? { eventsLocation: served(events) } : {}),
  },
})

const config = {
  plugins: [{ name: 'GraphGenomeView', esmUrl: PLUGIN_ESM_URL }],
  assemblies: [
    {
      name: 'R',
      sequence: {
        type: 'ReferenceSequenceTrack',
        trackId: 'R-refseq',
        adapter: {
          type: 'ChromSizesAdapter',
          chromSizesLocation: {
            uri: `${BASE_URL}/wide.chrom.sizes`,
            locationType: 'UriLocation',
          },
        },
      },
    },
  ],
  tracks: [
    track('lines', EVENTS),
    track('none'),
    track('others', OTHERS),
    track('tiered', EVENTS, true),
    track('tieredOthers', OTHERS, true),
    lanes('lanes', EVENTS),
    lanes('lanesNone'),
  ],
}

const session = (trackId: string, bp = 20_000) => ({
  views: [
    {
      id: 'wide_lgv',
      type: 'LinearGenomeView',
      assembly: 'R',
      loc: 'c',
      tracks: [
        {
          type: 'LinearGraphDisplay',
          trackId,
          height: 400,
          data: { limits: { bp } },
          transform: [{ type: 'fold', threshold: 1000 }],
        },
      ],
    },
  ],
})

describe.skipIf(!runE2E)('a window over the bp cap', () => {
  let browser: Browser
  let page: Page

  beforeAll(async () => {
    setupJBrowse({
      config,
      dataFiles: [
        ...[WALKS, EVENTS, OTHERS].flatMap(name => [name, `${name}.idx`]),
        `${TIER}.graph.bed.gz`,
        `${TIER}.graph.bed.gz.tbi`,
      ].map((file): [string, string] => [
        `${FIXTURES}/${file}`,
        `walks/${file}`,
      ]),
    })
    writeServedFile('wide.chrom.sizes', 'c\t60000\n')
    await startJBrowseServer()
    browser = await launchBrowser()
    page = await createJBrowsePage(browser)
  }, 180_000)

  afterAll(async () => {
    await browser.close()
    await cleanupJBrowse()
  })

  async function shown(trackId: string, bp?: number) {
    await page.goto(
      `${BASE_URL}/?session=spec-${encodeURIComponent(JSON.stringify(session(trackId, bp)))}`,
      { waitUntil: 'networkidle2', timeout: 60_000 },
    )
    await waitForReactMount(page)
    await waitForAppReady(page, () => {
      const display = window.JBrowseSession.views[0]?.tracks[0]?.displays[0]
      return display !== undefined && display.displayPhase !== 'loading'
    })
    return page.evaluate(() => {
      const display = window.JBrowseSession.views[0]!.tracks[0]!.displays[0]!
      return {
        phase: display.displayPhase as string,
        reason: display.regionTooLargeReason as string,
        tier: display.cutTier as string,
        events: display.threadEvents?.map((e: { label: string }) => e.label) as
          | string[]
          | undefined,
        uncounted: display.graph?.threadFold?.uncounted as boolean | undefined,
      }
    })
  }

  it('is drawn from the lines of the events file', async () => {
    expect(await shown('lines')).toMatchObject({
      phase: 'ready',
      events: ['skips 5 kb, 2 haplotypes', 'adds 3 kb, 1 haplotype'],
      uncounted: true,
    })
  }, 90_000)

  it('is too large where the track has no lines, and says why where its events file is of another walk file', async () => {
    const none = await shown('none')
    expect(none).toMatchObject({
      phase: 'tooLarge',
      reason: 'Region too large for a graph cut (60 kb, max 20 kb)',
    })
    const others = await shown('others')
    expect(others.phase).toBe('tooLarge')
    expect(others.reason).toMatch(/built from another walk file/)
  }, 90_000)

  it.each([20_000, 100_000])(
    'is drawn from the lines in place of a coarse pair, at a cap of %i bp',
    async bp => {
      expect(await shown('tiered', bp)).toMatchObject({
        phase: 'ready',
        tier: 'fine',
        events: ['skips 5 kb, 2 haplotypes', 'adds 3 kb, 1 haplotype'],
        uncounted: true,
      })
    },
    90_000,
  )

  // the lanes a multi-way display has over the window, and the tier it asked for
  async function shownLanes(trackId: string, loc: string) {
    const spec = {
      views: [
        {
          type: 'LinearGenomeView',
          assembly: 'R',
          loc,
          tracks: [{ type: 'MultiWaySyntenyDisplay', trackId, height: 400 }],
        },
      ],
    }
    await page.goto(
      `${BASE_URL}/?session=spec-${encodeURIComponent(JSON.stringify(spec))}`,
      { waitUntil: 'networkidle2', timeout: 60_000 },
    )
    await waitForReactMount(page)
    await waitForAppReady(page, () => {
      const display = window.JBrowseSession.views[0]?.tracks[0]?.displays[0]
      return (display?.laneStack?.lanes.length ?? 0) > 1
    })
    return page.evaluate(() => {
      const display = window.JBrowseSession.views[0]!.tracks[0]!.displays[0]!
      return {
        tier: display.lodTier as string,
        lanes: display.laneStack.lanes
          .map((lane: { assemblyName: string }) => lane.assemblyName)
          .sort() as string[],
        error: display.error ? String(display.error) : undefined,
      }
    })
  }

  it('has its haplotype lanes from the lines zoomed out and from the walk file zoomed in', async () => {
    // a lane per haplotype, its contigs side by side on it, which a JBrowse
    // later than 5.0.0-rc.2 draws
    const drawn = ['A#1', 'B#1', 'C#1', 'R']
    expect(await shownLanes('lanes', 'c:1-60000')).toEqual({
      tier: 'coarse',
      lanes: drawn,
    })
    expect(await shownLanes('lanes', 'c:1-15000')).toEqual({
      tier: 'fine',
      lanes: drawn,
    })
    expect(await shownLanes('lanesNone', 'c:1-60000')).toEqual({
      tier: 'fine',
      lanes: drawn,
    })
  }, 120_000)

  it('is drawn from the coarse pair where its events file is of another walk file', async () => {
    const drawn = await shown('tieredOthers')
    expect(drawn).toMatchObject({ phase: 'ready', tier: 'coarse' })
    expect(drawn.uncounted).toBeUndefined()
  }, 90_000)
})
