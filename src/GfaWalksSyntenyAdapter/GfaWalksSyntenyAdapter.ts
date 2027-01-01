import {
  EventsPairingError,
  panSNHaplotypeOrSample,
  walksKept,
} from '@gmod/gfa-tabix'
import {
  assemblyByPanSNPrefix,
  panSNContig,
  panSNMatchesPrefix,
  panSNSample,
  resolvePanSNPrefix,
} from '@jbrowse/bandage-core/pansn'
import { updateStatus } from '@jbrowse/core/util'
import { ObservableCreate } from '@jbrowse/core/util/rxjs'
import { getSamplesTsvSources } from '@jbrowse/core/util/samplesTsv'

import { WalkIndex } from '../GfaTabixAdapter/walkReader.ts'
import { lengthOnlyNotes } from '../hollowWalks.ts'
import { isRecord } from '../isRecord.ts'
import { locationIsSet } from '../locationName.ts'
import { isReadLimitError } from '../nodeLimitError.ts'
import { PanSNRefNames, openWalkReader } from '../panSNTabix.ts'
import { readReferenceN } from '../referenceGaps.ts'
import { ComparativeAdapterBase } from '../synteny/ComparativeAdapterBase.ts'
import SyntenyFeature from '../synteny/SyntenyFeature.ts'
import {
  laneNamer,
  lanePairsStatus,
  requestedPairs,
} from '../synteny/lanePairs.ts'
import { laneZoomNotice } from '../synteny/laneZoomNotice.ts'
import { sheetColorOf } from '../synteny/sheetColors.ts'
import { foldedCut } from './foldedLanes.ts'
import { laneRecords } from './placementRecords.ts'
import {
  anchorAligner,
  arrayFeature,
  cached,
  chainFeature,
  departureFeature,
  departureSpans,
  lanePairReading,
  stepsInWindow,
  withoutRibbonFeature,
} from './walkLanes.ts'

import type { SubgraphAdapterOptions } from '../GetSubgraph.ts'
import type { ReferenceN } from '../referenceGaps.ts'
import type { LaneFeatureOptions, LanePair } from '../synteny/lanePairs.ts'
import type { GfaWalksSyntenyAdapterConfig } from './configSchema.ts'
import type { FoldedCut } from './foldedLanes.ts'
import type { LaneWalk } from './sharedNodePairs.ts'
import type { LaneDeparture } from './walkLanes.ts'
import type {
  EventsLevel,
  LineRuns,
  MovedCopy,
  WalkNode,
} from '@gmod/gfa-tabix'
import type {
  BaseOptions,
  BaseSequenceAdapter,
} from '@jbrowse/core/data_adapters/BaseAdapter'
import type { Feature } from '@jbrowse/core/util'
import type { AugmentedRegion, Region } from '@jbrowse/core/util/types'

// The lane a walk belongs to, as the walk file's header lists it: `grape` for
// the path `grape#chr1`, which has no haplotype field
const haplotypeOf = ({ name }: { name: string }) => panSNHaplotypeOrSample(name)

interface LaneNote {
  haplotype: string
  note: string
}

// A record of a lane, or of a pair of lanes, where a haplotype was read as
// length only says so, and states no identity: part of the sequence it would
// be measured over was never read
function describedBy(
  feature: SyntenyFeature,
  notes: Map<string, LaneNote[]>,
  lanes = [mateAssemblyOf(feature)],
) {
  const said = [...new Set(lanes)]
    .flatMap(lane => notes.get(lane) ?? [])
    .map(({ note }) => note)
  const { identity, numMatches, blockLen, ...record } = feature.toJSON()
  return said.length === 0
    ? feature
    : new SyntenyFeature({ ...record, description: said.join('; ') })
}

function mateAssemblyOf(feature: Feature) {
  const mate: unknown = feature.get('mate')
  return isRecord(mate) && typeof mate.assemblyName === 'string'
    ? mate.assemblyName
    : ''
}

type HeaderOptions = BaseOptions & { readsLanesAgainstAnchor?: true }

// The window's lanes, of the walk file or, `folded`, of the events file's paths,
// which lack the small changes. The nodes the paths are on are made as asked, to
// place lanes on the reference or to read some of them against each other
interface LaneRead {
  folded: boolean
  placed: () => FoldedCut
  against: (lanes: string[]) => FoldedCut
  notes: LaneNote[]
}

