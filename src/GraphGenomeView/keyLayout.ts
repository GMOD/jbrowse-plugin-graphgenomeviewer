import type { LegendRow } from './legendSections'

// Rows of a key that hold together: a symbol's, after the row that names it
// and those that follow where there is one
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
    let title: LegendRow | undefined
    rows.forEach((row, i) => {
      if (row.swatch) {
        symbols.push({ testid, rows: title ? [title, row] : [row] })
        title = undefined
      } else if (names(row) && rows[i + 1]?.swatch) {
        title = row
      } else {
        notes.push({ testid, rows: [row] })
      }
    })
  }
  return { symbols, notes }
}

// The units down columns of `lines` rows, in order, none broken over two, as
// a grid with `grid-auto-flow: column` places them
export function unitColumns<T extends { rows: readonly unknown[] }>(
  units: readonly T[],
  lines: number,
) {
  const columns: T[][] = []
  let held = Infinity
  for (const unit of units) {
    if (held + unit.rows.length > lines) {
      columns.push([])
      held = 0
    }
    columns.at(-1)!.push(unit)
    held += unit.rows.length
  }
  return columns
}

// The width a key lies in and the most columns it takes
export interface KeySpace {
  px: number
  most: number
}

export const COLUMN_GAP_PX = 20
export const NOTE_GAP_PX = 16
// a key no wider than this takes a second and a third line before it widens
const READING_PX = 940
const FLAT_LINES = 3

// How many lines the symbols stand in, the fewest `space` holds, and how wide
// that is
export function symbolLines(
  units: readonly KeyUnit[],
  widthOf: (unit: KeyUnit) => number,
  { px, most }: KeySpace,
) {
  const total = units.reduce((sum, { rows }) => sum + rows.length, 0)
  const tallest = units.reduce((n, { rows }) => Math.max(n, rows.length), 1)
  const widths = new Map(units.map(unit => [unit, widthOf(unit)]))
  const across = (lines: number) => {
    const columns = unitColumns(units, lines)
    return {
      columns: columns.length,
      width: columns.reduce(
        (sum, column) =>
          sum +
          COLUMN_GAP_PX +
          column.reduce((w, unit) => Math.max(w, widths.get(unit)!), 0),
        -COLUMN_GAP_PX,
      ),
    }
  }
  const fits = (lines: number, room: number) => {
    const { columns, width } = across(lines)
    return columns <= most && width <= room
  }
  let lines = tallest
  while (lines < FLAT_LINES && !fits(lines, Math.min(px, READING_PX))) {
    lines++
  }
  while (lines < total && !fits(lines, px)) {
    lines++
  }
  const width = units.length > 0 ? across(lines).width : 0
  return {
    lines,
    width,
    // the notes wrap at the reading width, or the symbols' where that is more
    room: Math.min(px, Math.max(READING_PX, width)),
  }
}
