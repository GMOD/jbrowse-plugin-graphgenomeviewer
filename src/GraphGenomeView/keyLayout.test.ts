import { COLUMN_GAP_PX, keyParts, stripColumns } from './keyLayout'

import type { LegendRow } from './legendSections'

const swatch = { kind: 'blank' as const }
const symbol = (key: string): LegendRow => ({ key, label: key, swatch })
const note = (key: string): LegendRow => ({ key, label: key })
const title = (key: string): LegendRow => ({ key, label: '', strong: key })
const names = (rows: readonly LegendRow[]) => rows.map(row => row.key)

test("a key's notes stand apart from its symbols, and a title holds every class under it", () => {
  const { symbols, notes } = keyParts([
    { testid: 'ramp', rows: [symbol('ramp'), symbol('off')] },
    { testid: 'walks', rows: [note('chosen'), symbol('HG00133#1')] },
    {
      testid: 'width',
      rows: [title('thickness'), symbol('thin'), symbol('thick')],
    },
    { testid: 'hidden', rows: [symbol('pale'), note('hidden')] },
  ])
  expect(symbols.map(unit => names(unit.rows))).toEqual([
    ['ramp'],
    ['off'],
    ['HG00133#1'],
    ['thickness', 'thin', 'thick'],
    ['pale'],
  ])
  expect(notes.map(unit => names(unit.rows))).toEqual([['chosen'], ['hidden']])
})

const unit = (...rows: LegendRow[]) => ({ testid: '', rows })
const singles = (n: number) =>
  Array.from({ length: n }, (_, i) => unit(symbol(`${i}`)))
// each column's lines, from rows 150 px wide
const laid = (units: ReturnType<typeof unit>[], px: number) =>
  stripColumns(units, () => 150, px).map(column =>
    column.flatMap(({ lines }) => lines.map(names)),
  )

test('symbols stand in as few lines as the width holds', () => {
  const five = 5 * 150 + 4 * COLUMN_GAP_PX
  expect(laid(singles(5), five)).toHaveLength(5)
  expect(laid(singles(5), five - 1)).toEqual([
    [['0'], ['1']],
    [['2'], ['3']],
    [['4']],
  ])
  // no room at all: one column
  expect(laid(singles(4), 0)).toEqual([[['0'], ['1'], ['2'], ['3']]])
  expect(laid([], 1400)).toEqual([])
})

test("a title's classes run along its line, on to another only where the width ends, and no column parts them", () => {
  const classes = unit(title('haplotypes'), symbol('1'), symbol('2'))
  expect(laid([unit(symbol('ramp')), classes], 1400)).toEqual([
    [['ramp']],
    [['haplotypes', '1', '2']],
  ])
  expect(laid([unit(symbol('ramp')), classes], 320)).toEqual([
    [['ramp'], ['haplotypes', '1'], ['2']],
  ])
})