function foldedRead(runs: LineRuns): LaneRead {
  return {
    folded: true,
    placed: () => foldedCut(runs),
    against: lanes =>
      foldedCut(runs, name =>
        lanes.some(prefix => panSNMatchesPrefix(name, prefix)),
      ),
    notes: [],
  }
}

interface LaneReading {
  nodes: Map<number, WalkNode>
  fragments: LaneWalk[]
  folded: boolean
  refName: string
  region: Region
  rank: (walk: { name: string }) => number
  laneOf: (walk: { name: string }) => string
  walking: Set<string>
  statesRead: boolean
  movedCopies: readonly MovedCopy[]
  edges?: {
    window: Region
    departures: LaneDeparture[]
    referenceN: ReferenceN | undefined
  }
}

function alignedLanes({
  nodes,
  fragments,
  refName,
  region,
  rank,
  laneOf,
}: LaneReading) {
  const align = anchorAligner(nodes)
  const references = fragments.filter(f => f.name === refName)
  return fragments
    .filter(fragment => fragment.name !== refName && rank(fragment) >= 0)
    .map(query => ({
      rank: rank(query),
      features: references.flatMap(reference =>
        align(query, reference).map(chain =>
          chainFeature({
            chain,
            target: reference,
            query,
            assemblyName: region.assemblyName,
            refName: region.refName,
            mateAssemblyName: laneOf(query),
          }),
        ),
      ),
    }))
}

function placedLanes({
  nodes,
  fragments,
  refName,
  region,
  rank,
  laneOf,
  walking,
  statesRead,
  folded,
  movedCopies,
  edges,
}: LaneReading) {
  const readLane = laneRecords(nodes, { listed: movedCopies, ...edges })
  const readOf = ({ hapStart, hapEnd }: LaneWalk) =>
    statesRead ? { readStart: hapStart, readEnd: hapEnd } : undefined
  const lanes = new Map<string, LaneWalk[]>()
  for (const fragment of fragments) {
    const haplotype = haplotypeOf(fragment)
    if (
      fragment.name !== refName &&
      rank(fragment) >= 0 &&
      walking.has(haplotype)
    ) {
      const lane = lanes.get(haplotype)
      if (lane === undefined) {
        lanes.set(haplotype, [fragment])
      } else {
        lane.push(fragment)
      }
    }
  }
  return Array.from(lanes.values(), laneFragments => ({
    rank: rank(laneFragments[0]!),
    features: readLane(laneFragments).flatMap(({ fragment, chains, arrays }) =>
      chains
        .map(chain =>
          chainFeature({
            chain,
            target: { name: refName, hapStart: 0 },
            query: fragment,
            assemblyName: region.assemblyName,
            refName: region.refName,
            mateAssemblyName: laneOf(fragment),
            folded,
            attributes: readOf(fragment),
          }),
        )
        .concat(
          arrays.map(record =>
            arrayFeature({
              record,
              query: fragment,
              assemblyName: region.assemblyName,
              refName: region.refName,
              targetName: refName,
              mateAssemblyName: laneOf(fragment),
              attributes: readOf(fragment),
            }),
          ),
        ),
    ),
  }))
}

export default class GfaWalksSyntenyAdapter extends ComparativeAdapterBase<GfaWalksSyntenyAdapterConfig> {
  private readonly walks: WalkIndex = new WalkIndex(
    openWalkReader(this, {
      data: this.getConf('eventsLocation'),
      index: this.getConf('eventsIndex'),
    }),
    this,
  )
  private readonly refNames: PanSNRefNames = new PanSNRefNames(
    this.walks.source,
    this,
  )

  private get anchor() {
    const anchor = this.getConf('assemblyNames')[0]
    if (anchor === undefined) {
      throw new Error(
        'GfaWalksSyntenyAdapter needs assemblyNames: its first entry is the assembly the reference sample is loaded as',
      )
    }
    return anchor
  }

  /**
   * The haplotypes the walk file's header names, `sample#haplotype` in byte
   * order, or undefined when it names none
   */
  async getHaplotypeNames(opts: BaseOptions = {}) {
    return this.walks.haplotypeNames(opts)
  }

