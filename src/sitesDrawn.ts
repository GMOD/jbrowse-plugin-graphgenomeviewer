import type { Band, Sites } from '@jbrowse/bandage-core/types'

export const DEFAULT_SITES: Sites = 'collapsed'

export const SITES_LABEL = 'Sites'

export const SITES: { value: Sites; label: string }[] = [
  { value: 'collapsed', label: 'collapsed: one band per site' },
  { value: 'open', label: 'open: a node for each run of similar lengths' },
]

export const SITES_VALUES = SITES.map(option => option.value)

export const DEFAULT_BAND: Band = 'stepped'

export const BAND_LABEL = 'Collapsed site band'

export const BANDS: { value: Band; label: string }[] = [
  {
    value: 'stepped',
    label: 'stepped: as thick as the haplotypes at least so long',
  },
  { value: 'plain', label: 'plain: pale where not every haplotype reaches' },
]

export const BAND_VALUES = BANDS.map(option => option.value)
