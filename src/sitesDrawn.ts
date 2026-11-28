import type { Sites } from '@jbrowse/bandage-core/types'

export const DEFAULT_SITES: Sites = 'collapsed'

export const SITES_LABEL = 'Sites'

export const SITES: { value: Sites; label: string }[] = [
  {
    value: 'collapsed',
    label: 'collapsed: one band, as thick as the haplotypes at least so long',
  },
  { value: 'open', label: 'open: a node for each run of similar lengths' },
]

export const SITES_VALUES = SITES.map(option => option.value)
