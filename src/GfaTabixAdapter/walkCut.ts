import type { AbridgedCut } from '../hollowWalks.ts'
import type { LineRuns, WalkRuns } from '@gmod/gfa-tabix'
import type { GraphTables } from '@jbrowse/bandage-core/gfa/graphTables'
import type { ReferenceGaps } from '@jbrowse/bandage-core/referenceGaps'
import type { MovedCopy } from '@jbrowse/bandage-core/skippedReference'

/** A cut: the tables, and what the cut left hollow, which only a walk file's states */
export type WalkCut = GraphTables & {
  abridged?: AbridgedCut
  // where the assembly's reference is N, and who has near by what the graph has
  // them skip (GetSubgraph)
  referenceGaps?: ReferenceGaps
  movedCopies?: readonly MovedCopy[]
}

/**
 * A window's walks as runs, for a fold to threads: no step decoded and no
 * node made but the reference's. `abridged` is unset where the runs are of an
 * events file's lines, which hold every walk whole
 */
export interface RunsCut {
  runs: WalkRuns | LineRuns
  abridged?: AbridgedCut
}
