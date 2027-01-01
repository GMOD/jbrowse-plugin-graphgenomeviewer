import { LIFT_BACKDROP_CSS } from '@jbrowse/bandage-core/renderer/GeometryBuilder'
import { abgrHex } from '@jbrowse/bandage-core/renderer/colorBits'
import {
  encodingStops,
  resolveEncoding,
} from '@jbrowse/bandage-core/walkEncoding'
import { readConfObject } from '@jbrowse/core/configuration'
import { resolveSubMenu } from '@jbrowse/core/ui'
import { getSnapshot, types } from '@jbrowse/mobx-state-tree'
import { autorun } from 'mobx'

import { facetKeyRows, legendSections } from './legendSections'
import { mockReadFile, mockRpcCall, mockSession } from './modelTestMocks'
import {
  MOCK_LAYOUT,
  fakeRenderer,
  restoredView,
  rpcRespond,
} from './modelTestSupport'
import { PANEL_REFERENCE_TUBE, PANEL_TUBES } from './tubeMapPanels'
import stateModelFactory from './viewModel'

import type { MenuItem } from './modelTestSupport'
import type { GraphSpec } from '@jbrowse/bandage-core/grammar/spec'

vi.mock('@jbrowse/core/util', async () =>
  (await import('./modelTestMocks')).coreUtilMock(),
)
vi.mock(import('@jbrowse/core/configuration'), async importOriginal =>
  (await import('./modelTestMocks')).configurationMock(await importOriginal()),
)
vi.mock('@jbrowse/core/util/io', async () =>
  (await import('./modelTestMocks')).ioMock(),
)

function highlightMenu(model: { highlightMenuItems: () => unknown }) {
  return model.highlightMenuItems() as MenuItem[]
}

