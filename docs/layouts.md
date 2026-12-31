# Layouts, bubbles and genes

| Layout                | x axis                                       | Needs                        |
| --------------------- | -------------------------------------------- | ---------------------------- |
| Force-directed        | graph shape, seeded along the reference      | any graph                    |
| Ordered               | reference order, so a bubble reads as a lens | rGFA or reference path       |
| Anchored              | reference bp, a row per stable rank          | rGFA or reference path       |
| Sample rows           | reference bp, a row per assembly             | W or P lines                 |
| Walk rows             | each walk's own bp, a bar per haplotype      | W or P lines                 |
| Tube map              | node order, widths log-scaled                | W or P lines                 |
| Tube map on reference | reference bp                                 | W or P lines and a reference |

- **Force-directed** holds the reference level and keeps each allele on its side
  of it across a zoom, in a graph track and in a graph view (the stress engine).
  A graph view uses Bandage's OGDF FMMM engine instead for a graph with no
  reference, and for one whose reference passes a segment twice, as a syng
  graph's does. FMMM lays out unbranching runs, so a 15,000-node cut draws in a
  few seconds. The Layout menu and the settings dialog switch engines
- In a linear view's track, a force-directed drawing is cut on a fixed grid and
  held while the view stays inside its cut, so a pan lays nothing out again
  until the view crosses to the next cut. The track keeps its last four cuts, so
  a pan back draws one again without a fetch. Where a cut is over the node limit
  the window is cut alone. In a flipped view the drawing is mirrored, so it
  reads the way the ruler does
  - With **Reference straight** (the `stress` engine), the track's default, each
    base of the reference is drawn under its place on the ruler, so a skip
    starts and ends under the bp it skips from and to, and a gene on the graph
    is under the same gene in the gene track. Only height is fitted to the
    track: a tall loop or skip is flattened, and one that reaches past the view
    runs off its edge. **Settled freely** (the `fmmm` engine) bends the
    reference, so its drawing doesn't line up with the ruler
  - **Track sizing** in the track menu sets how the drawing meets the track:
    - **Fit graph around the view to track** (the default) draws the reference
      in view, and every variant and link whose place on the reference touches
      the view, whole and as large as the track allows: a loop with both its
      ends, a link that skips reference the view shows. The graph on either side
      of the view is framed too, more of it the nearer it lies, so part of the
      drawing is reference outside the view, and the scale changes smoothly as
      you pan rather than jumping when a variant comes into view. With stress it
      is the height that is fitted so, and only the view's own bp are drawn in
      it
    - **Fit whole loaded graph to track height** draws the whole cut at one
      scale, and a pan slides the drawing with the ruler
    - **Fit graph, track grows to hold it** fits the whole cut as well and makes
      the track taller to hold it
    - **Reference fills track, rest clipped** scales the reference in view to
      the track's height. With stress it flattens nothing, and what is too tall
      runs past the track's top or bottom
    - Facet panels and a view of several regions always fit the whole loaded
      graph. A graph is drawn for one region, the widest, which the key names
    - A session saved before framing around the view became the default, or
      opened from a link that names no sizing, opens framed around the view
    - Panning past the loaded graph's end keeps the frame of its last view width
      until the next stretch loads; a jump wholly past it slides the old drawing
      away with the ruler at the whole stretch's scale
    - The key is a strip at the track's bottom right, its groups side by side,
      and the drawing has the track's whole width above it. A drawing that needs
      all the track's height is drawn smaller to clear it
    - The **key** button at the top right hides the key and shows it again. With
      the key hidden, the track's top right holds only the **haplotypes** button
      and **key**; the layout switch (**Settled freely**, **Reference
      straight**, **Tube map** and **more**) is the key's first row and comes
      back with it. The Layout menu switches layouts either way
    - `legend.placement: column` gives the key a column of its own at the right
      instead, set apart by a thin rule, and the drawing the width beside it. A
      drawing on the linear view's own bp (stress, Anchored, Sample rows and
      Tube map on reference) keeps the strip
    - A tube map that fills the track squeezes by up to a third to keep clear of
      its key
  - A pinch that starts on a node zooms the drawing itself. The drawing then
    stops following the view until the next cut lands
  - A dragged node keeps its place while its cut is one of the four kept. Once
    the track drops that cut, a pan back lays it out afresh and the node returns
    to where the layout puts it
