import { abridgedKeyText } from '@jbrowse/bandage-core/abridgedKey'
import { keyMotif } from '@jbrowse/bandage-core/renderer/keyMotifs'
import { fireEvent, render, screen } from '@testing-library/react'

import { NOT_ON_WALK } from '../pane/paneBase'
import { DIMMED_OPACITY } from './LabelChip'
import { LegendRowView } from './Legend'
import { LABEL_MAX_WIDTH_PX, NOTE_MAX_WIDTH_PX } from './legendStyles'

// not the words that only size a cell
const SHOWN = { ignore: '[aria-hidden]' }

// this note on one line made pggb's key about 550 px wide
test('a long note wraps at its width, so the key is no wider than that', () => {
  render(
    <LegendRowView
      row={{
        key: 'placement',
        label:
          'placement choice: the writer chose which pass of a node the reference passes more than once a step takes',
      }}
    />,
  )
  const note = screen.getByText(/^placement choice:/)
  expect(note.style.maxWidth).toBe(`${NOTE_MAX_WIDTH_PX}px`)
  expect(note.style.whiteSpace).toBe('normal')
})

// HLA-DRB5's deletion row once ran on one line and took a third of the track
// for the key
test("a swatch row's words wrap at their width, so a long one grows the key down", () => {
  const label =
    'of 9 haplotypes, 2 have no step on GRCh38 chr6 here and 3 have no walk here'
  render(
    <LegendRowView
      row={{
        key: 'deletion',
        label,
        swatch: { kind: 'fill', stops: [{ offset: 0, color: '#888' }] },
      }}
    />,
  )
  const words = screen.getByText(label)
  expect(words.style.maxWidth).toBe(`${LABEL_MAX_WIDTH_PX}px`)
  expect(words.style.whiteSpace).toBe('normal')
})

// The review's clipped count lines: every placeholder unlabelled, some, and
// none. The count rides the length-only row, after its words, and
// is sized by the widest it can come to, unseen, whether or not the labels
// have filled it; nothing is kept for it under the row, which read as an
// empty line where every placeholder was labelled. Their lengths are the
// row's title.
test('the unlabelled count rides its row after the words, sized unseen by the widest it can come to, filled or blank', () => {
  for (const [count, sizer, title] of [
    [
      '1,204 unlabelled',
      '1,204 unlabelled',
      '1,204 unlabelled, 10.5 kb or less each',
    ],
    ['361 unlabelled', '377 unlabelled', '361 unlabelled, 2 bp or less each'],
    ['', '377 unlabelled', undefined],
  ]) {
    const { container, unmount } = render(
      <LegendRowView
        row={{
          key: 'not-shown',
          label: abridgedKeyText(),
          swatch: { kind: 'fill', stops: [{ offset: 0, color: '#fff' }] },
          count,
          sizer,
          ...(title ? { title } : {}),
        }}
      />,
    )
    const sized = screen.getByTestId('graph-key-sizer')
    expect(sized.textContent).toBe(`· ${sizer}`)
    expect(sized.style.visibility).toBe('hidden')
    const shown = screen.getByTestId('graph-key-count')
    expect(shown.textContent).toBe(count ? `· ${count}` : '')
    expect(container.firstElementChild!.getAttribute('title')).toBe(
      title ?? null,
    )
    // one line: the words, then the count in the sizer's cell
    expect(container.firstElementChild!.children).toHaveLength(1)
    expect(shown.parentElement).toBe(sized.parentElement)
    expect(shown.parentElement!.previousElementSibling!.textContent).toBe(
      abridgedKeyText(),
    )
    // no wider than the sizer makes the key, clipped past it
    expect(shown.style.width).toBe('0px')
    expect(shown.style.minWidth).toBe('100%')
    expect(shown.style.overflow).toBe('hidden')
    expect(shown.style.textOverflow).toBe('ellipsis')
    unmount()
  }
})

const ASKED = {
  key: 'asked',
  label: 'Always read in full: HG002#1, HG003#2 (too large here)',
  asked: [
    {
      name: 'HG002#1',
      text: 'HG002#1',
      remove: 'Show HG002#1 as length only again',
    },
    {
      name: 'HG003#2',
      text: 'HG003#2 (too large here)',
      remove: 'Show HG003#2 as length only again',
    },
  ],
}

test('the haplotypes asked for in full are listed after their heading, a missed one with why, each with a × that takes it off the list', () => {
  const onRemoveAsked = vi.fn()
  const { container } = render(
    <LegendRowView row={ASKED} onRemoveAsked={onRemoveAsked} />,
  )
  expect(container.textContent).toBe(
    'Always read in full: HG002#1× HG003#2 (too large here)×',
  )
  expect(
    screen.getAllByTestId('graph-asked-in-full').map(chip => chip.textContent),
  ).toEqual(['HG002#1×', 'HG003#2 (too large here)×'])
  // the heading and each haplotype keep to one line, with the breaks between
  const [chip] = screen.getAllByTestId('graph-asked-in-full')
  expect(chip!.style.whiteSpace).toBe('pre')
  expect(chip!.previousSibling?.textContent).toBe(' ')
  const heading = screen.getByText('Always read in full:')
  expect(heading.style.whiteSpace).toBe('pre')
  const remove = screen.getByRole('button', {
    name: 'Show HG003#2 as length only again',
  })
  fireEvent.click(remove)
  expect(onRemoveAsked).toHaveBeenCalledWith('HG003#2')
})

