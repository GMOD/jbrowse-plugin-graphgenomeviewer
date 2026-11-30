import { ATTACH_BP } from '@gmod/gfa-tabix'
import { panSNHaplotype } from '@jbrowse/bandage-core/pansn'
import {
  chipCarrier,
  siteChip,
  siteNameLines,
} from '@jbrowse/bandage-core/siteCarriers'

import type { AssemblyHubs } from '../assemblyHubs/assemblyHubs'
import type { RepeatName } from '@jbrowse/bandage-core/repeatName'
import type { GraphNode, SiteCarrier } from '@jbrowse/bandage-core/types'

/**
 * The sites to name among the nodes whose size labels are placed, at most
 * `budget` of them: each one's chip carrier, of the haplotypes `hubs` has an
 * assembly for, with that assembly
 */
export function siteNameCarriers(
  graph: { nodes: readonly Pick<GraphNode, 'id' | 'carriers'>[] },
  labelled: readonly string[],
  hubs: AssemblyHubs,
  budget: number,
) {
  const byId = new Map(graph.nodes.map(node => [node.id, node]))
  const hubOf = (path: string) => {
    const haplotype = panSNHaplotype(path)
    return haplotype !== undefined && Object.hasOwn(hubs.haplotypes, haplotype)
      ? hubs.haplotypes[haplotype]
      : undefined
  }
  return [...new Set(labelled)]
    .flatMap(node => {
      const carrier = chipCarrier(
        byId.get(node)?.carriers ?? [],
        haplotype => Object.hasOwn(hubs.haplotypes, haplotype),
        ATTACH_BP,
      )
      const hub = carrier && hubOf(carrier.path)
      return carrier && hub ? [{ node, carrier, hub }] : []
    })
    .slice(0, budget)
}

/** A named site's chip and hover lines */
export const siteNameOf = (
  carrier: SiteCarrier,
  name: RepeatName,
  assembly: string,
) => ({
  chip: siteChip(carrier, name),
  lines: siteNameLines(carrier, name, assembly),
})

export type SiteName = ReturnType<typeof siteNameOf>
