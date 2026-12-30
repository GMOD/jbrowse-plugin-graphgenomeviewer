---
name: graph-track
description: How LinearGraphDisplay draws the graph inside a linear genome view: the pane, its host, and what shipped.
---

# The graph as a track

`LinearGraphDisplay` draws the graph inside a linear genome view. It composes
`BaseDisplay`, `TrackHeightMixin` and `GraphPaneMixin`, the same mixin the
standalone `GraphGenomeView` composes, so every layout, colour, overlay and menu
the view has, the track has. The pane draws a graph and cuts a region it is
handed (`cutSubgraph`); the display decides which region to cut and when. This
records what shipped and why.

## The pane finds its host from the tree

A pane inside a display reads the linear view above it as `host`, through
`getContainingView`, and its source track through `getContainingTrack`. A pane
that is a view of its own has no host and reads its own `width`. Nothing is
written by a launch and nothing pairs two views: the relation is where the pane
sits. `connectedViewId` stays for the node menu's "Open in …" targets and the
hover sync between a standalone view and a linear view.

## Two clocks, both the host's

On a layout whose x is reference bp (`referenceAxis`), showing the host's window
is a transform: `scale = 1 / bpPerPx`, and a translate that puts the cut's
refName at the same screen x (`hostFrame`). The frame clock applies it on every
frame of the host and fetches nothing; the pane's `viewportOwner` is `host`, and
a drag or a wheel on the canvas is the host's, as on any track.

A cut cannot be extrapolated past its edge, so the display's settle clock, woken
by the host's debounced `coarseDynamicBlocks`, re-cuts once the window leaves
`cutRegion`: the window plus a window-width each side on a layout the host
places (`hostCut`), narrowed to fit under `data.limits.bp`. Force, ordered and
walk rows are cut to the window alone (`cutMargins`): the first two draw a
picture of it, and walk rows' bars are lengths through it. Switching between the
two kinds re-cuts at once.

Past the cap the display's phase is `tooLarge`, and core's banner offers Force
load, which raises `data.limits.bp` to the window and cuts it. A canceled cut is
made again by the next viewport change, as on the other linear-view tracks.

A layout whose x is not reference bp — force-directed and ordered — draws in its
own coordinates inside the track, the way a variant matrix does: the pane owns
its viewport (`fit`, then `user`), the wheel zooms, the Layout menu's Zoom to
fit refits, and a drag or a wheel on the canvas stays inside the track. The
settle clock still re-cuts it as the view moves, and an open bubble stays open
while the re-cut still holds its segments. Until the re-cut lands, a stretch
clock moves the drawing with the host as a map of screen x, the way a linear
track stretches its blocks: `x' = k (x + offsetPx) - offsetPx'`, with `k` the
ratio of the two bpPerPx and y zoomed about the drawing's middle. The stretched
drawing is the `user`'s, so the fit cannot undo it, and the re-cut fits and
morphs from it.

Such a drawing gets a reference strip (`strip`;
`bandage-core/src/referenceStrip.ts`, `ReferenceStripOverlay`): each backbone
node at its bp in the host's frame, painted the colour `getNodeColor` gives its
node, so the strip and the graph cannot disagree about a hue. `fitPadTop` leaves
the strip's zone clear, the label layout reserves it, and the legends start
under it. The lit node's `nodeReferenceSpan` is boxed on the strip with a leader
to its node, and a hovered bubble name lights the bubble's span the same way
(`hoveredSpan`). A tube map has its own bands and walk rows' bars are lengths,
so neither gets a strip.

A force drawing that follows the window (`followsWindow`) is cut from a snapped
region wider than the view (`snappedCut`, 786 kb for a 400 kb view), since the
layout needs the margin. By default (`extent: 'fetched'`) the whole cut is
drawn, labelled and pinned, and the position ramp and its key run over the cut,
so a pan only slides the drawing. With `extent: 'view'` what is drawn and
labelled is the view's span, the window last settled on (`viewWindow`): nodes
off the reference that branch only outside it are left out of the batch
(`outsideView`), a reference segment's length is written only where all of it is
in view, genes pin only where they meet it, and the position ramp and its key
run over it. The reference itself is drawn whole, so a link from inside the view
still reaches the pane edge. That suits a still picture; during a pan the
drawing drops, adds and recolours nodes in steps as the window settles.

Under the stress engine, the track's default, the layout is put on the ruler as
it lands (`pane/onRuler.ts`, ADR-049): the reference at its bp, what hangs off
it carried with its feet, and only height fitted to the track (`ruledFrame`). x
then comes from the host's live blocks on every frame (`rulerFrame`), so no
reference outside the view is drawn in it, and a loop on it there can only lean
in over the edge. FMMM draws no line for a ruler to match, and is framed as
below.

A track's key is a strip at the pane's bottom right (`TRACK_KEY_PLACEMENT`
`corner`, `keyAtFoot`), and the drawing has the pane's whole width, so a force
drawing's window spans it edge to edge as the ruler does (`followPads`). The key
is laid in as many columns as the width holds, so as to be as flat as it can
(`keyRuns`). What each drawing gives up for it:

- A force drawing is framed, and laid out, over a band along the pane's foot
  (`keyBandPx`), a five-line key's or that of the whole drawing's key, in view
  or not, measured unseen (`fullKeyFrame`): at the key's own height, a row that
  came and went over a pan put a reopened LPA session 6.5 px off where it was
  saved. Two lines keyed only for what lies past the view are left out of it, so
  a pan that brings them in lays the key 8 px into the band's gap. The layout's
  band is a constant (`layoutBandPx`), since the key can mount after the cut
  lands. The drawing keeps `MIN_DRAWING_PX` over the band, and a track asked for
  less than the two is that tall
- A tube map squeezes by a third at most (`keySqueezePx`): 12% at C4 with 60
  haplotypes in 460 px
- Anchored and Sample rows stand at the top (`hostTranslateY`), whatever the key

Height is what a tall force drawing lacks, so at the 520 px a track had by
default to 14.5.3 one that filled it was 0.82 of its scale beside a column, at
LPA, chr7:102.45 Mb and chr15:23.21 Mb, and LPA lost the lengths of its 22.2 and
5.5 kb deletions. At 560 px it still did. The default is 600 px, where all three
are as large as they were and LPA has every length it had.

`legend.placement: column` gives the key a column at the right edge instead,
which was the default to 14.5.2, and the window's bp fit beside it: the drawing
runs at (pane − key column) / pane of the ruler's scale, about 0.88 on a 1850 px
pane and 0.76 on a 930 px one. A drawing on the ruler's bp (`hostPlacesX`, or
one the stress engine laid out) reads it as `corner`. The column is as wide as
the key's rows, 228 px at least (`KEY_MIN_WIDTH_PX`). With `overlay` the key
lies at the top right, and where the track is tall enough the drawing sits in
the room under it (`keyBandTop`).

