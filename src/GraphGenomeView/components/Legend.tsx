import { ALWAYS_IN_FULL_TEXT } from '@jbrowse/bandage-core/abridgedKey'
import { Tooltip } from '@mui/material'
import { observer } from 'mobx-react'
import { Fragment } from 'react'

import {
  CLASS_GAP_PX,
  COLUMN_GAP_PX,
  NOTE_GAP_PX,
  keyParts,
  stripColumns,
} from '../keyLayout'
import {
  countWords,
  rowPitch,
  screenAt,
  screenRow,
  swatchColumn,
  swatchWidth,
} from '../legendSections'
import { measureText } from '../textMeasure'
import { LegendSwatchView } from './LegendSwatch'
import {
  legendAsideStyle,
  legendAtStyle,
  legendBoxStyle,
  legendLabelStyle,
  legendNoteStyle,
  legendOneLineStyle,
  legendRowStyle,
  legendUnderStyle,
} from './legendStyles'

import type { LegendRow, drawnLegendSections } from '../legendSections'
import type { GraphPaneModel } from '../model'
import type { ReactNode } from 'react'

// One row: its swatch then its words, or a note with neither.
// `at`, where the hovered node sits on a walk, stands in for the line under
// it or what follows its name. A `column` centres the swatch in a slot that wide and indents the line
// under to the words. A `oneLine` row, a panel's title, runs as wide as its
// box instead of wrapping to the key column's width. A `flat` row, in a strip,
// keeps to one line, what stands under it elsewhere after its words. A `bare`
// row only takes room, naming nothing a test or a reader picks out.
export const LegendRowView = observer(function LegendRowView({
  row,
  at,
  hint,
  after,
  column,
  oneLine = false,
  bare = false,
  flat = false,
  onRemoveAsked,
}: {
  row: LegendRow
  at?: string
  hint?: string
  after?: ReactNode
  column?: number
  oneLine?: boolean
  bare?: boolean
  flat?: boolean
  onRemoveAsked?: (haplotype?: string) => void
}) {
  // a <wbr> breaks even where `nowrap` holds
  const words = oneLine ? (text: string) => text : breakable
  const indent = {
    ...(oneLine ? legendOneLineStyle : legendUnderStyle),
    ...(column === undefined ? {} : { paddingLeft: column + 5 }),
  }
  const noteStyle = flat ? flatNoteStyle : legendNoteStyle
  const labelStyle = oneLine
    ? legendOneLineStyle
    : flat
      ? flatLabelStyle
      : legendLabelStyle
  return row.swatch ? (
    <div
      title={
        [row.title, oneLine ? row.under : undefined, hint]
          .filter(Boolean)
          .join(' · ') || undefined
      }
    >
      <div style={legendRowStyle}>
        <span
          style={{
            display: 'flex',
            flex: 'none',
            justifyContent: 'center',
            width: column,
          }}
        >
          <LegendSwatchView swatch={row.swatch} />
        </span>
        <span style={labelStyle}>
          {row.strong ? <strong>{row.strong}</strong> : null}
          {at && (flat || row.aside !== undefined) ? (
            <span data-testid="graph-walk-at"> · {at}</span>
          ) : row.aside === undefined ? null : (
            <span style={legendAsideStyle}> · {row.aside}</span>
          )}
          {row.label}
          {flat && row.under && !at ? (
            <span style={flatUnderStyle}>{row.under}</span>
          ) : null}
        </span>
        <Count row={row} bare={bare} />
        {after}
      </div>
      {row.aside !== undefined || flat ? null : at ? (
        <div
          style={oneLine ? indent : { ...indent, ...legendAtStyle }}
          data-testid="graph-walk-at"
        >
          {words(at)}
        </div>
      ) : row.under === undefined ? null : (
        <div style={indent}>{words(row.under)}</div>
      )}
    </div>
  ) : row.asked && !bare ? (
    <div style={noteStyle}>
      <span style={askedStyle}>{ALWAYS_IN_FULL_TEXT}</span>
      {row.asked.map(({ name, text, remove }) => (
        <Fragment key={text}>
          {' '}
          <span style={askedStyle} data-testid="graph-asked-in-full">
            {text}
            <Tooltip title={remove}>
              <button
                type="button"
                style={removeStyle}
                aria-label={remove}
                onClick={() => {
                  onRemoveAsked?.(name)
                }}
              >
                ×
              </button>
            </Tooltip>
          </span>
        </Fragment>
      ))}
    </div>
  ) : (
    <div style={noteStyle} title={row.title}>
      {row.strong ? <strong>{row.strong}</strong> : null}
      {row.label}
      {row.sizer === undefined ? null : (
        <>
          {' '}
          <Count row={row} bare={bare} />
        </>
      )}
    </div>
  )
})

