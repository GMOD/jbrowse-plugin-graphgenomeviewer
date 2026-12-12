import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import {
  ASSEMBLY,
  GRAPH_ID,
  LGV_ID,
  REF_NAME,
  createLaunchOutConfig,
  demoDataFiles,
  strainTrackId,
  writePlainBedTrack,
} from './demoConfig'
import {
  cleanupJBrowse,
  createJBrowsePage,
  launchBrowser,
  screenshot,
  setupJBrowse,
  startJBrowseServer,
  waitForReactMount,
} from './setup'

import type { Browser, Page } from 'puppeteer'

// The way *out* of the graph, in a real browser. Unit tests can say the model
// lists an item; they cannot say the view menu renders it, that right-clicking a
// node opens anything, or that clicking through moves the linear view beside it
// instead of stacking another pane on top.
const runE2E = process.env.RUN_E2E === '1'

const GRAPH_CANVAS =
  '[data-testid="graph-genome-canvas"]:not([data-testid="linear-graph-display"] *)'
// The host renamed this submenu from "Launch view" to "Launch" (core's
// LAUNCH_LABEL), so it is matched by how both begin, as launchAndHover does.
const LAUNCH_SUBMENU = 'Launch'

describe.skipIf(!runE2E)('launching out of the graph', () => {
  let browser: Browser
  let page: Page

  beforeAll(async () => {
    expect(writePlainBedTrack()).toBeGreaterThan(0)
    setupJBrowse({
      config: createLaunchOutConfig(),
      dataFiles: demoDataFiles(),
    })
    await startJBrowseServer()
    browser = await launchBrowser()
    page = await createJBrowsePage(browser)
    await waitForReactMount(page)
    // A saved session's second view starts below a 520 px graph track, and the
    // host draws a view only once it is on screen, so scroll to it as a user would
    await page.waitForSelector(`[data-testid="view-container-${GRAPH_ID}"]`)
    await page.$eval(`[data-testid="view-container-${GRAPH_ID}"]`, el => {
      el.scrollIntoView()
    })
    // The declaratively-opened graph fetches its subgraph on attach, so waiting
    // for nodes proves that whole path, not just that the pane mounted. The
    // graph lands ahead of its layout, which the node tests read.
    await page.waitForSelector(GRAPH_CANVAS, { timeout: 120_000 })
    await page.waitForFunction(
      (viewId: string) => {
        const view = window.JBrowseSession.views.find(v => v.id === viewId)
        return (view?.nodeCount ?? 0) > 0 && !!view.nodePositions
      },
      { timeout: 120_000 },
      GRAPH_ID,
    )
    await screenshot(page, 'out-00-graph-beside-linear-view')
  }, 300_000)

  afterAll(async () => {
    await browser.close()
    await cleanupJBrowse()
  })

  function graphView() {
    return page.evaluate((viewId: string) => {
      const view = window.JBrowseSession.views.find(v => v.id === viewId)
      return {
        connectedViewId: view.connectedViewId as string | undefined,
        contributingAssemblies: view.contributingAssemblies.map(
          (c: { sample: string }) => c.sample,
        ),
        launchable: view.launchableAssemblies.map(
          (c: { sample: string }) => c.sample,
        ),
      }
    }, GRAPH_ID)
  }

  function viewTypes() {
    return page.evaluate(() =>
      window.JBrowseSession.views.map((v: { type: string }) => v.type),
    )
  }

  function menuLabels(viewId: string) {
    return page.evaluate((id: string) => {
      const view = window.JBrowseSession.views.find(v => v.id === id)
      const flatten = (items: unknown[]): string[] =>
        items.flatMap(item => {
          const i = item as { label?: unknown; subMenu?: unknown[] }
          return [
            ...(typeof i.label === 'string' ? [i.label] : []),
            ...(i.subMenu ? flatten(i.subMenu) : []),
          ]
        })
      return flatten(view.menuItems())
    }, viewId)
  }

  async function clickMenuText(text: string) {
    await page.waitForFunction(
      (t: string) =>
        [...document.querySelectorAll('li,[role="menuitem"]')].some(el =>
          el.textContent.includes(t),
        ),
      { timeout: 15_000 },
      text,
    )
    const clicked = await page.evaluate((t: string) => {
      const row = [
        ...document.querySelectorAll<HTMLElement>('li,[role="menuitem"]'),
      ].find(el => el.textContent.includes(t))
      row?.click()
      return !!row
    }, text)
    expect(clicked).toBe(true)
  }

  // The graph reads its contributors out of the segment tags, and every one of
  // them is a loaded assembly here, so all of them are openable. Reference
  // first, then by name, matching the row order of the sample-rows layout.
  it('the graph offers a linear view of every contributing strain', async () => {
    const view = await graphView()
    expect(view.contributingAssemblies).toEqual([
      'K12',
      'CFT073',
      'NCTC86',
      'Sakai',
    ])
    expect(view.launchable).toEqual(view.contributingAssemblies)

    const labels = await menuLabels(GRAPH_ID)
    expect(labels.some(l => l.startsWith(LAUNCH_SUBMENU))).toBe(true)
    expect(labels).toContain('Linear genome view')
    // each entry names the strain and the locus it contributes here
    expect(labels.some(l => /^CFT073 chr:[\d,]+-[\d,]+$/.test(l))).toBe(true)
  }, 120_000)

  // Every contributor is loaded, so a synteny view of all four is meaningful —
  // but this fixture has no alignment between them, so the item is offered
  // greyed out with the reason, rather than vanishing.
  it('the synteny item names its missing ingredient rather than disappearing', async () => {
    const item = await page.evaluate((viewId: string) => {
      const view = window.JBrowseSession.views.find(v => v.id === viewId)
      const find = (items: unknown[]): Record<string, unknown> | undefined => {
        for (const raw of items) {
          const i = raw as {
            label?: unknown
            subMenu?: unknown[]
            disabled?: unknown
            disabledHelpText?: unknown
          }
          if (
            typeof i.label === 'string' &&
            i.label.includes('Linear synteny view')
          ) {
            return {
              label: i.label,
              disabled: i.disabled,
              help: i.disabledHelpText,
            }
          }
          const nested = i.subMenu ? find(i.subMenu) : undefined
          if (nested) {
            return nested
          }
        }
        return undefined
      }
      return find(view.menuItems())
    }, GRAPH_ID)

    expect(item).toMatchObject({
      label: 'Linear synteny view (4 assemblies)',
      disabled: true,
    })
    expect(item!.help).toMatch(/no synteny track/i)
  }, 120_000)

  // The gesture that had no answer before: right-click a node and ask where it
  // is. The paired linear view scrolls to it; no pane is added.
  it('right-clicking a node moves the paired linear view', async () => {
    const before = await viewTypes()

    const target = await page.evaluate(
      ([selector, viewId]: string[]) => {
        const view = window.JBrowseSession.views.find(v => v.id === viewId)
        // the pane sits below the linear view, mostly past the page's bottom
        // edge, where a click lands on nothing
        const canvas = document.querySelector<HTMLCanvasElement>(selector!)!
        canvas.scrollIntoView({ block: 'start' })
        const rect = canvas.getBoundingClientRect()
        // a backbone segment on screen: its own coordinates are on the one
        // loaded assembly, so the exact-span item is the one offered. The
        // point is the middle of the middle piece of its line, which lies on
        // the line where the midpoint of a bent node's ends does not
        const bottom = Math.min(rect.bottom, window.innerHeight)
        const at = (id: string) => {
          const line = view.nodePositions[id]
          const a = line[Math.floor((line.length - 1) / 2)]
          const b = line[Math.ceil((line.length - 1) / 2)]
          return {
            x: rect.left + (((a.x + b.x) / 2) * view.scaleX + view.translateX),
            y: rect.top + (((a.y + b.y) / 2) * view.scaleY + view.translateY),
          }
        }
        const node = view.graph.nodes.find(
          (n: { id: string; stable?: { rank: number } }) => {
            if (n.stable?.rank !== 0) {
              return false
            }
            const { x, y } = at(n.id)
            return x > rect.left && x < rect.right && y > rect.top && y < bottom
          },
        )
        return {
          nodeId: node.id as string,
          start: node.stable.start as number,
          ...at(node.id),
        }
      },
      [GRAPH_CANVAS, GRAPH_ID],
    )

    await page.mouse.click(target.x, target.y, { button: 'right' })
    await screenshot(page, 'out-01-node-context-menu')

    await clickMenuText(`Open in ${ASSEMBLY} — ${REF_NAME}:`)
    await page.waitForFunction(
      (viewId: string, start: number) => {
        const view = window.JBrowseSession.views.find(v => v.id === viewId)
        const block = view.dynamicBlocks.contentBlocks[0]
        return !!block && block.start <= start && block.end >= start
      },
      { timeout: 60_000 },
      LGV_ID,
      target.start,
    )
    await screenshot(page, 'out-02-linear-view-moved-to-node')

    // moved, not multiplied
    expect(await viewTypes()).toEqual(before)
  }, 240_000)

  // An allele opens the strain it came from, at the offset its own SO states,
  // rather than at a projection onto the reference. The reference projection is
  // offered too, since it answers the other question.
  it('an allele opens the strain that contributed it', async () => {
    const targets = await page.evaluate((viewId: string) => {
      const view = window.JBrowseSession.views.find(v => v.id === viewId)
      const node = view.graph.nodes.find(
        (n: { stable?: { rank: number } }) => (n.stable?.rank ?? 0) > 0,
      )
      const { own, reference } = view.nodeLaunchTargets(node.id)
      return {
        stableName: node.stable.refName as string,
        stableStart: node.stable.start as number,
        own,
        referenceAssembly: reference?.assembly as string | undefined,
      }
    }, GRAPH_ID)

    const strain = targets.stableName.split('#')[0]!
    expect(strain).not.toBe(ASSEMBLY)
    expect(targets.own).toEqual([expect.objectContaining({ assembly: strain })])
    // its own coordinate, not a reference projection: the padded window is
    // centered on the offset the segment's SO declares
    const { start, end } = targets.own[0]!.location
    expect(start).toBeLessThanOrEqual(targets.stableStart)
    expect(end).toBeGreaterThan(targets.stableStart)
    expect(targets.referenceAssembly).toBe(ASSEMBLY)

    const before = await viewTypes()
    await page.evaluate(
      ([viewId, sample]: string[]) => {
        const view = window.JBrowseSession.views.find(v => v.id === viewId)
        const node = view.graph.nodes.find(
          (n: { stable?: { refName: string } }) =>
            n.stable?.refName.startsWith(`${sample}#`),
        )
        view.showInLinearView(view.nodeLaunchTargets(node.id).own[0])
      },
      [GRAPH_ID, strain],
    )

    // no linear view on that strain existed, so one opens on it
    await page.waitForFunction(
      (sample: string) =>
        window.JBrowseSession.views.some(
          (v: { type: string; assemblyNames?: string[] }) =>
            v.type === 'LinearGenomeView' && v.assemblyNames?.[0] === sample,
        ),
      { timeout: 60_000 },
      strain,
    )
    expect((await viewTypes()).length).toBe(before.length + 1)

    // and it lands on that strain's own annotation rather than on
    // `No tracks active`: the graph's track is configured for the reference
    // alone, so carrying only that across left every per-strain launch empty.
    await page.waitForFunction(
      ([sample, trackId]: string[]) =>
        window.JBrowseSession.views
          .find(
            (v: { type: string; assemblyNames?: string[] }) =>
              v.type === 'LinearGenomeView' && v.assemblyNames?.[0] === sample,
          )
          ?.tracks.some(
            (t: { configuration: { trackId: string } }) =>
              t.configuration.trackId === trackId,
          ),
      { timeout: 60_000 },
      [strain, strainTrackId(strain)],
    )
    await screenshot(page, 'out-04-allele-opens-its-own-strain')
  }, 240_000)

  // Same from the view menu, on the whole cut region rather than one node, and
  // the pairing that drives the hover sync survives it.
  it('the view menu shows the cut region in the same linear view', async () => {
    const before = await viewTypes()
    await page.evaluate(
      ([viewId, loc]: string[]) => {
        window.JBrowseSession.views
          .find(v => v.id === viewId)
          .navToLocString(loc)
      },
      [LGV_ID, `${REF_NAME}:500,000-510,000`],
    )

    // four contributors, so the linear entries are a submenu and the reference
    // is one of its rows rather than a flat item
    const label = (await menuLabels(GRAPH_ID)).find(l =>
      l.startsWith(`${ASSEMBLY} ${REF_NAME}:`),
    )!
    await page.evaluate(
      ([viewId, text]: string[]) => {
        const view = window.JBrowseSession.views.find(v => v.id === viewId)
        const find = (
          items: unknown[],
        ): { onClick?: () => void } | undefined => {
          for (const raw of items) {
            const i = raw as {
              label?: unknown
              subMenu?: unknown[]
              onClick?: () => void
            }
            if (i.label === text) {
              return i
            }
            const nested = i.subMenu ? find(i.subMenu) : undefined
            if (nested) {
              return nested
            }
          }
          return undefined
        }
        find(view.menuItems())?.onClick?.()
      },
      [GRAPH_ID, label],
    )

    await page.waitForFunction(
      (viewId: string) => {
        const block = window.JBrowseSession.views.find(v => v.id === viewId)
          .dynamicBlocks.contentBlocks[0]
        return !!block && block.start < 20_000
      },
      { timeout: 60_000 },
      LGV_ID,
    )
    expect(await viewTypes()).toEqual(before)
    expect((await graphView()).connectedViewId).toBe(LGV_ID)
    await screenshot(page, 'out-03-view-menu-region-shown')
  }, 240_000)
})
