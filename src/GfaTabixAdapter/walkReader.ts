import {
  CUT_PRESETS,
  DepartureReadError,
  RunsRefusedError,
  checkRange,
  walksKept,
} from '@gmod/gfa-tabix'
import { resolvePanSNPrefix } from '@jbrowse/bandage-core/pansn'
import { APART_BP } from '@jbrowse/graph-fold'

import { sentAbridged } from '../hollowWalks.ts'
import { DEFAULT_LINKS_DRAWN } from '../linksDrawn.ts'
import { openMovedCopies } from '../panSNTabix.ts'
import { walkCutFor } from './walkCut.ts'

import type { SubgraphAdapterOptions } from '../GetSubgraph.ts'
import type { PanSNRefNames, RefNameSource } from '../panSNTabix.ts'
import type { RunsCut } from './walkCut.ts'
import type {
  EventsLevel,
  MovedCopiesFile,
  WalkEvents,
  WalkFile,
} from '@gmod/gfa-tabix'
import type {
  BaseFeatureDataAdapter,
  BaseOptions,
} from '@jbrowse/core/data_adapters/BaseAdapter'
import type { Region } from '@jbrowse/core/util/types'

// How a cut is held to the most nodes the view draws, hollow marks among
// them: the reader reads fewer walks in full to keep to it, down to none, and
// a cut that reads none is the view's to fold or refuse
const drawLimit = (nodeLimit: number | undefined) =>
  nodeLimit === undefined ? {} : { unabridgedNodeLimit: nodeLimit }

/**
 * A reference sequence's events, as @gmod/gfa-tabix's `getEvents` gives
 * them, under `refName`, the walk file's name for the sequence, with its
 * holes, the stretches no line of the reference covers, and how many
 * haplotypes the walk file has: a row's `haps` count among them
 */
export interface EventRows extends WalkEvents {
  refName: string
  holes: { refName: string; start: number; end: number }[]
  haplotypeCount: number
}

// The zoom-in notices name the config slots that set the budgets
const BUDGET_SLOTS = {
  steps: 'walkStepBudget',
  bytes: 'walkByteBudget',
}

/**
 * A walk file and the answers both walk-indexed adapters give from it,
 * GfaTabixAdapter and GfaWalksSyntenyAdapter, whose schemas declare the
 * budget slots. @gmod/gfa-tabix reads and cuts the file.
 */
export class WalkIndex {
  // What PanSNRefNames reads of the file: its reference sequences, and the
  // bytes a cut of each region fetches, which the directory gives before any
  // row is read
  readonly source: RefNameSource = {
    names: opts => this.reader.getReferenceSequences(opts),
    bytes: async (regions, opts) => {
      let total = 0
      for (const { refName, start, end } of regions) {
        checkRange(refName, start, end)
        total += await this.reader
          .getBytesForRange(refName, start, end, opts)
          .catch((e: unknown) => {
            // the reader sizes a window by reading its departures, and gives
            // the bytes of those too many to read
            if (e instanceof DepartureReadError) {
              return e.bytes
            }
            throw e
          })
      }
      return total
    },
  }

  private moved: MovedCopiesFile | undefined

  constructor(
    readonly reader: WalkFile,
    private adapter: BaseFeatureDataAdapter,
  ) {}

  /**
   * The haplotypes the header names, `sample#haplotype` in byte order, or
   * undefined when it names none
   */
  async haplotypeNames(opts: BaseOptions = {}) {
    const { haplotypes } = await this.reader.getHeader(opts)
    return haplotypes.length > 0 ? haplotypes : undefined
  }

