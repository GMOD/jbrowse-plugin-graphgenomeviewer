# Data and track config

A graph track reads one window of a graph at a time. Use a walk file where you
can:

- **Walk file** (`<prefix>.<sample>.walks.gz` with its directory
  `<prefix>.<sample>.walks.gz.idx`): the walk adapters read walk format 8, which
  [gfa-to-tabix](https://github.com/GMOD/gfa-to-tabix) writes from 5.0. It files
  every departure a haplotype makes from the reference, so a haplotype with no
  step on the reference across the window still gets its row
- **Graph index** (`.graph.bed.gz`, or the `.segs.bed.gz` and `.links.bed.gz`
  pair that gfa-to-tabix 5 and earlier could write): gfa-to-tabix's index of an
  rGFA or plain GFA
- **gbz-base database** (`.gbz.db`): the one source that takes indexed GAF
  [reads](#reads)
- **GFA** small enough to load whole: opens with **Add → Graph genome view**

Build the graph with [minigraph](https://github.com/lh3/minigraph) (rGFA),
[pggb](https://github.com/pangenome/pggb) or
[Minigraph-Cactus](https://github.com/ComparativeGenomicsToolkit/cactus/blob/master/doc/pangenome.md)
(GFA and GBZ), then index it. [vg](https://github.com/vgteam/vg) 1.69.0 or later
covers the GBZ steps. [examples.md](examples.md#syng-graphs-from-impg) builds a
syng graph with impg.

| Data                         | Commands                                                                                                 | Adapter                                                        |
| ---------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Walk file                    | `vg convert -f graph.gbz > graph.gfa`, then `gfa-to-tabix graph.gfa --walks --refs GRCh38 -o out` (5.0+) | `GfaTabixAdapter` with `walksUri`, or `GfaWalksSyntenyAdapter` |
| rGFA                         | `gfa-to-tabix build graph.rgfa.gz -o out` (0.11.0+)                                                      | `GfaTabixAdapter`                                              |
| Plain GFA (pggb, odgi, vg)   | the same, plus `--reference`, `--assembly`, `--snarls`                                                   | `GfaTabixAdapter`                                              |
| gbz-base database            | `vg chains`, `gbz-base construct`, `gbz-haplotype-index`                                                 | `GbzBaseSyntenyAdapter`                                        |
| Reads                        | see [Reads](#reads)                                                                                      | `reads` on a gbz-base or GFA tabix adapter                     |
| Minigraph paths per assembly | `minigraph -cxasm --call`, then `gfa-to-tabix paths` (0.9.0+)                                            | one row per bubble and sample                                  |

These adapters were named `RgfaTabixAdapter` and `WalkTabixSyntenyAdapter`, and
a config naming them so still loads.

`gfa-to-tabix build` calls [gfatools](https://github.com/lh3/gfatools) for
bubbles and writes `.graph.bed.gz` (and for an rGFA `.contig.graph.bed.gz`),
`.bubbles.bed.gz`, a coarse tier, a `.graph.json` manifest and a track config.
gfa-to-tabix 6.0.0 removed the `alleles` subcommand and the file it wrote. For
plain GFA, pass a VCF from `vg deconstruct -a` or `pggb -V`.

## Opening tracks

- **File → Open track** opens a walk file (`.walks.gz`), a graph index
  (`.graph.bed.gz` or `.segs.bed.gz`) or a gbz-base database (`.gbz.db`) as a
  `GraphTrack`, and `gfa-to-tabix build`'s `.bubbles.bed.gz` as a bubbles track.
  It finds the links and indexes beside the url, which a presigned url's
  signature does not cover, so spell out each location in a config for those
- A walk file opens as `GfaWalksSyntenyAdapter`: the graph, and from the track
  menu a lane per haplotype. Pick **GFA tabix adapter** to open it without lanes
- **Add pangenome graph track** also reads `<prefix>.graph.json` for the coarse
  tier, the reference's PanSN sample and the walk file. Where it names a walk
  file, the track draws from that in place of the graph index opened. Without a
  `.graph.json` the track has no coarse tier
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
  cuts for until you pick others, and `samplesTsvLocation` a samples TSV by
  whose columns a tube map splits into panels and colours its tubes.
  `GfaWalksSyntenyAdapter` takes the same `walksUri` and also opens in synteny,
  dotplot and circular views, a lane per haplotype. A haplotype whose chromosome
  is in several contigs has them side by side on its lane, in a JBrowse later
  than 5.0.0-rc.2; an earlier one draws the contig that holds most of the window
- **The list of moved copies:** `movedCopies` names the
  [list](https://github.com/GMOD/gfa-to-tabix/blob/main/docs/moved-copies.md)
  made for the walk file, `<prefix>.<sample>.moved-copies.v1.bed.gz`. It lists
  the haplotypes that have near by, as sequence of their own, a stretch that the
  graph has them skip, and the label of a skip then counts them. A haplotype
  lane read against the reference is blank there and at the haplotype's own
  copy, and no such lane is drawn while the list can't be read
- **The events file, for wide windows:** `gfa-to-tabix events <walk file>` of
  6.9.0 or later writes it beside the walk file, and
  `"eventsLocation": { "uri": "<walksUri>.walks.gz.events.gz" }` on a
  `GfaTabixAdapter` names it. It has each haplotype's path without its changes
  under 1,000 bp, so the track draws haplotype threads over any width, up to a
  whole chromosome
  - A window over 5 Mb reads it, and so does a narrower one whose walks are over
    `walkByteBudget`. The first window of a chromosome reads that chromosome's
    paths, 1.5 MB for HPRC's chr1, and later ones read nothing
  - It says how many bp of small changes a haplotype has and not where, so the
    key says "Variants < 1.6 Mb hidden" and not how many, and node thickness
    counts the haplotypes drawn through a node
  - Tube maps, Bandage's drawing and a fold stated under 1,000 bp draw up to 5
    Mb, as a track with no such file does
  - A track that also names a `coarse` tier draws these paths in its place past
    the tier's zoom, over a window under 5 Mb too. The tier, which has no
    haplotypes, is drawn where the file has no paths, in the drawings named
    above, and where the paths of a window are too much to draw
- **Links drawn:** a walk file's graph draws the links the haplotypes shown
  walk. **Links drawn** in the track menu has two options:
  - **walked by the haplotypes shown** (`walked`, the default)
  - **taken by any haplotype between the nodes shown** (`between`), which adds
    the links the file's other haplotypes take between those nodes, such as a
    jump back to an earlier copy of a repeat or a skip none of the shown
    haplotypes takes
  - A config sets it on the track's display:
    `"displays": [{ "type": "LinearGraphDisplay", "displayId": "hprc_walks-LinearGraphDisplay", "data": { "links": "between" } }]`
  - Tube maps and haplotype lanes draw each haplotype as its own path, so the
    setting changes nothing in them
- **Graph index:**
  `{ "type": "GfaTabixAdapter", "uri": "https://example.com/hprc", "coarse": { "uri": "https://example.com/hprc.fold10000", "foldBelowBp": 10000 } }`
  reads `<uri>.graph.bed.gz` and its `.tbi`. Past `aboveBpPerPx` (default
  `foldBelowBp / 10`) the track uses the `coarse` tier (`gfa-to-tabix fold`)
- **Plain GFA (pggb, base-level Minigraph-Cactus):** `gfa-to-tabix build` after
  6.4.1 also writes its walk file, and its config draws from that up close and
  from the coarse tier zoomed out. The tier is folded under 10 kb in the
  anchored layout, or under 50 bp in the contig layout where the reference
  passes a segment twice, as in pggb's graphs, since the track then can't fold
  the walks it draws
- **Its index alone:** `build` 2.4.0 and later write it in the contig layout, so
  `uri` is `<prefix>` as for an rGFA. An index from an earlier `build` has the
  anchored layout at `<prefix>` and the contig layout at `<prefix>.contig`;
  point `uri` at `<prefix>.contig` and refold the tier with `--layout contig`.
  The anchored layout files a segment under every reference position its branch
  spans, which on pggb's collapsed repeats is megabases, so a force layout draws
  segments from across the chromosome in every window
- gfa-to-tabix writes a plain GFA's carriers as bits in each format 2 node row,
  so the track reads a fraction of format 1's text for a window
- **Format 1:** `"format": 1` reads `<uri>.segs.bed.gz`, `<uri>.links.bed.gz`
  and their `.tbi`, the pair gfa-to-tabix 5 and earlier could write; the
  `coarse` tier takes the same `format` unless it states its own
  - On a `GfaWalksSyntenyAdapter` the same slot also draws the haplotype lanes
    over any width. They come from it past 2,000 bp per pixel, about 3 Mb across
    a screen (`coarseBpPerPxThreshold`), and over a narrower window the walk
    file's budgets refuse. **Level of detail** in the track menu picks one or
    the other. Such a lane has the changes of 1,000 bp or more and no identity,
    and two lanes are joined only where both are on the reference: sequence that
    they share and it lacks is a gap in the ribbon
- **gbz-base:** `{ "type": "GbzBaseSyntenyAdapter", "uri": "….gbz.db" }`. An
  `hg38` or `hs1` track finds the GRCh38 or CHM13 reference sample, and
  `assemblyNameToPanSN` covers other names. A haplotype's lane draws on the
  assembly named `HG002.1` or aliased `HG002#1` with no map entry
- The track cuts the window plus a window each side, up to 5 Mb. Past the cut (5
  Mb, a walk file's `walkByteBudget` or a gbz-base `nodeLimit`) the track asks
  you to zoom in. For a wide window, name an events file beside a walk file, or
  add the graph's VCF as a variant track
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
