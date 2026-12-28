import { THREADS, foldOf, transformWith } from './hostSpec'
import { specWith } from './specPath'

import type { GraphSpec } from '@jbrowse/bandage-core/grammar/spec'
import type { LayoutModeValue } from '@jbrowse/bandage-core/layoutModes'

// A track's spec as a view of its own opens on: the haplotypes the track
// cut, a bp cap that holds the window and the layout drawn, the track's own
// height left to the view's pane, and `foldBp` where the window is one only a
// fold of a stated size draws, since a view of its own has no zoom to fold to
export function viewSpecOf(
  spec: GraphSpec,
  {
    haplotypes,
    bp,
    mode,
    foldBp,
  }: {
    haplotypes: readonly string[] | undefined
    bp: number
    mode: LayoutModeValue
    foldBp?: number
  },
) {
  const {
    height: _track,
    heightMode: _mode,
    growMaxHeight: _grow,
    ...own
  } = spec
  return [
    { path: ['data', 'haplotypes'], value: haplotypes },
    { path: ['data', 'limits', 'bp'], value: bp },
    { path: ['layout', 'mode'], value: mode },
    ...(foldBp === undefined
      ? []
      : [
          {
            path: ['transform'],
            value: transformWith(spec.transform, {
              ...THREADS,
              ...foldOf(spec),
              threshold: foldBp,
            }),
          },
        ]),
  ].reduce<GraphSpec>(
    (into, { path, value }) => specWith(into, path, value),
    own,
  )
}
