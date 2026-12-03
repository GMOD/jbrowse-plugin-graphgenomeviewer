# Tube maps

A tube map draws every path as a coloured tube through boxed nodes, like a metro
map. `@jbrowse/tubemap-core` lays out sequenceTubeMap's tubes from the P and W
lines, reference first. A reverse-strand walk runs through its boxes right to
left, with arrows pointing back along it, keyed "walk runs backwards along the
node". **Layout → Arrows where a walk runs backwards** turns them off, which a
spec states as `"tubes": { "arrows": { "show": false } }`.

Pick **Tube map** or **Tube map on reference** from the layout menu
([layouts.md](layouts.md)).

## Axes

- **Own axis:** columns follow node order. A box is as wide as the log of its
  length (2 bp is 8 px, 100 bp 56, 1 kb 84, 22 kb 121), and the legend says no
  box is to scale. A cut too long for 5 px tubes opens at its left end, so pan
  along it or zoom out
- **Reference axis:** each column sits at its bp, so boxes are to scale, with up
  to 24 px per column boundary for curves. A box off the reference draws a few
  px wide, with its length beside it when 1 kb or more
- In a linear view's track, tubes squeeze to the track's height, so drag it
  taller for wider tubes. On the own axis, a band joins each reference node's bp
  on the ruler to its box. Hovering a band picks out the node
- In a graph genome view, the session's genes draw in up to four rows above the
  tubes. In a linear view, the gene track shows them

MICB's exons 2–4 open as a graph genome view under the linear view they came
from. Hovering a variant's box bands its bp in the linear view, where the
callset's rows carry the same allele:

