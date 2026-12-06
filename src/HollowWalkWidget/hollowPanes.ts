import { observable } from 'mobx'

import type { HollowHaplotype } from '../hollowWalks'

// What a hollow stretch's details ask of the pane that drew it
export interface HollowPane {
  loadingInFull: string | undefined
  missedAdvice: string
  hollowHaplotype: (walk: string) => HollowHaplotype | undefined
  unreadError: (walk: string) => string
  loadInFull: (haplotype: string) => void
}

// The panes alive in this window, by the key each hands its details, which
// outlive the pane in a saved session
export const hollowPanes = observable.map<string, HollowPane>(
  {},
  { deep: false },
)
