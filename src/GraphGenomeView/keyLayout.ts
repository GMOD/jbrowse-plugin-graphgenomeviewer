import type { LegendRow } from './legendSections'

// Rows of a key that hold together: a symbol's, or the classes of a channel
// after the title that names them
export interface KeyUnit {
  testid: string
  rows: LegendRow[]
}

interface KeyRows {
  testid: string
  rows: readonly LegendRow[]
}

// a channel's or a gene field's title over its classes, and what capsules are
const names = (row: LegendRow) =>
  !row.swatch && (!!row.strong || row.key === 'exon' || row.key === 'enlarged')

// A key in two parts: what explains a symbol, and what is said of the drawing
export function keyParts(sections: readonly KeyRows[]) {
  const symbols: KeyUnit[] = []
  const notes: KeyUnit[] = []
  for (const { testid, rows } of sections) {
    let titled: KeyUnit | undefined
    rows.forEach((row, i) => {
      if (row.swatch && titled) {
        titled.rows.push(row)
      } else if (row.swatch) {
        symbols.push({ testid, rows: [row] })
      } else if (names(row) && rows[i + 1]?.swatch) {
        titled = { testid, rows: [row] }
        symbols.push(titled)
      } else {
        titled = undefined
        notes.push({ testid, rows: [row] })
      }
    })
  }
  return { symbols, notes }
}

export const COLUMN_GAP_PX = 20
export const NOTE_GAP_PX = 16
// between a title and its classes along one line
export const CLASS_GAP_PX = 10

// what the layout switch takes at a strip's foot, its names in full or cut
export const NAMED_SWITCH_PX = 392
export const SHORT_SWITCH_PX = 330

// A unit as a strip draws it: along one line, or as many as `px` needs. One
// that is `titled` stands apart from the swatches over and under it, so its own
// keep their width rather than the key's slot
interface StripUnit {
  testid: string
  lines: LegendRow[][]
  titled: boolean
  width: number
}

type WidthOf = (row: LegendRow, titled: boolean) => number

function stripUnit(
  { testid, rows }: KeyUnit,
  widthOf: WidthOf,
  px: number,
): StripUnit {
  const titled = rows.length > 1
  const lines: LegendRow[][] = []
  let width = 0
  let x = Infinity
  for (const row of rows) {
    const w = widthOf(row, titled)
    if (x + CLASS_GAP_PX + w > px) {
      lines.push([])
      x = -CLASS_GAP_PX
    }
    lines.at(-1)!.push(row)
    x += CLASS_GAP_PX + w
    width = Math.max(width, x)
  }
  return { testid, lines, titled, width }
}

// The units in order down columns of `lines` lines, none broken over two
function unitColumns(units: readonly StripUnit[], lines: number) {
  const columns: StripUnit[][] = []
  let held = Infinity
  for (const unit of units) {
    if (held + unit.lines.length > lines) {
      columns.push([])
      held = 0
    }
    columns.at(-1)!.push(unit)
    held += unit.lines.length
  }
  return columns
}

const acrossPx = (columns: readonly StripUnit[][]) =>
  columns.reduce(
    (sum, column) =>
      sum +
      COLUMN_GAP_PX +
      column.reduce((w, unit) => Math.max(w, unit.width), 0),
    -COLUMN_GAP_PX,
  )

// A strip's symbols in columns, of as few lines as `px` across holds
export function stripColumns(
  units: readonly KeyUnit[],
  widthOf: WidthOf,
  px: number,
) {
  const laid = units.map(unit => stripUnit(unit, widthOf, px))
  const most = laid.reduce((sum, unit) => sum + unit.lines.length, 0)
  let lines = laid.reduce((n, unit) => Math.max(n, unit.lines.length), 1)
  let columns = unitColumns(laid, lines)
  while (lines < most && acrossPx(columns) > px) {
    lines++
    columns = unitColumns(laid, lines)
  }
  return columns
}