  /**
   * `lanes` is every haplotype the header names but the anchor's own,
   * declared up front so the display can offer the whole graph's haplotypes
   * before a fetch has placed any of them. A lane's `color`, and the anchor's
   * `anchorColor`, is its haplotype's in `samplesTsvLocation`, where it has one;
   * a sheet that fails to read leaves the lanes uncoloured rather than failing
   * them. `lanesReadAgainstAnchor` is stated only to a display that says it
   * reads it, when the `laneRibbons` slot is `reference`. `hasCoarseTier` is
   * whether the events file has paths to draw lanes from when zoomed out.
   * `lanesDrawEveryContig` has the display draw a haplotype's contigs side by side on
   * its lane, since they are pieces of one sequence
   */
  async getHeader(opts: HeaderOptions = {}) {
    const { anchor } = this
    const [{ haplotypes }, colorOf, anchorPrefix, lines] = await Promise.all([
      this.walks.reader.getHeader(opts),
      this.sheetColors(opts),
      this.refNames.prefixOf(anchor, opts),
      this.linesOrNone(opts),
    ])
    const nameOf = laneNamer(assemblyByPanSNPrefix(this), haplotypes)
    const isAnchor = (prefix: string) =>
      prefix === anchorPrefix || panSNSample(prefix) === anchorPrefix
    const anchorColor = colorOf?.(haplotypes.find(isAnchor) ?? anchorPrefix)
    return {
      hasCoarseTier: lines !== undefined,
      anchorAssemblyName: anchor,
      lanesDrawEveryContig: true,
      ...(this.readsAgainstReference(opts)
        ? { lanesReadAgainstAnchor: true }
        : {}),
      ...(anchorColor === undefined ? {} : { anchorColor }),
      lanes: haplotypes
        .filter(prefix => !isAnchor(prefix))
        .map(prefix => {
          const color = colorOf?.(prefix)
          return {
            name: nameOf(prefix),
            label: prefix,
            group: panSNSample(prefix),
            ...(color === undefined ? {} : { color }),
          }
        }),
    }
  }

  private async sheetColors(opts: BaseOptions) {
    const location = this.getConf('samplesTsvLocation')
    return locationIsSet(location)
      ? getSamplesTsvSources({
          location,
          names: undefined,
          namesLabel: 'the walk file',
          pluginManager: this.pluginManager,
          opts,
        }).then(
          ({ sources }) => sheetColorOf(sources, assemblyByPanSNPrefix(this)),
          () => undefined,
        )
      : undefined
  }

  // A lane's contigs are named only in the walk file's rows, so only the
  // anchor's are listed
  async getRefNames(opts: BaseOptions = {}) {
    const { assemblyName } = opts
    return assemblyName === undefined || assemblyName === this.anchor
      ? this.refNames.assemblyRefNames({ ...opts, assemblyName: this.anchor })
      : []
  }

  /**
   * The graph display's cut of the window, as GfaTabixAdapter cuts a
   * walk-indexed graph: the reference walk first, then the walks `haplotypes`
   * asks for, and the nodes and links they visit
   */
  async getSubgraph(region: Region, opts: SubgraphAdapterOptions = {}) {
    const refName = await this.refNames.resolveForCut(region, {
      signal: opts.signal,
    })
    return this.walks.subgraph(refName, region, opts)
  }

  // The same walks as runs, for a fold to threads, as GfaTabixAdapter reads
  // them
  async getSubgraphRuns(region: Region, opts: SubgraphAdapterOptions = {}) {
    const refName = await this.refNames.resolveForCut(region, {
      signal: opts.signal,
    })
    return this.walks.runs(refName, region, opts)
  }

  // The same from the paths of the events file, and what they fold at, as
  // GfaTabixAdapter reads them
  async getSubgraphLines(region: Region, opts: SubgraphAdapterOptions = {}) {
    const refName = await this.refNames.resolveForCut(region, {
      signal: opts.signal,
    })
    return this.walks.lineRuns(refName, region, opts)
  }

  async getLinesHeader(opts: BaseOptions = {}) {
    return this.walks.linesHeader(opts)
  }

