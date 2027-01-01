import { fireEvent, render, screen } from '@testing-library/react'

import PaneContextMenu from './PaneContextMenu'

import type { HollowHaplotype, HollowStatus } from '../../hollowWalks'
import type { GraphPaneModel } from '../model'
import type { GraphNode } from '@jbrowse/bandage-core/types'

const model = {
  nodeLaunchTargets: () => ({ own: [] }),
  canHighlightInLinearView: false,
  showNodeDetails: vi.fn(),
  hollowHaplotypes: [],
  hollowHaplotype: () => undefined,
} as unknown as GraphPaneModel

type Held = HollowHaplotype

const held = (
  haplotype: string,
  bp: number,
  status: HollowStatus = 'loadable',
  named = false,
): Held => ({ haplotype, bp, status, named })

const ADVICE = { fitsBp: 12_000, zoomHelps: true }

// a pane whose cut left these haplotypes hollow
const paneWith = (hollow: Held[], more: Record<string, unknown> = {}) =>
  ({
    ...model,
    hollowHaplotypes: hollow,
    hollowHaplotype: (walk: string) =>
      hollow.find(h => walk.startsWith(`${h.haplotype}#`)),
    walkApp: 'plugin',
    unreadError: () => '',
    loadInFull: vi.fn(),
    loadAllInFull: vi.fn(),
    ...more,
  }) as unknown as GraphPaneModel

test('a right-click on a node offers its details', () => {
  const onClose = vi.fn()
  render(
    <PaneContextMenu
      model={model}
      at={{ clientX: 10, clientY: 10, nodeId: 's7' }}
      onClose={onClose}
    />,
  )
  fireEvent.click(screen.getByText('Node details'))
  expect(model.showNodeDetails).toHaveBeenCalledWith('s7')
  expect(onClose).toHaveBeenCalled()
})

test('nothing opens without a right-click', () => {
  render(<PaneContextMenu model={model} at={undefined} onClose={() => {}} />)
  expect(screen.queryByRole('menu')).toBeNull()
})

const menuLabels = () =>
  screen.getAllByRole('menuitem').map(item => item.textContent)

const solid: GraphNode = {
  id: 'p+',
  name: 'HG1#1#c:500-12900',
  length: 12_400,
  depth: 1,
  stable: { refName: 'HG1#1#c', start: 500, rank: 1 },
}

const hollow: GraphNode = { ...solid, placeholder: true }

const withNodes = (
  nodes: GraphNode[],
  hollow: Held[],
  more: Record<string, unknown> = {},
) =>
  paneWith(hollow, {
    nodeById: new Map(nodes.map(node => [node.id, node])),
    ...more,
  })

test('a hollow node leads its menu with Load for its haplotype, and with more than one hollow offers them all', () => {
  const pane = withNodes(
    [hollow],
    [held('HG1#1', 12_400), held('HG2#1', 300), held('HG3#2', 40, 'tooLarge')],
  )
  render(
    <PaneContextMenu
      model={pane}
      at={{ clientX: 10, clientY: 10, nodeId: 'p+' }}
      onClose={() => {}}
    />,
  )
  expect(menuLabels().slice(0, 3)).toEqual([
    'Load HG1#1 in full',
    'Load all 3 in full',
    'Node details',
  ])
  fireEvent.click(screen.getByText('Load HG1#1 in full'))
  expect(pane.loadInFull).toHaveBeenCalledWith('HG1#1')
})

test('a hollow node of a haplotype left out to make room for the others offers its Load, and no Load of every haplotype, which is what left it out', () => {
  const pane = withNodes(
    [hollow],
    [held('HG1#1', 12_400, 'crowded'), held('HG3#2', 40, 'tooLarge')],
  )
  render(
    <PaneContextMenu
      model={pane}
      at={{ clientX: 10, clientY: 10, nodeId: 'p+' }}
      onClose={() => {}}
    />,
  )
  expect(menuLabels().slice(0, 2)).toEqual([
    'Load HG1#1 in full',
    'Node details',
  ])
  fireEvent.click(screen.getByText('Load HG1#1 in full'))
  expect(pane.loadInFull).toHaveBeenCalledWith('HG1#1')
})

test('a hollow node of a haplotype already named that the others left no room for says so in place of Load, with what would read it', () => {
  const pane = withNodes([hollow], [held('HG1#1', 12_400, 'crowded', true)])
  render(
    <PaneContextMenu
      model={pane}
      at={{ clientX: 10, clientY: 10, nodeId: 'p+' }}
      onClose={() => {}}
    />,
  )
  expect(menuLabels()[0]).toBe(
    'HG1#1 was not read here, to make room for the othersRead fewer haplotypes in full to read it.',
  )
  expect(
    screen.getAllByRole('menuitem')[0]?.getAttribute('aria-disabled'),
  ).toBe('true')
  expect(screen.queryByText(/^Load /)).toBeNull()
})

test('Load all asks for every haplotype', () => {
  const pane = withNodes([hollow], [held('HG1#1', 12_400), held('HG2#1', 300)])
  render(
    <PaneContextMenu
      model={pane}
      at={{ clientX: 10, clientY: 10, nodeId: 'p+' }}
      onClose={() => {}}
    />,
  )
  fireEvent.click(screen.getByText('Load all 2 in full'))
  expect(pane.loadAllInFull).toHaveBeenCalled()
})

test.each([
  [
    'too large to read here, asked for or not, under a linear view',
    { ...held('HG1#1', 12_400, 'tooLarge'), advice: ADVICE },
    {},
    'HG1#1 is too large to read here',
    'Zoom in to about 12 kb to read it.',
  ],
  [
    'too large to read here in a view of its own',
    { ...held('HG1#1', 12_400, 'tooLarge'), advice: ADVICE },
    { walkApp: 'panbandage' },
    'HG1#1 is too large to read here',
    'Open a region of about 12 kb or smaller to read it.',
  ],
  [
    'whose sequence could not be read',
    held('HG1#1', 12_400, 'failed'),
    { unreadError: () => 'network down' },
    "HG1#1's sequence could not be read",
    'network down',
  ],
])(
  'a hollow node of a haplotype %s says so in place of Load, with why under it',
  (_, hollowHaplotype, more, label, under) => {
    const pane = withNodes([hollow], [hollowHaplotype], more)
    render(
      <PaneContextMenu
        model={pane}
        at={{ clientX: 10, clientY: 10, nodeId: 'p+' }}
        onClose={() => {}}
      />,
    )
    const item = screen.getByText(label).closest('[role="menuitem"]')
    expect(item?.getAttribute('aria-disabled')).toBe('true')
    expect(screen.getByText(under)).toBeTruthy()
    expect(screen.queryByText(/^Load /)).toBeNull()
  },
)

test.each([
  ['a node drawn in full', solid, [held('HG1#1', 12_400)]],
  ['a hollow node of a walk the cut left nothing hollow of', hollow, []],
])('%s offers no load', (_, node, hollowHaplotypes) => {
  render(
    <PaneContextMenu
      model={withNodes([node], hollowHaplotypes)}
      at={{ clientX: 10, clientY: 10, nodeId: 'p+' }}
      onClose={() => {}}
    />,
  )
  expect(screen.getByText('Node details')).toBeTruthy()
  expect(screen.queryByText(/^Load .* in full$/)).toBeNull()
})