describe('walks', () => {
  const WALKS_GFA = [
    'H\tVN:Z:1.1',
    'S\t1\tACGT',
    'S\t2\tGGCCGGCC',
    'S\t3\tTTTT',
    'L\t1\t+\t2\t+\t0M',
    'L\t2\t+\t3\t+\t0M',
    'L\t1\t+\t3\t+\t0M',
    'W\tGRCh38\t0\tchr1\t0\t8\t>1>3',
    'W\tB\t1\tctg\t0\t16\t>1>2>3',
    'W\tA\t2\tctg\t0\t8\t>1>3',
    'W\tA\t1\tctg\t0\t16\t>1>2>3',
    '',
  ].join('\n')

  // A#1 and B#1 take one route, which a fold draws as one thread named for
  // the first of them
  test("a haplotype lifted on a thread it shares is the one named and labelled, not the thread's first haplotype", async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: {
        layout: { mode: 'ordered' },
        data: { reference: 'GRCh38' },
        transform: [{ type: 'fold', threshold: 100 }],
        walks: [{ name: 'B#1#ctg', label: 'patient' }],
      },
    })
    await model.loadGFA(
      [
        'H\tVN:Z:1.1',
        'S\t1\t*\tLN:i:1000',
        'S\t2\t*\tLN:i:2000',
        'S\t3\t*\tLN:i:1000',
        'L\t1\t+\t2\t+\t0M',
        'L\t2\t+\t3\t+\t0M',
        'L\t1\t+\t3\t+\t0M',
        'W\tGRCh38\t0\tchr1\t0\t2000\t>1>3',
        'W\tA\t1\tctg\t0\t4000\t>1>2>3',
        'W\tB\t1\tctg\t0\t4000\t>1>2>3',
        '',
      ].join('\n'),
      'walks',
    )
    model.setWidth(800)
    expect(model.graph!.threadFold).toBeDefined()
    expect(model.drawnWalks.map(walk => [walk.name, walk.picked])).toEqual([
      ['A#1#ctg', ['B#1#ctg']],
    ])
    expect(model.liftedWalks).toEqual(['B#1#ctg'])
    expect(model.walkLabel('B#1#ctg')).toBe('patient')
    expect(model.walkLabel('A#1#ctg')).not.toBe('patient')
  })

  test('one click shades every lifted walk along itself, and another sets them flat again', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    const shade = () =>
      highlightMenu(model).find(
        item => item.label === 'Shade each light to dark along itself',
      )
    model.liftWalks(['B#1#ctg'])
    expect(shade()).toBeUndefined()
    model.liftWalks(['GRCh38#0#chr1', 'B#1#ctg', 'A#1#ctg'])
    expect(shade()!.checked).toBe(false)
    shade()!.onClick!()
    expect(model.drawnWalks.map(w => w.encoding.field)).toEqual([
      'progress',
      'progress',
      'progress',
    ])
    expect(shade()!.checked).toBe(true)
    shade()!.onClick!()
    expect(model.drawnWalks.map(w => w.encoding.field)).toEqual([
      'walk',
      'walk',
      'walk',
    ])
  })

  test('walks lifted together key a thread per pass where one passes a node more than once', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(
      [
        ...WALKS_GFA.split('\n').filter(line => line !== ''),
        'L\t3\t+\t1\t+\t0M',
        'W\tC\t1\tctg\t0\t24\t>1>2>3>1>3',
        '',
      ].join('\n'),
      'walks',
    )
    model.startRenderingBackend(fakeRenderer())
    const passes = () =>
      legendSections(model)
        .find(section => section.testid === 'graph-walk-readout')
        ?.rows.find(row => row.key === 'walk-passes')
    model.liftWalks(['GRCh38#0#chr1', 'B#1#ctg'])
    expect(passes()).toBeUndefined()
    model.liftWalks(['GRCh38#0#chr1', 'C#1#ctg'])
    expect(passes()).toEqual({
      key: 'walk-passes',
      label: 'a thread per pass through a node',
      swatch: { kind: 'threads' },
    })
  })

  test('a tube map still on screen draws no nodes until the force layout replacing it lands', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'tubemap' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    expect(model.drawsNodes).toBe(false)
    let land = () => {}
    mockRpcCall.mockImplementation(
      () =>
        new Promise(resolve => {
          land = () => {
            resolve({ result: MOCK_LAYOUT, duration: 5 })
          }
        }),
    )
    const relayout = model.switchLayout('force')
    expect(model.drawsNodes).toBe(false)
    land()
    await relayout
    expect(model.drawsNodes).toBe(true)
  })

  test('a tube map takes no node lengths, and the force layout replacing it does', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'tubemap' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    expect(model.showLengths).toBe(true)
    expect(model.labelsNodeSizes).toBe(false)
    await model.switchLayout('force')
    expect(model.labelsNodeSizes).toBe(true)
  })

  test("a picker's set keeps lifted walks this cut does not hold", async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.setWalkLayers([
      { walk: 'elsewhere#1', color: { scheme: 'green' } },
      { walk: 'B#1#ctg' },
    ])
    model.liftAmongChoices(['A#1#ctg'])
    expect(model.walkLayers).toEqual([
      { walk: 'A#1#ctg', color: {} },
      { walk: 'elsewhere#1', color: { scheme: 'green' } },
    ])
  })

  test("a pick takes its place's colour though an earlier one is not in the cut, and names that colour's palette", async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.setWalkLayers([
      { walk: 'elsewhere#1' },
      { walk: 'A#1#ctg' },
      { walk: 'B#1#ctg' },
    ])
    const flatAt = (at: number) => {
      const encoding = resolveEncoding({ walk: 'w' }, false, at, false)
      return {
        field: 'walk',
        scheme: encoding.scheme,
        value: abgrHex(encodingStops(encoding)[0]!.abgr),
      }
    }
    // core counts A first and B second; their places are second and third
    expect(model.walkLift!.walks.map(w => [w.name, w.encoding])).toEqual([
      ['A#1#ctg', flatAt(1)],
      ['B#1#ctg', flatAt(2)],
    ])
  })

  test('walks lift together, each keeping the colour it was given', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.liftWalks(['B#1#ctg', 'GRCh38#0#chr1'])
    model.setWalkColor('B#1#ctg', { field: 'walk' })
    model.setWalkColor('B#1#ctg', { scheme: 'green' })
    model.toggleWalk('A#1#ctg')
    expect(model.walkLift!.walks.map(w => [w.name, w.encoding])).toEqual([
      ['GRCh38#0#chr1', { field: 'walk', scheme: 'grey' }],
      ['B#1#ctg', { field: 'walk', scheme: 'green' }],
      // its place among the picks' colour, stated so a cut that lifts
      // more or fewer walks before it leaves it this one (pickColors)
      [
        'A#1#ctg',
        { field: 'walk', scheme: 'red', value: expect.stringMatching(/^#/) },
      ],
    ])
    // lifted together, each walk is one flat colour
    const ref = model.walkLift!.walks[0]!
    expect(new Set(ref.colors.values()).size).toBe(1)
    expect(
      model.drawnWalks.find(w => w.name === 'B#1#ctg')!.encoding,
    ).toMatchObject({ field: 'walk', scheme: 'green' })
    model.liftWalks(['B#1#ctg'])
    expect(model.walkLayers).toEqual([
      { walk: 'B#1#ctg', color: { field: 'walk', scheme: 'green' } },
    ])
    // the node scheme has nothing on screen to colour while walks are lifted
    expect(model.colorSchemeLock?.value).toBe('By walk')
    model.toggleWalk('B#1#ctg')
    expect(model.walkLift).toBeUndefined()
    expect(model.colorSchemeLock).toBeUndefined()
  })

  // The ramp's own key names charcoal, and it is off while walks are lifted
  test('a lane coloured by reference position keys the charcoal it paints', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.startRenderingBackend(fakeRenderer())
    model.liftWalks(['B#1#ctg'])
    model.setWalkColor('B#1#ctg', { field: 'walk' })
    const keysOff = () =>
      model.graphKey.some(section =>
        section.entries.some(entry => entry.key === 'lift-off'),
      )
    expect(keysOff()).toBe(false)
    // B takes node 2, which GRCh38 skips
    model.setWalkColor('B#1#ctg', { field: 'position' })
    expect(keysOff()).toBe(true)
  })

  // Each reshapes the panels; a drawing zoomed for the old ones was left
  // clipped in the new until Fit was pressed
  test('a change of columns refits a drawing the user had zoomed', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.startRenderingBackend(fakeRenderer())
    model.liftWalks(['GRCh38#0#chr1', 'B#1#ctg'])
    model.setFacet('walk')
    model.zoom(2, 10, 10)
    expect(model.viewportOwner).toBe('user')

    model.writeSpec(
      ['facet', 'columns'],
      model.facetGrid!.columns === 1 ? 2 : 1,
    )
    expect(model.scale).toBeCloseTo(model.fittedTransform!.scale, 10)
  })

  test('faceted by walk, the pane draws one panel per lifted walk on one scale', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.liftWalks(['GRCh38#0#chr1'])
    model.setFacet('walk')
    // one walk needs no facet
    expect(model.facetPanels).toBeUndefined()
    model.liftWalks(['GRCh38#0#chr1', 'B#1#ctg', 'A#1#ctg'])
    expect(
      model.facetPanels!.map(p => [p.walks[0]!.name, p.walks[0]!.encoding]),
    ).toEqual([
      ['GRCh38#0#chr1', { field: 'progress', scheme: 'red' }],
      ['B#1#ctg', { field: 'progress', scheme: 'red' }],
      ['A#1#ctg', { field: 'progress', scheme: 'red' }],
    ])
    // a row layout's x is bp, so its panels stack full width
    expect(model.facetGrid!.columns).toBe(1)
    model.writeSpec(['facet', 'columns'], 2)
    expect(model.facetGrid!.columns).toBe(2)
    model.setFacet('')
    expect(model.facetPanels).toBeUndefined()
  })

  test("faceted, the transform is each panel's and the menu keys what the panels draw", async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.startRenderingBackend(fakeRenderer())
    model.liftWalks(['GRCh38#0#chr1', 'B#1#ctg'])
    const whole = model.scale
    model.setFacet('walk')
    const grid = model.facetGrid!
    expect(model.viewBox).toEqual({ width: grid.width, height: grid.height })
    // the grid, then the key line under it
    expect(model.canvasHeight).toBe(Math.max(160, grid.total + 8 + 19))
    expect(facetKeyRows(model).map(r => r.label)).toEqual(['other haplotypes'])
    expect(model.scale).toBeCloseTo(grid.scale, 10)
    expect(model.scale).not.toBeCloseTo(whole, 10)
    expect(
      model.drawnWalks.find(w => w.name === 'B#1#ctg')!.encoding,
    ).toMatchObject({ field: 'progress', scheme: 'red' })
  })

  test('a key line that wraps to a second row grows the faceted pane by that row', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.startRenderingBackend(fakeRenderer())
    model.liftWalks(['GRCh38#0#chr1', 'B#1#ctg'])
    model.setFacet('walk')
    const oneRow = model.canvasHeight
    model.setFacetKeyHeight(19 + 17)
    expect(model.facetKeyPx).toBe(8 + 36)
    expect(model.canvasHeight).toBe(
      Math.max(160, model.facetGrid!.total + 8 + 36),
    )
    expect(model.canvasHeight).toBeGreaterThanOrEqual(oneRow)
  })

  test('by sample, a sample takes a row and its haplotypes the columns', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' }, facet: { field: 'sample' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.liftWalks(['GRCh38#0#chr1', 'A#1#ctg', 'A#2#ctg', 'B#1#ctg'])
    expect(model.facetPlacement).toEqual({
      columns: 2,
      count: 6,
      cells: [0, 2, 3, 4],
    })
    expect(model.facetGrid!.columns).toBe(2)
    expect(model.facetSpec).toBe('sample')
  })

  test('a facet written as an object orders its panels by sort, and a change of field drops the order', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: {
        layout: { mode: 'anchored' },
        facet: { field: 'sample', sort: ['B'], columns: 3 },
      },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.liftWalks(['GRCh38#0#chr1', 'A#1#ctg', 'A#2#ctg', 'B#1#ctg'])
    expect(model.facetPlacement!.cells).toEqual([2, 4, 5, 0])
    expect(model.facetSpec).toEqual({
      field: 'sample',
      sort: ['B'],
      columns: 3,
    })
    model.setFacet('walk')
    expect(model.facetSpec).toEqual({ field: 'walk', sort: [], columns: 3 })
    model.writeSpec(['facet', 'columns'], undefined)
    expect(model.facetSpec).toBe('walk')
    expect(
      stateModelFactory().create({ type: 'GraphGenomeView' }).facetSetting
        .field,
    ).toBe('')
  })

  test('the drawing exports as an SVG with its walks keyed', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.liftWalks(['B#1#ctg'])
    const svg = model.figure()!
    expect(svg).toMatch(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/)
    // B walks every node, so the grey is GRCh38's link past 2 and what
    // GRCh38 shares under B's lane
    expect(svg).toContain('>other haplotypes</text>')
    expect(svg).not.toContain('not on B#1')
  })

  test('the SVG export draws lifted walks in the colours on screen, a pick the cut lacks among them', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.liftWalks(['Z#1#ctg', 'B#1#ctg', 'A#1#ctg'])
    const drawn = model.walkLift!.walks.map(walk => walk.encoding.value!)
    expect(new Set(drawn).size).toBe(2)
    const svg = model.figure()!
    for (const color of drawn) {
      expect(svg).toContain(color)
    }
  })

  test('a tube map lifts no walk: its tubes are the walks', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: {
        layout: { mode: 'tubemap' },
        walks: [{ name: 'GRCh38#0#chr1' }, { name: 'B#1#ctg' }],
        facet: { field: 'walk' },
      },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    expect(model.walkLift).toBeUndefined()
    expect(model.facetPanels).toBeUndefined()
    expect(model.highlightMenuItems()).toEqual([])
  })

  // B#1 and A#1 both take segment 2, A#2 skips it with the reference
  test('a tube map bundles the walks taking one route into a tube each', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'tubemap' }, tubes: { stat: 'route' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    const paths = model.drawnGraph!.paths!
    expect(paths.map(p => p.members?.length ?? 1)).toEqual([1, 2, 1])
    expect(model.tubeMapKeys).toMatchObject({ bundled: true, roles: true })
    expect(model.pathLegend).toEqual([])
    model.setHoveredTube({ track: 1 })
    expect(model.hoveredTubeText?.label).toBe('2 haplotypes')
    // a lane row's walk lights the tube that bundles it, first of it or not
    for (const walk of ['B#1#ctg', 'A#1#ctg']) {
      model.setHoveredRowWalks([walk])
      expect(
        model.tubeMapTubeColors!.map(color => color !== LIFT_BACKDROP_CSS),
      ).toEqual([false, true, false])
    }
    model.setHoveredRowWalks([])

    model.setTubeRoutes({ sort: 'route' })
    await model.recomputeLayout()
    expect(model.drawnGraph!.paths!.map(p => p.name)).toEqual([
      'GRCh38#0#chr1',
      'B#1#ctg',
      'A#1#ctg',
      'A#2#ctg',
    ])
  })

  test('a tube map split by sample lays each sample out beside the reference', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'tubemap' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.setWidth(800)
    expect(model.tubeMapPanelViews).toBeUndefined()
    const panels = () =>
      model
        .layoutOptionMenuItems()
        .flatMap(item =>
          'subMenu' in item && item.label === 'Panels'
            ? resolveSubMenu(item)
            : [],
        )
    expect(
      panels().map(item => ('label' in item ? item.label : undefined)),
    ).toEqual(['None', 'A panel per sample', 'A panel per haplotype'])

    model.setFacet('sample')
    await model.recomputeLayout()
    expect(model.layoutResult?.tubeMapPanels).toHaveLength(2)
    const views = model.tubeMapPanelViews!
    expect(views.map(v => v.label)).toEqual(['B', 'A'])
    expect(views.map(v => v.panel.result.tubeMap.layout.tracks.length)).toEqual(
      [2, 3],
    )
    expect(views[1]!.titleTop).toBeGreaterThan(views[0]!.bottom - 1e-6)
    // the title names the walks, so the tubes say only which is the reference
    expect(views[1]!.tubeColors).toEqual([PANEL_REFERENCE_TUBE, ...PANEL_TUBES])
    expect(model.tubeMapKeys.roles).toBe(true)
    expect(model.pathLegend).toEqual([])

    // each panel answers for its own boxes and names its own tubes
    const [b, a] = views
    expect(model.tubeMapPanelAt((b!.top + b!.bottom) / 2)).toBe(0)
    expect(model.tubeMapPanelAt((a!.top + a!.bottom) / 2)).toBe(1)
    model.setHoveredPanel(1)
    expect(model.hoverGraph).toBe(a!.panel.result.tubeMap.graph)
    model.setHoveredTube({ track: 2 })
    expect(model.hoveredTubeText?.label).toBe(
      model.walkLabel(a!.panel.result.tubeMap.graph.paths![2]!.name),
    )
    // B's one haplotype carries segment 2, and one of A's two
    model.setHoveredNode('2+')
    expect(model.tubeMapPanelHover?.map(h => h && [h.here, h.of])).toEqual([
      [1, 1],
      [1, 2],
    ])

    model.setFacet('')
    await model.recomputeLayout()
    expect(model.layoutResult?.tubeMapPanels).toBeUndefined()
  })

  // A#2 skips the reference's middle kilobase and a SNP in it, which a fold
  // of 1000 bp merges into one box
  test("a folded split tube map's hovered box is lit and counted in each panel", async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: {
        layout: { mode: 'tubemap' },
        facet: { field: 'sample' },
        transform: [{ type: 'fold', threshold: 1000 }],
      },
    })
    await model.loadGFA(
      [
        'H\tVN:Z:1.1',
        'S\tb0\t*\tLN:i:1000',
        'S\tr1\tA',
        'S\ta1\tC',
        'S\tb1\t*\tLN:i:1000',
        'S\tb2\t*\tLN:i:1000',
        'L\tb0\t+\tr1\t+\t0M',
        'L\tb0\t+\ta1\t+\t0M',
        'L\tr1\t+\tb1\t+\t0M',
        'L\ta1\t+\tb1\t+\t0M',
        'L\tb1\t+\tb2\t+\t0M',
        'L\tb0\t+\tb2\t+\t0M',
        'W\tGRCh38\t0\tchr1\t0\t3001\t>b0>r1>b1>b2',
        'W\tB\t1\tctg\t0\t3001\t>b0>r1>b1>b2',
        'W\tA\t1\tctg\t0\t3001\t>b0>a1>b1>b2',
        'W\tA\t2\tctg\t0\t2000\t>b0>b2',
        '',
      ].join('\n'),
      'folded walks',
    )
    model.setWidth(800)
    const views = model.tubeMapPanelViews!
    expect(views.map(v => v.label)).toEqual(['B', 'A'])
    const coarse = model.layoutResult!.tubeMap!.fold!
    const middle = coarse.foldedInto.get('b1+')!
    expect(coarse.members.get(middle)).toEqual(
      expect.arrayContaining(['r1+', 'a1+', 'b1+']),
    )
    model.setHoveredPanel(1)
    model.setHoveredNode(middle)
    expect(model.tubeMapPanelHover?.map(h => h && [h.here, h.of])).toEqual([
      [1, 1],
      [1, 2],
    ])
  })

  // the pictures are a layout's worth of work per panel
  test("a hovered lane row fades a split tube map's tubes and redraws no panel", async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'tubemap' }, facet: { field: 'sample' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    const drawn: unknown[] = []
    const stop = autorun(() => drawn.push(model.tubeMapPanelPictures))
    model.setHoveredRowWalks(['A#1#ctg'])
    expect(drawn).toHaveLength(1)
    stop()
    const [b, a] = model.tubeMapPanelViews!
    expect(b!.tubeColors).toEqual([PANEL_REFERENCE_TUBE, LIFT_BACKDROP_CSS])
    // A#2 comes first in the file
    expect(a!.tubeColors).toEqual([
      PANEL_REFERENCE_TUBE,
      LIFT_BACKDROP_CSS,
      PANEL_TUBES[1],
    ])
  })

  test('a lane reads the reference ramp only when it is coloured by it', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.liftWalks(['B#1#ctg'])
    expect(model.walkLift!.referenceDomain).toBeUndefined()
    model.setWalkColor('B#1#ctg', { field: 'position' })
    expect(model.walkLift!.referenceDomain).toBeDefined()
  })

  test("a lane coloured by reference position shares the nodes' ramp", async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.setNodeColor('position')
    model.liftWalks(['B#1#ctg'])
    model.setWalkColor('B#1#ctg', { field: 'position' })
    const stop = autorun(() => [model.walkLift, model.referenceRampDomain])
    expect(model.referenceRampDomain).toBeDefined()
    expect(model.walkLift!.referenceDomain).toEqual(model.referenceRampDomain)
    stop()
  })

  test('a session naming a key the view lacks is refused naming it', () => {
    expect(() => restoredView({ highlightedPath: 'A#1#ctg' })).toThrow(
      'highlightedPath',
    )
  })

  test('path colours are keyed only where ribbons are drawn', async () => {
    rpcRespond()
    const keyed = async (show: boolean) => {
      const model = stateModelFactory().create({
        type: 'GraphGenomeView',
        spec: { layout: { mode: 'ordered' }, paths: { show } },
      })
      await model.loadGFA(WALKS_GFA, 'walks')
      return model.pathLegend.length
    }
    expect(await keyed(true)).toBe(4)
    expect(await keyed(false)).toBe(0)
  })

  // a tube map draws no nodes to lift a walk over, and the colour lock would
  // name a scheme nothing paints
  test('a hovered lane row lifts nothing over a tube map', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'tubemap' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    const lock = model.colorSchemeLock
    model.setHoveredRowWalks(['A#1#ctg'])
    expect(model.walkLift).toBeUndefined()
    expect(model.colorSchemeLock).toEqual(lock)
  })

  test('a hovered lane row lifts its walks while none is picked', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    model.setFacet('walk')
    model.setHoveredRowWalks(['A#1#ctg', 'A#2#ctg'])
    expect(model.walkLift!.walks.map(w => w.name)).toEqual([
      'A#1#ctg',
      'A#2#ctg',
    ])
    // a facet is a choice the picked walks make
    expect(model.facetPanels).toBeUndefined()
    model.liftWalks(['B#1#ctg'])
    expect(model.walkLift!.walks.map(w => w.name)).toEqual(['B#1#ctg'])
    model.liftWalks([])
    model.setHoveredRowWalks([])
    expect(model.walkLift).toBeUndefined()
  })

  // each lift rebuilds the drawing, and a sweep down a lane crosses many rows
  test('moving between lane rows lifts the next once the pointer settles', async () => {
    rpcRespond()
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      spec: { layout: { mode: 'anchored' } },
    })
    await model.loadGFA(WALKS_GFA, 'walks')
    vi.useFakeTimers()
    try {
      model.setHoveredRowWalks(['A#1#ctg'])
      expect(model.hoveredRowWalks).toEqual(['A#1#ctg'])
      model.setHoveredRowWalks(['A#2#ctg'])
      model.setHoveredRowWalks(['B#1#ctg'])
      vi.advanceTimersByTime(40)
      // more moves within the row do not put the lift off
      model.setHoveredRowWalks(['B#1#ctg'])
      expect(model.hoveredRowWalks).toEqual(['A#1#ctg'])
      vi.advanceTimersByTime(60)
      expect(model.hoveredRowWalks).toEqual(['B#1#ctg'])
      model.setHoveredRowWalks([])
      expect(model.hoveredRowWalks).toEqual([])
    } finally {
      vi.useRealTimers()
    }
  })
})

