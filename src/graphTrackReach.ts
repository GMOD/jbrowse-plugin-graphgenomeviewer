import { namesEvents } from './GetWalkEvents'
import {
  MAX_GRAPH_REGION_BP,
  formatSpanBp,
} from './GraphGenomeView/pane/paneBase'
import { coarseHandover } from './LinearGraphDisplay/model'
import { adapterTypeName } from './adapterNames'
import { cutsByHaplotype, walkIndexed } from './graphTrackConfig'

export function hasCoarseTier(adapter: Record<string, unknown>) {
  return (
    adapterTypeName(adapter.type) === 'GfaTabixAdapter' &&
    coarseHandover(adapter.coarse) !== undefined
  )
}

// What a graph track can draw, in the words a picker and a refusal share
export function graphTrackReach(adapter: Record<string, unknown>) {
  // whether an events file holds haplotype paths, only a read of it says
  const mayHavePaths = walkIndexed(adapter) && namesEvents(adapter)
  const zoom = hasCoarseTier(adapter)
    ? `Any zoom: a coarse graph when zoomed out${
        mayHavePaths
          ? ', or the haplotypes where its events file has their paths'
          : ''
      }`
    : `Zoomed in: under ${formatSpanBp(MAX_GRAPH_REGION_BP)}${
        mayHavePaths
          ? ', or any zoom where its events file has haplotype paths'
          : ''
      }`
  return cutsByHaplotype(adapter) ? `${zoom} · haplotype walks` : zoom
}
