import { graphSpecOf } from '@jbrowse/bandage-core/grammar/read'
import { types } from '@jbrowse/mobx-state-tree'

import { liftRetired } from './retiredSpellings'

import type { RetiredName } from './retiredSpellings'
import type { GraphSpec } from '@jbrowse/bandage-core/grammar/spec'

// A graph spec held as a model's prop, read through core's reader: a key the
// grammar does not have, a value outside its table or an older spelling is
// refused with every problem named, never read quietly as unset
export const GraphSpecType = types.snapshotProcessor(
  types.frozen<GraphSpec>(),
  { preProcessor: (snap: GraphSpec) => graphSpecOf(snap) },
)

// What a snapshot written before the grammar may hold beside its spec
export type RetiredSnapshot = Partial<Record<RetiredName, unknown>> & {
  spec?: unknown
}

// The spec a snapshot holds, with each retired spelling beside it lifted
// into the member it became, under what the spec states
export const liftedSpec = (snap: RetiredSnapshot) =>
  graphSpecOf(liftRetired(snap, snap.spec ?? {}).spec)
