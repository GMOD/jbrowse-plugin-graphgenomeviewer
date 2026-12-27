# Haplotypes

Walks come from a walk file, a gbz-base database or a GFA's W or P lines
([data.md](data.md)).

A node draws thicker the more walks visit it, and each route through a bubble is
labelled with its haplotypes and length. **Link width › By walks** in Graph
settings does the same for links, deletions included, so the common route
through a bubble reads heavy and a private one thin, without lifting any walk.
It reads best in Ordered, where each alternate allele hangs on a long link; in a
force layout links are short connectors beside thick nodes, and a heavy one
widens little.

A walk file's graph draws the links the haplotypes shown walk. **Links drawn**
in the track menu adds the links any other haplotype in the file takes between
the nodes shown ([data.md](data.md#track-config)).

**Node width › By frequency** draws a node as wide as the share of haplotypes
through it, so the two settings together read as allele frequency.

Clicking a node opens its details, which list where each walk through it passes
it: the haplotype, the span on that haplotype's own contig, and the strand. A
walk that passes the node twice is listed twice. Past 500 passes the list stops,
and `visitCount` still counts them all. On a graph folded to threads, a node at
a site lists the haplotypes whose own sequence there the walk file states, with
no strand, and a node off any site lists none.

On a graph folded to threads, the hover over a node or skip the fold kept for a
variant names the variant, under the node's length or above the skip's "skips
..." line: "deletion 45.5 kb, 306 haplotypes", or "deletion 45.5 kb, 263 of 406
spanning haplotypes" where some haplotype shown has no walk across the site, as
one whose contig ends inside the view. A variant drawn as no node or skip of its
own, as a deletion that runs on past the view, is named on the nodes at its
ends: "breakpoint: skips 86 kb, 2 haplotypes".

A deletion counts the haplotypes that lack the sequence at that place. Others
can skip it and not lack it, and they are counted after it:

- "deletion 32.7 kb, 46 haplotypes; 109 more skip it and have as much of their
  own beside it" is C4 in the HPRC graph. The 109 have a second C4 copy, set
  down 12 kb before the place where they skip one
- "skips 413 kb, has 388 kb of it elsewhere, 1 haplotype" is a haplotype with
  that sequence on another stretch of its assembly
- "skips 32.7 kb, 155 haplotypes" says no more than that. The track reads some
  way past the view, and where that ends within the skip's own length of it, a
  copy set down beside it would not be seen. Zooming out settles it

In these labels, "as much of their own beside it" goes by length: the graph does
not say what that sequence is. A track can name a
[list of moved copies](data.md), made from the haplotypes' own contigs. It lists
who has near by what the graph has them skip, and a haplotype that skips 1 kb or
more and is not on it lacks the sequence. Where a copy stands that the list
gives, the label is "adds about 4.9 kb, 222 haplotypes" and not "insertion": at
least one of these haplotypes has it there instead of in the place it skips. The
others can have gained it.

Zoomed far out the track draws its `coarse` tier, for which no list is read. The
marks there say how many haplotypes "skip it" and call nothing a deletion.

## Lifting walks

The Highlight picker lifts walks out of the drawing, and the rest fades to grey.
Tube maps have no picker, since their tubes are the walks.

- On a track, the **highlight haplotypes** button over the key opens the track
  menu's Highlight list, and counts the walks lifted
- Past a dozen walks, it lists only lifted ones and **Choose haplotypes...**
  searches the rest
- A lifted walk's key row gives its length after its name, and its contig and
  range on hover; hovering a node swaps the length for the node's position on
  the walk. An exported SVG's key writes the range out
- A walk lifted alone shades light to dark along itself. Its key is a bar of
  that gradient with `contig:start-end (length)` under it
- Walks lifted together each take a flat colour and a lane, like a metro map.
  The reference is grey
- A walk that crosses the reference the other way runs the other way along it,
  so an inversion reads as red to yellow where the reference reads yellow to red
  (HG002's H2 haplotype at MAPT)

### Example: GSTM1

HG00133 lifted alone runs cyan to navy past the GSTM1 copy its deletion skips:

![HG00133's walk lifted at GSTM1 under the eight haplotypes' alignment rows](../img/force_gstm1_walk.png)

Lifting three haplotypes together shows three routes:

- HG01960 runs through GRCh38's GSTM1
- HG00133 skips it
- HG03041 loops round a copy the graph never merged with GRCh38's. HPRC's wfmash
  alignment runs HG03041 straight through, so the loop reflects how the graph
  was built. 84 of 463 haplotypes have it

A panel per haplotype draws each route alone. HG00133's thread arcs over the
18.4 kb it skips, and HG03041's loop is its own copy:

![HG01960, HG00133 and HG03041 lifted at GSTM1, a panel each](../img/force_gstm1_three_ways.png)

## Facets

With two or more lifted, **Haplotypes › Arrange** facets the pane.

- **A panel per haplotype** draws the layout once per walk on a shared scale,
  yellow at the walk's start and red at its end. A panel's title is its key, and
  clicking it lifts that walk alone
- **A row per sample** puts a haplotype in each column, like
  `facet_grid(sample ~ haplotype)`
- Panels share one view, so a pan, zoom or hover in one applies to all. As many
  go across as draw each panel largest; `columns` fixes the count
- Hovering a node gives its position on each walk's contig in the key. A graph
  that merges small differences into the reference no longer draws a walk's own
  lengths, so there the key gives no position, and a thread several haplotypes
  share gives no range, since no one range is true of all of them. A walk whose
  record gives no start (`*` in a GFA W line) gets no range or position either
- On a track, the key row under the panels ends with the layout switch and the
  **haplotypes** button, whose list turns the panels off again

Through KIV-2, HG00097 adds one loop to GRCh38's, HG01960 skips most of GRCh38's
for a big loop, and HG00133 adds two loops neither of them takes; each panel's
key gives its walk's length. Under the panels, a synteny view reads HG00133
against GRCh38 from the same walk files, the array opening out to HG00133's
longer one:

![The KIV-2 array side by side: GRCh38, HG00097, HG01960 and HG00133](../img/force_kiv2_facet.png)

A track config or a session states the highlighted walks and the facet:

```json
"walks": [
  { "name": "GRCh38#0#chr6" },
  {
    "name": "HG00133#1#CM090050.1",
    "encoding": { "color": { "scale": { "scheme": "purple" } } }
  }
],
"facet": { "field": "walk", "sort": ["HG00133#1#CM090050.1"], "columns": 2 }
```

`sort` lists the walks or samples whose panels come first.

## Colouring lifted walks

**Haplotypes › Color highlighted...** sets a field and a scheme per walk.

| Field                   | Meaning                                               |
| ----------------------- | ----------------------------------------------------- |
| Progress along the walk | light at the start, dark at the end                   |
| One colour for the walk | which walk the lane is                                |
| Reference position      | where the node sits on the reference, charcoal off it |

Schemes run light to dark in distinct hues: grey to black for the reference,
then cyan to navy, yellow to red, pink to plum and lime to forest. The first two
stay apart for red-green colour blindness. The rainbow ramp is for reference
position only.

A walk whose `encoding` states no field, scheme or `value` takes its haplotype's
`color` from the track's `samplesTsvLocation`: the row named `HG002#1`, else
`HG002`, else the row whose `assembly` column names the haplotype's assembly. A
`GfaWalksSyntenyAdapter` lane takes the same colour, so a thread and its lane
match. Only `#rgb` and `#rrggbb` count. A field, scheme or
`"color": { "value": "#2a9fd0" }` in the walk's `encoding` wins.

### Example: KIV-2 overlaid

With Progress along the walk on each lifted walk, the view shades each walk
light to dark along its own length in its own hue. Where a walk passes a node
more than once, the view draws a thread per pass:

- GRCh38 runs in along 30 kb of flank from either side to the array's loops
- HG00133 and HG00097 run one loop together, and HG00133 alone runs the loop to
  its right and a small one further left
- **Bubble spread › Compress lengths** in Graph settings keeps HG00133's extra
  copies from dwarfing the rest, so read lengths off the key

![GRCh38, HG00133 and HG00097 lifted together at KIV-2, each shaded along its own length](../img/force_kiv2_overlay.png)

The `walks` slot lifts each walk with its field, and `layout.spread` compresses
lengths:

```json
"walks": [
  {
    "name": "GRCh38#0#chr6",
    "encoding": { "color": { "field": "progress" } }
  },
  {
    "name": "HG00133#2#CM090065.1",
    "encoding": { "color": { "field": "progress" } }
  },
  {
    "name": "HG00097#1#JBIRDD010000043.1",
    "encoding": { "color": { "field": "progress" } }
  }
],
"layout": { "spread": "compress" }
```

A lifted walk is read in full where opening the region left it
[length only](#walk-rows), so its key states its whole length. ggbandage's
`kiv2_overlay` draws the same walks.

## Walk rows

Walk rows draw one bar per haplotype. Under the reference-position ramp:

- A stretch on the reference's path takes the hue of the reference stretch it
  runs through. A stretch off it is charcoal (blue and purple under other
  schemes)
- Charcoal is an alternative route through the graph, and may be sequence the
  reference has. In the HPRC amylase cut, HG00133#1 has three AMY1 copies, at
  GRCh38's length, yet 75 kb of its bar is purple. Count copies from the gene
  boxes instead
- The plugin boxes each bar's genes from the assembly named by its PanSN name
  (`HG00097#1`), reading that assembly's gene track over the bar's span on its
  own contig. A box is the haplotype's own annotation; the plugin lifts no
  GRCh38 gene across the graph. In the HPRC config every release 2 haplotype has
  one: HPRC's CAT annotation, or for HG002 RefSeq via JHU's Liftoff. CAT names
  each copy of a duplicated gene after the GRCh38 copy it projected, so
  HG00232#1's seven AMY1 copies read AMY1C five times.
  [Haplotype assemblies](genes.md#haplotype-assemblies) shows how to name the
  assembly
- A haplotype with no step on the reference across the whole window is a row
  reading "no step on the reference", from the departure record the walk file
  keeps for where its walk leaves the reference and rejoins it
- Where haplotypes carry long extra sequence, such as a repeat array, a region
  can be too large to read whole. The viewer reads as many haplotypes in full as
  it can and draws the rest of that sequence as hollow marks that show only its
  length: a hollow grey loop in a node layout, a hollow stretch of the strip
  under it, and a pale grey box in a tube map
  - The key calls the mark "length only: sequence not read yet" and counts the
    haplotypes that have one, such as "2 of 8 haplotypes". Where the hollow
    haplotypes were left out for different reasons it says "length only:
    sequence not read". Where everything was read, the key says nothing
  - **Load HG002#1 in full**, in the right-click menu of a hollow loop or of its
    strip row, reads that haplotype. A click on the loop opens its details,
    which have the same button. **Load all 2 in full** reads every haplotype
  - A haplotype loaded this way is read first in every region from then on. The
    key lists it under "Always read in full:", and its × takes it off the list
  - A haplotype can be left length only to make room for the others that were
    read in full: its mark says "not read, to make room for the others", and its
    Load reads it. That Load puts it first on the list, ahead of the haplotypes
    that took the room, where any other Load adds to the end. Under "every
    haplotype", a Load puts that haplotype on the list in place of "every
    haplotype"
  - A haplotype already on the list that the others left no room for is listed
    as "(no room beside the others)", and its menu and details say to read fewer
    haplotypes in full in place of Load
  - Where a haplotype on the list is too large to read in a region, its mark
    stays hollow, the rest of the drawing stays as it is, and the key says so
    with what to do: zoom in, which reads the narrower region, or show fewer
    haplotypes. A graph view of its own says to open a smaller region, since
    zooming it reads nothing again
  - A haplotype too large to read in a region says so in its menu and its
    details in place of Load, with the same advice under it, whether or not it
    is on the list
  - A haplotype is called too large only once a read has tried it. Until then it
    is offered a Load, and a Load that finds it too large leaves its mark hollow
    and says so with the advice
  - A name on the list that matches no haplotype in the region, such as a
    misspelt sample, is listed as "(no match here)", and the key says how to
    name a sample, a haplotype or a sequence
  - The viewer reads fewer haplotypes in full where reading more would put the
    drawing over **Graph settings… › Node limit**
  - `data.unabridged` in the [display's config](config.md) states what to read
    in full: `"auto"`, as many as fit; `"all"`; `"none"`; a list of samples,
    haplotypes or walks, read first and then as many others as fit; or
    `{ "only": [...] }` with such a list, read with no others. A walk that is
    highlighted, followed or compared is read in full for its drawing under any
    of these but `"all"`, which already reads it, and is never written to the
    config
- Right-click a bar to open its span in a linear view on that haplotype's
  assembly
- Node lengths are not labelled while walks are lifted
- **Ribbons between rows** joins each stretch of a bar to where the bar below
  walks the same nodes, lavender where it walks them backwards. A duplicated
  copy fans out to both copies below it, and an inversion crosses over
- **Letter shared blocks** boxes each stretch of nodes off the reference's path
  that two or more rows walk: A for the block with the most bp, then B and C in
  colour and the rest in grey. A row with A twice carries that copy twice
- **Order rows by shared sequence** stacks each row under the one it shares the
  most sequence with, so ribbons stay short and blocks line up. A grouping keeps
  this order within each section
- These three compare the nodes rows walk. Turning one on fetches the nodes of
  up to 64 rows that lack them; past that, those rows are left out, and the key
  and the help icon beside each of the three say how many

The **Repeat** picker tiles bars by a repeat annotation's unit and marks the
allele a genotyper called. With the curated VNTR track, the picker tiles each
KIV-2 bar by the 5,548 bp kringle, about 6 copies in GRCh38 and 27 in HG00133:

![KIV-2 walk rows under LPA and the curated KIV-2 annotation](../img/walk_rows_kiv2.png)

In a tandem array the copy hue is the aligner's pick among near-identical
copies: at KIV-2, 13 of 32 threaded copies take the hue of a reference copy of
the other repeat type. To colour by the true unit, load
[jbrowse-plugin-tandem-repeat](https://github.com/GMOD/jbrowse-plugin-tandem-repeat)
and right-click a VCF 4.5 `<CNV:TR>` record.

## Haplotype lanes

A `GfaWalksSyntenyAdapter` track's lanes display stacks a lane per haplotype
under the reference, each in the haplotype's own coordinates.

- A haplotype with no step on the reference across the whole window gets a row
  at the foot of the stack, headed with the stretch's length ("no step on the
  reference across 150 kb"). JBrowse draws the row without coordinates or
  ribbons, below every haplotype that carries the window's sequence
- If the walk file marks a gap in the haplotype's assembly over the whole
  window, the row says "gap in the assembly (100 N)" instead. In a window with
  both sides of a gap, JBrowse draws each side under its own reference and
  leaves the lane blank between them, because the haplotype's sequence there is
  unknown
- The walk file's departure record gives the row: the reference between where
  the walk leaves and rejoins, and where its own sequence between them starts on
  its contig
- A haplotype that walks the window on another contig draws that contig instead
- Where a lane's haplotype is too large to read in full, the stretch that was
  not read draws as an insertion of its length, and a click on the lane's ribbon
  says so under Description, such as "HG00133#1: 106 kb not read", and states no
  identity. A narrower window may read it
