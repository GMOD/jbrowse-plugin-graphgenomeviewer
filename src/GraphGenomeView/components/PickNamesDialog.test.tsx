import { fireEvent, render, screen } from '@testing-library/react'

import ChooseWalksDialog from './ChooseWalksDialog'

test('the walks dialog lists only the walks of this cut, the others lifted being kept without it', () => {
  const liftAmongChoices = vi.fn()
  render(
    <ChooseWalksDialog
      model={{
        walkChoices: [{ name: 'HG002#1#chr6' }] as never,
        walkLayers: [
          { walk: 'HG002#1#chr6' },
          { walk: 'NA19240#1#chr6' },
        ] as never,
        walkLabel: (name: string) => name,
        liftAmongChoices,
      }}
      onClose={() => {}}
    />,
  )
  fireEvent.click(screen.getByText('Highlight these'))
  expect(liftAmongChoices).toHaveBeenCalledWith(['HG002#1#chr6'])
})

test('a cut that lands while the dialog is open changes the haplotypes it offers, and keeps those picked', () => {
  const liftAmongChoices = vi.fn()
  const dialog = (walks: string[]) => (
    <ChooseWalksDialog
      model={{
        walkChoices: walks.map(name => ({ name })) as never,
        walkLayers: [{ walk: 'NA19240#1#chr6' }] as never,
        walkLabel: (name: string) => name,
        liftAmongChoices,
      }}
      onClose={() => {}}
    />
  )
  const { rerender } = render(dialog(['HG002#1#chr6', 'NA19240#1#chr6']))
  rerender(dialog(['HG002#1#chr6', 'HG005#1#chr6']))
  fireEvent.mouseDown(screen.getByRole('combobox'))
  expect(screen.getAllByRole('option').map(o => o.textContent)).toEqual([
    'HG002#1#chr6',
    'HG005#1#chr6',
    'NA19240#1#chr6',
  ])
  fireEvent.click(screen.getByText('Highlight these'))
  expect(liftAmongChoices).toHaveBeenCalledWith(['NA19240#1#chr6'])
})
