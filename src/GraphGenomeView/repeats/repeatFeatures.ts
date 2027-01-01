import { namedTrack, ownField, trackLabel } from '../trackFeatures'

import type { FeatureLike, TrackChoice } from '../trackFeatures'

// A tandem repeat array, which names the bubble it covers: its name and its
// span on the reference. Read off whatever repeat annotation the session has,
// whose features are arrays where they state a unit, which the tools write
// under different names: VCF 4.5's `<CNV:TR>` allele gives `RUL` and `RUS`,
// UCSC simpleRepeat and TRF give `period` and the consensus `sequence`, TRGT
// gives `MOTIFS` and `TRID`, ExpansionHunter `RU` and `REPID`, HipSTR and
// GangSTR `PERIOD`, vamos its `motifs`. A VCF record's INFO is searched as
// well as its top level, and a list's first entry is the unit.
export interface RepeatArray {
  name: string
  start: number
  end: number
}

export const REPEAT_ADAPTER_TYPES = new Set([
  'BedAdapter',
  'BedTabixAdapter',
  'BigBedAdapter',
  'VcfAdapter',
  'VcfTabixAdapter',
])

export const REPEAT_TRACK_HINT =
  /repeat|tandem|\bstr\b|vntr|trf|trgt|vamos|expansion|microsat/i

export function pickRepeatTrack<T extends TrackChoice>(
  tracks: T[],
  named: string,
) {
  const chosen = named ? namedTrack(tracks, named) : undefined
  if (chosen) {
    return chosen
  }
  const candidates = tracks.filter(t => REPEAT_ADAPTER_TYPES.has(t.adapterType))
  return candidates.find(t => REPEAT_TRACK_HINT.test(trackLabel(t)))
}

// A TRGT repeat catalogue is a BED whose name column packs the record:
// `ID=HTT;MOTIFS=CAG,CCG;STRUC=(CAG)nCAACAG(CCG)n`. Read as fields when it
// has that shape.
const PACKED_NAME = /^\w+=[^;]*(;\w+=[^;]*)*$/

function packedName(f: FeatureLike) {
  const name = ownField(f, 'name')
  if (typeof name !== 'string' || !PACKED_NAME.test(name)) {
    return undefined
  }
  return Object.fromEntries(
    name.split(';').map(pair => {
      const i = pair.indexOf('=')
      return [pair.slice(0, i), pair.slice(i + 1)]
    }),
  )
}

// A field at the feature's top level, in a VCF record's INFO, or in a packed
// name column, in that order.
function field(f: FeatureLike, name: string): unknown {
  const top = ownField(f, name)
  if (top !== undefined) {
    return top
  }
  const info = ownField(f, 'INFO') as Record<string, unknown> | undefined
  return info?.[name] ?? packedName(f)?.[name]
}

const MOTIF_FIELDS = [
  'RUS',
  'MOTIFS',
  'RU',
  'motifs',
  'motif',
  'sequence',
  'consensus',
]
const PERIOD_FIELDS = [
  'RUL',
  'period',
  'PERIOD',
  'consensusSize',
  'unit',
  'unitLength',
]
const NAME_FIELDS = ['TRID', 'REPID', 'VARID', 'ID', 'name', 'id']

// The first entry of a list-valued field, whether it arrived parsed or as
// the comma-joined text a VCF INFO or a BED column holds; VCF's missing "."
// counts as absent.
function first(f: FeatureLike, names: string[]) {
  for (const name of names) {
    const value = field(f, name)
    const one = String((Array.isArray(value) ? value[0] : value) ?? '')
      .split(',')[0]!
      .trim()
    if (one !== '' && one !== '.') {
      return one
    }
  }
  return undefined
}

const IUPAC = /^[ACGTURYSWKMBDHVN]+$/i

// whether a feature states a unit: a period, or a motif in its place
const statesUnit = (f: FeatureLike) =>
  Number(first(f, PERIOD_FIELDS)) > 0 ||
  IUPAC.test(first(f, MOTIF_FIELDS) ?? '')

const TANDEM_REPEAT = '<CNV:TR>'

// A <CNV:TR> record's POS is the base before the array and SVLEN the
// reference allele's length, while a VCF feature starts at that padding base.
function spanOf(f: FeatureLike) {
  const start = field(f, 'start') as number
  const end = field(f, 'end') as number
  const svlen = Number(first(f, ['SVLEN']))
  const alts = String(ownField(f, 'ALT')).split(',')
  return alts.includes(TANDEM_REPEAT) && Number.isFinite(svlen)
    ? { start: start + 1, end: start + 1 + svlen }
    : { start, end }
}

export function repeatArraysFrom(features: FeatureLike[]): RepeatArray[] {
  return features
    .flatMap(f => {
      const { start, end } = spanOf(f)
      const stated = first(f, NAME_FIELDS)
      const motif = first(f, MOTIF_FIELDS)
      return end > start && statesUnit(f)
        ? [
            {
              name:
                (stated && !PACKED_NAME.test(stated) ? stated : undefined) ??
                (motif && motif.length <= 12
                  ? `(${motif})n`
                  : `${String(field(f, 'refName'))}:${(start + 1).toLocaleString('en-US')}-${end.toLocaleString('en-US')}`),
              start,
              end,
            },
          ]
        : []
    })
    .sort((a, b) => a.start - b.start)
}
