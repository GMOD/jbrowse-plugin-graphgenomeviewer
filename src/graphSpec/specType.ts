import { graphSpecOf } from '@jbrowse/bandage-core/grammar/read'
import { types } from '@jbrowse/mobx-state-tree'

import type { GraphSpec } from '@jbrowse/bandage-core/grammar/spec'

// A graph spec held as a model's prop, read through core's reader: a key the
// grammar does not have or a value outside its table is refused with every
// problem named, never read quietly as unset
export const GraphSpecType = types.snapshotProcessor(
  types.frozen<GraphSpec>(),
  { preProcessor: (snap: GraphSpec) => graphSpecOf(snap) },
)

// A model's snapshot refusing a key the model does not declare, which MST
// would drop in silence, naming each. A snapshot of another type is left
// alone, since a union of models hands each member every snapshot it holds.
export function declaredOnly<S extends object>(
  name: string,
  declared: readonly string[],
  snap: S,
) {
  const unknown =
    'type' in snap && snap.type === name
      ? Object.keys(snap).filter(key => !declared.includes(key))
      : []
  if (unknown.length > 0) {
    throw new Error(
      `${name} has no ${unknown.map(key => `"${key}"`).join(', ')}: it takes ${declared.join(', ')}`,
    )
  }
  return snap
}