The key's switch (`KeySwitch`), at the top right, writes `legend.show`. Under
FMMM the drawing's x is the layout's, not bp, so even at the window's scale it
lines up with the ruler only as well as the layout keeps the reference straight
and even (`windowScale` fits the widest view-width stretch of the cut): within
about 55 px of 1860 on the paper's HPRC figures.

The host's hover reaches the pane through `session.hovered`, and a pointer over
the pane is the host's too. There the host reads its x as bp, which a force or
ordered drawing's x is not, so while `pointerInPane` holds the pane's own hit
test is its only hover source. By default the host's hover only lifts the walks
a hovered row names; the node at its bp lights only with `hover: 'everything'`,
since every track's pointer crosses some node's bp. That setting also gates edge
hover, as ribbons fill the space between nodes.

## Status

- The display reports `displayPhase` through core's `computeDisplayPhase` and
  mounts display-kit's `DisplayChrome` with `createGraphRenderer` as its
  factory, so an error, the loading scrim and the too-large banner sit inside
  the track's box, and the app's readiness waits for the first graph.
- The chrome owns the rendering backend and hands `GraphCanvas` its canvas. The
  standalone graph view has no chrome, so there `GraphCanvas` calls
  `useRenderingBackend` itself and shows a backend failure with its retry.
- `painted` waits for the settled geometry (`paintSuperseded` is
  `!geometryPainted`), so the phase is `loading` until a graph is drawn. Like
  core's displays, it skips that wait for a minimized track, an empty viewport
  or an unmounted view body.
- A backend failure puts the display in the `renderError` phase, and the chrome
  draws that phase's banner and retry in place of the track.

## Level of detail: the fold

Every cut is folded before layout at `FOLD_PX` (10) of the linear view's pixels:
bandage-core's `foldVariants` keeps the backbone, every allele whose length or
replaced reference reaches that many bp, and the shortest way from each one's
ends back to the backbone, so the drawing gains detail as the view zooms in and
nothing big is ever cut loose. The drawing is then clipped to the region it was
cut for (`clipToWindow`), and the legend says what was folded. A graph with
walks folds through bandage-core's `foldThreads` (`threadFoldCut.ts`), which
reroutes every walk with `@jbrowse/graph-fold` and draws one thread per route,
as wide as the haplotypes on it. The pane keeps the unfolded cut beside it, for
the walk and reference pickers, row hover and a reference change. A layout that
draws each walk (tube map) takes the cut unfolded. A fold graph-fold refuses
draws whole, with the reason in the legend. Bubble index rows smaller than the
fold are dropped, since their members are gone. Without margins any window
change re-cuts; with them, a zoom whose fold differs twofold from the cut's
re-cuts too.

At bovine DEFB (chr27:6.0-7.25 Mb) the fold keeps the large loops of the
1,233-node cut at every level: 45 alleles at 10 kb, 16 at 50 kb.

## The tier

`GfaTabixAdapter`'s `coarse` slot names a second segments/links pair, and
`aboveBpPerPx`, the zoom past which a settle cuts it, or `foldBelowBp`, the size
the pair was folded at, from which `coarseHandover` derives that zoom as
`foldBelowBp / FOLD_PX`. `aboveBpPerPx` wins when both are set. The pair is the
same fold of the whole graph at a fixed size, written by `gfa-to-tabix fold`, a
port of bandage-core's `foldVariants` (anchored rows, so one read holds the
window). Since folding again at a larger size closely matches folding the
original at that size, a tier cut draws nearly what a fine cut drew just below
the handover, provided `aboveBpPerPx` is the tier's size over `FOLD_PX`. The two
can differ where the way back from a big allele to the backbone runs through
part of a small one. A coarse cut has no bp cap, since `data.limits.nodes`
counts what came back, hops as a fine cut does, and reads no bubble index. The
display persists `cutRegion`, `coarseCut` and `linesCut`, so a restored session
re-makes the cut it saved. Where the track's events file has lines, they are
drawn in the tier's place ("Wide windows", below). The segments lane
(`LinearBasicDisplay` on the same track) does not switch tier:
`RenderFeatureData` hands a feature adapter no bpPerPx.

A force drawing that tangles on a plain GFA is an index problem before an engine
one: check `layout:Z:` in `tabix -H` on both tiers. pggb collapses repeats, so
an anchored-layout tier files rows under spans wider than 100 kb and a 15 kb cut
of E. coli returned 628 segments against 17 in the contig layout. Builds before
gfa-to-tabix 2.4.0 put that anchored index at `<prefix>`. A tier's `graph:Z:`
differs from the fine index's by design: it hashes the segment set, which
folding changes.

The Add pangenome graph track workflow fills the slot from the
`<prefix>.graph.json` manifest `gfa-to-tabix build` writes beside
`<prefix>.graph.bed.gz`, or beside the format 1 `<prefix>.segs.bed.gz` of
gfa-to-tabix 5 or earlier (`src/GraphAddTrackWorkflow/graphManifest.ts`). The
tier the manifest names is read as the one `<tier>.graph.bed.gz` when the
manifest gives it `format: 2`, as gfa-to-tabix writes it, and as a format 1 pair
otherwise. It takes `tier` and `reference` (the PanSN sample, used when the user
leaves Sample blank). It adds only the graph track, since `addTrackFromWidget`
takes one config; the manifest's `bubbles` goes unused (one from gfa-to-tabix 5
or earlier also names `alleles`, which 6.0.0 no longer writes). A manifest that
is missing, unreadable, not schema 1, or names anything but a bare sibling file
is ignored. The core adapter guesser behind plain Open track is synchronous, so
it cannot read the manifest.

## Height

The drawing is the track's height (`canvasHeight` is the display's `height`):
the config's `height` and a drag on the track's handle, as on any track. The
view's `spec.height` only applies to a standalone view.

## Across a re-cut

- The ramp spans `graphRegion`, the region of the graph on screen, which is set
  with the graph. `cutRegion` moves before the fetch; reading it painted the old
  graph against the new window on every re-cut.
- A force or ordered drawing morphs into the next one over 350 ms
  (`pane/morph.ts`). A node both share starts where the old transform drew it on
  screen. A node new to the cut starts collapsed at the mean of where its links
  attach, so a new flank grows out of the node it hangs from and a new allele
  out of the line between its ends. It fades in with its links as it moves, so a
  link that starts long, to a neighbour far across the old drawing, is not seen
  until it has shortened. A deletion route moves with its two nodes. Positions
  move in place a frame at a time, as a node drag moves them, and a slow frame
  delays the motion rather than skipping it. Anchored, row and faceted drawings,
  cuts over 3,000 nodes and reduced motion snap.
