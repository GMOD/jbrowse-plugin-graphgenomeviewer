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

// RUN_E2E=1 pnpm test:e2e test/eventHover.test.ts
//
// A graph folded to threads labels each event the fold kept. Hovering a node of
// an event, or the skip link of a deletion, prints that label in the tooltip.
// The skipfollow walk file folded at 100 bp keeps a 3 kb deletion and a 500 bp
// replacement of 3 kb. The pointer is moved over the drawn node and link, the
// pane's own hit test finding them, not set through the model, under the
// default hover, `nodes`, which finds a link only where a fold's event is
// drawn as it. EVENT_HOVER_SHOTS=<dir> saves each tooltip's screenshot there.
const runE2E = process.env.RUN_E2E === '1'
const WALKS = 'src/GfaTabixAdapter/test_data/walks8/skipfollow.GRCh38.walks.gz'
const SHOTS = process.env.EVENT_HOVER_SHOTS

async function shoot(page: Page, name: string) {
  if (SHOTS) {
    await page.screenshot({ path: `${SHOTS}/${name}.png` })
  }
}
const TRACK = 'skipfollow_walks'
const LGV = 'event_hover_lgv'

function config() {
  return {
    plugins: [{ name: 'GraphGenomeView', esmUrl: PLUGIN_ESM_URL }],
    assemblies: [
      {
        name: 'hg38',
        sequence: {
          type: 'ReferenceSequenceTrack',
          trackId: 'hg38-refseq',
          adapter: {
            type: 'ChromSizesAdapter',
            chromSizesLocation: {
              uri: `${BASE_URL}/walks_chr1.chrom.sizes`,
              locationType: 'UriLocation',
            },
          },
        },
      },
    ],
    tracks: [
      {
        type: 'GraphTrack',
        trackId: TRACK,
        name: 'Walks',
        assemblyNames: ['hg38'],
        adapter: {
          type: 'GfaWalksSyntenyAdapter',
          assemblyNames: ['hg38'],
          assemblyNameToPanSN: { hg38: 'GRCh38' },
          walksLocation: {
            uri: `${BASE_URL}/walks/chr1.GRCh38.walks.gz`,
            locationType: 'UriLocation',
          },
        },
      },
    ],
  }
}

const session = {
  views: [
    {
      id: LGV,
      type: 'LinearGenomeView',
      assembly: 'hg38',
      loc: 'chr1:1-20000',
      tracks: [
        {
          type: 'LinearGraphDisplay',
          trackId: TRACK,
          layout: { mode: 'force' },
          height: 400,
        },
      ],
    },
  ],
}

