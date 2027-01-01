import { keyParts, symbolLines, unitColumns } from './keyLayout'

const swatch = { kind: 'blank' as const }
const symbol = (key: string) => ({ key, label: key, swatch })
const note = (key: string) => ({ key, label: key })
const labels = (units: { rows: { label: string; strong?: string }[] }[]) =>
  units.map(({ rows }) => rows.map(row => row.strong ?? row.label))

test("a key's notes stand apart from its symbols, and a title stays with the first of its classes", () => {
  const { symbols, notes } = keyParts([
    { testid: 'ramp', rows: [symbol('ramp'), symbol('off')] },
    { testid: 'walks', rows: [note('chosen'), symbol('HG00133#1')] },
    {
      testid: 'width',
      rows: [
        { key: 'width-title', label: '', strong: 'thickness' },
        symbol('thin'),
        symbol('thick'),
      ],
    },
    { testid: 'hidden', rows: [symbol('pale'), note('hidden')] },
  ])
  expect(labels(symbols)).toEqual([
    ['ramp'],
    ['off'],
    ['HG00133#1'],
    ['thickness', 'thin'],
    ['thick'],
    ['pale'],
  ])
  expect(labels(notes)).toEqual([['chosen'], ['hidden']])
})

const units = (sizes: number[]) =>
  sizes.map((size, i) => ({
    testid: `${i}`,
    rows: Array.from({ length: size }, (_, k) => symbol(`${i}-${k}`)),
  }))
const WIDE = { px: 1400, most: Infinity }
const lines = (count: number, width: number, space = WIDE) =>
  symbolLines(units(Array<number>(count).fill(1)), () => width, space).lines

test('symbols stand in as few lines as a reading width holds, three at most before the key widens', () => {
  expect(lines(5, 150)).toBe(1)
  expect(lines(8, 150)).toBe(2)
  expect(lines(15, 150)).toBe(3)
  // 24 in three lines run wider than that, and still fit the pane
  expect(lines(24, 150)).toBe(3)
  expect(lines(24, 150, { px: 700, most: Infinity })).toBe(6)
  // no room at all: one column
  expect(lines(4, 150, { px: 0, most: Infinity })).toBe(4)
  // a view's own key takes two columns
  expect(lines(8, 150, { px: Infinity, most: 2 })).toBe(4)
})

test('a title and its first class are not broken over two columns', () => {
  const held = units([1, 1, 2, 1])
  expect(symbolLines(held, () => 100, WIDE).lines).toBe(2)
  expect(unitColumns(held, 3).map(column => column.length)).toEqual([2, 2])
})

test('a key of no symbols has no width of its own', () => {
  expect(symbolLines([], () => 0, WIDE).width).toBe(0)
})
