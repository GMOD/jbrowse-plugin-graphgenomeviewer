---
status: Accepted
summary:
  'A graph track whose config names no engine draws force with stress again, so
  the reference stays under the ruler and a zoom keeps the drawing; the graph
  genome view keeps FMMM'
---

# ADR-048: The graph track goes back to the stress engine

## Status

Accepted (2026-12-17). Reinstates ADR-044, whose default plugin ff220c5a had
returned to FMMM on 2026-11-15, and restores ADR-046's premise that a
force-directed track runs in reference order.

## Context

A track sits under a linear view, whose ruler, gene track and lanes place
everything by reference bp. With FMMM the drawing did not: it tilted, curled and
changed shape at every re-cut, which read as glitchy on the hosted mouse strain
demo (2026-12-16). A pan inside a cut re-lays nothing, but each zoom past one
does.

Shot in headless Chrome, 1900 px wide, each window reached by a re-cut:

- Mouse strain graph, chr9:77.3-78.95 Mb (1.65 Mb), five haplotypes lifted. FMMM
  tilts the reference across the pane and bends it differently from 1.4 Mb.
  Stress draws it level at both, each haplotype in its row. Neither puts a gene
  label on its gene: allowing for the key column's scale, nine labels read off
  the screenshots sit about 75 px away on average under stress and about 125 px
  under FMMM.
- HPRC v2 graph, chr6:32.4-32.7 Mb (MHC class II). FMMM curls the reference into
  a deep U at HLA-DRB5. Stress draws it straight, the 86 kb deletion as a
  labelled arch over it and the insertions as loops, with the HLA labels near
  their genes. ADR-044's chord reads as a deletion there.

## Decision

`LinearGraphDisplay` draws `force` with `stress` where its config names no
engine (`TRACK_ENGINE`). The slot's default never reaches the spec, since a
config snapshot leaves out a slot at its default, and core's own default is
`fmmm`, so the display's `hostSpec` states the engine. `GraphGenomeView` keeps
`fmmm`: it has no ruler over it and draws one graph whole.

## Consequences

- A large insertion draws as a tall hairpin: at Myo5a, 218 kb of the mouse
  graph, one takes about 250 px of the track's height, where FMMM draws it
  smaller.
- Figures of a track that state no engine change, and are reshot at the next
  release.

## Alternatives rejected

- **FMMM with its scale matched to the ruler.** A force layout's x is not bp, so
  one scale lines up on average at best, and the tilt and the curl stay.
- **Asking the reader to pick.** The engine is in the Layout menu and the key
  for a drawing FMMM suits better, but the default is what a reader judges the
  track by.
