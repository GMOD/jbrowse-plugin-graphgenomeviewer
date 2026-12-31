import { openLocation } from '@jbrowse/core/util/io'

import { adapterImplementing } from './adapterImplementing.ts'
import { twoBitRunsOfN } from './twoBitRunsOfN.ts'

import type { ReferenceGaps } from '@jbrowse/bandage-core/referenceGaps'
import type PluginManager from '@jbrowse/core/PluginManager'
import type { BaseSequenceAdapter } from '@jbrowse/core/data_adapters/BaseAdapter'
import type { FileLocation, Region } from '@jbrowse/core/util'

/** an assembly's sequence, and what its file calls the chromosome drawn */
export interface ReferenceSequence {
  adapterConfig: Record<string, unknown>
  refName: string
}

// a run shorter than this is bases nobody could call and not a gap, as
// gfa-to-tabix takes it
const LEAST_N = 10
const RUN_OF_N = new RegExp(`[nN]{${LEAST_N},}`, 'g')

// the most bases a window reads off a file that lists none, about 300 kB of a
// bgzipped FASTA
const READ_BP = 1_000_000

type Read = Promise<ReferenceGaps | undefined>

// each file's lists, which hold for every window of a chromosome
const lists = new WeakMap<object, Map<string, Read>>()

async function listed(
  pluginManager: PluginManager | undefined,
  adapter: BaseSequenceAdapter,
  refName: string,
) {
  const held = lists.get(adapter) ?? new Map<string, Read>()
  lists.set(adapter, held)
  // read with no signal, as the next window waits for the same list
  const read =
    held.get(refName) ??
    twoBitRunsOfN(
      openLocation(
        adapter.getConf('twoBitLocation') as FileLocation,
        pluginManager,
      ),
      refName,
    ).then(runs => runs?.filter(([start, end]) => end - start >= LEAST_N))
  held.set(refName, read)
  try {
    return await read
  } catch (e) {
    held.delete(refName)
    throw e
  }
}

/**
 * The runs of N of a reference sequence, of 10 or more, and the stretch of it they
 * were looked for in
 */
export interface ReferenceN {
  gaps: ReferenceGaps
  start: number
  end: number
}

/**
 * Where the reference is N, by the adapter `open` gives of its sequence: the whole
 * chromosome's runs from a .2bit, which lists them, else those in the bases of the
 * window, where it is not too wide to read, and none looked for where it is.
 * Undefined where the assembly has no sequence, or none of this name.
 */
export async function readReferenceN(
  open: () => Promise<BaseSequenceAdapter | undefined>,
  {
    type,
    refName,
    start,
    end,
    signal,
    pluginManager,
  }: {
    /** the adapter's config type */
    type: unknown
    /** the sequence file's name for the chromosome */
    refName: string
    start: number
    end: number
    signal?: AbortSignal
    pluginManager?: PluginManager
  },
): Promise<ReferenceN | undefined> {
  const adapter = await open()
  if (!adapter) {
    return undefined
  }
  if (type === 'TwoBitAdapter') {
    const gaps = await listed(pluginManager, adapter, refName)
    return gaps && { gaps, start: 0, end: Infinity }
  }
  if (end - start > READ_BP) {
    return { gaps: [], start, end: start }
  }
  const bases = await adapter.getSequence({ refName, start, end }, { signal })
  // a sequence that ends inside the window was looked at as far as it goes
  return bases
    ? {
        gaps: [...bases.matchAll(RUN_OF_N)].map(
          ({ index, 0: run }) =>
            [start + index, start + index + run.length] as const,
        ),
        start,
        end: start + bases.length,
      }
    : undefined
}

/**
 * The runs of N `readReferenceN` finds for a request of the graph, which names the
 * sequence, or undefined where it looked for none or could not read it. Never
 * rejects, so a caller can start it and wait for it later
 */
export async function readReferenceGaps(
  pluginManager: PluginManager,
  {
    sessionId,
    sequence,
    region: { start, end },
    signal,
  }: {
    sessionId: string
    sequence?: ReferenceSequence
    region: Region
    signal?: AbortSignal
  },
): Read {
  if (!sequence) {
    return undefined
  }
  const { adapterConfig, refName } = sequence
  try {
    const read = await readReferenceN(
      async () => {
        const { adapter } = await adapterImplementing<BaseSequenceAdapter>(
          pluginManager,
          { sessionId, adapterConfig },
          'getSequence',
        )
        return adapter
      },
      { type: adapterConfig.type, refName, start, end, signal, pluginManager },
    )
    return read && read.end > read.start ? read.gaps : undefined
  } catch (e) {
    if (!signal?.aborted) {
      console.warn(`The reference's gaps could not be read: ${String(e)}`)
    }
    return undefined
  }
}
