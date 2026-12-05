import { loadInFullText } from '@gmod/gfa-tabix'
import { fireEvent, render, screen } from '@testing-library/react'

import PaneContextMenu from './PaneContextMenu'

import type { GraphPaneModel } from '../model'
import type { AbridgedWalk } from '@gmod/gfa-tabix'
import type { GraphNode } from '@jbrowse/bandage-core/types'

const model = {
  nodeLaunchTargets: () => ({}),
  canHighlightInLinearView: false,
  showNodeDetails: vi.fn(),
  walkRowBars: { reference: { name: 'ref' }, rows: [] },
  walkRowLaunchTarget: () => undefined,
  walkRowSamples: undefined,
  liftsWalks: false,
  modeDrawsNodes: false,
  walkLayers: [],
  abridged: [],
} as unknown as GraphPaneModel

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

test('a right-click on a walk row with no contig says why it opens nothing', () => {
  render(
    <PaneContextMenu
      model={model}
      at={{ clientX: 10, clientY: 10, row: 0 }}
      onClose={() => {}}
    />,
  )
  expect(screen.getByText('Linear genome view')).toBeTruthy()
  expect(screen.queryByText('Node details')).toBeNull()
})

test('nothing opens without a right-click', () => {
  render(<PaneContextMenu model={model} at={undefined} onClose={() => {}} />)
  expect(screen.queryByRole('menu')).toBeNull()
})

const rowOf = (name: string) => ({
  name,
  label: name,
  sample: name,
  bp: 1000,
  offReferenceBp: 0,
  gapBp: 0,
  complete: true,
  runs: [],
})

const strip = {
  reference: rowOf('ref'),
  rows: [rowOf('HG1#1#c')],
  origin: 0,
}

test.each([
  [6, 'HG1#1#c: 6 bp not read yet'],
  [12_400, 'HG1#1#c: 12 kb not read yet'],
])(
  "a strip row whose walk the cut abridged offers to load it in full, in graph-walks' words: %i bp",
  (bp, text) => {
    const loadInFull = vi.fn()
    render(
      <PaneContextMenu
        model={{
          ...model,
          abridged: [{ name: 'HG1#1#c', bp }],
          loadInFull,
        }}
        at={{ clientX: 10, clientY: 10, row: 1, bars: strip }}
        onClose={() => {}}
      />,
    )
    expect(screen.getByText(text)).toBeTruthy()
    fireEvent.click(screen.getByText(loadInFullText('HG1#1#c')))
    expect(loadInFull).toHaveBeenCalledWith('HG1#1#c')
  },
)

const solid: GraphNode = {
  id: 'p+',
  name: 'HG1#1#c:500-12900',
  length: 12_400,
  depth: 1,
  stable: { refName: 'HG1#1#c', start: 500, rank: 1 },
}

const hollow: GraphNode = { ...solid, placeholder: true }

const withNodes = (nodes: GraphNode[], abridged: AbridgedWalk[]) => ({
  ...model,
  nodeById: new Map(nodes.map(node => [node.id, node])),
  walkLabel: (name: string) => name.split('#').slice(0, 2).join('#'),
  abridged,
  loadInFull: vi.fn(),
})

test('a hollow node offers to load its walk in full, as its strip row does', () => {
  const pane = withNodes([hollow], [{ name: 'HG1#1#c', bp: 12_400 }])
  render(
    <PaneContextMenu
      model={pane}
      at={{ clientX: 10, clientY: 10, nodeId: 'p+' }}
      onClose={() => {}}
    />,
  )
  expect(screen.getByText('Node details')).toBeTruthy()
  expect(screen.getByText('HG1#1: 12 kb not read yet')).toBeTruthy()
  fireEvent.click(screen.getByText('Load HG1#1 in full'))
  expect(pane.loadInFull).toHaveBeenCalledWith('HG1#1#c')
})

test.each([
  ['a node drawn in full', solid, [{ name: 'HG1#1#c', bp: 12_400 }]],
  ['a hollow node of a walk the cut abridged nothing of', hollow, []],
])('%s offers no fetch', (_, node, abridged) => {
  render(
    <PaneContextMenu
      model={withNodes([node], abridged)}
      at={{ clientX: 10, clientY: 10, nodeId: 'p+' }}
      onClose={() => {}}
    />,
  )
  expect(screen.getByText('Node details')).toBeTruthy()
  expect(screen.queryByText(/^Load .* in full$/)).toBeNull()
})

test('a walk row offers no fetch, since its bar would look the same', () => {
  const withRow = {
    ...model,
    walkRowBars: strip,
    abridged: [{ name: 'HG1#1#c', bp: 6 }],
  } as unknown as GraphPaneModel
  render(
    <PaneContextMenu
      model={withRow}
      at={{ clientX: 10, clientY: 10, row: 1 }}
      onClose={() => {}}
    />,
  )
  expect(screen.getByText('Linear genome view')).toBeTruthy()
  expect(screen.queryByText(/^Load .* in full$/)).toBeNull()
})

test('a strip row with every node fetched offers no fetch', () => {
  render(
    <PaneContextMenu
      model={model}
      at={{ clientX: 10, clientY: 10, row: 1, bars: strip }}
      onClose={() => {}}
    />,
  )
  expect(screen.queryByText(/^Load .* in full$/)).toBeNull()
})
