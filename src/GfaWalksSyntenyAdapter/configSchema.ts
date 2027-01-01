import { ConfigurationSchema } from '@jbrowse/core/configuration'
import { types } from '@jbrowse/mobx-state-tree'

import { DEFAULT_LANE_RIBBONS, LANE_RIBBONS_VALUES } from '../laneRibbons.ts'
import { WALK_BUDGETS } from '../slotDefaults.ts'
import { fileLocationSlot, walksLocations } from '../tabixSlots.ts'

import type { Instance } from '@jbrowse/mobx-state-tree'

/**
 * #config GfaWalksSyntenyAdapter
 * #trackType GraphTrack
 * #fileFormat synteny | Walk-indexed graph | Built by `gfa-to-tabix --walks`; haplotype lanes and local subgraphs from a walk file
 * Serves a pangenome graph whose haplotype walks
 * [gfa-to-tabix](https://github.com/GMOD/gfa-to-tabix) `--walks` filed under
 * tiles of a reference, as haplotype-versus-reference alignments, the shape
 * `MultiWaySyntenyDisplay` draws as one lane per haplotype, and as the graph
 * display's cut. A window on the reference reads the walks filed under it,
 * and each haplotype is aligned to the reference, or to another
 * haplotype, on the nodes both walks visit. No base is compared, so a short
 * bubble with equal bases on both sides is written as mismatches and any other
 * as an insertion and a deletion. Where the assemblies are scaffolds, give
 * `gfa-to-tabix` (6.8.0 or later) their runs of N with `--gaps`: a lane then
 * states no change across a gap in its assembly. In a JBrowse later than
 * 5.0.0-rc.4 a lane read against the reference states none across a run of 10 N or
 * more of the reference either. The assembly's sequence says where those are: a
 * `.2bit` over any width, another file over a window of up to 1 Mb, and with one of
 * those a skip that runs past the window is blank.
 *
 * `walksUri` takes the prefix of one reference's walk file, `<prefix>.<sample>`,
 * and resolves `<walksUri>.walks.gz` and its directory `<walksUri>.walks.gz.idx`.
 * The adapter reads walk format 8, which gfa-to-tabix writes from 5.0, through
 * @gmod/gfa-tabix.
 * Only a window on the anchor is answered. With `eventsLocation`, lanes are drawn
 * over any width, a whole chromosome too.
 *
 * #example
 * ```js
 * {
 *   type: 'GfaWalksSyntenyAdapter',
 *   walksUri: 'https://jbrowse.org/demos/hprc/hprc-v2.1-mc-grch38-f8.GRCh38',
 *   assemblyNames: ['hg38'],
 *   assemblyNameToPanSN: { hg38: 'GRCh38' },
 * }
 * ```
 */

