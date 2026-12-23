import {
  mergeOverlappingByName,
  mergedIntervals,
} from '@jbrowse/bandage-core/genes/geneFiles'
import { hydrateTrackConfig, readConfObject } from '@jbrowse/core/configuration'
import { colorSnapshotOf } from '@jbrowse/display-kit/colorConfigSchema'
import { isStateTreeNode } from '@jbrowse/mobx-state-tree'

import { REPEAT_TRACK_HINT } from '../repeats/repeatFeatures'
import { namedTrack, ownField, trackLabel } from '../trackFeatures'

import type { FeatureLike, TrackChoice } from '../trackFeatures'
import type { GeneModel } from '@jbrowse/bandage-core/genes/genePins'
import type PluginManager from '@jbrowse/core/PluginManager'
import type {
  AnyConfigurationModel,
  AnyTrackConfig,
} from '@jbrowse/core/configuration'
import type { Feature } from '@jbrowse/core/util'
import type {
  ColorSetting,
  colorConfigSchema,
} from '@jbrowse/display-kit/colorConfigSchema'
import type { Instance } from '@jbrowse/mobx-state-tree'

// The adapters whose tracks hold gene models, in the order the session's
// tracks are searched when no track is named.
export const GENE_ADAPTER_TYPES = new Set([
  'Gff3TabixAdapter',
  'Gff3Adapter',
  'BedTabixAdapter',
  'BedAdapter',
  'GtfTabixAdapter',
  'GtfAdapter',
  'BigBedAdapter',
  'NCListAdapter',
])

const GENE_TRACK_HINT = /gene|refseq|gencode|ensembl|annotation/i

// A BED track is as often peaks or repeats as genes, so one counts only where
// its name says it is annotation
const BED_ADAPTER_TYPES = new Set(['BedTabixAdapter', 'BedAdapter'])

// Which of the session's tracks to read genes from: the named one while the
// assembly has it (a saved pick can name a track since removed), else the
// first gene-bearing track on the assembly whose name says it is annotation,
// else the first non-BED gene-bearing track. A track whose name says repeats is
// never picked unnamed, as "RepeatMasker annotation" would be.
export function pickGeneTrack<T extends TrackChoice>(
  tracks: T[],
  named: string,
) {
  const chosen = named ? namedTrack(tracks, named) : undefined
  if (chosen) {
    return chosen
  }
  const candidates = tracks.filter(
    t =>
      GENE_ADAPTER_TYPES.has(t.adapterType) &&
      !REPEAT_TRACK_HINT.test(trackLabel(t)),
  )
  return (
    candidates.find(t => GENE_TRACK_HINT.test(trackLabel(t))) ??
    candidates.find(t => !BED_ADAPTER_TYPES.has(t.adapterType))
  )
}

const TE_TRACK_HINT = /\bTEs?\b|transpos/i

// What a walk row's boxes are, for the key: TEs where the annotation track's
// name says so, else genes
export function annotationNoun(track: TrackChoice | undefined) {
  return track && TE_TRACK_HINT.test(trackLabel(track)) ? 'TE' : 'gene'
}

type FeatureColor = Instance<typeof colorConfigSchema>

interface LaneView {
  tracks?: readonly {
    configuration: AnyConfigurationModel
    displays: readonly { configuration: AnyConfigurationModel }[]
  }[]
}

// The config of the gene track's lane in the view the graph is drawn in. None
// where the view shows no such lane, or has no tracks, as a graph genome view
// of its own.
const laneConfig = (view: object, trackId: string | undefined) =>
  (view as LaneView).tracks?.find(
    t => readConfObject(t.configuration, 'trackId') === trackId,
  )?.displays[0]?.configuration

// The lane's `filter`, so the chips name what the lane draws
export function laneFilters(view: object, trackId: string | undefined) {
  const lane = laneConfig(view, trackId)
  return lane
    ? ((readConfObject(lane, 'filter') as string[] | undefined) ?? [])
    : []
}

const colorSetting = (display: AnyConfigurationModel): ColorSetting[] => {
  const { encoding } = display as { encoding?: { color?: unknown } }
  return isStateTreeNode(encoding?.color)
    ? [colorSnapshotOf(encoding.color as FeatureColor)]
    : []
}

