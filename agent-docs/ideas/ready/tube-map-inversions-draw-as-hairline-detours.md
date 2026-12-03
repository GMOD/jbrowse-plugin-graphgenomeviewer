---
name: tube-map-inversions-draw-as-hairline-detours
description:
  On the reference axis an inversion's 180-degree turns shrink to hairlines and
  read as a detour round the node; give a turn the tube's own width at any zoom.
---

# Tube map inversions draw as hairline detours

**Tube map on reference** is the layout that lines a graph up with the reads
under it, and it fails on the plainest SV after a deletion: an inversion.

## The turns go thin

- A walk running a node backwards leaves the node's near end, loops below the
  row to its far end, turns 180 degrees into it, runs it right to left, and
  turns 180 degrees again out of its near end. The turns' vertical legs draw a
  few px wide or less, so the loop reads as a detour round the node, which is
  what a bypass looks like.
- Cause, in bandage-core's `src/tubeMap/warp.ts`: the reference axis gives each
  gap between columns, where every curve and turn lies, at most `MAX_GAP_PX` (24
  px), and zoomed out all gaps share at most `MAX_GAP_SHARE` (half) of the
  screen. The curves are filled outlines mapped through that warp piecewise
  linearly, so a turn the tube map drew hundreds of units wide is squeezed
  horizontally to the gap, and a vertical leg's thickness, which is horizontal,
  shrinks with it. The thinning follows zoom, and it hurts reading more than
  proportion helps it.
- Stroke curves and turns as the tube's centre line at the tube's screen width
  (its y-scaled width), so a leg keeps its tube's width whatever the warp does
  to x. This fixes the cause; the fallbacks only work around it:
  - floor a gap holding a turnaround at about twice the tube's screen width,
    taking the room from the columns either side as `spread` already does
  - mark the turn itself (a cap or a heavier outline) where its legs go under a
    couple of px

The arrows along the backwards stretch (`tubes.arrows`), which say which way it
runs, landed apart from this; the marks they left are in
[tube-map-arrow-marks](../../todo/tube-map-arrow-marks.md).

## Repro

The C. elegans demo's walk file
(`demos/celegans_pangenome/celegans-ce11-minigraph.ce11`) in **Tube map on
reference**, cut in Graph settings for the strains named, over each strain's
Revio HiFi reads aligned to ce11 by `minimap2 -ax map-hifi`:

- `chrI:14,151,001-14,158,500`, `ce11#1, MY2693#1`: a 1.3 kb inversion
  (14,154,126-14,155,442)
- `chrIV:11,323,001-11,342,000`, `ce11#1, ECA36#1`: a 10.7 kb inversion
  (11,327,071-11,337,776); ECA36's HiFi run is SRR41812244
- Zoom out from either to watch the turns thin. The reads show both inversions
  at a glance (flat coverage, two crossed split-read arcs at the breakpoints).