function gfaWalksSyntenyAdapterSchema(name: string) {
  return ConfigurationSchema(
    name,
    {
      /**
       * #slot
       * The first entry is the anchor: the JBrowse assembly the walk file's
       * reference sample is loaded as. A haplotype needs no entry: its lane
       * draws on the session assembly `assemblyNameToPanSN` maps to it, at
       * haplotype (`HG002#1`) or sample (`HG002`) depth, and a haplotype with no
       * assembly is still a lane, labelled by its PanSN prefix.
       */
      assemblyNames: {
        type: 'stringArray',
        defaultValue: [],
      },
      /**
       * #slot
       * a `gfa-to-tabix --walks` file in walk format 8
       */
      walksLocation: fileLocationSlot('/path/to/graph.walks.gz'),
      /**
       * #slot
       * the walk file's directory, `<prefix>.<sample>.walks.gz.idx`. Unset
       * reads it beside the walk file.
       */
      walksIndex: fileLocationSlot(''),
      /**
       * #slot
       * the list of moved copies made for the walk file, which the graph
       * display's labels read, as GfaTabixAdapter's `movedCopiesLocation`.
       * A lane read against the reference is blank where the list says its
       * haplotype has near by what the graph has it skip, and at its own copy,
       * and no such lane is drawn where the list can't be read.
       * `movedCopies` names it for short
       */
      movedCopiesLocation: fileLocationSlot(''),
      /**
       * #slot
       * the events file `gfa-to-tabix events` (6.9.0 or later) writes beside the
       * walk file, `<prefix>.<sample>.walks.gz.events.gz`, which has each
       * haplotype's path without its changes under 1,000 bp. Lanes are drawn from
       * it when zoomed out past `coarseBpPerPxThreshold`, and over a narrower
       * window that is more than `walkStepBudget` or `walkByteBudget`. Such a
       * lane's records say nothing of the changes left out and state no identity,
       * and a ribbon between two lanes joins them only where both are on the
       * reference. The graph display reads it as GfaTabixAdapter's
       * `eventsLocation`. Unset means the track has none, and no file beside the
       * walk file is looked for.
       */
      eventsLocation: fileLocationSlot(''),
      /**
       * #slot
       * the events file's directory, `<events file>.idx`. Unset reads it
       * beside the events file.
       */
      eventsIndex: fileLocationSlot(''),
      /**
       * #slot
       * the bp per pixel past which lanes are read from `eventsLocation`, when the
       * display's level of detail is automatic. At the default the paths place a
       * lane within a pixel or so of where the walk file does. Lower, wide windows
       * draw sooner, and sequence that two lanes share and the reference lacks is a
       * wider gap in the ribbon between them. A file with no haplotype paths leaves
       * lanes to the walk file at every zoom.
       */
      coarseBpPerPxThreshold: {
        type: 'number',
        defaultValue: 2000,
        advanced: true,
      },
      /**
       * #slot
       * the most haplotype steps one window keeps; a window whose walks hold
       * more shows a zoom-in notice instead, as does one whose rows hold eight
       * times as many. Counts only the haplotypes asked for. A graph
       * folded to threads reads the walks as runs rather than steps, and is
       * bounded by `walkByteBudget` alone.
       */
      walkStepBudget: {
        type: 'integer',
        defaultValue: WALK_BUDGETS.stepBudget,
      },
      /**
       * #slot
       * the most compressed bytes one window fetches from the walk file, which
       * its directory gives before any row is read; a window over it shows a
       * zoom-in notice instead.
       */
      walkByteBudget: {
        type: 'integer',
        defaultValue: WALK_BUDGETS.byteBudget,
      },
      /**
       * #slot
       * the haplotypes the graph display is cut for until the user picks
       * others, as PanSN prefixes (`HG002#1`, or `HG002` for both of its
       * haplotypes). Empty means the lanes the track's `assemblyNames` lists
       * after its reference, else every haplotype.
       */
      defaultHaplotypes: {
        type: 'stringArray',
        defaultValue: [],
      },
      /**
       * #slot
       * A tab-separated table of per-sample metadata, by whose columns the
       * graph display's tube map splits into panels and colours its tubes. Its
       * header row names the columns, and its first column is the walk's
       * sample (`HG00097`) or haplotype (`HG00097#1`). Empty is no table. A
       * `color` column (`#rgb` or `#rrggbb`) colours
       * that haplotype's lane, as the header's `lanes[].color` and
       * `anchorColor`, and its lifted walk in the graph display; a row whose
       * `assembly` column names a lane's assembly counts for it too.
       */
      samplesTsvLocation: fileLocationSlot(''),
      /**
       * #slot
       * what each lane's ribbons join it to: `reference`, the reference, or
       * `neighbours`, the lane above, each pair aligned on the nodes both walk.
       * Either way a lane is placed from where the walk file places each step.
       * A multi-way display that does not say it reads lanes against the
       * reference, as JBrowse releases before it did not, gets `neighbours`
       * whatever this says, its lanes placed by aligning them to the reference
       */
      laneRibbons: {
        type: 'stringEnum',
        model: types.enumeration('LaneRibbons', [...LANE_RIBBONS_VALUES]),
        defaultValue: DEFAULT_LANE_RIBBONS,
      },
      /**
       * #slot
       * Maps a JBrowse assembly name to its PanSN prefix in the graph, sample or
       * haplotype level (`{ hg38: 'GRCh38', 'HG002.1': 'HG002#1' }`). An
       * assembly not listed maps to itself. Where one is mapped to a sample the
       * graph holds two haplotypes of, each haplotype has a lane under its own
       * prefix, and asking for the assembly by name draws both in one lane.
       */
      assemblyNameToPanSN: {
        type: 'frozen',
        defaultValue: {},
      },
    },
    {
      explicitlyTyped: true,

      /**
       * #preProcessSnapshot
       * preprocessor to allow the minimal config, for the GRCh38 set of a graph
       * built by `gfa-to-tabix --walks -o chr22`
       * ```json
       * {
       *   "type": "GfaWalksSyntenyAdapter",
       *   "walksUri": "chr22.GRCh38",
       *   "assemblyNames": ["hg38"],
       *   "assemblyNameToPanSN": { "hg38": "GRCh38" }
       * }
       * ```
       */
      preProcessSnapshot: walksLocations,
    },
  )
}

const GfaWalksSyntenyAdapter = gfaWalksSyntenyAdapterSchema(
  'GfaWalksSyntenyAdapter',
)

export const WalkTabixSyntenyAdapter = gfaWalksSyntenyAdapterSchema(
  'WalkTabixSyntenyAdapter',
)

export type GfaWalksSyntenyAdapterConfig = Instance<
  typeof GfaWalksSyntenyAdapter
>

export default GfaWalksSyntenyAdapter