test("an assembly's gene track is of the backbone's kind, genes beside genes and never TEs", () => {
  const was = vi.mocked(readConfObject).getMockImplementation()
  vi.mocked(readConfObject).mockImplementation(
    (obj: Record<string, unknown>, key?: unknown) => obj[String(key)],
  )
  mockSession.assemblyNames = ['B.1']
  mockSession.assemblyAliases = { 'B#1': 'B.1' }
  const track = (trackId: string, name: string) => ({
    trackId,
    name,
    assemblyNames: ['B#1'],
    adapter: { type: 'Gff3TabixAdapter' },
  })
  const read = (tracks: ReturnType<typeof track>[]) => {
    mockSession.tracks = tracks
    const model = stateModelFactory().create({ type: 'GraphGenomeView' })
    expect(model.geneAnnotation).toBe('gene')
    return model.geneTracksByAssembly.get('B.1')?.trackId
  }
  try {
    expect(read([track('b-tes', 'B TEs'), track('b-genes', 'B genes')])).toBe(
      'b-genes',
    )
    expect(read([track('b-tes', 'B TEs')])).toBeUndefined()
  } finally {
    if (was) {
      vi.mocked(readConfObject).mockImplementation(was)
    }
    mockSession.assemblyNames = []
    mockSession.assemblyAliases = {}
    mockSession.tracks = []
  }
})

