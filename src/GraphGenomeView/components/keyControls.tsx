import { observer } from 'mobx-react'
import { makeStyles } from 'tss-react/mui'

import { HEADING_INK, legendBoxStyle } from './legendStyles'

import type { SpecPath } from '../../graphSpec/specPath'

const INK = '#1c1c22'
const HOVER_PAPER = '#eef1f3'
const ON_PAPER = '#dfe3e5'
const BUTTON_EDGE = '#a9b0b4'
const FOCUS_RING = '#1a56c4'

export const useKeyControlStyles = makeStyles()({
  row: {
    ...legendBoxStyle,
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    color: INK,
  },
  inline: { padding: 0, background: 'none' },
  // the last of its row, at the row's right end wherever the row before it
  // stops, so the key's switch holds still as the key comes and goes
  last: { marginLeft: 'auto' },
  // a layout's name no wider than the switch beside it, in full on hover
  clipped: {
    maxWidth: 64,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  // as wide for every name, so that the buttons before it hold still
  held: { width: 64 },
  // or in full, as wide as the widest of the names it can hold
  named: { display: 'grid', textAlign: 'left', whiteSpace: 'nowrap' },
  sizer: { height: 0, overflow: 'hidden', visibility: 'hidden' },
  joined: {
    display: 'flex',
    gap: 0,
    '& > button': { borderRadius: 0 },
    '& > button + button': { marginLeft: -1 },
    '& > button:first-of-type': { borderRadius: '3px 0 0 3px' },
    '& > button:last-of-type': { borderRadius: '0 3px 3px 0' },
  },
  button: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    font: 'inherit',
    color: 'inherit',
    background: legendBoxStyle.background,
    border: `1px solid ${BUTTON_EDGE}`,
    borderRadius: 3,
    padding: '0 5px',
    cursor: 'pointer',
    '&:hover': { background: HOVER_PAPER },
    '&:disabled': { color: HEADING_INK, cursor: 'default' },
    '&:focus-visible': {
      outline: `2px solid ${FOCUS_RING}`,
      outlineOffset: 1,
      position: 'relative',
      zIndex: 1,
    },
  },
  // light, so that the layout drawn is not the darkest thing in the key
  on: { background: ON_PAPER, '&:hover': { background: ON_PAPER } },
})

export const MenuButton = observer(function MenuButton(
  props: React.ComponentProps<'button'>,
) {
  return <button type="button" {...props} />
})

// Draws the key or takes it away, column and all, from beside the controls
// that head it, so a key in the way goes without a trip to the plot's
// settings and comes back from where it went
export const KeySwitch = observer(function KeySwitch({
  model,
}: {
  model: {
    legendShown: boolean
    setShown: (part: SpecPath, on: boolean) => void
  }
}) {
  const { classes, cx } = useKeyControlStyles()
  const shown = model.legendShown
  return (
    <button
      type="button"
      className={cx(classes.button, classes.last, shown && classes.on)}
      aria-pressed={shown}
      title={shown ? 'Hide the key' : 'Show the key'}
      data-testid="graph-key-switch"
      onClick={() => {
        model.setShown(['legend'], !shown)
      }}
    >
      key
    </button>
  )
})