- The selection is found again by node id. An edge index means nothing in
  another graph, so the hover goes.
- The sample rows' order: the layout is handed the rows on screen, and a sample
  new to the window goes below them.

Fetch ordering needed nothing new: `beginLoad` and `liveLoad` let only the
latest cut asked for land, and removing the track aborts its cut. Each track
cuts through its own RPC session.

## What the standalone view keeps

`GraphGenomeView` opens a whole GFA file (**Add → Graph genome view**) or a
session-spec launch, with its own pan, zoom and fit. A stated
`loadedTrackId`/`loadedRegion` pair, which 4.0 sessions and the docs' specs
carry, is cut once on attach; following the linear view is the track's job.

## Snapshots

What the drawing shows is the display config, which nests as bandage-core's
`GraphSpec` does: `layout`, `transform`, `data`, `nodes`, `links`, `deletions`,
`bubbles`, `paths`, `ends`, `strip`, `genes`, `repeats`, `sites`, `threads`,
`tubes`, `walks`, `rows`, `labels`, `facet`, `legend`, `hover`, `extent`,
`frame` and the track's `height`, `heightMode` and `growMaxHeight`. A share link
and Reset track settings see them all; Edit plot shows every `plot: true` slot.
Why the grammar is spelt as it is: bandage-core's
`agent-docs/architecture-decision-records/adr-001-a-genome-graph-speaks-the-display-grammar.md`,
and the key-by-key map in its `agent-docs/graph-grammar.md`.

- The node color is `nodes.encoding.color`: `{ value: '#a0a0a0' }` or
  `{ field, scale }`.
- A standalone view holds the same settings as one `spec` prop, read by core's
  `graphSpecOf`, which throws on a key or value the grammar lacks. Its other
  props are `gfaLocation`, `loadedRegion`, `loadedTrackId` and the view's state.