describe('a tube map by a sample table column', () => {
  const GFA = [
    'H\tVN:Z:1.1',
    'S\t1\tACGT',
    'S\t2\tGGCCGGCC',
    'S\t3\tTTTT',
    'S\t4\tAAAAAAAAAAAAAAAA',
    'L\t1\t+\t2\t+\t0M',
    'L\t2\t+\t3\t+\t0M',
    'L\t1\t+\t3\t+\t0M',
    'L\t1\t+\t4\t+\t0M',
    'L\t4\t+\t3\t+\t0M',
    'W\tGRCh38\t0\tchr1\t0\t8\t>1>3',
    'W\tB\t1\tctg\t0\t24\t>1>4>3',
    'W\tA\t1\tctg\t0\t16\t>1>2>3',
    'W\tC\t1\tctg\t0\t16\t>1>2>3',
    'W\tA\t2\tctg\t0\t8\t>1>3',
    'W\tD\t1\tctg\t0\t8\t>1>3',
    'W\tE\t1\tctg\t0\t8\t>1>3',
    '',
  ].join('\n')
  const TSV = [
    'name\tpopulation\tsuperpopulation',
    'GRCh38\t\t',
    'A\tYRI\tAFR',
    'B\tGBR\tEUR',
    'C\tESN\tAFR',
    'D#1\tCEU\tEUR',
    '',
  ].join('\n')
  const SAMPLES = { samples: { url: 'https://example.com/samples.tsv' } }
  const SAMPLES_TRACK = {
    trackId: 'gbz-track',
    adapter: {
      type: 'GbzBaseSyntenyAdapter',
      samplesTsvLocation: {
        uri: 'https://example.com/samples.tsv',
        locationType: 'UriLocation',
      },
    },
  }

  beforeEach(() => {
    mockRpcCall.mockReset()
    mockReadFile.mockReset()
    mockSession.notify.mockReset()
    mockSession.tracks = [SAMPLES_TRACK]
  })

  async function tubeMapModel(spec: GraphSpec = {}) {
    rpcRespond()
    mockReadFile.mockResolvedValue(TSV)
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      loadedTrackId: 'gbz-track',
      spec: { ...spec, data: SAMPLES, layout: { mode: 'tubemap' } },
    })
    await model.loadGFA(GFA, 'walks')
    await model.loadSamplesTsv()
    model.setWidth(800)
    return model
  }

  test("reads the source track's samples TSV once per location", async () => {
    const model = await tubeMapModel()
    expect(mockReadFile).toHaveBeenCalledTimes(1)
    expect(model.sampleColumns).toEqual(['population', 'superpopulation'])
    await model.loadSamplesTsv()
    expect(mockReadFile).toHaveBeenCalledTimes(1)
  })

  test('a failed read leaves the map whole and says so', async () => {
    rpcRespond()
    mockReadFile.mockRejectedValue(new Error('404'))
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      loadedTrackId: 'gbz-track',
      spec: {
        layout: { mode: 'tubemap' },
        data: SAMPLES,
        facet: { field: 'superpopulation' },
      },
    })
    await model.loadGFA(GFA, 'walks')
    await model.loadSamplesTsv()
    expect(model.samplesTsvRows).toBeUndefined()
    expect(model.tubeMapPanelSplit).toBeUndefined()
    expect(mockSession.notify).toHaveBeenCalledWith(
      expect.stringContaining('404'),
      'warning',
    )
    mockReadFile.mockResolvedValue(TSV)
    await model.loadSamplesTsv()
    expect(model.sampleColumns).toEqual(['population', 'superpopulation'])
  })

  test('the next cut retries a read that failed', async () => {
    rpcRespond()
    mockReadFile.mockRejectedValue(new Error('network'))
    const model = stateModelFactory().create({
      type: 'GraphGenomeView',
      loadedTrackId: 'gbz-track',
      spec: { layout: { mode: 'tubemap' } },
    })
    model.startRenderingBackend(fakeRenderer())
    await model.loadGFA(GFA, 'walks')
    await vi.waitFor(() => {
      expect(mockSession.notify).toHaveBeenCalledTimes(1)
    })
    mockReadFile.mockResolvedValue(TSV)
    await model.loadGFA(GFA, 'walks')
    await vi.waitFor(() => {
      expect(model.sampleColumns).toEqual(['population', 'superpopulation'])
    })
  })

  test('a dropped graph takes its samples table with it', async () => {
    const model = await tubeMapModel()
    model.clearGraph()
    expect(model.samplesTsvRows).toBeUndefined()
  })

  test('a track with no samples TSV reads nothing', async () => {
    mockSession.tracks = [
      { trackId: 'gbz-track', adapter: { type: 'GbzBaseSyntenyAdapter' } },
    ]
    const model = await tubeMapModel()
    expect(mockReadFile).not.toHaveBeenCalled()
    expect(model.sampleColumns).toEqual([])
  })

  test('the setting persists as written and refuses what the grammar does not read', async () => {
    const bare = await tubeMapModel({ facet: { field: 'superpopulation' } })
    expect(bare.facetColumn).toEqual({ field: 'superpopulation' })
    expect(getSnapshot(bare).spec.facet).toEqual({ field: 'superpopulation' })
    await bare.recomputeLayout()
    const panels = () => bare.layoutResult?.tubeMapPanels?.map(p => p.label)
    expect(panels()).toEqual([
      'AFR · 2 samples',
      'EUR · 2 samples',
      'superpopulation: none · 1 sample',
    ])
    bare.setFacetColumn({ field: 'superpopulation', sort: ['EUR'] })
    await bare.recomputeLayout()
    expect(panels()?.[0]).toBe('EUR · 2 samples')
    await expect(
      tubeMapModel(JSON.parse('{"facet":{"field":42}}')),
    ).rejects.toThrow(/does not read/)
    // a column the table lacks leaves the map whole
    const stale = await tubeMapModel({ facet: { field: 'tissue' } })
    expect(stale.tubeMapPanelSplit).toBeUndefined()
  })

  // one facet holds either, so clearing one leaves the other
  test('panels by walk off keep a column, and a column off keeps panels by walk', async () => {
    const grouped = await tubeMapModel({ facet: { field: 'superpopulation' } })
    grouped.setFacet('')
    expect(grouped.facetColumn).toEqual({ field: 'superpopulation' })
    const panelled = await tubeMapModel({ facet: { field: 'walk' } })
    panelled.setFacetColumn(undefined)
    expect(panelled.facetSetting.field).toBe('walk')
    panelled.setFacet('')
    expect(panelled.statedSpec.facet).toBeUndefined()
  })

  test('a tube colour column keys nothing outside a tube map', async () => {
    const model = await tubeMapModel({
      tubes: { encoding: { color: { field: 'superpopulation' } } },
    })
    await model.switchLayout('anchored')
    expect(model.tubeMapColoring?.field).toBe('superpopulation')
    expect(model.tubeMapKeys.values).toBeUndefined()
  })

  // The C4 routes-by-population figure drew a route of 35 haplotypes as one
  // EUR tube: the table landed after the layout, and nothing laid out again
  test('a tube map of routes laid out before its sample table is read lays out again once it is, each route split by the column', async () => {
    rpcRespond()
    mockReadFile.mockResolvedValue(TSV)
    // in a tree, as a session holds a view, so its reactions run
    const model = types.model({ view: stateModelFactory() }).create({
      view: {
        type: 'GraphGenomeView',
        loadedTrackId: 'gbz-track',
        spec: {
          data: SAMPLES,
          layout: { mode: 'tubemap' },
          tubes: {
            stat: 'route',
            encoding: { color: { field: 'superpopulation' } },
          },
        },
      } as never,
    }).view
    await model.loadGFA(GFA, 'walks')
    model.startRenderingBackend(fakeRenderer())
    const bundles = () =>
      model
        .drawnGraph!.paths!.map(p => p.members?.length ?? 1)
        .sort((a, b) => b - a)
    // A#2, D#1 and E walk the reference's route, A#1 and C#1 another
    expect(bundles()).toEqual([3, 2, 1, 1])
    await model.loadSamplesTsv()
    // A#2 is AFR, and D#1 and E are in no row of the table by their sample
    await vi.waitFor(() => {
      expect(bundles()).toEqual([2, 2, 1, 1, 1])
    })
  })
})