// A row's count, in room for the most it can come to
const Count = observer(function Count({
  row,
  bare,
}: {
  row: LegendRow
  bare: boolean
}) {
  return row.sizer === undefined ? null : (
    <span style={countCellStyle}>
      <span
        style={sizerStyle}
        aria-hidden
        data-testid={bare ? undefined : 'graph-key-sizer'}
      >
        {countWords(row.sizer)}
      </span>
      <span
        style={countStyle}
        data-testid={bare ? undefined : 'graph-key-count'}
      >
        {countWords(row.count)}
      </span>
    </span>
  )
})

// The list's heading, and each asked-for haplotype with its ×, kept on one
// line, so the list breaks between them
const askedStyle = { whiteSpace: 'pre' as const }

const removeStyle = {
  pointerEvents: 'auto' as const,
  cursor: 'pointer',
  border: 'none',
  background: 'none',
  padding: '0 2px',
  font: 'inherit',
}

// The count and its sizer share one cell, which the sizer's words make as
// wide as the count can come to, so the count widens the key as much with
// no label placed as with every one; it clips past that, and no wider
const countCellStyle = { display: 'inline-grid' }
const sizerStyle = { gridArea: '1 / 1', visibility: 'hidden' as const }
const countStyle = {
  gridArea: '1 / 1',
  width: 0,
  minWidth: '100%',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
}

const closeStyle = {
  pointerEvents: 'auto' as const,
  cursor: 'pointer',
  border: 'none',
  background: 'none',
  padding: '0 2px',
  font: 'inherit',
  textDecoration: 'underline',
}

const flatLabelStyle = { whiteSpace: 'nowrap' as const }
const flatUnderStyle = {
  ...legendUnderStyle,
  maxWidth: undefined,
  marginLeft: 5,
}
const flatNoteStyle = { ...legendNoteStyle, maxWidth: '100%', padding: 0 }

const KEY_FONT_FAMILY = 'Roboto, Helvetica, Arial, sans-serif'
// a character at 11 px where there is no canvas to measure on
const CHAR_PX = 5.3
const textPx = (text: string, font: string) =>
  measureText(text, `${font} ${KEY_FONT_FAMILY}`) ?? text.length * CHAR_PX

// How wide a row is drawn in a strip, its swatch in a slot or its own width
const rowWidth = (
  { swatch, strong = '', label, aside, under, sizer }: LegendRow,
  slot: number | undefined,
) =>
  (swatch ? (slot ?? swatchWidth(swatch)) + SWATCH_GAP_PX : 0) +
  textPx(strong, 'bold 11px') +
  textPx(label, '11px') +
  (aside === undefined ? 0 : textPx(` · ${aside}`, '11px')) +
  (under ? SWATCH_GAP_PX + textPx(under, '10px') : 0) +
  (sizer === undefined ? 0 : SWATCH_GAP_PX + textPx(countWords(sizer), '11px'))

const SWATCH_GAP_PX = 5
const stripBoxStyle = { padding: '4px 8px 5px' }
const columnsStyle = { display: 'flex', columnGap: COLUMN_GAP_PX }
const lineStyle = {
  display: 'flex',
  alignItems: 'center',
  columnGap: CLASS_GAP_PX,
}
// the controls take a line of their own where the notes leave them no room
const footStyle = {
  display: 'flex',
  flexWrap: 'wrap' as const,
  alignItems: 'flex-end',
  columnGap: NOTE_GAP_PX,
}
const notesStyle = { ...footStyle, alignItems: undefined }
const controlsStyle = { flex: 'none', marginLeft: 'auto' }

