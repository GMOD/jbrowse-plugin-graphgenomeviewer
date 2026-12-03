---
name: land-tube-map-backwards-heads
description:
  A tube map draws an inversion as a detour round its node; heads along the
  backwards stretch and a key row for them are built on two unlanded branches,
  unseen in the app.
metadata:
  category: visual-call
  area: tube map
  first_move:
    'Rebase bandage-core tube-backwards-heads onto 20.0.0, link it into this
    plugin with tube-backwards-key-spec rebased onto main, and shoot the two
    worm inversions and a tandem duplication, with and without the heads.'
  order: 3
---

# Land the tube map's backwards heads

## What is built

- bandage-core branch `tube-backwards-heads`, one commit on `graph-spec`. Heads
  point back where a haplotype runs a node's box right to left. A repeat's
  return lane under the boxes and a read get none. Each head is black or white
  against its tube, as `laneHeadInk` picks, and fades with the tube. Only the
  heads in the pane are made. Exports `drawsBackwardsHeads(picture, frame)` and
  `backwardsHeadInk(tube)`, plus `cssAbgr` in `renderer/colorBits.ts`.
- Plugin branch `tube-backwards-key-spec`, one commit on main. It adds the key
  row "walk runs backwards along the node" under **Tube map**. The row is read
  with the mismatch marks in view, so a head panned away or on a tube too thin
  to carry one drops it. A split map reads each panel on screen, since a panel
  orients its nodes alone. Two tests in `subgraphLoad.test.ts` cover the split
  map, one against a key that drops the row and one against a key that reads the
  whole map.
- Each new test fails when its guard is removed.

## Before it lands

- The plugin commit imports the new exports, so it needs them in a bandage-core
  release. Both branches predate that major: rebase `tube-backwards-heads` onto
  bandage-core 20.0.0 (main) and `tube-backwards-key-spec` onto this plugin's
  main, which now holds the `graph-spec` port that rewrote `legendSections.ts`
  and `pane/tubeMapViews.ts`. Its commit applied cleanly onto an uncommitted
  copy of the port, where typecheck passed and both touched test files passed.
- Nobody has seen the heads since the black-or-white ink and the box-only rule
  went in. The earlier shots in `~/worm_bubble_shots/*_inv_heads*` are of the
  first version, with fixed grey ink.
- After the review, the heads changed again (box-only, ink, key row in view),
  and that last diff has had no second review.

## Known, not fixed

- A bundled tube's `×n` count, which `drawBundleCounts` writes at `left + 4` on
  a tube 80 px or longer, can overlap the first head, about 15 px in. Start the
  heads past the count, or move the count.
- The key swatch's head fills the 8 px lane. The canvas draws a head at 0.7× its
  tube's height.
- The superseded first-draft branches are `tube-reverse-chevrons` in
  bandage-core and `tube-backwards-key` here.

## Repro

The two worm inversions in
[tube-map-inversions-draw-as-hairline-detours](../ideas/ready/tube-map-inversions-draw-as-hairline-detours.md#repro).
For a repeat, use `walksDrawing('s1+,s2+,s2+,s3+')` in bandage-core's
`src/tubeMap/draw.test.ts`.
