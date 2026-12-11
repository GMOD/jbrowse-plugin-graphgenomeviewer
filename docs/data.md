# Data and track config

A graph track reads one window of a graph at a time. Use a walk file where you
can:

- **Walk file** (`<prefix>.<sample>.walks.gz` with its directory
  `<prefix>.<sample>.walks.gz.idx`): the walk adapters read walk format 8, which
  [gfa-to-tabix](https://github.com/GMOD/gfa-to-tabix) writes from 5.0. It files
  every departure a haplotype makes from the reference, so a haplotype with no
  step on the reference across the window still gets its row
- **Graph index** (`.graph.bed.gz`, or the `.segs.bed.gz` and `.links.bed.gz`
  pair of `gfa-to-tabix --format 1`): gfa-to-tabix's index of an rGFA or plain
  GFA
- **gbz-base database** (`.gbz.db`): the one source that takes indexed GAF
  [reads](#reads)
- **GFA** small enough to load whole: opens with **Add → Graph genome view**

Build the graph with [minigraph](https://github.com/lh3/minigraph) (rGFA),
[pggb](https://github.com/pangenome/pggb) or
[Minigraph-Cactus](https://github.com/ComparativeGenomicsToolkit/cactus/blob/master/doc/pangenome.md)
(GFA and GBZ), then index it. [vg](https://github.com/vgteam/vg) 1.69.0 or later
covers the GBZ steps. [examples.md](examples.md#syng-graphs-from-impg) builds a
syng graph with impg.

| Data                         | Commands                                                                                                 | Adapter                                                           |
| ---------------------------- | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Walk file                    | `vg convert -f graph.gbz > graph.gfa`, then `gfa-to-tabix graph.gfa --walks --refs GRCh38 -o out` (5.0+) | `GfaTabixAdapter` with `walksUri`, or `GfaWalksSyntenyAdapter`    |
| rGFA                         | `gfa-to-tabix build graph.rgfa.gz -o out` (0.11.0+)                                                      | `GfaTabixAdapter`                                                 |
| Plain GFA (pggb, odgi, vg)   | the same, plus `--reference`, `--assembly`, `--snarls`                                                   | `GfaTabixAdapter`                                                 |
| Alleles with a CIGAR each    | `build` writes `.alleles.bed.gz`; `gfa-to-tabix alleles <prefix>` from a `--layout contig` index         | alignments track                                                  |
| gbz-base database            | `vg chains`, `gbz-base construct`, `gbz-haplotype-index`                                                 | `GbzBaseSyntenyAdapter`                                           |
| Structural forms             | a walk file                                                                                              | `GfaWalksFormsAdapter`, see [Structural forms](#structural-forms) |
| Reads                        | see [Reads](#reads)                                                                                      | `reads` on a gbz-base or GFA tabix adapter                        |
| Minigraph paths per assembly | `minigraph -cxasm --call`, then `gfa-to-tabix paths` (0.9.0+)                                            | one row per bubble and sample                                     |

These adapters were named `RgfaTabixAdapter`, `WalkTabixSyntenyAdapter` and
`WalkFormsAdapter`, and a config naming them so still loads.

`gfa-to-tabix build` calls [gfatools](https://github.com/lh3/gfatools) for
bubbles and writes `.graph.bed.gz`, `.bubbles.bed.gz`, `.alleles.bed.gz`, a
coarse tier, a `.graph.json` manifest and a track config. For plain GFA, pass a
VCF from `vg deconstruct -a` or `pggb -V`.

## Opening tracks

- **File → Open track** opens a walk file (`.walks.gz`), a graph index
  (`.graph.bed.gz` or `.segs.bed.gz`) or a gbz-base database (`.gbz.db`) as a
  `GraphTrack`, and `gfa-to-tabix build`'s `.bubbles.bed.gz` as a bubbles track.
  It finds the links and indexes beside the url, which a presigned url's
  signature does not cover, so spell out each location in a config for those
- A walk file opens as `GfaWalksSyntenyAdapter`: the graph, and from the track
  menu a lane per haplotype. Pick **GFA tabix adapter** to open it without lanes
- **Add pangenome graph track** also reads `<prefix>.graph.json` for the coarse
  tier and the reference's PanSN sample. Without it the track has no coarse tier
- A walk file's name gives its reference sample: `chr22.GRCh38.walks.gz` opened
  on `hg38` reads `hg38` as `GRCh38`. A name ending in a version, such as
  `pg.GCA_000005845.2.walks.gz`, does not mark where the sample starts and gives
  none; set `assemblyNameToPanSN`. **Add pangenome graph track** reads the
  sample from the file's header instead, and also takes the haplotypes the track
  cuts for until you pick others
- A lane draws its haplotype's genes from a session assembly named
  `sample.haplotype` (`HG00097.1`) or aliased by its PanSN name (`HG00097#1`),
  with a gene track on that assembly. The track's own assembly is never read as
  a haplotype. JBrowse picks the lane's track, by the display's `laneGeneTracks`
  or by track type ([Haplotype assemblies](genes.md#haplotype-assemblies))
- Genes on the graph come from a gene track on the reference assembly, which
  [Genes on the graph](genes.md) shows how to add

## Track config

```json
{
  "type": "GraphTrack",
  "trackId": "hprc_walks",
  "name": "HPRC release 2 walks",
  "assemblyNames": ["hg38"],
  "adapter": {
    "type": "GfaTabixAdapter",
    "walksUri": "https://jbrowse.org/demos/hprc/hprc-v2.1-mc-grch38-f8.GRCh38",
    "assemblyNameToPanSN": { "hg38": "GRCh38" },
    "defaultHaplotypes": ["HG002", "HG00733"]
  }
}
```

- **Walk files:** the adapter reads `<walksUri>.walks.gz` and its directory
  `<walksUri>.walks.gz.idx`. `defaultHaplotypes` lists the haplotypes the track
  cuts for until you pick others, and `samplesTsvLocation` a samples TSV whose
  columns walk rows group by. `GfaWalksSyntenyAdapter` takes the same `walksUri`
  and also opens in synteny, dotplot and circular views, a lane per haplotype
- **Links drawn:** a walk file's graph draws the links the haplotypes shown
  walk. **Links drawn** in the track menu has two options:
  - **walked by the haplotypes shown** (`walked`, the default)
  - **taken by any haplotype between the nodes shown** (`between`), which adds
    the links the file's other haplotypes take between those nodes, such as a
    jump back to an earlier copy of a repeat or a deletion none of the shown
    haplotypes has
  - A config sets it on the track's display:
    `"displays": [{ "type": "LinearGraphDisplay", "displayId": "hprc_walks-LinearGraphDisplay", "data": { "links": "between" } }]`
  - Walk rows, tube maps and haplotype lanes draw each haplotype as its own
    path, so the setting changes nothing in them
- **Graph index:**
  `{ "type": "GfaTabixAdapter", "uri": "https://example.com/hprc", "format": 2, "coarse": { "uri": "https://example.com/hprc.fold10000", "format": 2, "foldBelowBp": 10000 } }`
  reads `<uri>.graph.bed.gz` and its `.tbi`. Past `aboveBpPerPx` (default
  `foldBelowBp / 10`) the track uses the `coarse` tier (`gfa-to-tabix fold`)
- **Plain GFA (pggb, base-level Minigraph-Cactus):** `gfa-to-tabix build` 2.4.0
  and later index it and fold its tier in the contig layout, so `uri` is
  `<prefix>` as for an rGFA. An index from an earlier `build` has the anchored
  layout at `<prefix>` and the contig layout at `<prefix>.contig`; point `uri`
  at `<prefix>.contig` and refold the tier with `--layout contig`. The anchored
  layout files a segment under every reference position its branch spans, which
  on pggb's collapsed repeats is megabases, so a force layout draws segments
  from across the chromosome in every window
- gfa-to-tabix writes a plain GFA's carriers as bits in each format 2 node row,
  so the track reads a fraction of format 1's text for a window
- **Format 1:** leave out `"format"` to read `<uri>.segs.bed.gz`,
  `<uri>.links.bed.gz` and their `.tbi`
- **gbz-base:** `{ "type": "GbzBaseSyntenyAdapter", "uri": "….gbz.db" }`. An
  `hg38` or `hs1` track finds the GRCh38 or CHM13 reference sample, and
  `assemblyNameToPanSN` covers other names. A haplotype's lane draws on the
  assembly named `HG002.1` or aliased `HG002#1` with no map entry
- The track cuts the window plus a window each side, up to 5 Mb. Past the cut (5
  Mb, a walk file's `walkByteBudget` or a gbz-base `nodeLimit`) the track asks
  you to zoom in. For a wide window, add the graph's VCF as a variant track
- The track menu picks layout, colour and highlighted haplotypes, and switches
  to the segments lane or, for `GbzBaseSyntenyAdapter` and
  `GfaWalksSyntenyAdapter`, the haplotype lanes

## Display config

A track's `LinearGraphDisplay` states its drawing in bandage-core's graph
grammar
([ADR-001](https://github.com/GMOD/bandage-core/blob/main/agent-docs/architecture-decision-records/adr-001-a-genome-graph-speaks-the-display-grammar.md)):
each part (`nodes`, `links`, `sites`, `rows`, ...) is a key of its own with
`show` and `encoding`, `layout` places the nodes, `transform` lists the steps
run on the graph before layout, and `data` says what the cut reads. A
`GraphGenomeView` states the same settings under its `spec`. A key or value the
grammar lacks is refused, naming it.

```json
"displays": [
  {
    "type": "LinearGraphDisplay",
    "displayId": "hprc_walks-LinearGraphDisplay",
    "layout": { "mode": "anchored" },
    "nodes": { "encoding": { "color": { "field": "depth" } } },
    "bubbles": { "show": true },
    "height": 600
  }
]
```

[config.md](config.md#lineargraphdisplay) lists every slot with its type,
default and what it does, and the keys of the grammar a display has no slot for.

A spec states what it draws, so it draws the same in panbandage or
bandage-figure as in GGV: a spec that names a node layout and no `transform` and
no node width is drawn without a fold and at the grammar's default width there.
A `GraphGenomeView` created with a `spec` keeps it as written, so one that
leaves out the fold, the width or `frame` draws without them; a view created
with no `spec` takes GGV's defaults, `frame` `view` among them. Slots a part
does not set take the grammar's defaults. `getConf` and `setConf` in a script
take the slot's path, as in `['nodes', 'encoding', 'color']`.

## Structural forms

`GfaWalksFormsAdapter` groups a walk file's haplotypes by the structural changes
their walks make over one pinned window. Core's `LinearVariantDisplay` draws a
row per group, or form, labelled with its share of the haplotypes and its
largest change ("66% · del 18.4kb"):

```json
{
  "type": "VariantTrack",
  "trackId": "forms_gstm1",
  "name": "Structural forms at GSTM1",
  "assemblyNames": ["hg38"],
  "adapter": {
    "type": "GfaWalksFormsAdapter",
    "walksUri": "https://jbrowse.org/demos/hprc/hprc-v2.1-mc-grch38-f8.GRCh38",
    "pinned": { "refName": "chr1", "start": 109680000, "end": 109715000 },
    "exclude": ["CHM13"]
  },
  "displays": [
    {
      "type": "LinearVariantDisplay",
      "rows": { "axis": { "tree": false } },
      "genotypes": { "reference": { "show": true } },
      "encoding": {
        "color": {
          "field": "consequence",
          "scale": {
            "type": "ordinal",
            "domain": ["loss", "gain", "inversion"],
            "range": ["#e41a1c", "#800080", "#ff7f00"],
            "names": ["Loss", "Gain", "Inversion"]
          },
          "legend": { "title": "Change" }
        }
      }
    }
  ]
}
```

- `pinned` names the window the forms come from, 0-based and half-open. The rows
  keep the same forms wherever the view moves, and draw empty outside it
- The display sends the assembly's aliases for the pinned contig as
  `pinnedAliases`, so a window pinned on `6` in an assembly with bare contig
  names cuts the walk file's `GRCh38#0#chr6`
- `floorBp` sets the smallest change that tells two forms apart: `auto`, the
  default, picks 50 bp under 25 kb, 1 kb to 300 kb and 10 kb past it; 50, 1000
  and 10000 fix it. A new floor regroups the cut the adapter already read
- `exclude` leaves samples out of every form. HPRC's GRCh38 walk file lists
  CHM13 as a haplotype
- `maxForms`, 8 by default, caps the rows: the largest forms get one each, and
  the rest share an empty "other forms" row
- A row label names the form's largest change in gfa-tabix's tokens, such as
  `del 18.4kb`, `repl 37.2kb->6bp`, `dup 94.1kb` or `ref`, and "+N" counts its
  other changes, which the variants under it name. Changes every form shares
  stay out of the label, and where two rows would read the same each names the
  changes that tell it apart: `del 32.7kb, del 6.37kb`
- `walkByteBudget`, 1.5 MB by default, caps what the cut fetches, the blocks of
  walks the file keeps in short form included. It admits the MHC windows the
  format 7 file drew. Bytes stand in for memory only roughly, so a window under
  the budget can still be heavy for a browser tab. A pinned window over it shows
  an error naming how much of the window fits
- A detour the walk file keeps in short form counts in full: gfa-tabix builds it
  from its length and its place on the reference, so its changes are the ones
  its steps make
- Each change is a variant with a `consequence` of `loss`, `gain` or
  `inversion`, which `encoding.color` paints with a key. A replacement counts as
  a loss or gain by its net change. gfa-tabix calls a change a deletion only
  where the haplotype runs 0 bp of its own and an insertion only where it leaves
  out 0 bp of the reference; anything else is a replacement with both sizes, the
  reference's first, so GSTT1's 37,159 bp of the reference against 6 bp reads
  `repl 37.2kb->6bp`. A deletion and an insertion elsewhere stay two variants. A
  variant's `mark` holds `refLength` and `altLength`, the two sides
- A form's genotype is `1` at its own changes, `0` where it matches the
  reference, and `.` where it has no call: its walks do not span the site, or
  pass that reference twice. This holds at every site, including those most
  haplotypes have no call at. A row labelled `no call` draws the no-call colour
  at each such site
- A row draws blank where it has a different change at the site. So does a
  `rarer` row, whose change agrees with no state the site keeps, and the `other`
  form, which holds the haplotypes no common form fits
- The track turns on `genotypes.reference.show` each time it loads, whatever the
  config says, so grey means reference and blank cells stay blank. With it
  turned off in the menu, the display fills every row grey, blank cells included
- A site gives a variant for each change a row of its own carries. A change only
  the "other forms" row carries gives none, unless a row has no call there, when
  the site's most carried change stands in so the no call draws
- Each variant's description counts the haplotypes with the change or in a row
  drawn with it, out of those with a call at the site: "13 of 90 haplotypes with
  data"
- The display's notifications name the haplotypes in no row, whose walks across
  the window gfa-tabix could not place, and the forms in the "other forms" row.
  Each starts with the pinned window, and a re-pin or floor change takes the old
  ones down
- The track menu shows the pinned window and its form count, "Re-pin to visible
  region" and "Hide changes under: Auto / 50 bp / 1 kb / 10 kb". Panning and
  zooming never change the forms; only a re-pin does
- The display stores a re-pin or a floor in the session and sends it in place of
  the config's `pinned` and `floorBp`. A new floor regroups the cut without
  reading the walk file again
- A re-pin over `walkByteBudget` shows the error in place of the rows
- gfa-tabix's
  [structural-forms.md](https://github.com/GMOD/gfa-tabix-js/blob/main/docs/structural-forms.md)
  gives the grouping rules and their measurements

## Reads

A gbz-base or `GfaTabixAdapter` adapter's `reads` names a GAF file, which both
tube map layouts draw under the haplotypes ([layouts.md](layouts.md#reads)). A
`.gz` is taken to be bgzipped with a `tabix -p gaf` index beside it, and `reads`
stands in for any `readsLocation` given:

```json
{
  "type": "GbzBaseSyntenyAdapter",
  "uri": "graph.gbz.db",
  "reads": "reads.gaf.gz",
  "assemblyNames": ["hg38"]
}
```

```console
vg giraffe -Z graph.gbz -f reads.fq -o gaf > reads.gaf
vg gamsort -G reads.gaf | bgzip > reads.gaf.gz
tabix -p gaf reads.gaf.gz
```

A walk-file track takes the same indexed GAF, its node ids being numeric:

```json
{
  "type": "GfaTabixAdapter",
  "walksUri": "chr22.GRCh38",
  "reads": "reads.gaf.gz"
}
```

A GFA opened with **Add → Graph genome view** takes the same kind of GAF, named
in the form before the GFA.

- A read is drawn where its step names are the graph's segment names: numeric
  ids, `s1`, `s2`, … on an rGFA (`minigraph --vc`), or
  `vg giraffe --named-coordinates`
- A tube map needs the graph's paths or walks, so a graph without them, such as
  a minigraph rGFA, reads its GAF and draws no reads
- A tabix index serves numeric ids. Without one, or over an rGFA's `s1`, `s2`
  even with one, the plugin reads the GAF whole, plain or gzipped, up to 50 MB