describe.skipIf(!runE2E)('hovering a node or skip of a folded event', () => {
  let browser: Browser
  let page: Page

  beforeAll(async () => {
    setupJBrowse({
      config: config(),
      dataFiles: [
        [WALKS, 'walks/chr1.GRCh38.walks.gz'],
        [`${WALKS}.idx`, 'walks/chr1.GRCh38.walks.gz.idx'],
      ],
    })
    writeServedFile('walks_chr1.chrom.sizes', 'chr1\t20000\n')
    await startJBrowseServer()
    browser = await launchBrowser()
    page = await createJBrowsePage(browser)
    await page.setViewport({ width: 1200, height: 1200 })
    await page.goto(
      `${BASE_URL}/?session=spec-${encodeURIComponent(JSON.stringify(session))}`,
      { waitUntil: 'networkidle2', timeout: 60_000 },
    )
    await waitForReactMount(page)
    await waitForAppReady(
      page,
      () => window.JBrowseSession.views[0].tracks?.length === 1,
    )
    await new Promise(resolve => setTimeout(resolve, 2000))
    await page.evaluate(id => {
      window.JBrowseSession.views
        .find(v => v.id === id)
        .tracks[0].displays[0].openGraphView()
    }, LGV)
    await waitForAppReady(page, () => {
      const v = window.JBrowseSession.views.at(-1)
      return v.type === 'GraphGenomeView' && Boolean(v.layoutResult)
    })
    await page.evaluate(() => {
      window.JBrowseSession.views
        .at(-1)
        .writeFold({ type: 'fold', threshold: 100 })
    })
    await waitForAppReady(page, () => {
      const v = window.JBrowseSession.views.at(-1)
      return Boolean(v.threadEvents?.length) && Boolean(v.layoutResult)
    })
    // the force layout settles
    await new Promise(resolve => setTimeout(resolve, 4000))
  }, 300_000)

  afterAll(async () => {
    await browser.close()
    await cleanupJBrowse()
  })

  // the pane's events, and the pane's pixel for a node's middle
  function events() {
    return page.evaluate(() => {
      const v = window.JBrowseSession.views.at(-1)
      return {
        id: v.id as string,
        events: v.threadEvents as {
          kind: string
          label: string
          nodeIds: string[]
          from: string
          to: string
        }[],
      }
    })
  }

  // the tooltip the pane has up: the smallest absolutely placed box in it that
  // reads as a hover (the node and link tips have no test id)
  function tooltipText(id: string) {
    return page.evaluate(viewId => {
      const root = document.querySelector(
        `[data-testid="view-container-${viewId}"]`,
      )!
      const boxes = [...root.querySelectorAll<HTMLElement>('div')].filter(
        el =>
          getComputedStyle(el).position === 'absolute' &&
          /bp|haplotype|walk|skips/.test(el.innerText) &&
          !el.innerText.includes('COLOR'),
      )
      boxes.sort((a, b) => a.innerText.length - b.innerText.length)
      return boxes[0]?.innerText
    }, id)
  }

  function nodePoint(id: string, nodeId: string) {
    return page.evaluate(
      (id, nodeId) => {
        const v = window.JBrowseSession.views.find(v => v.id === id)
        const rect = document
          .querySelector(
            `[data-testid="view-container-${id}"] [data-testid="graph-genome-canvas"]`,
          )!
          .getBoundingClientRect()
        const seg = v.nodePositions[nodeId]
        const a = seg[0]
        const b = seg.at(-1)
        const mid = seg[Math.floor(seg.length / 2)]
        const along = seg.map((p: { x: number; y: number }) => ({
          x: rect.left + p.x * v.scaleX + v.translateX,
          y: rect.top + p.y * v.scaleY + v.translateY,
        }))
        return {
          along,
          x: rect.left + mid.x * v.scaleX + v.translateX,
          y: rect.top + mid.y * v.scaleY + v.translateY,
          ends: [a, b].map(p => ({
            x: rect.left + p.x * v.scaleX + v.translateX,
            y: rect.top + p.y * v.scaleY + v.translateY,
          })),
        }
      },
      id,
      nodeId,
    )
  }

  it('prints a folded node its event label under the length', async () => {
    const { id, events: found } = await events()
    const replacement = found.find(e => e.nodeIds.length > 0)!
    expect(replacement).toBeDefined()
    const { x, y } = await nodePoint(id, replacement.nodeIds[0]!)
    await page.mouse.move(x, y)
    await new Promise(resolve => setTimeout(resolve, 600))
    const text = await tooltipText(id)
    await shoot(page, 'event-hover-node')
    await page.mouse.move(x, y + 300)
    expect(text).toContain(replacement.label)
    expect(text!.split(replacement.label).length).toBe(2)
    expect(
      text!.split('\n').findIndex(l => l.includes(replacement.label)),
    ).toBe(1)
  }, 120_000)

  it('prints a deletion its label above what it skips', async () => {
    const { id, events: found } = await events()
    const deletion = found.find(e => e.kind === 'deletion')!
    expect(deletion).toBeDefined()
    expect(deletion.nodeIds).toEqual([])
    const from = await nodePoint(id, deletion.from)
    const to = await nodePoint(id, deletion.to)
    const x = (from.ends[1]!.x + to.ends[0]!.x) / 2
    let text: string | undefined
    // the skip arcs over the span, so the pointer is walked down a column
    // through it until the pane reports the link hovered
    for (let dy = -200; dy <= 200 && !text?.includes('skips'); dy += 4) {
      await page.mouse.move(x, from.y + dy)
      await new Promise(resolve => setTimeout(resolve, 60))
      const edge = await page.evaluate(
        viewId =>
          window.JBrowseSession.views.find(v => v.id === viewId).hoveredEdge,
        id,
      )
      if (edge !== null) {
        text = await tooltipText(id)
        if (text?.includes('skips')) {
          await shoot(page, 'event-hover-skip')
        }
      }
    }
    expect(text).toBeDefined()
    expect(text).toContain(deletion.label)
    const lines = text!.split('\n')
    expect(lines.findIndex(l => l.includes(deletion.label))).toBeLessThan(
      // the label itself says "skips" where it is no deletion
      lines.findIndex(l => /^skips [\d,]+ bp of /.test(l)),
    )
  }, 120_000)

  // the nodes at the ends of the deletion carry no label of their own: its
  // link has one, and the walk through them is every haplotype's
  it('adds no event label to the reference nodes either side', async () => {
    const { id, events: found } = await events()
    const deletion = found.find(e => e.kind === 'deletion')!
    const texts: Record<string, string | undefined> = {}
    for (const nodeId of [deletion.from, deletion.to, '3~5+']) {
      const { along } = await nodePoint(id, nodeId)
      // along the node's drawn line, until the pane says it is hovered
      for (const t of [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8, 0.1, 0.9]) {
        const { x, y } = along[Math.floor((along.length - 1) * t)]
        await page.mouse.move(x, y)
        await new Promise(resolve => setTimeout(resolve, 300))
        const hovered = await page.evaluate(
          viewId =>
            window.JBrowseSession.views.find(v => v.id === viewId).hoveredNode,
          id,
        )
        if (hovered === nodeId) {
          texts[nodeId] = await tooltipText(id)
          if (nodeId === deletion.from) {
            await shoot(page, 'event-hover-flank')
          }
          break
        }
      }
      expect(texts[nodeId]).toBeDefined()
    }
    for (const text of Object.values(texts)) {
      for (const event of found) {
        expect(text ?? '').not.toContain(event.label)
      }
    }
  }, 120_000)
})
