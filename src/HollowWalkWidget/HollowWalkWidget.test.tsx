import { fireEvent, render, screen } from '@testing-library/react'

import HollowWalkWidget from './HollowWalkWidget'
import { hollowPanes } from './hollowPanes'

import type { HollowHaplotype } from '../hollowWalks'
import type { HollowPane } from './hollowPanes'
import type { HollowWalkWidgetModel } from './index'

const model = {
  pane: 'p',
  walk: 'HG1#1#c',
  bp: 12_400,
  place: 'c:501-12,900',
} as HollowWalkWidgetModel

const paneWith = (
  held: HollowHaplotype | undefined,
  more: Partial<HollowPane> = {},
): HollowPane => ({
  loadingInFull: undefined,
  walkApp: 'plugin',
  hollowKnown: true,
  hollowHaplotype: () => held,
  unreadError: () => '',
  loadInFull: vi.fn(),
  ...more,
})

const lines = () =>
  [...screen.getByTestId('graph-hollow-details').children].map(
    line => line.textContent,
  )

afterEach(() => {
  hollowPanes.clear()
})

test("a hollow stretch's details lead with what it is and why, where it sits, and Load for its haplotype", () => {
  const pane = paneWith({ haplotype: 'HG1#1', bp: 30_000, status: 'loadable' })
  hollowPanes.set('p', pane)
  render(<HollowWalkWidget model={model} />)
  expect(lines()).toEqual([
    'HG1#1: 12 kb not read yet',
    'Only the length of this stretch was read, to keep the region quick to open.',
    'c:501-12,900',
    'Load HG1#1 in full',
  ])
  fireEvent.click(screen.getByRole('button'))
  expect(pane.loadInFull).toHaveBeenCalledWith('HG1#1')
})

test('while its haplotype loads the button says so and takes no click, the details go on saying Loading once its cut is read and its drawing is still to land, and once it is drawn in full they say that alone', () => {
  hollowPanes.set(
    'p',
    paneWith(
      { haplotype: 'HG1#1', bp: 30_000, status: 'loadable' },
      { loadingInFull: 'HG1#1' },
    ),
  )
  const { unmount } = render(<HollowWalkWidget model={model} />)
  const button = screen.getByRole('button')
  expect(button.textContent).toBe('Loading HG1#1…')
  expect(button).toHaveProperty('disabled', true)
  unmount()
  hollowPanes.set('p', paneWith(undefined, { loadingInFull: 'HG1#1' }))
  const fetched = render(<HollowWalkWidget model={model} />)
  expect(lines()).toEqual(['Loading HG1#1…'])
  fetched.unmount()
  hollowPanes.set('p', paneWith(undefined))
  render(<HollowWalkWidget model={model} />)
  expect(lines()).toEqual(['Loaded HG1#1 in full'])
})

test.each([
  [
    'too large to read here',
    {
      status: 'tooLarge' as const,
      advice: { fitsBp: 12_000, zoomHelps: true },
    },
    {},
    'HG1#1: 12 kb too large to read in this region',
    'HG1#1 is too large to read hereZoom in to about 12 kb to read it.',
  ],
  [
    'whose sequence could not be read',
    { status: 'failed' as const },
    { unreadError: () => 'network down' },
    'HG1#1: 12 kb could not be read',
    "HG1#1's sequence could not be readnetwork down",
  ],
])(
  'a haplotype %s has the reason in place of Load, and is not said to have been left unread to keep the region quick',
  (_, held, more, title, reason) => {
    hollowPanes.set(
      'p',
      paneWith({ haplotype: 'HG1#1', bp: 30_000, ...held }, more),
    )
    render(<HollowWalkWidget model={model} />)
    expect(lines()[0]).toBe(title)
    expect(lines()).not.toContain(
      'Only the length of this stretch was read, to keep the region quick to open.',
    )
    expect(lines()[1]).toBe('c:501-12,900')
    expect(screen.getByTestId('graph-hollow-reason').textContent).toBe(reason)
    expect(screen.queryByRole('button')).toBeNull()
  },
)

test.each([
  ['whose pane is gone', undefined],
  [
    'whose pane has no cut yet, as in a session opened again,',
    paneWith(undefined, { hollowKnown: false }),
  ],
])(
  'details %s say where the stretch sits, give no reason they cannot know and offer nothing',
  (_, pane) => {
    if (pane) {
      hollowPanes.set('p', pane)
    }
    render(<HollowWalkWidget model={model} />)
    expect(lines()).toEqual(['c:501-12,900'])
  },
)