- **Walk rows** make a repeat expansion read as bar length. See
  [haplotypes.md](haplotypes.md#walk-rows)
- **Tube maps** follow
  [sequenceTubeMap](https://github.com/vgteam/sequenceTubeMap). See
  [Tube maps](#tube-maps)
- **Show › Show node lengths** (off by default) writes each node's length on it
  where the node is long enough to hold it. A hollow loop, which stands for a
  stretch of one haplotype [drawn as its length only](haplotypes.md#walk-rows),
  states its length either way. Hollow loops on one spot share one length, the
  longest, whether or not their loops could hold it, two lengths that read the
  same stand at least a line apart, and the key counts the rest as unlabelled,
  as it counts a length with no room on the pane
- The key lists what the pane shows, the drawing under the key included, and
  nothing else: an exon, a node thickness or a mark that lies on the cut past
  the window is not keyed. A pan or zoom never moves the pane's height; a key
  that lists more than it had room for when the drawing was laid out scrolls
- **Show › Show links that skip reference** (on by default) draws each link that
  skips reference sequence, with no words, as an arch of round dots over what it
  skips, where every other link is a line. In a graph with walks the dots are
  link grey; without walks they are near-black. Where the span it jumps on
  screen is short it arches low between its ends, and where too short to arch it
  is a plain line. The key's row is the skip's arch alone in the ink it is drawn
  in, "skips part of GRCh38 chr6". A highlighted haplotype's own lane is solid
  along a skip. A skip's hover says "skips 1,839 bp of GRCh38 chr5". A link has
  an arrowhead only where it goes back along the reference, as in a tandem
  duplication, or turns strand, as at an inversion, keyed "link goes back or
  turns strand". Every other link leaves the reference and rejoins it further
  along. In a graph with no reference each link with room has one, keyed "link
  direction"; `links.arrows.every` draws those with a reference too, and
  `links.arrows.show: false` draws none. While a walk is lifted, links draw no
  arrowheads
- **Show › Show small sites** (off by default) draws every node at any zoom.
  Off, a site too small to see at the current zoom, a stretch off the reference
  or a skip only a few pixels long, is left out: the reference runs straight
  through it, and zooming in draws each site again. With **Reference straight**
  so is one inside an insertion, which is drawn as the way most haplotypes take
  through it. Either way, in a graph with walks, a skip too short on screen to
  arch is drawn as its plain line
- **Show › Show a tip where sequence continues outside the region** (on by
  default, `ends.show`): a line whose sequence continues outside the region ends
  in a small arrow tip in its own colour, keyed as the tip leaving a node,
  "continues outside the region". The tip is drawn only where the loaded data
  shows the sequence goes on, such as a haplotype that rejoins the reference
  past the region's edge; other line ends just stop. Turn it off to draw no tips

## Reference strip

In a linear view's track, a force-directed or ordered drawing has no bp axis. A
strip along the top draws each reference segment at its bp, in its node's
colour.

- Touching segments alternate between two tiers while 12 px or more wide on
  average. A base-level cut draws as one band
- Hovering a node boxes its reference span on the strip and outlines the node in
  the same ink; hovering a bubble name boxes the bubble's span. An allele's span
  runs between its flanks, and a branch that continues past the window runs out
  to where it rejoins. A node with one flank in the window, whose span the data
  does not give, gets no box. Where the pane cuts the span, the box is open on
  that side; a span wholly past an edge boxes that edge's triangle
- While haplotypes are lifted, the strip gives each walk a row, pale where the
  walk skips a segment
- A triangle at either end marks where the graph draws reference past that edge
- A highlight band in the linear view marks the nodes it covers in the band's
  colour, with the band's label; overlapping bands make one mark
- **Show › Show reference strip** turns it off

Hovering HG02391's 68 kb segment boxes its span on the strip, and the linear
view bands the same bp across the curated KIV-2 array:

![KIV-2's 68 kb allele hovered: the strip boxes the span between its flanks, and the linear view bands it over the KIV-2 annotation](../img/force_kiv2_hover.png)

A linear view of a haplotype's own assembly, such as a synteny row or one opened
from the node menu, bands where that haplotype carries the hovered node on its
own contig. Each walk through the node gives one band, so a node a haplotype
walks twice bands twice.

## Bubbles

A bubble is a place where paths split and rejoin, such as a SNP, an indel or a
repeat array. The node layouts can mark each one.

- **Sources:** `<prefix>.bubbles.bed.gz` beside an rGFA index holds
  `gfatools bubble` records, and `gfa-to-tabix bubbles` writes the same file
  from a plain GFA's snarl VCF. A GBZ cut, a pggb file or an open bubble gets
  bubbles derived from the ordered layout
- **Show › Show bubble halos** (off by default) draws each structural variant as
  a halo along its nodes, all in one colour, labelled by its route lengths and
  route count, never by an event against the reference
- A variant under 50 bp is a tick above its nodes, named on hover
- Clicking a label opens the bubble in place: its nodes get the full colour ramp
  and the rest greys. Bubbles inside get labels, so a superbubble opens level by
  level. Click the label or the legend's **close** to shut it
- A linear view's bubbles track and a `vg deconstruct` VCF (IDs like
  `>1234>1240`) name whole bubbles: hovering a record rings its bubble in the
  graph, halos on or off, and clicking the record opens it

The HPRC bubbles track draws the same records at their bp. The 3,018–174,966 bp
record, 29 segments and up to 129 paths, is the KIV-2 halo:

![KIV-2 with its bubbles marked, under the HPRC bubbles track](../img/force_kiv2_bubbles.png)

Opened, the KIV-2 array takes the whole ramp:

![The KIV-2 array open in the track](../img/force_kiv2_open.png)

## Genes

The view draws each of the session's exons as a goldenrod outline, or in the
gene track's own colours ([Gene colours](genes.md#gene-colours)), around the
stretch of node it sits on, and pins the gene's name under its midpoint.
[Genes on the graph](genes.md) covers where the genes come from: how to add a
gene track, which track the plugin reads, and how to choose another under
**Graph settings... → Gene track**. **Show → Show genes on the backbone** turns
the marks off and on.

- The view draws exons on the backbone's nodes and on a coarse tier's bubble
  nodes
- A node off the reference on an rGFA graph gets its own haplotype's genes when
  the session loads that haplotype as an assembly with a gene track (a CAT
  track, say). The name reads `LPA · HG02391#1`. The first 40 such contigs in
  the cut are read
- A name never covers a node its gene is not on, so it moves a row or is left
  off
- A gene's label is its name; for a gene partly in the cut, its hover gives how
  much of it the cut holds, each amount in its own unit: `35 of 132.8 kb`,
  `8.2 kb of 1.4 Mb`
- A gene whose midpoint is off the pane or under the key is named at the nearest
  point of it the pane shows. A gene the pane shows none of is not named
- Where the reference walks a collapsed repeat's copies over one loop of nodes,
  the loop is named for the copy the reference passes first. The other copies
  keep their exons and their hover, with no name
- In a graph genome view, a tube map draws genes in rows above the tubes. In a
  linear view the gene track shows them ([layouts.md](#axes))
- Where the linear view shows genes as a lane, the graph names only what the
  lane draws
- Records spanning a whole sequence (RefSeq's `region`) and records with no
  `gene_name`, `Name`, `gene` or `gene_id` get no name

In MHC class II, HLA-DRB5, HLA-DRB6 and HLA-DRB1 sit over their exons. Hovering
HG01071's 46.9 kb allele bands the stretch of GRCh38 it replaces between
HLA-DRB5 and HLA-DRB6, and the alignment rows above show which haplotypes differ
from GRCh38 along it:

![MHC class II under its genes, HG01071's 46.9 kb allele hovered](../img/force_mhc.png)

### Which assembly

A backbone names a sample by PanSN (`GRCh38#0#chr6`), not an assembly. The view
draws genes on a backbone only for the assembly it read them for.

- A walk names the cut's assembly when its sample or haplotype is the assembly's
  name, a session alias, a prefix that `assemblyNameToPanSN` maps, or a
  reference's well-known sample (hg38 is GRCh38, hs1 is CHM13)
- A path graph draws x along the first walk, which for gbz-base is the adapter's
  `referenceSample`, the database's only reference sample, or vg's `_gbwt_ref`.
  The track config puts that walk on the cut's assembly, whatever its name
- After "Draw x along" picks another walk, genes stay only where that walk names
  their assembly
- A sample-level name (`HG002`) names no haplotype of a diploid, and a bare
  (`chr6`) or generic name names none

## Export

- **Export SVG** in the graph genome view saves the drawing, keys and panels
- In a linear view, the view's **Export SVG** draws the track as shown

## Tube maps

A tube map draws every path as a coloured tube through boxed nodes, like a metro
map. `@jbrowse/tubemap-core` lays out sequenceTubeMap's tubes from the P and W
lines, reference first. A reverse-strand walk runs through its boxes right to
left, with arrows pointing back along it, keyed "walk runs backwards along the
node". **Layout → Arrows where a walk runs backwards** turns them off, which a
spec states as `"tubes": { "arrows": { "show": false } }`.

Pick **Tube map** or **Tube map on reference** from the layout menu. Under a
linear view's other tracks, Tube map on reference is the layout that shows an
off-reference allele's length: it boxes the allele with its bp, where Anchored
draws it as a line from where its walk leaves the reference to where it returns.

### Axes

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

Hovering a genotype cell of a callset or MAF row lifts that haplotype's walk:

![HG00133's genotype cell hovered: its tube keeps its colour and the other walks go grey](../img/tube_map_micb_row_hover.png)

### Box colour

- A tube map's boxes are clear under Auto, because the tubes' hues tell paths
  apart
- Pick a scheme under **Color** and each box takes the colour the other layouts
  give its node. Under **Reference position** that is its hue on the ramp the
  linear view's segments share, charcoal off the reference, and the tubes turn
  grey
- Where a region is too large to read every haplotype in full, a stretch of a
  haplotype that was not read is a pale grey box with a solid rim, captioned
  with its length and "length only", and
  [its haplotype can be loaded in full](haplotypes.md#walk-rows)

### Fold variants

**Fold variants** folds every variant under a size into the reference, as in
svSTM
([van den Brandt et al., EuroVis 2025](https://doi.org/10.2312/evs.20251091)).
Each walk marks its allele as a tick on its tube. MICB's 22 kb cut goes from 475
columns to 34 under 3 bp, and to one box under 50 bp.

- **Auto**, the default, folds nothing where every column gets 16 px, so a 2 kb
  window keeps its SNPs, else under the smallest of 3, 10, 50 and 1000 bp whose
  columns do. The key names the bp.
- **None** draws every variant. No fold is made while reads are shown.
- A config states it as a `transform` fold, then the `merge` a tube map states
  for itself,
  `"transform": [{ "type": "fold", "threshold": 1000 }, { "type": "merge" }]`.
  `"transform": [{ "type": "merge" }]` folds none.

### Panels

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

The deletion of CFHR3 and CFHR1 ([Hughes 2006](https://doi.org/10.1038/ng1890))
is an 85 kb skip in the graph, taken by 139 of HPRC's 464 haplotypes. Here eight
samples get a panel each, under the callset's rows of their haplotypes. The four
panels that skip the genes are the four samples whose rows carry the deletion:

![CFHR3 and CFHR1 as a tube map track split by sample, eight panels under the RefSeq genes and the callset's rows, the deletion a solid block in four samples' rows](../img/tube_map_cfhr_samples.png)

Hovering the reference's CFHR3–CFHR1 box in HG01960's panel counts 2 of 2
haplotypes through it for the carriers and 0 of 2 for the rest:

![The CFHR3–CFHR1 box hovered in HG01960's panel](../img/tube_map_cfhr_samples_hover.png)

Split by `superpopulation`, the map draws a panel per group of six samples.
Hovering CFHR1's box in AFR counts 5 of 12 haplotypes through it there, against
12 of 12 in EAS. The callset rows above run in the panels' order, twelve to a
group:

![CFHR3 and CFHR1 split by superpopulation under the callset's rows, a panel each for AFR, AMR, EAS, EUR and SAS, each title counting its haplotypes through the hovered box](../img/tube_map_cfhr_populations_hover.png)

### Routes and tube colour

**Layout → Routes** (or `"tubes"`, whose `"stat": "route"` draws a tube per
route and `"sort": "route"` groups tubes by route):

- **A tube per haplotype** draws each walk
- **Grouped by route** orders tubes so identical routes stack
- **A tube per route** draws one tube as wide as the walks taking the route,
  labelled `×n`. Hovering lists the walks

**Layout → Tube color** (or
`"tubes": { "encoding": { "color": { "field": "superpopulation" } } }`) paints
tubes by a sample table column, with the reference charcoal and a key per value.
A `scale` beside the `field` sets the order and the hues: `domain` lists the
values the key shows first, `range` the colour of each, and `unknown` the colour
of every value `domain` leaves out. Without `unknown`, those values take the
`range` colours past `domain`, then the default hues.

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

### Reads

A gbz-base or GFA tabix track, or a GFA opened whole, draws GAF reads under the
haplotypes in both tube map layouts. [data.md](data.md#reads) sets up the reads
file.

- Reads are fetched only in a tube map, so naming them changes nothing in
  another layout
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