// The gene track's `encoding.color`: its lane's in `view`, as a reader may
// have changed it there, else the one its config opens on
export function trackColorSetting(
  view: object | undefined,
  track: AnyTrackConfig,
  pluginManager: PluginManager,
) {
  const lane = view && laneConfig(view, track.trackId)
  const config = isStateTreeNode(track)
    ? track
    : hydrateTrackConfig(pluginManager, track)
  const { displays = [] } = (config ?? {}) as {
    displays?: readonly AnyConfigurationModel[]
  }
  return (lane ? [lane] : displays).flatMap(colorSetting)[0]
}

// Records spanning a whole sequence, the types the GFF3 adapter declines to
// widen a fetch for. RefSeq opens every molecule with a `region` named
// ANONYMOUS.
const WHOLE_SEQUENCE_TYPES = new Set([
  'chromosome',
  'region',
  'contig',
  'supercontig',
  'scaffold',
])

// JBrowse's BED parser splits a coding BED12 block into CDS and UTR parts and
// keeps `exon` for non-coding ones, so all of them are exon
const EXON_PARTS = new Set([
  'exon',
  'CDS',
  'five_prime_UTR',
  'three_prime_UTR',
  'UTR',
])

function exonsOf(f: FeatureLike, into: { start: number; end: number }[]) {
  const type = ownField(f, 'type')
  if (typeof type === 'string' && EXON_PARTS.has(type)) {
    into.push({
      start: ownField(f, 'start') as number,
      end: ownField(f, 'end') as number,
    })
  }
  const children = ownField(f, 'subfeatures') as FeatureLike[] | undefined
  for (const child of children ?? []) {
    exonsOf(child, into)
  }
}

// The part of a gene a feature track draws a box for, which its colour callback
// reads: the first coding part, else the first exon, else the gene itself
export function paintedPart(gene: Feature): Feature {
  const parts = [gene]
  let exon: Feature | undefined
  for (const part of parts) {
    const type = part.get('type')
    if (type === 'CDS') {
      return part
    }
    exon ??= type !== undefined && EXON_PARTS.has(type) ? part : undefined
    for (const child of part.get('subfeatures') ?? []) {
      parts.push(child)
    }
  }
  return exon ?? gene
}

// A gene and the feature it was made of, which its colour is read off
export interface TrackGene extends GeneModel {
  feature: FeatureLike
}

// A GFF3 attribute with commas in it arrives as a list: an annotation carried
// over to an assembly names a gene spanning three of the reference's
// `Name=AT5G17930,AT5G17950,AT5G17960`
function nameOf(f: FeatureLike) {
  const name =
    ownField(f, 'gene_name') ??
    ownField(f, 'name') ??
    ownField(f, 'gene') ??
    ownField(f, 'gene_id')
  return Array.isArray(name) ? name.join(', ') : (name as string | undefined)
}

// Genes from a track's features: every top-level feature but a whole-sequence
// record, named by the first of gene_name, name, gene and gene_id it carries,
// with the exons found anywhere under it merged. A feature with no exons is one exon,
// its whole span. A BED track gives one feature per transcript, so a name's
// overlapping features merge, while its copies down the contig stay apart.
// UCSC's ncbiRefSeq.gff gene records carry their symbol only as gene_id. A
// feature with none of those names is left out: its raw ID, RefSeq's
// `id-NC_000913.3:1978503..1979270`, only restates where it is.
export function geneModelsFrom(features: FeatureLike[]): TrackGene[] {
  const genes: TrackGene[] = []
  for (const f of features) {
    const name = nameOf(f)
    const start = ownField(f, 'start') as number
    const end = ownField(f, 'end') as number
    if (
      !name ||
      !(end > start) ||
      WHOLE_SEQUENCE_TYPES.has(ownField(f, 'type') as string)
    ) {
      continue
    }
    const exons: { start: number; end: number }[] = []
    exonsOf(f, exons)
    genes.push({
      name,
      refName: ownField(f, 'refName') as string,
      start,
      end,
      strand: (ownField(f, 'strand') as number | undefined) ?? 0,
      exons: exons.length ? mergedIntervals(exons) : [{ start, end }],
      feature: f,
    })
  }
  return mergeOverlappingByName(genes)
}