  /**
   * The events file's rows for the sequence a window is on, as GfaTabixAdapter
   * reads them
   */
  async getWalkEvents(
    region: Region,
    { level, signal }: { level: EventsLevel; signal?: AbortSignal },
  ) {
    const refName = await this.refNames.resolveForCut(region, { signal })
    return this.walks.eventRows(refName, level, { signal })
  }

  /**
   * The lines of the list of moved copies on a region's sequence, as
   * GfaTabixAdapter reads them
   */
  async getMovedCopies(region: Region, opts: BaseOptions = {}) {
    return this.walks.movedCopies(this.refNames, region, opts)
  }

  // The window's walks for the haplotypes named and the reference, with
  // every departure from the reference over it and no link read; a window
  // past a budget fails as a zoom-in notice for lanes. Where the walk file
  // abridged a lane's walk the reader reads it in full if it fits, as a cut
  // for the graph display does by default, and a lane too large for that
  // draws the stretch as sequence of its length the reference lacks, which
  // each of its records says in its description.
  //
  // Zoomed out, which the display says with `lodTier: 'coarse'`, the lanes are
  // the events file's paths, and so are those of a narrower window that is past a
  // budget. A track with none reads the walk file at any zoom.
  private async laneWalks(
    refName: string,
    region: Region,
    prefixes: string[] | undefined,
    opts: LaneFeatureOptions,
    status: string,
  ): Promise<LaneRead> {
    const { signal } = opts
    // none from an events file made for another walk file. One that fails to load
    // is an error, which zooming in would not mend
    const paths = () =>
      this.walks
        .laneRuns(refName, region, { signal, prefixes })
        .catch((error: unknown) => {
          if (error instanceof EventsPairingError) {
            return undefined
          }
          throw error
        })
    return updateStatus(status, opts.statusCallback, async () => {
      const coarse = opts.lodTier === 'coarse' ? await paths() : undefined
      if (coarse) {
        return foldedRead(coarse)
      }
      try {
        const { graph, fragments, departures, abridged } =
          await this.walks.reader.getCutForRange(
            refName,
            region.start,
            region.end,
            {
              ...this.walks.cutOptions(),
              signal,
              keep: walksKept(prefixes, refName),
              unabridged: 'auto',
              links: 'none',
            },
          )
        const cut = { nodes: graph.nodes, fragments, departures }
        return {
          folded: false,
          placed: () => cut,
          against: () => cut,
          notes: lengthOnlyNotes(abridged),
        }
      } catch (error) {
        const instead = isReadLimitError(error) ? await paths() : undefined
        if (instead) {
          return foldedRead(instead)
        }
        throw laneZoomNotice(error, region.end - region.start)
      }
    })
  }

  // The lanes a walk file draws do not wait on its events file: where that can't
  // be read, or was made for another walk file, the header says there is no coarse
  // tier, and the console why
  private async linesOrNone(opts: BaseOptions) {
    try {
      return await this.walks.linesHeader(opts)
    } catch (error) {
      opts.signal?.throwIfAborted()
      console.warn('No lanes are drawn from the events file:', error)
      return undefined
    }
  }

  private readsAgainstReference(opts: { readsLanesAgainstAnchor?: true }) {
    return (
      opts.readsLanesAgainstAnchor === true &&
      this.getConf('laneRibbons') === 'reference'
    )
  }

  // Without the list a lane would say its haplotype skips what it may have near
  // by, so a list that is named and can't be read or trusted leaves none
  private async movedCopiesForLanes(
    region: Region,
    { signal }: LaneFeatureOptions,
  ) {
    try {
      return await this.getMovedCopies(region, { signal })
    } catch (error) {
      signal?.throwIfAborted()
      throw new Error(
        'The list of moved copies could not be read, so no lanes are drawn',
        { cause: error },
      )
    }
  }

