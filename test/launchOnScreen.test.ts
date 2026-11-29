import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import {
  LGV_ID,
  createDemoConfig,
  demoDataFiles,
  writePlainBedTrack,
} from './demoConfig'
import {
  cleanupJBrowse,
  createJBrowsePage,
  launchBrowser,
  setupJBrowse,
  startJBrowseServer,
  waitForReactMount,
} from './setup'

import type { Browser, Page } from 'puppeteer'

const runE2E = process.env.RUN_E2E === '1'

const TRACK_CANVAS =
  '[data-testid="linear-graph-display"] [data-testid="graph-genome-canvas"]'
const VIEW_CANVAS =
  '[data-testid="graph-genome-canvas"]:not([data-testid="linear-graph-display"] *)'

// The host scrolls a newly added view into sight, but not for an automated
// browser, so the page claims to be a person's for the host to do so
describe.skipIf(!runE2E)('a graph view launched from the track', () => {
  let browser: Browser
  let page: Page

  beforeAll(async () => {
    expect(writePlainBedTrack()).toBeGreaterThan(0)
    setupJBrowse({ config: createDemoConfig(), dataFiles: demoDataFiles() })
    await startJBrowseServer()
    browser = await launchBrowser()
    page = await createJBrowsePage(browser)
    await page.evaluateOnNewDocument(() => {
      Object.defineProperty(navigator, 'webdriver', { get: () => false })
    })
    await page.reload({ waitUntil: 'networkidle0' })
    await waitForReactMount(page)
    await page.waitForSelector(TRACK_CANVAS, { timeout: 120_000 })
  }, 300_000)

  afterAll(async () => {
    await browser.close()
    await cleanupJBrowse()
  })

  it('opens on screen below a 520 px track and draws', async () => {
    const viewId = await page.evaluate((lgvId: string) => {
      const session = window.JBrowseSession
      session.views
        .find(v => v.id === lgvId)
        .tracks[0].displays[0].openGraphView()
      return session.views.at(-1).id as string
    }, LGV_ID)
    await page.waitForSelector(
      `[data-testid="view-container-${viewId}"] ${VIEW_CANVAS}`,
      { timeout: 60_000 },
    )
    const { top, height } = await page.$eval(
      `[data-testid="view-container-${viewId}"] ${VIEW_CANVAS}`,
      el => ({
        top: el.getBoundingClientRect().top,
        height: window.innerHeight,
      }),
    )
    expect(top).toBeGreaterThanOrEqual(0)
    expect(top).toBeLessThan(height)
  }, 120_000)
})
