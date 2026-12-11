import {
  NO_CALL_STATE,
  OTHER_STATE,
  RARER_STATE,
  REFERENCE_STATE,
  formStateAt,
  formTag,
  markTag,
} from '@gmod/gfa-tabix'

import { DEFAULT_MAX_FORMS } from '../slotDefaults.ts'

import type { Mark, MarkKind, StructuralForms } from '@gmod/gfa-tabix'

export const CONSEQUENCES = ['loss', 'gain', 'inversion'] as const

export type Consequence = (typeof CONSEQUENCES)[number]

// `svType` in core's vocabulary (UNIVERSAL_FIELD_PRESETS) and `type` as a
// Sequence Ontology term, which VcfFeature gives `<DUP:TANDEM>` too
const KINDS: Record<
  MarkKind,
  { svType: string; type: string; alt: string; consequence?: Consequence }
> = {
  deletion: { svType: 'DEL', type: 'deletion', alt: '<DEL>' },
  insertion: { svType: 'INS', type: 'insertion', alt: '<INS>' },
  duplication: {
    svType: 'DUP',
    type: 'tandem_duplication',
    alt: '<DUP:TANDEM>',
  },
  replacement: { svType: 'CPX', type: 'complex_substitution', alt: '<CPX>' },
  inversion: {
    svType: 'INV',
    type: 'inversion',
    alt: '<INV>',
    consequence: 'inversion',
  },
}

const consequenceOf = (m: Mark): Consequence =>
  KINDS[m.kind].consequence ?? (m.delta < 0 ? 'loss' : 'gain')

export const formName = (i: number) => `F${i + 1}`

export const OTHER_FORMS = 'other'

function percent(n: number, of: number) {
  const p = (100 * n) / of
  return p > 0 && p < 1 ? '<1%' : `${Math.round(p)}%`
}

// The forms drawn as rows of their own, largest first; one more than
// `maxForms` gets its own row rather than an "other forms" row
const shownCount = ({ forms }: StructuralForms, maxForms: number) =>
  forms.length > maxForms + 1 ? Math.max(0, maxForms) : forms.length

const sum = (forms: StructuralForms['forms']) =>
  forms.reduce((n, f) => n + f.members.length, 0)

/**
 * One row per form, largest first, labelled "66% · del 18.4kb". Past
 * `maxForms` the rest share one empty "other forms" row. A row's `forms`
 * counts the forms it holds, so the rows sum to the window's forms.
 */
export function formSources(
  result: StructuralForms,
  maxForms = DEFAULT_MAX_FORMS,
) {
  const shown = shownCount(result, maxForms)
  const rest = result.forms.slice(shown)
  return [
    ...result.forms.slice(0, shown).map((f, i) => ({
      name: formName(i),
      label: `${percent(f.members.length, result.placed)} · ${formTag(f, result)}`,
      haplotypes: f.members.length,
      forms: 1,
    })),
    ...(rest.length > 0
      ? [
          {
            name: OTHER_FORMS,
            label: `other forms · ${percent(sum(rest), result.placed)}`,
            haplotypes: sum(rest),
            forms: rest.length,
          },
        ]
      : []),
  ]
}

const LISTED_NAMES = 5

function names(haplotypes: string[]) {
  const listed = haplotypes.slice(0, LISTED_NAMES).join(', ')
  const more = haplotypes.length - LISTED_NAMES
  return more > 0 ? `${listed} and ${more} more` : listed
}

const haplotypeCount = (n: number) => `${n} haplotype${n === 1 ? '' : 's'}`

export function formWarnings(
  result: StructuralForms,
  maxForms = DEFAULT_MAX_FORMS,
) {
  const { unplaced, forms } = result
  const shown = shownCount(result, maxForms)
  const rest = forms.slice(shown)
  return [
    ...(rest.length > 0
      ? [
          `${rest.length} smaller forms, ${haplotypeCount(sum(rest))}, share the empty "other forms" row; maxForms sets how many forms get a row of their own`,
        ]
      : []),
    ...(unplaced.length > 0
      ? [
          `${haplotypeCount(unplaced.length)} ${unplaced.length === 1 ? 'is' : 'are'} in no row: ${unplaced.length === 1 ? 'its walk' : 'their walks'} across the pinned window could not be placed (${names(unplaced)})`,
        ]
      : []),
  ]
}

export interface FormVariant {
  id: string
  start: number
  end: number
  name: string
  description: string
  type: string
  svType: string
  consequence: Consequence
  alt: string
  mark: Mark
  genotypes: Record<string, string>
}

// A duplication draws over the stretch it copies rather than its zero-width
// junction, as a VCF `<DUP>` spans its copy
function drawnSpan({ copied, refStart, refEnd }: Mark) {
  const [start, end] = copied ?? [refStart, refEnd]
  return { start, end: Math.max(end, start + 1) }
}

// A row's genotype for a state: 1 in it, . with no call, 0 in another call,
// and none for a rarer change or the `other` form, which state no call of
// their own there
const genotypeOf = (formState: string | undefined, state: string) =>
  formState === state
    ? '1'
    : formState === NO_CALL_STATE
      ? '.'
      : formState === undefined ||
          formState === RARER_STATE ||
          formState === OTHER_STATE
        ? undefined
        : '0'

/**
 * The marks of the changed states at each site, edge sites included, one
 * variant each, with genotype `1` in the rows in that state, `0` in rows of
 * another call, `.` in rows with no call, and none in a `rarer` row or the
 * `other` form. Only the forms with a row of their own get a genotype, so
 * the "other forms" row draws empty. A site gives the states its rows
 * carry; where they carry none but one has no call, its most carried state
 * alone, so that the no call draws.
 */
export function formVariants(
  result: StructuralForms,
  maxForms = DEFAULT_MAX_FORMS,
): FormVariant[] {
  const { sites, forms, placed } = result
  const shown = shownCount(result, maxForms)
  return sites.flatMap((site, s) => {
    const rows = forms.slice(0, shown).map(f => formStateAt(result, f, s))
    const changed = site.states.filter(state => state.key !== REFERENCE_STATE)
    const carried = changed.filter(state => rows.includes(state.key))
    const kept =
      carried.length > 0
        ? carried
        : rows.includes(NO_CALL_STATE)
          ? changed.slice(0, 1)
          : []
    return kept.flatMap(state => {
      const genotypes = Object.fromEntries(
        rows.flatMap((f, j) => {
          const genotype = genotypeOf(f, state.key)
          return genotype === undefined ? [] : [[formName(j), genotype]]
        }),
      )
      return state.marks.map((mark, k) => ({
        id: `${s}:${state.key}:${k}`,
        ...drawnSpan(mark),
        name: markTag(mark),
        description: `${state.carriers.length} of ${haplotypeCount(placed)} (${percent(state.carriers.length, placed)})`,
        ...KINDS[mark.kind],
        consequence: consequenceOf(mark),
        mark,
        genotypes,
      }))
    })
  })
}
