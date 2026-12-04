import { unzip } from '@gmod/bgzf-filehandle'
import { parseGaf, parseGafLine } from '@jbrowse/bandage-core/gaf/parseGaf'
import { cachedSetup } from '@jbrowse/core/data_adapters/BaseAdapter'

import type { TabixIndexedFile } from '@gmod/tabix'
import type { GafRecord } from '@jbrowse/bandage-core/gaf/parseGaf'

interface WholeFile {
  stat(): Promise<{ size: number }>
  readFile(opts?: { signal?: AbortSignal }): Promise<Uint8Array>
}

export interface GafReads {
  records: GafRecord[]
  // reads over the nodes before sampling
  total: number
}

// The tube map lays reads out on the main thread at about 40 ms per thousand
export const MAX_READS = 5000

// The most of an unindexed GAF read whole, as stored and once unpacked
const MAX_UNINDEXED_BYTES = 50 * 2 ** 20

export class UnindexedGafTooLargeError extends Error {
  override name = 'UnindexedGafTooLargeError'

  constructor(size: number) {
    super(
      `this GAF is ${(size / 2 ** 20).toFixed(0)} MB, over the ${MAX_UNINDEXED_BYTES / 2 ** 20} MB read whole without an index; on a graph with numeric node ids, a bgzipped copy indexed with tabix -p gaf is read by window`,
    )
  }
}

// Evenly spaced, so a pileup thins out rather than losing its right half
function sample(records: GafRecord[], max: number) {
  if (records.length <= max) {
    return records
  }
  const stride = records.length / max
  return Array.from({ length: max }, (_, k) => records[Math.floor(k * stride)]!)
}

const touches = (record: GafRecord, names: ReadonlySet<string>) =>
  record.path.some(step => names.has(step.name))

// A GAF over a graph's segments: bgzipped and indexed with `tabix -p gaf`,
// which keys each line by its lowest and highest node id and so needs numeric
// segment names, or plain or gzipped and read whole.
export class GafFile {
  // Shared by every window, so the signal is cachedSetup's own, which aborts
  // once no caller is left waiting
  private whole = cachedSetup({
    setup: async ({ signal }) => {
      const { size } = await this.file.stat()
      if (size > MAX_UNINDEXED_BYTES) {
        throw new UnindexedGafTooLargeError(size)
      }
      const bytes = await this.file.readFile({ signal })
      const unpacked =
        bytes[0] === 0x1f && bytes[1] === 0x8b ? await unzip(bytes) : bytes
      if (unpacked.length > MAX_UNINDEXED_BYTES) {
        throw new UnindexedGafTooLargeError(unpacked.length)
      }
      return parseGaf(new TextDecoder().decode(unpacked))
    },
  })

  constructor(
    private file: WholeFile,
    private tabix?: TabixIndexedFile,
  ) {}

  private async readIndexed(
    tabix: TabixIndexedFile,
    names: ReadonlySet<string>,
    signal?: AbortSignal,
  ) {
    let lo = Infinity
    let hi = -Infinity
    for (const name of names) {
      const id = Number(name)
      if (Number.isInteger(id)) {
        lo = Math.min(lo, id)
        hi = Math.max(hi, id)
      }
    }
    const records: GafRecord[] = []
    if (lo <= hi) {
      // a GAF index ignores the refName, and getLines keeps a read whose node
      // ids span min..max when min < end && max >= start, hence hi + 1
      await tabix.getLines('{node}', lo, hi + 1, {
        signal,
        lineCallback: line => {
          const record = parseGafLine(line)
          if (record && touches(record, names)) {
            records.push(record)
          }
        },
      })
    }
    return records
  }

  // Starts reading an unindexed GAF whole, for reads asked of it later
  async prefetch({ signal }: { signal?: AbortSignal } = {}) {
    if (!this.tabix) {
      await this.whole({ signal })
    }
  }

  async readsOver(
    names: ReadonlySet<string>,
    { signal }: { signal?: AbortSignal } = {},
  ): Promise<GafReads> {
    const records = this.tabix
      ? await this.readIndexed(this.tabix, names, signal)
      : (await this.whole({ signal })).filter(r => touches(r, names))
    return { records: sample(records, MAX_READS), total: records.length }
  }
}
