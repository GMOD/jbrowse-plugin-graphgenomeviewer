---
status: Accepted
summary:
  'Under the stress engine a graph track draws each reference base under its bp
  on the linear view, and only height gives way; replaces the "level, not at its
  bp" of ADR-048'
---

# ADR-049: The level reference lies on the ruler

## Status

Accepted (2026-12-29). Replaces the first consequence of
[ADR-048](adr-048-graph-track-back-to-stress.md), "The reference is level, not
at its bp". The rest of ADR-048 stands.

## Context

A graph track lies under a linear view's ruler and gene track, and a level line
there is read as the ruler's. It was not. At chr1:25,255,001-25,345,000, 1440 px
wide, the skip of RHD, 25,265.4-25,335.7 kb, was drawn at 25,275.5-25,317.1 kb,
and SYF2 and RHCE, which lie wholly outside the view, were drawn and named in
it.

Two things put it off:

- `viewFrame` took one scale for both axes, the smaller of the two fits. A tall
  loop shrank the reference with it, and bp from outside the view came in to
  fill the pane.
- The engine draws no node shorter than 5 units and a link of 5 between each two
  (core's `referenceSeeds` seeds them so). At C4 a reference node of 6 bp takes
  as much of the line as 5 kb does.

## Decision

`pane/onRuler.ts` moves a stress layout, once the engine is done, before it is
held, mirrored or drawn. The engine and bandage-core are untouched.

- **The reference** goes to its bp, on one level line. The layout keeps its own
  units and carries what a bp is in them (`ruled`), and `rulerFrame` gives the
  scale and offset across from the linear view's live blocks, as an anchored
  layout's are.
- **Height** is the only thing fitted (`ruledFrame`), to no more than the scale
  across. `yPerX` holds the two apart.
- **What hangs off the reference** follows its feet. Where the ruler spreads its
  feet, it is spread with them. Where it brings them together, as an insertion's
  are at one bp, it keeps its own width away from the line, so it is still a
  loop.
- **Tall things flatten.** Heights over the track's room come in to it, the
  tallest most and in the order they lay. A loop is narrowed about as much as it
  is flattened, so it stays round.
- **The engine's gap** between the reference and a loop or an arch is sized in
  px for the whole cut, which the ruler draws two or three times as large. What
  is over 24 px for a loop, or 18 for an arch, is taken out.
- **A skip whose other end is past the cut** runs on over the reference it skips
  and off the pane's edge.
- A layout is put on the ruler for the zoom it lands at, to a step of the square
  root of two, and put there again as the view zooms past a step, off the
  engine's cached layout.
- Between two drawings on the ruler a morph moves no reference.
- The key's column would cover the right end of the ruler, so it goes in the
  corner, as over any layout the host places.

FMMM, tube maps, facet panels, a graph drawn along another walk and the graph
genome view are as they were.

## Consequences

- Reference node ends, the feet of links and exons are within 0.1 px of the
  ruler at every locus measured, where they were up to 342 px off. The four loci
  of `LinearGraphDisplay.ruler.test.ts` hold them to 3 px.
- Less of the graph is in view, since the view shows its own bp and no more:
  what lies outside runs off the edge.
- A loop's drawn length is less to scale than it was. It was never to scale with
  another at a different fit, and its length is written on it.
- Between two reference nodes there is no gap any more, so a boundary shows
  where a link leaves it, and in the strip.
- The colour ramp still spans the cut and not the view. Under `extent: view` it
  spans the view, and recolours the drawing in steps as a pan settles, which is
  why 2bb9a544 left it off by default.

## Alternatives rejected

- **One scale across, matched to the ruler, on the engine's own x.** It ends the
  shrinking and leaves the second cause: ADR-048 measured the reference 69 px
  off its bp on the median with the window's scale matched.
- **The engine told to place the reference at its bp.** It would take the
  clearances, arches and capsules bandage-core sizes after it at another fit,
  and change what ggbandage and panbandage draw.
- **A drawing of `referenceAxis`.** The host would place it with no more code,
  and it would lose the frame, the morph and the snapped cut, which are keyed on
  a layout having no reference axis.