- A view created with a `spec` keeps it as written, with core's defaults for
  what it leaves out (no fold, `frame` `cut`, core's widths); one created with
  none takes `ggvSpec({})`. A display's `hostSpec` is `ggvSpec` of what its
  config states: under a node layout the threads fold and thick thread width, or
  with `transform: []` Bandage's 12 px nodes and 2 px links; under a tube map
  `merge`; `frame` `view`. The spec a view keeps and a track shares thus states
  what it draws, and draws the same in panbandage or bandage-figure.
- A numeric fold `threshold` folds a cut at that bp under a node layout
  (`statedCutFoldBp`), view and track, and the display's `wantedFoldBp` returns
  it in place of the zoom's.
- `facet` is an object, `{ field, sort, columns }`, and the display config
  refuses a bare string. `labels.repeats.show` names collapsed sites by repeat
  family; the view's `repeatNames` getter reads it and `setRepeatNames` writes
  it.
- A display config or view snapshot naming a key the grammar lacks, the slot
  names before it among them, is refused naming the key.

The pane reads the settings through `statedSpec` and `resolvedSpec` and writes
them through `writeSpec(path, value)`, which each host implements. A layout
change from anywhere but the menu (reset, undo, the config editor) reaches
`relayoutFrom` through a reaction on `chosenLayoutMode`. The view's `height`
(`spec.height`) is inert in a track; use the display's `height`.

## Past the cut: a zoom-in notice

A window too large to cut shows a notice and fetches nothing more. "Too large"
is the bp cap, which draws core's region-too-large banner, or a cut that came
back over the GBZ adapter's `nodeLimit`. The second is learned by failing: the
adapter throws `NodeLimitError` marked `regionTooLarge`, which core's error bar
(jbrowse-components `526ff487e6`) shows as a neutral "Zoom in to about … to see
the graph" with no Retry. `dense` records the refused window, and windows as
wide or wider on that contig within one window-width of it keep the notice
without cutting again, so where the track stops follows how dense the graph is.
A narrower window cuts again.

For lanes, `laneZoomNotice` rewrites the notice from either lane adapter to name
a fold of the view, "Zoom in about 1.7× to see lanes". The lanes display fetches
the static blocks the view touches, up to a block past each edge, and never
tells the adapter the view, so a span that fits the fetch read wider than the
view itself: "Zoom in to about 7.29Mbp" while viewing 5 Mb.

Retired 2026-10-04: 5.0 drew the haplotype index's overview here, a row per
haplotype classed per bin. It was a coarse copy of core's multi-sample variant
display and had started re-growing its features (row clustering), so a
population view across a wide window belongs to a VariantTrack over the graph's
VCF (`vg deconstruct` makes one from a GBZ). The index's overview tables and
gbz-base's `haplotypeOverview` are untouched; a 5.x session's
`overviewRowsChoice` and `overviewRowOrder` load and are dropped.

## Wide windows: the lines of an events file

A walk file is read up to the bp cap (`data.limits.bp`, 5 Mb), and the lines of
the events file beside it (gfa-to-tabix 6.9.0, `eventsLocation`) past it: each
haplotype's path without its changes under 1 kb, one request a chromosome.

- `readAt` says what a window is read from. One under the cap is read from the
  walk file though the lines could draw it, since they count less: a fold of
  them has no hidden sites, and `countsDrawn` on its reference nodes and links.
  Nothing here fills those in
- Whether a file has lines, only a read of its header says. The display asks
  (`GetWalkLines`, `askForLines`) when it first settles on a window over the cap
  under a fold to threads, and is `loading` until answered (`linesPending`). So
  a track that is never zoomed out reads nothing of its events file. The answer
  is held by the track's files (`linesSource`, `linesKnown`)
- The lines draw a window only where the walks' runs are folded in the worker
  (`foldsRuns`), at their floor or more, and where they part changes by
  graph-fold's `APART_BP` (`WalkIndex.linesHeader`). In a tube map, walk rows or
  Bandage's drawing the cap holds, and `heldOverCap` gives up a cut held from
  lines
- Every cut reads anew at its own fold (`threshold`), from the lines and the
  walk file both. Lines read for one fold can't be folded at a larger one where
  pieces of a contig would be joined
- On a track with a `coarse` tier, the lines draw every window past the tier's
  zoom, one under the cap too (`linesForCoarse`, `linesCut`): the config says
  that the walk file is too much to read there, and the tier has no haplotypes.
  `tierAt` gives `coarse` where they don't fold, in a drawing that reads none,
  and near a window whose lines graph-fold refused (`linesRefused`), which holds
  until the window is twice as wide or the cut options change. That refusal is
  kept apart from `dense`, since a tier refused too would forget it and the two
  would be tried in turn for ever
- With no tier there is no cut to draw in place of lines graph-fold refuses. The
  worker throws a `LinesRefusedError` with the reason, marked `regionTooLarge`,
  the display drops the drawing left from the window before, and a window twice
  as wide, which folds further, is tried
- A window under the cap that is over the walk file's budgets is read from the
  lines once the ladder has no narrower cut (`lines: 'instead'`)
- Over a window's edge a walk's place on its contig is near and not exact, so
  its `cutWalks` entry has `startUnstated` and no launch opens it

Whole chr1 of HPRC in Chrome from local files, 1,600 px wide, folded at 1.7 Mb,
from opening the page to a settled drawing (2026-12-28):

| Haplotypes | Settled | Read and fold | Layout | Geometry | Nodes | Renderer |
| ---------- | ------- | ------------- | ------ | -------- | ----- | -------- |
| 4          | 1.2 s   | 0.2 s         | 2 ms   | 9 ms     | 41    | 434 MB   |
| 32         | 1.1 s   | 0.3 s         | 5 ms   | 18 ms    | 154   | 452 MB   |
| 463        | 3.3 s   | 2.2 s         | 9 ms   | 57 ms    | 1,107 | 763 MB   |

Whole chr14, chr16 and chr22 filled with 1 bp `out-of-order` events before
graph-fold 6.3.1, and chr14 in 463 haplotypes was refused at 669 kb after 30 s.
With it they fold in 7 s, 2 s and 2 s.

## Walk-indexed cuts

A walk-indexed `GfaTabixAdapter` names a walk file, `walksLocation`, and its
directory, `walksIndex`, which `gfa-to-tabix --walks` (4.0 or later) writes one
per reference sample as `<prefix>.<sample>.walks.gz` and
`<prefix>.<sample>.walks.gz.idx`. An unset `walksIndex` reads the `.idx` beside
the walk file. `walksUri` names both by `<prefix>.<sample>`, in place of `uri`,
and the track names the file for its assembly's reference:

```js
{
  type: 'GraphTrack',
  trackId: 'hprc_chr22_walks',
  name: 'HPRC v2.1 chr22 graph',
  assemblyNames: ['hg38'],
  adapter: {
    type: 'GfaTabixAdapter',
    walksUri: 'https://jbrowse.org/demos/hprc/hprc-v2.1-mc-grch38-f8.GRCh38',
    assemblyNameToPanSN: { hg38: 'GRCh38' },
    defaultHaplotypes: ['HG002', 'HG00733', 'HG02257', 'NA19240'],
  },
}
```

[@jbrowse/graph-walks](https://github.com/GMOD/graph-walks) 7 reads and cuts the
file, for this plugin, panbandage and the sequenceTubeMap fork. It reads walk
format 8 only (gfa-to-tabix's ADR 0012, `docs/walks-format.md`): gzip units with
a unit table per sequence and a directory, not a Tabix file. It refuses any
other format at open with a `WalkFormatError` naming the gfa-to-tabix version to
rebuild with, and the track shows that error.

- A piece the file abridged is built from its tile's `blocks` row, each run off
  the reference one placeholder step of known bp. The strip under a node layout
  marks it (`markUnloaded`), as node layouts do, and the tube map draws its box
  pale grey with a solid rim. Every word is gfa-tabix's, by way of
  `@jbrowse/bandage-core/abridgedKey`. "abridged" is the word in code and here,
  never on screen
- `src/hollowWalks.ts` is the one module that reads the reader's `abridged`
  result and an `unabridged` value. The pane, the menu, the hover, the key and
  the details read its `HollowHaplotype` (`status`: `loadable`, `tooLarge` or
  `failed`), `missedNote`, `askedChips` and `cutUnabridged`, so a change to the
  reader's result is made there
- `data.unabridged` (`auto`, `true`, `false` or names; `auto` unset) goes to the
  reader as the cut's `unabridged`, with the pane's node limit as `nodeLimit`:
  `auto` reads as many walks in full as fit, a list reads those for certain and
  then as many others as fit, `true` every one. A read of runs for a fold to
  threads takes the same value, so a Load keeps a view on the read it had
- **Load** (the right-click item on a hollow node or its strip row, and the
  button in its details, `loadInFull`) appends the haplotype, `sample#hap`, to
  the list in the spec, in the order asked. The key lists them under "Always
  read in full:", each with a × (`showLengthOnly`); **Load all N in full**
  states `true`, listed as "every haplotype". `clearGraph` unsets a list
- A walk asked for that does not fit is in the cut's `abridged.missed`. The
  drawing is that cut's, the key's `missedNote` says so with the reader's
  advice, and a Load that just missed says it once as a session notice. No cut
  is made again with fewer walks in full. `WalkIndex.subgraph` cuts again only
  where the window with none in full holds more nodes than `nodeLimit`, which
  the view may still fold: without the limit, and with none in full under
  `auto`. `cutSubgraph` reads again with none where `auto`'s walks took a window
  past the node limit that draws without them
- Zooming a linear view reads again: a snapped cut that missed for its size
  gives way to the window's own cut (`narrowForAsked`, `windowForAsked`), and a
  held cut that missed does not hold once the window's cut is narrower
  (`narrowerWouldRead`). A view of its own draws one region, so its advice is to
  open a smaller one (`walkApp`)
- What reads walks in full on its own (`renderingActions.ts`, capped at
  `WALKS_WANTED_MAX`): a lifted walk, and, with ribbons, shared blocks or the
  shared order on, the rows they would leave out (bandage-core's
  `rowsNeedingRoutes`, `routesToLoad`). They are held in the pane's volatile
  `walksWanted` and go first on the list the reader takes (`cutUnabridged`),
  never into the spec. Past the cap the key and the three checkboxes' `helpText`
  say how many rows are left out (`routesLeftOut`). A tube map reads nothing on
  its own: its walks are the cut's
- `GfaWalksSyntenyAdapter` reads its lanes under `auto`. A lane too large to
  read in full draws that stretch as sequence of its length the reference lacks

- A cut reads the tiles and departure blocks overlapping the window and its
  context, and nothing before them. `getFeatures` reads the reference rows the
  same way. `anchoredCut`, the coarse tier and the bubble halos read no anchor
  interval of a walk-indexed file
- A haplotype that leaves the reference over the window is a departure, read
  whole up to `departureByteBudget`; a window past it throws a
  `DepartureReadError`, which zooming in does not lower. A departure's own steps
  are attached up to `attachBp` of its own sequence, within `byteBudget`
- What lies between a walk's fragments comes back as segments, which
  bandage-core 13.2 and later draw as the cut states them: attached steps as
  steps, the rest as what the cut says
- gfa-to-tabix's `--max-component` leaves a component over the limit on its own
  coordinates, so an anchored cut reaches only its ends, through the links into
  it. graph-walks tags them `mv:i:1`, bandage-core draws them paler, and the
  hover says the component is too large to draw here
- The byte budgets count the directory's exact unit lengths
- The header names the reference sample and every other haplotype with rows: 463
  on chr22's GRCh38 file. The adapter reads it once, and `GetGraphHaplotypes`
  hands the names to the track: the Graph settings field becomes a searchable
  pick list that still takes a typed prefix, and the Haplotypes menu counts them

The set a cut is for lives in the display's config, `data.haplotypes`. Unset, it
is the config's `defaultHaplotypes`, else the lanes the track's `assemblyNames`
lists after its reference, else every haplotype. An empty list,
`data: { haplotypes: [] }`, is every haplotype whatever the config says: the
Haplotypes menu's "Every haplotype in the graph" sets it, and a harness tracing
a cut for every haplotype sets the same. A graph view opened from the track
takes the set with it. The cut decodes only those walks and the reference's.
Each fragment runs from its walk's first step on the window to its last.

Which links the cut lists is the display's `links`, in graph-walks' own words.
`walked`, the default, lists the links the kept walks' steps take. `between`
also lists the links any other walk in the file takes between the cut's nodes.
The track menu's **Links drawn** writes it. It travels in `cutOptions`, so
`cutKey`, the kept cuts' keys and the over-limit keys change with it and the
window is cut again. Only a layout that draws links sends it: a cut for walk
rows or a tube map asks for `walked` and the lanes for `none` whatever the
setting, since none of them draws those links.

Before format 1 went, format 2 was checked against gfa-to-tabix 0.11.0's format
1 files of the same chr22 graph: 50 windows of 0.6-100 kb on GRCh38 and CHM13
gave the same GFA line for line, apart from 3,111 nodes off the reference in one
22q11 window, which format 2 places on the first-named path among the chunks
read. graph-walks keeps the four fixture graphs' format 1 cuts as goldens.

### Walks that leave the window

A walk that leaves the reference inside the window, through steps off it or
across a deletion, is followed to the reference step where it rejoins
(`walkCut`), and the reference walk is cut out as far as those rejoins reach.
gfa-to-tabix files a step off the reference with the reference step before it,
so an excursion leaving inside the window is in the read; its rejoin is too
unless it lies in a chunk past the read. A walk that never rejoins keeps the
steps off the reference the read holds.

From gfa-to-tabix 0.6.0 each walk row ends with `pv:i:`/`nx:i:`, the chunk its
path's previous and next piece is filed under. A walk the read cuts off with no
reference step to rejoin at reads on to that chunk, the reference between
included, up to four chunks out, three rounds and the byte budget
(`WalkReader.cut`). A contig that ends has no tag and is not followed; 0.5.0
files have no tags and are not followed either. The tags add 0.8% to the chr22
walk file, and the node and link files are byte-identical.

Measured 2026-10-09, every haplotype, rows over the window against gbz-base's
`walkRows` (bp and complete), both on bandage-core 8.2.0:

| where                                    | before    | rejoin in the read | and follow (0.6.0 files) |
| ---------------------------------------- | --------- | ------------------ | ------------------------ |
| ABCA7 VNTR chr19:1,049,000-1,050,500     | 457 / 462 | 462 / 462          | 462 / 462                |
| C4A chr6:31,982,000-32,003,000           | 308 / 463 | 463 / 463          | 463 / 463                |
| chr22, 150 windows of 0.6-100 kb, local  |           | 67,797 / 68,256    | 68,256 / 68,256          |
| amylase cluster chr1:103.52-103.83 Mb    |           | 470 / 470          | 470 / 470                |
| amylase chr1:103.56-103.66 Mb, inside it |           | 85 / 467           | 371 / 467, no yardstick  |

The 0.6.0 column at the four named loci reads the hosted
`hprc-v2.1-mc-grch38-w6.GRCh38` files, plugin 6.15.0.

ABCA7 is the four walks above: HG00320#2 leaves GRCh38 at 1,049,885, runs 16.2
kb off it and rejoins at 1,052,290, inside the chunk the window reads, and now
measures 16.3 kb whole over the TRGT record as gbz-base does; its 9 partial rows
are 7 contigs that end on the reference and 2 that start off it. At C4A, 155
haplotypes with one RCCX copy fewer cross a deletion past the context and read
as contigs ending there. Over the 135 random chr22 windows, 327 of 61,758 walk
crossings were partial before and 13 after, at least 10 of them contigs that
end; following was needed only where the window's context runs into the chunk
after the read, 17 of the 150 windows (the 15 placed there on purpose), one more
round of three reads and 0.1-0.6 MB. Without it one such window,
25,557,894-25,558,540, matched gbz-base on none of its 459 rows. The rejoin adds
4% to a cut's nodes and steps at the median, 28% at most (chr22:44.1-44.2 Mb,
where it fixed 304 rows), and nothing to its reads.

A window whose edge falls inside the amylase array has no one length per
haplotype for the two cuts to agree on. Both measure a row to its flanks, and
inside the array a walk reaches the far flank more than once: HG00741#1 leaves
GRCh38 at 103,620,893, lands at 103,715,097 across a deletion, then passes
103,713,476-103,667,884 reversed. The walk cut holds the landing and measures 61
kb; gbz-base's graph-distance context holds the reversed pass too and measures
242 kb. The 93 rows where gbz-base runs longer are 39% gap between its fragments
at the median and 79% at most. Eleven of them are path breaks in the graph, a
contig's path ending with no `nx` tag and resuming as another path (NA19159#2's
19.6 kb of haplotype later), which the walk cut reads as partial and gbz-base
bridges as gap. With both edges outside the array the two agree on all 470 rows.
A row's length there also depends on the haplotypes cut beside it, since
`walkCut`'s run-on reaches through nodes other walks brought in: HG00126#2
measures 61 kb alone and 99 kb beside every haplotype. At ABCA7, KIV-2 and the
amylase figure's 150 kb window every row measures the same either way.

Two budgets refuse a window with the zoom-in notice. Before any row is read, the
three Tabix indexes estimate the compressed bytes the reads would fetch
(`bytesForRegions`), and past `walkByteBudget` (8 MB) the notice names the span
that fits, or says none does where the window's first two chunks are over on
their own. The bytes are the same for any haplotype set: every haplotype's walk
rows are downloaded and dropped by name afterwards, and node and link rows are
filed for all of them, so this budget is what bounds the download. On chr22 from
gfa-to-tabix 0.4.0 at `--settle 0`, the two-chunk read a window always makes is
0.53 MB at the median, 2.6 MB at the 99th percentile and 36 MB at most; 8 MB
refuses every window over 11.80–12.06 Mb on GRCh38 and 0.20–0.46 Mb on CHM13 (20
MB for 10 kb at 11.80 Mb) and nothing else. A 1 Mb window elsewhere fetches
2.8–4.7 MB, a 3 Mb one at 40 Mb 9.5 MB. The 0.3.0 build at the default settle
refuses the same windows. Then `walkStepBudget` (4 M) bounds the steps the cut
keeps, and rows holding eight times as many stop the reads; either fails the
same way. A window reads whole chunks, so a narrow one reads several times what
it keeps: every haplotype across the 1.5 kb ABCA7 repeat reads 5.0 M steps and
keeps 1.16 M, in 0.4 s from warm files, and a budget on steps read refused it.
The budget counts only the haplotypes asked for, so the notice asks for fewer
haplotypes where no zoom fits, and a cut for every haplotype is offered fewer
beside the zoom.

Walk rows skip the step budget. Their cut (`walkRows` in the cut options)
computes each row's on- and off-reference runs from the tables in the worker
(bandage-core's `walkRowRuns`) and ships them beside the tables. The pane parses
only the reference walk into its Graph, with every other walk named and
stepless, takes the rows from the runs, and paints the bars through
render-core's `spanMark` (`walkRowSpans.ts`). A layout that draws nodes parses
the cut whole (`wholeGraph`). ADR-043 records the decision.

A graph folded to threads skips it too. Where the track's zoom folds walks to
threads (`foldsThreads`), the pane asks for the fold (`foldBelowBp` in the cut
options), and the worker reads the window's walks as runs, which graph-walks
takes from the tiles' rows and blocks units without decoding a step:
`walkByteBudget` bounds the read and the node limit bounds the fold. The runs
are read contained, and bandage-core's `foldThreadRuns` folds them to the graph
`foldThreads` draws of the window's contained cut. A file whose header does not
state `revisited:i:0`, runs graph-fold refuses, a reference path the user
picked, walk rows, tube maps and reads keep the cut. A runs fold has no unfolded
graph: the pickers, the path count and a row's hover list the cut's walks from
the runs (`cutWalks`), and a folded node's hover counts only the reference nodes
it holds, since sequence off the reference has no node names in runs.

The fold is made in the worker (`foldedRuns`, called by `GetSubgraph`) because
it takes seconds over the cut a wide view holds. At chr12:65.6-66.4 Mb, every
HPRC haplotype, plugin 13.15.0 made it on the main thread and held the page 10.5
s to draw 9 nodes. The graph crosses as `SentFold`, whose `PathVisits` goes as
its columns, since a structured clone drops a class's methods, and
`receivedFold` builds it again. `scripts/main-thread-gate.mjs` fails where a
task holds the page over 2 s. The fold a cut takes on the main thread
(`foldedCut`) is the one left there: a GBZ cut's, and that of a window whose
runs are refused.

The cut crosses to the main thread as bandage-core's `GraphTables`, not GFA
text: node, link and step arrays, every link end and step an index into the node
table. `GetSubgraph` hands their buffers to postMessage to transfer, and
`loadGraph` builds from them the graph their GFA converts to, deep equal. The
rGFA and GBZ cuts stay text.

Measured 2026-10-08 on HPRC v2.1 chr22 from gfa-to-tabix 0.4.0's files, local,
minimum of three runs on a loaded machine, every haplotype from chr22:20.0 Mb:

| window | handoff | worker | crosses          | main-thread load |
| ------ | ------- | ------ | ---------------- | ---------------- |
| 100 kb | GFA     | 0.24 s | 11.4 MB of text  | 0.84 s           |
| 100 kb | tables  | 0.26 s | 7.0 MB of array  | 0.25 s           |
| 260 kb | GFA     | 0.70 s | 36.4 MB of text  | 3.8 s            |
| 260 kb | tables  | 0.75 s | 22.2 MB of array | 0.99 s           |

The 100 kb cut reads 2.8 M steps and keeps 1.4 M; the 260 kb one reads 6.3 M,
past the step budget, which the rows above raised, and keeps 4.3 M. Copying the
text across took only 10–30 ms; parsing and converting it was the cost. Eight
haplotypes load in 5 ms and 20 ms where the text took 30 ms and 90 ms.

In the browser at chr22:20.0–20.1 Mb, from showing the track to the graph drawn,
every haplotype takes 3.3 s force-directed where GFA text took 3.7 s, and 12 s
as a tube map and 18–19 s as walk rows through either handoff. Eight haplotypes
take 1.5 s force-directed through either.

Drawing is what bounds every-haplotype views, measured 2026-10-08 on the beta.13
host from the hosted files. FMMM takes 10–12 s in the worker at chr22:20.0–20.26
Mb. The tube map's layout takes about 9 s on the main thread at 20.0–20.1 Mb. So
the step budget stays at 4 M for both: a cut at 20.0–20.26 Mb reaches the view
in 2–3 s, but draws in 13–23 s force-directed and in 47 s or more as a tube map.

Walk rows, measured 2026-10-09 on the beta.11 host in headless Chrome from the
hosted GRCh38 walk files, every haplotype, from navigation to drawn:

| window             | steps  | runs → spans     | SVG bars                                     | spans                                     |
| ------------------ | ------ | ---------------- | -------------------------------------------- | ----------------------------------------- |
| KIV-2, 30.7 kb     | 4.41 M | 122,871 → 26,863 | refused by the step budget                   | 2.8 s cold, 2.2 s warm                    |
| chr22:20.0–20.1 Mb | 1.37 M | 98,857 → 84,016  | 4.8 s view, 3.6 s track; 84,481 SVG elements | 2.1 s view, 2.2 s track; 465 SVG elements |

The spans paint in 18–21 ms at KIV-2 and 58 ms at chr22, where the runs barely
coalesce. The SVG bars and the spans give pixel-identical screenshots at KIV-2
with 8 haplotypes and at chr22 with every haplotype; under the reference ramp
they differ at 3.6% of pixels, by at most 55 of 255 in a channel, where a
gradient's interpolation rounds differently. An earlier CPU profile put 27 s of
React SVG work behind walk rows at chr22:20.0–20.1 Mb; the first draw there
takes the 4.8 s above, and the SVG count is 84,481 at a 1,388 px pane, not 78k.

The Rust builder's files (rows under their chunk's first base, a `chunk:i:`
header, an `LN:i:` column after each node row) cut the same walks: 0.28 s for 8
haplotypes over chr22:20.0–20.26 Mb, and 0.09 s over chr22:20.0–20.1 Mb. At
chr22:11.80–11.864 Mb, 8 haplotypes used to stay under the step budget and read
1.94 M node and link rows in 3.1 s; the byte budget now refuses that window in
10 ms, from the indexes and the header.

## Lanes from walks

`GfaWalksSyntenyAdapter` reads the same walk file as haplotype lanes for
`MultiWaySyntenyDisplay`, and cuts the graph display's subgraph as a
walk-indexed `GfaTabixAdapter` does (both go through `WalkReader`), so one track
carries both displays with no gbz-base database:

```js
{
  type: 'GraphTrack',
  trackId: 'hprc_walk_lanes',
  name: 'HPRC v2.1 haplotypes vs GRCh38',
  assemblyNames: ['hg38', 'HG00097.1', 'HG00099.1'],
  adapter: {
    type: 'GfaWalksSyntenyAdapter',
    walksUri: 'https://jbrowse.org/demos/hprc/hprc-v2.1-mc-grch38-f8.GRCh38',
    assemblyNames: ['hg38'],
    assemblyNameToPanSN: {
      hg38: 'GRCh38#0',
      'HG00097.1': 'HG00097#1',
      'HG00099.1': 'HG00099#1',
    },
  },
  displays: [
    { type: 'MultiWaySyntenyDisplay', displayId: 'hprc_walk_lanes-multiway' },
    { type: 'LinearGraphDisplay', displayId: 'hprc_walk_lanes-graph' },
  ],
}
```

A lane fetch reads the walk and node files over the window and leaves the link
file and its index unread. A display that says it reads lanes against the
reference gets each lane placed from where the walk file places each step
(`placedLanes`), under either `laneRibbons`. Under `reference` no lane pair is
read. Under `neighbours`, the default, each lane is also aligned to the lane
above, and since the walk files hold no bases (`--sequences` adds them, and
nothing reads them), the alignments work on shared nodes and node lengths alone:

- **The aligner** (`sharedNodeAligner` in `sharedNodePairs.ts`) pairs each pass
  of a node by one walk with at most one pass of it by the other. It takes the
  heaviest co-linear chain of shared passes first, in whichever direction shares
  more, then the heaviest chain of the passes still unpaired, either way, until
  none holds 100 bp (`MIN_SHARED_BP`). A node either walk passes more than once
  pairs like any other, so the copies of a collapsed copy-number array pair off
  while both walks have one left, and the passes left over are insertions. The
  bases no record holds are its `droppedBases`.
- **A lane pair** (`lanePairAligner`) gets one record for each run of a chain. A
  run ends at a gap of 10 kb on either walk (`RUN_GAP_BP`) and at a gap wider
  than the shared bases the run holds on either side of it, and a run under 100
  bp is left out, so a few bases strung across a long stretch make no record. An
  inversion between the two lanes is a reverse-strand record of its own. Each
  pass pairs once, so a lane's further copy of a stretch has no record though
  the other lane walks the same nodes.
- **Repeated sequence without a ribbon** (`lanePairReading` in `walkLanes.ts`):
  each lane's bases on nodes both lanes walk, either more than once, that no
  record pairs ride on one `withoutRibbon` record of the pair, a point on each
  lane that draws nothing, so a pair with no ribbon states them too. The display
  shows one warning line beside its key where one side of a shown pair reaches 1
  kb. A display without that line draws the point as nothing.
- **The stretch read** (`readStart`, `readEnd`): under `neighbours` each placed
  record carries the stretch of its haplotype's walk the read holds, and the
  display draws a row's line, genes and gene names over those stretches alone.
  The read is cut by the window's reference range, so a row whose walk leaves it
  draws nothing past where the read stops.
- **A haplotype against the reference** (`anchorAligner`) serves a display that
  does not say it reads lanes against the reference, as JBrowse releases before
  the statement. It keeps the first chain whole and each further chain on the
  other strand holding 10 kb or more, the display's `SPLIT_AT_GAP_BP`, under
  which it names no inversion. The display places each lane from these records,
  so a further copy running the same way as the first is left out.

Between two shared runs the CIGAR is an insertion and a deletion, and
`bubblesAsMismatches` rewrites one of equal length up to 50 bp as `X`, which
draws a SNP as a mismatch where gbz-base's pair lanes draw a 1 bp insertion
beside a 1 bp deletion. gbz-base's reference lanes compare bases and write `M`.

**Lanes from the events file** (`foldedLanes.ts`, 2026-12-28). The multi-way
display asks an adapter that says `hasCoarseTier` for `lodTier: 'coarse'` past
the track's `coarseBpPerPxThreshold`, as it does a PIF file with a coarse tier.
Where `eventsLocation` has paths, `laneWalks` answers that from them, and a
window over a walk file budget too. `foldedCut` gives the paths as a cut of the
walk file, a step for each stretch on the reference, so `placedLanes` and
`lanePairReading` read both. A step's own length (`LaneWalk.stepBp`) differs
from its node's by the small changes folded away in it, which a record states as
`<own>:<mate>M` in a `coarseCigar`.

- **For a pair the reference is cut wherever either lane's stretch ends**, so
  the two are on the same nodes. Lanes placed on the reference have a node each
  per stretch: cut alike, all 464 haplotypes over chr1 would be 10^8 steps
- **Against the walk file, eight HPRC lanes in ten windows of 2 to 3 Mb**, seven
  of them repeat-rich: the same number of records, on the same contigs, and a
  lane's place off by a median of 39 to 549 bp, 1.6 kb for 99% and 2.1 kb at
  most. So 2,000 bp per pixel is where they are within a pixel or so
- **What two lanes share and the reference lacks has no ribbon:** 0.1 to 2.9% of
  the ribbon in six windows, the longest 48 kb in the MHC
- **Time, eight lanes and seven pairs:** 0.2 to 0.8 s at any width up to whole
  chr1. The walk file takes 3 to 11 s at 2 to 3 Mb, mostly the pairs, and
  refuses chr8 from about 8 Mb on
- An events file that can't be read, or is another walk file's, leaves lanes to
  the walk file, and the console says why

The header sets `lanesDrawEveryContig` (jbrowse-components 24d026bdb1): a genome
lane then draws each of a haplotype's contigs its row has room for. It is apart
from `haplotypeLanes`, under which `auto` gives every piece a row and holds each
gutter against the reference, whatever `laneRibbons` says.

The header's `#haplotype` lines are the lanes `getHeader` declares. A lane's
contigs are named only in its walk rows, so `getRefNames` lists the anchor's
contigs alone, and a window on a lane answers nothing: lane pairs are read
inside the anchor's window (`lanePairsOnAnchor`, `lanePairBatches`). Records
come back in the order the fetch names its lanes.

`pairCoverage.test.ts` checks the aligner on a cut of AMY1
(`test_data/amy1-cut.json.gz`): every adjacent pair's ribbons cover each node
both walks pass, as many times as the walk passing it fewer times passes it, but
for runs under 100 bp, and every ribbon base sits on the same node, direction
and offset in both walks. Planted breaks in the records fail it. Its first
record against GRCh38 is the record gbz-base's `weightedLcs` gave for all nine
AMY1 haplotypes, and at AMY1 adjacent pairs that shared 26–67% of their nodes
under ribbons now share all of them.

Measured in Chrome on jbrowse-web `main` from the hosted whole-genome files,
cold cache, eight haplotypes at chr1:196.64–196.90 Mb (CFH to CFHR4), from the
session starting to load to the lanes and their seven pairs drawn, median of
three (jb2bench `results/graph-track/lanes-figure5-window.jsonl`):

| route    | requests | MB   | drawn |
| -------- | -------- | ---- | ----- |
| walks    | 5        | 3.48 | 2.9 s |
| gbz-base | 27       | 9.97 | 7.5 s |
| PIF      | 3        | 1.89 | 2.1 s |

The five are two indexes, the walk header, and one range of each file; the pair
fetch reads nothing more, from tabix-js's chunk cache. In Node on local files a
300 kb window's eight lanes take 0.4–0.6 s; gbz-base takes 0.3–0.9 s for the
lanes and 0.7–1.0 s for the pairs there, and 9 s for the pairs at the
immunoglobulin lambda locus.

The pair step, measured 2026-10-16 in Node on ada from the hosted HPRC v2.1 walk
file built that day, chaining every pair against `lanePairAligner`:

- eight lanes and their seven pairs, median of three processes of three rounds,
  range over all nine
- ada at load 13 on 24 cores; in one run at load 2, chaining at 1 Mb took 8.5 s,
  0.5 to 1.9 s a pair

| window                      | chaining           | `lanePairAligner` | bases matched, chaining → subsequence |
| --------------------------- | ------------------ | ----------------- | ------------------------------------- |
| AMY1, chr1:103.61–103.76 Mb | 126 ms (77–142)    | 92 ms (56–154)    | 294,492 → 889,399                     |
| MHC II, chr6:32.51–32.60 Mb | 1.52 s (1.41–1.96) | 141 ms (105–177)  | 508,817 → 516,093                     |
| MHC, chr6:32.0–33.0 Mb      | 15.7 s (14.1–18.2) | 563 ms (506–743)  | 6,553,504 → 6,570,125                 |

- At MHC chr6:30–35 Mb, one round each, chaining took 103 s and
  `lanePairAligner` 1.02 s, matching 34,358,335 and 34,384,452 bases.
- Chaining builds a stand-in string of every base and claims its columns base by
  base, so its cost follows bases; the subsequence's follows steps.
- At AMY1 the subsequence matches through the copy-number array chaining leaves
  out, so the pair gutters draw ribbons through the amylase copies, which
  chaining left empty.
- No pair of these eight lanes routes to chaining. Among the first sixteen lanes
  at AMY1 one pair does, HG00621#2 against NA20805#2, and its 846 bp inversion
  still draws as a reverse-strand record.
- At the FLNA/EMD inversion, chrX:154.34–154.44 Mb, the genomes portal's pair of
  HG00099#2 against HG00097#1 routes to chaining and draws the same 37,580 bp
  reverse-strand record as before.

End to end, measured 2026-10-16 in headless Chrome on ada: the genomes portal's
walk-lanes launch on jbrowse-web `main` with the hosted config, the plugin's
`dist/` served from a local build of 7.1.12 or of 7.1.12 with `lanePairAligner`,
cold cache, interleaved, median of three, from navigation to the seventh pair
answered:

| window   | chaining | `lanePairAligner` |
| -------- | -------- | ----------------- |
| AMY1     | 1.72 s   | 1.65 s            |
| MHC II   | 2.94 s   | 1.95 s            |
| MHC 1 Mb | 10.4 s   | 3.43 s            |

Compared 2026-10-08 in Chrome against the gbz-base track on the genomes portal's
config, at the loci the tutorial figures draw, one cold run each, time from
navigation to drawn:

| locus                                 | display      | walks        | gbz-base       |
| ------------------------------------- | ------------ | ------------ | -------------- |
| CFH, 4 lanes, 110 kb                  | lanes        | 2.8 s, 5 req | 7.5 s, 25 req  |
| amylase, 5 lanes, 150 kb              | lanes        | 2.7 s, 5 req | 11.1 s, 43 req |
| GSTT1, 10 lanes, 110 kb               | lanes        | 3.2 s, 5 req | 9.1 s, 23 req  |
| FLNA / EMD inversion, 4 lanes, 90 kb  | lanes        | 2.7 s, 5 req | 11.8 s, 57 req |
| KIV-2, 8 haplotypes, 31 kb            | force layout | 7.9 s, 7 req | 10.0 s, 25 req |
| KIV-2, 8 haplotypes                   | walk rows    | 2.6 s, 7 req | 6.4 s, 17 req  |
| amylase, 5 haplotypes                 | walk rows    | 2.4 s, 7 req | 8.0 s, 34 req  |
| ABCA7 repeat, every haplotype, 1.5 kb | walk rows    | 3.8 s, 7 req | 13.3 s, 18 req |

The lanes draw the same pictures: the same contigs and frames (amylase's 1.5×
and 3×), offset by a few bp to 1 kb. The KIV-2 cuts hold the same 15,808 nodes
and the same row lengths. The amylase and ABCA7 cuts hold fewer nodes (9,658
against 11,122, and 11,566 against 14,454) because gbz-base's cut runs on to the
end of each snarl. Cut in Node over the window and a window each side, 452 ABCA7
haplotypes hold one walk in both, each shorter from the walk files by a flank of
1.9 kb or more, 2.6 kb in most, so the rows differ from each other as they did.

At the ABCA7 VNTR's TRGT record (chr19:1,049,406-1,050,096), measured 2026-10-09
with every haplotype, all 462 walk rows match gbz-base's to the bp since walks
are followed to where they rejoin (above). gbz-base's cut at its default context
and snarls there breaks GRCh38's path at 1,051,927-1,051,934 and reads those
four walks as partial; the comparison used the cut that holds the whole
reference path.
