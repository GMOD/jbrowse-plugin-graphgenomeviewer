---
status: Accepted
summary:
  'A graph track whose config names no engine draws force with stress again,
  which holds the reference level and keeps alleles on their side across a zoom;
  the graph genome view keeps FMMM'
---

# ADR-048: The graph track goes back to the stress engine

## Status

Accepted (2026-12-17), but for the graph genome view, which since 2026-12-29
draws a graph with a reference level too (bandage-core's ADR-013).
[ADR-049](adr-049-the-level-reference-lies-on-the-ruler.md) (2026-12-29) puts
the level reference on the ruler, in place of the first consequence below.
Reinstates ADR-044, whose default plugin ff220c5a had returned to FMMM on
2026-11-15, and restores ADR-046's premise that a force-directed track runs in
reference order.

## Context

A track sits under a linear view, and each zoom past a cut lays it out afresh; a
pan inside a cut re-lays nothing. The track read as glitchy on the hosted mouse
strain demo (2026-12-16), and the engine was one cause among several: the
colours, the coarse tier's silent swap and its fade from blank were fixed apart
from this.

Two independent reviews compared the engines on 2026-12-17, one by eye and one
by measurement, the second on 77 cuts: eleven loci of the mouse strain and HPRC
v2 graphs at seven widths from 30 kb to 1.5 Mb, the same graph under each
engine, 1900 px wide.

| Over the 77 cuts                                     | FMMM   | stress |
| ---------------------------------------------------- | ------ | ------ |
| alleles that change side of the reference at a zoom  | 9-54%  | 0-2%   |
| largest turn at a zoom, per locus                    | 0-152° | 0-1°   |
| reference off its bp beside the key column, median   | 119 px | 69 px  |
| reference off its bp on the view's own ruler, median | 209 px | 180 px |
| height drawn, median                                 | 207 px | 148 px |

Turn, side and bp all lean to stress by construction, since it targets each
reference point's separation along x. By eye, at MHC class II FMMM hangs HLA-DRB
below the reference and mirrors it above between 150 and 125 kb, and on the
maize demo its reference runs out of the pane at 80 kb.

## Decision

`LinearGraphDisplay` draws `force` with `stress` where its config names no
engine (`TRACK_ENGINE`). The slot's default never reaches the spec, since a
config snapshot leaves out a slot at its default, and core's own default is
`fmmm`, so the display's `hostSpec` states the engine. `GraphGenomeView` keeps
`fmmm`: it has no ruler over it and draws one graph whole.

## Consequences

- The reference is level, not at its bp. Neither engine puts a gene on the graph
  under the gene track's, and under stress most of the miss is the window being
  fitted beside the key column.
- A re-cut still moves the drawing: the width the reference spans changes by
  more than a quarter in 14 of 66 zoom steps, against 18 under FMMM.
- Tangled repeat arrays read worse, and the cost is theirs alone. Over the seven
  widths, stress crosses strokes 22,681 times at AMY1 against FMMM's 1,845 and
  1,357 times at LPA against 424; the other nine loci sum to 222 and 156. At
  AMY1 it takes about a second to lay out where FMMM takes about a sixth of
  that.
- Small loci with no walks lifted, such as C4 at 20-40 kb, look more like
  Bandage's drawing under FMMM.
- A large insertion draws as a tall hairpin, 214 px at Myo5a over 240 kb against
  FMMM's 104.
- Figures of a track that state no engine change, and are reshot at the next
  release.

## Alternatives rejected

- **FMMM with its scale matched to the ruler.** A force layout's x is not bp, so
  one scale lines up on average at best, and the tilt and the curl stay.
- **An engine picked per cut.** The most links on any one node, 7 or more, marks
  most cuts stress tangles, but FMMM hides 36-85% of the alleles under the
  reference at NBPF, IGHG and SMN, which it also marks. The count crosses 7
  between zooms at AMY1, SMN and NBPF, and the switch moves AMY1's reference a
  median 255 px, a jump of the kind this is meant to remove.
- **Asking the reader to pick.** The engine is in the Layout menu and the key
  for a drawing FMMM suits better, but the default is what a reader judges the
  track by.