  /**
   * The events file's rows for `refName`, the walk file's own name for it,
   * at `level`, with the sequence's holes and the number of haplotypes the
   * rows' `haps` count among; undefined where the adapter names no events
   * file, which then reads nothing. Throws EventsPairingError where the
   * events file was built from another walk file, and what a failed read
   * throws.
   */
  async eventRows(
    refName: string,
    level: EventsLevel,
    opts: BaseOptions = {},
  ): Promise<EventRows | undefined> {
    const { signal } = opts
    const rows = await this.reader.getEvents(refName, { level, signal })
    if (!rows) {
      return undefined
    }
    const { holes, haplotypes } = await this.reader.getHeader({ signal })
    return {
      ...rows,
      refName,
      holes: holes.filter(hole => hole.refName === refName),
      haplotypeCount: haplotypes.length,
    }
  }

  cutOptions() {
    return {
      ...CUT_PRESETS.browser,
      stepBudget: this.adapter.getConf('walkStepBudget') as number,
      byteBudget: this.adapter.getConf('walkByteBudget') as number,
      budgetNames: BUDGET_SLOTS,
    }
  }

  /**
   * The graph display's cut of a window: the reference walk, the walks of
   * `haplotypes` (every walk when unset), the nodes they visit, the links
   * those walks take, with `links: 'between'` also the links any other walk
   * takes between those nodes, and every departure from the reference over
   * the window, which walk rows draw.
   * Walk rows draw runs, so the step budget spares them. The reader reads in
   * full the abridged walks `unabridged` states, as many as keep the cut
   * within the view's draw limit, and the cut's `abridged` states what it
   * left hollow and which of the walks asked for by name it missed. A window
   * over that limit with no walk read in full is still cut, for the view to
   * fold or refuse.
   */
  async subgraph(
    refName: string,
    region: { start: number; end: number },
    {
      signal,
      haplotypes,
      context,
      walkRows,
      links = DEFAULT_LINKS_DRAWN,
      unabridged,
      nodeLimit,
      forcedByteBudget = 0,
    }: SubgraphAdapterOptions,
  ) {
    const options = this.cutOptions()
    const keep = walksKept(this.prefixes(haplotypes), refName)
    const { graph, kept, fragments, departures, abridged } =
      await this.reader.getCutForRange(refName, region.start, region.end, {
        ...options,
        context: context ?? options.context,
        byteBudget: Math.max(options.byteBudget, forcedByteBudget),
        stepBudget: walkRows ? Infinity : options.stepBudget,
        links: walkRows ? 'walked' : links,
        signal,
        keep,
        unabridged,
        ...drawLimit(nodeLimit),
      })
    return walkCutFor(
      graph.tables(kept, fragments, departures),
      region,
      walkRows,
      abridged,
    )
  }

  /**
   * The walks the graph display's cut of a window holds, as runs, for a fold
   * to threads: no step is decoded and no node made, so the step budget does
   * not apply and the byte budget alone bounds it. It reads in full the
   * abridged walks `unabridged` states, as the cut does. Read contained: a
   * walk that leaves the window and steps the reference elsewhere in the
   * tiles read would otherwise keep that stretch, which graph-fold refuses as
   * off the reference nodes it folds. The changes under `foldBelowBp` are
   * folded away as they are read, and the fold at that size is the one of the
   * whole runs. Undefined for a file that does not state that its reference
   * passes no node twice, whose window is cut instead.
   */
  async runs(
    refName: string,
    region: { start: number; end: number },
    {
      signal,
      haplotypes,
      context,
      unabridged,
      forcedByteBudget = 0,
      foldBelowBp,
    }: SubgraphAdapterOptions,
  ): Promise<RunsCut | undefined> {
    const options = this.cutOptions()
    const { byteBudget, departureByteBudget, budgetNames } = options
    try {
      const { abridged, ...runs } = await this.reader.getRunsForRange(
        refName,
        region.start,
        region.end,
        {
          context: context ?? options.context,
          contained: true,
          byteBudget: Math.max(byteBudget, forcedByteBudget),
          departureByteBudget,
          budgetNames,
          signal,
          unabridged,
          threshold: foldBelowBp,
          haplotypes: this.prefixes(haplotypes),
        },
      )
      return { runs, abridged: sentAbridged(abridged) }
    } catch (e) {
      if (!(e instanceof RunsRefusedError)) {
        throw e
      }
      return undefined
    }
  }

