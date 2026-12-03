---
name: tube-map-arrow-marks
description:
  Two marks the tube map's arrows left unfixed when they landed: a bundle's ×n
  count can sit on the first head, and the key's swatch head is taller than the
  canvas draws one.
metadata:
  category: visual-call
  area: tube map
  first_move:
    'Start the heads past a bundle count of drawBundleCounts, or move the count,
    and shoot a route-bundled inversion before and after.'
  order: 3
---

# The tube map's arrow marks

The arrows (`tubes.arrows`, bandage-core's `backwardsHeads`) draw heads along a
stretch a walk runs right to left through a box, keyed "walk runs backwards
along the node". Two marks are left:

- A bundled tube's `×n` count, which `drawBundleCounts` writes at `left + 4` on
  a tube 80 px or longer, can overlap the first head, about 15 px in. Start the
  heads past the count, or move the count.
- The key swatch's head fills the 8 px lane. The canvas draws a head at 0.7× its
  tube's height.
- The key row is read with the heads in view along x only, so a head scrolled
  above or below the pane in an unsplit map still keys the row, as the mismatch
  marks do.

## Repro

The two worm inversions in
[tube-map-inversions-draw-as-hairline-detours](../ideas/ready/tube-map-inversions-draw-as-hairline-detours.md#repro).