  // Where the reference is N, from the sequence of the assembly the request is on,
  // which is the reference's: a region on another assembly is answered with nothing
  // before this is asked (getFeatures).
  // A JBrowse whose lanes' request names none, as 5.0.0-rc.4's, has lanes say they
  // skip N as they do other bases. One that names a sequence which can't be read has
  // none, as for the list of moved copies
  private async referenceN(
    { refName, originalRefName = refName, start, end }: AugmentedRegion,
    { signal }: LaneFeatureOptions,
  ) {
    const { sequenceAdapterConfig, pluginManager } = this
    try {
      return (
        sequenceAdapterConfig &&
        (await readReferenceN(
          async () => {
            const { dataAdapter } = await this.getSubAdapter(
              sequenceAdapterConfig,
            )
            return 'getSequence' in dataAdapter
              ? (dataAdapter as BaseSequenceAdapter)
              : undefined
          },
          {
            type: sequenceAdapterConfig.type,
            refName: originalRefName,
            start,
            end,
            signal,
            pluginManager,
          },
        ))
      )
    } catch (error) {
      signal?.throwIfAborted()
      throw new Error(
        'The reference sequence could not be read, so no lanes are drawn',
        { cause: error },
      )
    }
  }

  /**
   * Each haplotype's records against the reference, on the reference with the
   * haplotype as its mate: read from where the walk file places its steps
   * when the display reads lanes against the reference, and otherwise one
   * record per stretch a haplotype's walk shares with the reference's. A
   * haplotype with no step on the reference inside the window whose departure
   * spans it is one `spansWindow` record of the departure's stretch, its mate
   * the haplotype's own sequence between the departure's ends, a point where
   * it has none. A display that reads lanes against the reference also gets
   * one for each gap in the assembly of a haplotype with steps there, so that
   * it reads no change between the records either side. Lanes read against the
   * reference have no record over what the list of moved copies names, neither
   * the stretch a haplotype skips nor its own copy of it, and fail where the
   * track names a list that can't be read. A record of such a lane beside a skip
   * that crosses an edge of the window goes on to the edge, over the part of the
   * skip inside. None states a change across a run of N of the reference where the
   * request carries the reference's sequence: a FASTA is asked only up to 1 Mb,
   * and a sequence that can't be read fails the lanes too.
   */
  private async anchorFeatures(
    refName: string,
    region: Region,
    opts: LaneFeatureOptions,
  ) {
    const wanted = opts.haplotypes?.length
      ? opts.haplotypes.map(lane => resolvePanSNPrefix(this, lane))
      : undefined
    const target = resolvePanSNPrefix(this, opts.targetAssemblyName)
    const prefixes =
      target === undefined
        ? wanted
        : wanted === undefined ||
            wanted.some(
              prefix =>
                panSNMatchesPrefix(target, prefix) ||
                panSNMatchesPrefix(prefix, target),
            )
          ? [target]
          : []
    if (prefixes?.length === 0) {
      return []
    }
    const { start, end } = region
    const status = `Reading walks ${region.refName}:${start.toLocaleString()}-${end.toLocaleString()}`
    const againstReference = this.readsAgainstReference(opts)
    const [{ folded, placed, notes: unread }, movedCopies = [], referenceN] =
      await Promise.all([
        this.laneWalks(refName, region, prefixes, opts, status),
        againstReference ? this.movedCopiesForLanes(region, opts) : undefined,
        againstReference ? this.referenceN(region, opts) : undefined,
      ])
    const { nodes, fragments, departures, beyond = [] } = placed()
    // lanes come back in the order the fetch names them, which is the order
    // the display stacks lanes of equal weight in
    const rankOf = cached((name: string) =>
      prefixes === undefined
        ? 0
        : prefixes.findIndex(prefix => panSNMatchesPrefix(name, prefix)),
    )
    const rank = ({ name }: { name: string }) => rankOf(name)
    const { haplotypes } = await this.walks.reader.getHeader(opts)
    const nameOf = laneNamer(
      assemblyByPanSNPrefix(this),
      haplotypes.length > 0 ? haplotypes : fragments.map(haplotypeOf),
      [opts.targetAssemblyName, ...(opts.haplotypes ?? [])],
    )
    const laneOf = (walk: { name: string }) => nameOf(haplotypeOf(walk))
    // NA19036#1 skips the IGL locus on one contig and walks it on another
    const walking = new Set(
      fragments
        .filter(fragment => stepsInWindow(fragment, nodes, refName, region))
        .map(haplotypeOf),
    )
    const reading = {
      nodes,
      fragments,
      folded,
      refName,
      region,
      rank,
      laneOf,
      walking,
      statesRead: !againstReference,
      movedCopies,
      ...(againstReference
        ? {
            edges: {
              window: region,
              departures: departures.concat(beyond),
              referenceN,
            },
          }
        : {}),
    }
    const readsLanes = opts.readsLanesAgainstAnchor === true
    // no walk of the reference is among the paths to align a lane to
    const walked =
      readsLanes || folded ? placedLanes(reading) : alignedLanes(reading)
    const spanning = departures
      .filter(
        departure =>
          rank(departure) >= 0 &&
          (walking.has(haplotypeOf(departure))
            ? readsLanes && departure.nBp !== undefined
            : departureSpans(departure, region)),
      )
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(departure => ({
        rank: rank(departure),
        features: [
          departureFeature({
            departure,
            refName: region.refName,
            assemblyName: region.assemblyName,
            mateAssemblyName: laneOf(departure),
          }),
        ],
      }))
    // both haplotypes of a sample may share a lane
    const notes = Map.groupBy(unread, ({ haplotype }) => nameOf(haplotype))
    return [...walked, ...spanning]
      .sort((a, b) => a.rank - b.rank)
      .flatMap(lane => lane.features)
      .map(feature => describedBy(feature, notes))
  }

