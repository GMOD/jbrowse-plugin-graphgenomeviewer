import { abridgedWalks } from '@gmod/gfa-tabix'
import { walkRowRuns } from '@jbrowse/bandage-core/layout/walkRowRuns'

import type { AbridgedWalk, WalkCutOptions } from '@gmod/gfa-tabix'
import type { GraphTables } from '@jbrowse/bandage-core/gfa/graphTables'
import type { WalkRunsTables } from '@jbrowse/bandage-core/gfa/walkRuns'
import type { WalkRowRuns } from '@jbrowse/bandage-core/layout/walkRowRuns'

/**
 * A cut: the tables, the walks it abridged, why none was read in full where
 * that is so, and for walk rows the rows' runs over the window, which the
 * main thread draws without a Graph of the walks' steps
 */
export type WalkCut = GraphTables & {
  walkRowRuns?: WalkRowRuns
  abridged?: AbridgedWalk[]
  notInFull?: NotInFull
}

/**
 * Why a cut read no walk in full where it was asked to: with them it is over
 * its budget, and a window of about `fitsBp` would hold them where
 * `zoomHelps`
 */
export interface NotInFull {
  fitsBp: number
  zoomHelps: boolean
}

/**
 * A window's walks as runs, for a fold to threads: no step decoded and no
 * node made but the reference's
 */
export interface RunsCut {
  runs: WalkRunsTables
}

/**
 * Whether a cut names walks to read in full, or asks for every one, which
 * `auto` does not: it reads them only where they fit
 */
export const namesWalks = ({
  unabridged,
  expand,
}: {
  unabridged?: WalkCutOptions['unabridged']
  expand?: readonly string[]
}) =>
  unabridged === true ||
  (typeof unabridged === 'object' && unabridged.length > 0) ||
  !!expand?.length

export function walkCutFor(
  tables: GraphTables,
  region: { start: number; end: number },
  walkRows: boolean | undefined,
): WalkCut {
  const abridged = abridgedWalks(tables)
  return walkRows
    ? { ...tables, abridged, walkRowRuns: walkRowRuns(tables, region) }
    : { ...tables, abridged }
}
