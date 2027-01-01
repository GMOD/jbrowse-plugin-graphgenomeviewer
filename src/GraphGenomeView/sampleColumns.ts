import { groupKeyComparator } from '@jbrowse/core/util/groupKeys'

// The columns of a track's samples TSV, which a tube map splits into panels
// and colours its tubes by

// One row of it: the sample's name and a value per column
export type SampleRow = { name: string } & Record<string, string>

// A column to split by, and the values whose panels come first
export interface FacetColumn {
  field: string
  sort?: readonly string[]
}

export function metadataColumns(rows: SampleRow[] | undefined) {
  const columns = new Set<string>()
  for (const row of rows ?? []) {
    for (const key of Object.keys(row)) {
      if (key !== 'name') {
        columns.add(key)
      }
    }
  }
  return [...columns]
}

export function plural(n: number, noun: string) {
  return `${n} ${noun}${n === 1 ? '' : 's'}`
}

// A walk's value in a column: its haplotype's row (`HG00097#1`), else its
// sample's (`HG00097`), else ''
export function columnValueOf(field: string, table: SampleRow[]) {
  const valueOf = new Map(table.map(row => [row.name, row[field] ?? '']))
  return (haplotype: string, sample: string) =>
    valueOf.get(haplotype) || valueOf.get(sample) || ''
}

// Items grouped by their value in a column, each group in the order its items
// came in, the groups in the order a JBrowse Group by sorts them, and each
// titled with its value and how many samples its items are of
export function groupsByColumn<T>(
  items: readonly T[],
  valueOf: (item: T) => string,
  { field, sort }: FacetColumn,
  sampleOf: (item: T) => string,
) {
  const groups = Map.groupBy(items, valueOf)
  return [...groups.keys()].sort(groupKeyComparator(sort)).map(key => {
    const members = groups.get(key)!
    const n = new Set(members.map(sampleOf)).size
    return {
      key,
      members,
      title: `${key || `${field}: none`} · ${plural(n, 'sample')}`,
    }
  })
}