  /**
   * Each pair's two lanes read out of the anchor window, all pairs in one
   * read, and each walk of a pair's query lane aligned to each walk of its
   * target lane. A pair's records sit on its query lane's contigs, the lane
   * the display draws on top. Read from the events file's paths, two lanes are
   * joined where both are on the reference, so what they alone share is not.
   */
  private async pairFeatures(
    refName: string,
    region: Region,
    pairs: LanePair[],
    opts: LaneFeatureOptions,
  ) {
    const sides = pairs.map(pair => ({
      pair,
      featurePrefix: resolvePanSNPrefix(this, pair.queryAssemblyName),
      matePrefix: resolvePanSNPrefix(this, pair.targetAssemblyName),
    }))
    const {
      folded,
      against,
      notes: unread,
    } = await this.laneWalks(
      refName,
      region,
      sides.flatMap(side => [side.featurePrefix, side.matePrefix]),
      opts,
      lanePairsStatus(pairs),
    )
    const notes = Map.groupBy(unread, ({ haplotype }) => haplotype)
    return sides.flatMap(({ pair, featurePrefix, matePrefix }) => {
      const { nodes, fragments } = against([featurePrefix, matePrefix])
      const walksOf = (prefix: string) =>
        fragments.filter(f => panSNMatchesPrefix(f.name, prefix))
      const queries = walksOf(matePrefix)
      const targets = walksOf(featurePrefix)
      const { records, queryBp, targetBp } = lanePairReading(
        nodes,
        queries,
        targets,
      )
      const [firstTarget] = targets
      const [firstQuery] = queries
      return records
        .map(({ chain, query, target }) =>
          describedBy(
            chainFeature({
              chain,
              target,
              query,
              assemblyName: pair.queryAssemblyName,
              refName: panSNContig(target.name),
              mateAssemblyName: pair.targetAssemblyName,
              folded,
            }),
            notes,
            [haplotypeOf(target), haplotypeOf(query)],
          ),
        )
        .concat(
          firstTarget && firstQuery && queryBp + targetBp > 0
            ? [
                withoutRibbonFeature({
                  target: firstTarget,
                  query: firstQuery,
                  assemblyName: pair.queryAssemblyName,
                  mateAssemblyName: pair.targetAssemblyName,
                  targetBp,
                  queryBp,
                }),
              ]
            : [],
        )
    })
  }

  // The files are filed under the reference alone, so a window on a
  // haplotype lane has no answer: a lane pair is read inside the anchor's
  getFeatures(region: Region, opts: LaneFeatureOptions = {}) {
    return ObservableCreate<Feature>(async observer => {
      const refName =
        region.assemblyName === this.anchor
          ? await this.refNames.resolveMapped(region, opts)
          : undefined
      if (refName !== undefined) {
        const pairs = requestedPairs(opts)
        const features =
          pairs.length > 0
            ? await this.pairFeatures(refName, region, pairs, opts)
            : await this.anchorFeatures(refName, region, opts)
        for (const feature of features) {
          observer.next(feature)
        }
      }
      observer.complete()
    }, opts.signal)
  }
}