![MICB's exons 2–4 as a graph genome view under the callset's rows, a variant's box hovered and its bp banded across both](../img/tube_map_micb.png)

Eight HPRC haplotypes over MICB's exons 2–4 draw on the reference axis under the
RefSeq genes, with HPRC's multiple alignment between:

![MICB's exons 2–4 as a tube map on the reference axis](../img/tube_map_micb_ref.png)

On the own axis, the MICB cut draws as:

![MICB's exons 2–4 as a tube map track on its own axis](../img/tube_map_micb_track.png)

Hovering a genotype cell of a callset or MAF row lifts that haplotype's walk
(MAF needs a JBrowse release after 5.0.0-beta.10):

![HG00133's genotype cell hovered: its tube keeps its colour and the other walks go grey](../img/tube_map_micb_row_hover.png)

## Box colour

- A tube map's boxes are clear under Auto, because the tubes' hues tell paths
  apart
- Pick a scheme under **Color** and each box takes the colour the other layouts
  give its node. Under **Reference position** that is its hue on the ramp the
  linear view's segments share, charcoal off the reference, and the tubes turn
  grey
- A walk file keeps a long detour in a short form without its nodes. A tube map
  showing up to 64 haplotypes fetches those nodes; past that, such a detour is a
  dashed, untinted box captioned "nodes not shown", and the key says why

## Fold variants

**Fold variants** folds every variant under a size into the reference, as in
svSTM
([van den Brandt et al., EuroVis 2025](https://doi.org/10.2312/evs.20251091)).
Each walk marks its allele as a tick on its tube. MICB's 22 kb cut goes from 475
columns to 34 under 3 bp, and to one box under 50 bp. It is off by default, and
off while reads are shown. A config states it as a `transform` fold with a
`threshold` in bp, then the `merge` a tube map states for itself,
`"transform": [{ "type": "fold", "threshold": 1000 }, { "type": "merge" }]`. A
spec that states no `transform` under a tube map layout draws `merge` alone in
GGV, and a spec for BandageJS or bandage-figure states it too.

## Panels

**Layout → Panels** (or `"facet": { "field": "sample" }`, `"walk"` or a sample
table column) splits the map into small multiples, each with the reference and
one group's walks.

- **Per sample:** both haplotypes in one panel, so a genotype reads as two
  tubes, one or none through a box
- **Per haplotype:** one walk against the reference
- **By a column** of `samplesTsvLocation`, such as `superpopulation`
- On the reference axis the panels share x, and one ruler serves them all
- The reference is charcoal and haplotypes alternate two blues. Past 16 walks
  the map draws unsplit the same way
- Hovering a box lights it in every panel and bands its span in the linear view.
  Each title then counts its haplotypes through the box
- Reads are not drawn while split

An 85 kb deletion removes CFHR3 and CFHR1 on 139 of HPRC's 464 haplotypes. Here
eight samples get a panel each, under the callset's rows of their haplotypes.
The four panels that skip the genes are the four samples whose rows carry the
deletion:

![CFHR3 and CFHR1 as a tube map track split by sample, eight panels under the RefSeq genes and the callset's rows, the deletion a solid block in four samples' rows](../img/tube_map_cfhr_samples.png)

Hovering the reference's CFHR3–CFHR1 box in HG01960's panel counts 2 of 2
haplotypes through it for the carriers and 0 of 2 for the rest:

![The CFHR3–CFHR1 box hovered in HG01960's panel](../img/tube_map_cfhr_samples_hover.png)

Split by `superpopulation`, the map draws a panel per group of six samples.
Hovering CFHR1's box in AFR counts 5 of 12 haplotypes through it there, against
12 of 12 in EAS. The callset rows above run in the panels' order, twelve to a
group:

![CFHR3 and CFHR1 split by superpopulation under the callset's rows, a panel each for AFR, AMR, EAS, EUR and SAS, each title counting its haplotypes through the hovered box](../img/tube_map_cfhr_populations_hover.png)

## Routes and tube colour

**Layout → Routes** (or `"tubes"`, whose `"stat": "route"` draws a tube per
route and `"sort": "route"` groups tubes by route):

- **A tube per haplotype** draws each walk
- **Grouped by route** orders tubes so identical routes stack
- **A tube per route** draws one tube as wide as the walks taking the route,
  labelled `×n`. Hovering lists the walks

**Layout → Tube color** (or
`"tubes": { "encoding": { "color": { "field": "superpopulation" } } }`) paints
tubes by a sample table column, with the reference charcoal and a key per value.

The map draws thirty HPRC samples over C4A and C4B as a tube per route coloured
by superpopulation. The main route, five strands wide, skips the 6.4 kb HERV-K
in C4B, and thin tubes skip or add a whole 33 kb module. The callset's sixty
rows above show the same alleles: the HERV-K deletion a block in most rows, a
missing module a line across C4A to C4B:

![C4A and C4B as a tube per route coloured by superpopulation, under the callset's rows of the same sixty haplotypes](../img/tube_map_c4_routes_by_population.png)

Hovering a tube lists its haplotypes:

![C4 as a tube per route, the route skipping GRCh38's second module hovered](../img/tube_map_c4_bundled_hover.png)

Grouped by route, the thirty C4 samples keep a tube per haplotype, identical
routes stack, and superpopulation sets the colour:

![C4 with a tube per haplotype, identical routes stacked and coloured by superpopulation](../img/tube_map_c4_grouped_by_population.png)

## Reads

A gbz-base track draws GAF reads under the haplotypes in both tube map layouts.
[data.md](data.md#reads) sets up the reads file.

- The track draws up to 5000 reads a cut. Forward reads are red and reverse
  blue, as JBrowse's alignments track colours strands. Haplotype tubes turn grey
  beside reads
- The cs tag's edits draw on the reads: substituted bases, `*` for an insertion,
  grey for a deletion

The track draws reads under sequenceTubeMap's cactus test graph, with mismatches
lettered. A haplotype index
(`gbz-haplotype-index --from-db cactus.gbz.db cactus.haplotype-index.db`) names
the non-reference paths:

![GAF reads under the haplotypes of a tube map track](../img/tube_map_reads.png)