// Every key the drawing needs in one box: what explains a symbol, then what is
// said of the drawing in grey. A `bare` panel only takes room: no test ids, no
// hover readouts, nothing to click. `strip` lays the symbols in as few lines
// as the width holds, a title's classes along its line, and the notes on a line
// under them with `controls`, the layout switch, which stand in the bottom
// right corner whatever layout they pick
export const LegendPanel = observer(function LegendPanel({
  model,
  sections,
  bare = false,
  strip = false,
  controls,
}: {
  model: GraphPaneModel
  sections: ReturnType<typeof drawnLegendSections>
  bare?: boolean
  strip?: boolean
  controls?: ReactNode
}) {
  if (sections.length === 0 && !controls) {
    return null
  }
  const drawn = sections.map(section => ({
    ...section,
    rows: section.rows.map(row => screenRow(row, model.foldFollowsZoom)),
  }))
  const all = drawn.flatMap(section => section.rows)
  const pitch = rowPitch(all)
  const slot = swatchColumn(all)
  const { symbols, notes } = keyParts(drawn)
  const view = (row: LegendRow, column: number | undefined) => (
    <LegendRowView
      key={row.key}
      row={row}
      column={column}
      bare={bare}
      flat={strip}
      onRemoveAsked={model.showLengthOnly}
      at={
        row.walk && !bare
          ? screenAt(row.walk, model.hoveredOn(row.walk))
          : undefined
      }
      after={
        row.closesBubble && bare ? (
          <span style={closeStyle}>close</span>
        ) : row.closesBubble ? (
          <button
            type="button"
            style={closeStyle}
            data-testid="graph-close-bubble"
            onClick={() => {
              model.closeBubbles()
            }}
          >
            close
          </button>
        ) : null
      }
    />
  )
  const unit = (testid: string, rows: readonly LegendRow[], of: ReactNode) => (
    <div
      key={`${testid}-${rows[0]!.key}`}
      data-testid={bare ? undefined : testid}
    >
      {of}
    </div>
  )
  const stacked = (units: typeof symbols) =>
    units.map(({ testid, rows }) =>
      unit(
        testid,
        rows,
        rows.map(row => view(row, slot)),
      ),
    )
  const box = { ...legendBoxStyle, lineHeight: `${pitch}px` }
  if (!strip) {
    return (
      <div style={box} data-testid={bare ? undefined : 'graph-key'}>
        {stacked([...symbols, ...notes])}
      </div>
    )
  }
  const columns = stripColumns(
    symbols,
    (row, titled) => rowWidth(row, titled ? undefined : slot),
    model.keyPx,
  )
  return (
    <div
      style={{ ...box, ...stripBoxStyle }}
      data-testid={bare ? undefined : 'graph-key'}
    >
      <div style={columnsStyle}>
        {columns.map(units => (
          <div key={units[0]!.lines[0]![0]!.key}>
            {units.map(({ testid, lines, titled }) =>
              unit(
                testid,
                lines[0]!,
                lines.map(line => (
                  <div
                    key={line[0]!.key}
                    style={{ ...lineStyle, height: pitch }}
                  >
                    {line.map(row => view(row, titled ? undefined : slot))}
                  </div>
                )),
              ),
            )}
          </div>
        ))}
      </div>
      {notes.length > 0 || controls ? (
        <div
          style={{
            ...footStyle,
            maxWidth: model.keyPx,
            marginTop: symbols.length > 0 ? 4 : 0,
          }}
        >
          <div style={notesStyle}>{stacked(notes)}</div>
          {controls ? <div style={controlsStyle}>{controls}</div> : null}
        </div>
      ) : null}
    </div>
  )
})

// A line that may break after a colon or a hyphen, so a walk's
// `contig:start-end` wraps between its parts and not inside a number, and
// never inside brackets, so a range's `(33 kb)` keeps its unit
const breakable = (text: string) =>
  text
    .replaceAll(/\([^()]*\)/g, bracketed => bracketed.replaceAll(' ', '\u00a0'))
    .split(/(?<=[:-])/)
    .flatMap((part, i) => (i > 0 ? [<wbr key={i} />, part] : [part]))