test('every haplotype asked for in full is one entry, whose × goes back to as many as fit and says so in its tooltip', async () => {
  const onRemoveAsked = vi.fn()
  render(
    <LegendRowView
      row={{
        key: 'asked',
        label: 'Always read in full: every haplotype',
        asked: [
          {
            text: 'every haplotype',
            remove: 'Read as many haplotypes in full as fit',
          },
        ],
      }}
      onRemoveAsked={onRemoveAsked}
    />,
  )
  fireEvent.click(
    screen.getByRole('button', {
      name: 'Read as many haplotypes in full as fit',
    }),
  )
  expect(onRemoveAsked).toHaveBeenCalledWith(undefined)
  fireEvent.mouseOver(
    screen.getByRole('button', {
      name: 'Read as many haplotypes in full as fit',
    }),
  )
  expect((await screen.findByRole('tooltip')).textContent).toBe(
    'Read as many haplotypes in full as fit',
  )
  expect(onRemoveAsked).toHaveBeenCalledWith(undefined)
})

test('a key that only takes room writes the asked-for list as one line of words, with nothing to click', () => {
  const { container } = render(<LegendRowView row={ASKED} bare />)
  expect(container.textContent).toBe(ASKED.label)
  expect(screen.queryByRole('button')).toBeNull()
})

// GSTM1's lifted walk set the key's width by its unbreakable
// `CM090045.1:109,693,797-109,812,658 (119 kb)`
// MHC's ramp range, `32,510,009-32,600,009 (90 kb)`, broke before its `kb)`
test('the line under a row may break after its colon and its hyphen and not inside its brackets, and reads the same', () => {
  const under = 'CM090045.1:109,693,797-109,812,658 (119 kb)'
  const { container } = render(
    <LegendRowView
      row={{
        key: 'walk',
        label: 'HG00133#1',
        under,
        swatch: { kind: 'fill', stops: [{ offset: 0, color: '#888' }] },
      }}
    />,
  )
  expect(screen.getByText(/CM090045/).textContent).toBe(
    under.replace('(119 kb)', '(119\u00a0kb)'),
  )
  expect(container.querySelectorAll('wbr')).toHaveLength(2)
})

test("a skip's row is drawn as dots, as the graph draws a skip, and a highlighted haplotype's as a line", () => {
  for (const [lane, dash] of [
    [undefined, '0 5'],
    [true, null],
  ] as const) {
    const { container, unmount } = render(
      <LegendRowView
        row={{
          key: 'deletion',
          label: 'skips part of GRCh38 chr6',
          swatch: {
            kind: 'motif',
            motif: keyMotif({
              kind: 'skip',
              ink: 0xff888888,
              ...(lane && { lane }),
            }),
          },
        }}
      />,
    )
    const arch = container.querySelector('path')!
    expect(arch.getAttribute('stroke-dasharray')).toBe(dash)
    expect(arch.getAttribute('stroke-linecap')).toBe('round')
    unmount()
  }
})

// The words for it widened the key under the pointer, past the track's edge
test('a strip fades the row of a haplotype the hovered node is not on, and keeps its words', () => {
  const row = {
    key: 'walk',
    label: '',
    strong: 'HG00133#1',
    aside: '512 kb',
    swatch: { kind: 'blank' as const },
  }
  const faded = () => {
    const line = container.firstElementChild!.firstElementChild as HTMLElement
    return [line.style.opacity, screen.getByText(/512 kb/, SHOWN).textContent]
  }
  const { container, rerender } = render(<LegendRowView row={row} flat />)
  expect(faded()).toEqual(['', '· 512 kb'])
  rerender(<LegendRowView row={row} flat at={NOT_ON_WALK} />)
  expect(faded()).toEqual([`${DIMMED_OPACITY}`, '· 512 kb'])
  // a position stands in the length's place, which it is given room for
  rerender(<LegendRowView row={row} flat at="1,201-1,300" />)
  expect(screen.getByTestId('graph-walk-at').textContent).toBe('· 1,201-1,300')
})

// it took a second line, over the first of the classes
test("the genes named are counted after their colours' title, on its line", () => {
  render(
    <LegendRowView
      row={{
        key: 'exon',
        label: 'Strand',
        count: '9 of 11 genes named',
        sizer: '11 of 11 genes named',
      }}
      flat
    />,
  )
  const shown = screen.getByTestId('graph-key-count')
  expect(shown.textContent).toBe('· 9 of 11 genes named')
  expect(shown.parentElement!.parentElement!.textContent).toContain('Strand')
  expect(shown.parentElement!.style.display).toBe('inline-grid')
})