  /**
   * What the lines of the track's events file fold at, `floor` bp or more, or
   * undefined where they can't be folded: the adapter names no events file, the
   * file has no lines, they join changes by another distance than graph-fold,
   * or the reference passes a node twice. Reads the events file's header, once.
   * Throws EventsPairingError where the events file was built from another walk
   * file.
   */
  async linesHeader(opts: BaseOptions = {}) {
    const { signal } = opts
    const lines = await this.reader.getLinesHeader({ signal })
    return lines?.apart === APART_BP &&
      (await this.reader.getHeader({ signal })).revisited === 0
      ? { floor: lines.floor }
      : undefined
  }

  /**
   * A window's walks as runs, from the lines of the events file: every walk
   * whole, less the changes under `foldBelowBp`, for whose places the runs have
   * only their bp in all. One request reads a chromosome's lines, and none reads
   * them again. Undefined where there are none to fold at that size.
   */
  async lineRuns(
    refName: string,
    region: { start: number; end: number },
    { signal, haplotypes, context, foldBelowBp = 0 }: SubgraphAdapterOptions,
  ): Promise<RunsCut | undefined> {
    const lines = await this.linesHeader({ signal })
    if (!lines || foldBelowBp < lines.floor) {
      return undefined
    }
    return {
      runs: await this.readLines(refName, region, {
        context: Math.max(context ?? this.cutOptions().context, lines.floor),
        threshold: foldBelowBp,
        signal,
        prefixes: this.prefixes(haplotypes),
      }),
    }
  }

  /**
   * The window's walks of `prefixes`, every walk when unset, from the lines of the
   * events file, less the changes under the size it holds every one from. Undefined
   * where there are none to read (linesHeader).
   */
  async laneRuns(
    refName: string,
    region: { start: number; end: number },
    { signal, prefixes }: { signal?: AbortSignal; prefixes?: string[] },
  ) {
    const lines = await this.linesHeader({ signal })
    return (
      lines &&
      this.readLines(refName, region, {
        context: lines.floor,
        threshold: lines.floor,
        signal,
        prefixes,
      })
    )
  }

  // with less `context` than the file's floor, a change can lie up to that off its
  // place
  private readLines(
    refName: string,
    { start, end }: { start: number; end: number },
    {
      context,
      threshold,
      signal,
      prefixes,
    }: {
      context: number
      threshold: number
      signal?: AbortSignal
      prefixes?: string[]
    },
  ) {
    return this.reader.getLineRunsForRange(refName, start, end, {
      context,
      contained: true,
      threshold,
      signal,
      haplotypes: prefixes,
    })
  }

  private prefixes(haplotypes: readonly string[] | undefined) {
    return haplotypes?.map(lane => resolvePanSNPrefix(this.adapter, lane))
  }

  /**
   * The lines of the list of moved copies on a region's sequence; undefined where
   * the adapter names no list. Throws where the list can't be read or trusted.
   */
  async movedCopies(
    refNames: PanSNRefNames,
    region: Region,
    { signal }: BaseOptions,
  ) {
    this.moved ??= openMovedCopies(this.adapter, this.reader)
    return this.moved?.getMovedCopies(
      await refNames.resolveForCut(region, { signal }),
      { signal },
    )
  }

  /**
   * The reference nodes overlapping a window, each once, from the ref rows of
   * the tiles over it
   */
  async referenceNodes(
    refName: string,
    region: { start: number; end: number },
    opts: BaseOptions,
  ) {
    const nodes = await this.reader.getReferenceNodes(
      refName,
      region.start,
      region.end,
      opts,
    )
    const seen = new Set<number>()
    return nodes.filter(node => {
      const first = !seen.has(node.id)
      seen.add(node.id)
      return first
    })
  }
}
