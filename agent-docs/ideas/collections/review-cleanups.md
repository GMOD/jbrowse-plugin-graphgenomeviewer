---
name: review-cleanups
description:
  Splits and dedupes a code review found that need no call, from fitViews.ts and
  graphViews.ts down to the lane adapters' duplicates.
---

# Review cleanups

The synteny adapters' `getFeatures` dispatch stays in each adapter, for the
reason `src/synteny/ComparativeAdapterBase.ts` gives.

## Views and actions

- `pane/fitViews.ts` (1506 lines) still holds the figure export (`figure` and
  what it reads, at its end), which could move to a mixin above it. Its walk-row
  sizing stays: `layoutBounds` and `canvasHeight` read the row pitch, and the
  pitch reads this file's pads. `pane/graphViews.ts` is 2516 lines
- Viewport placement (`keepDrawingInView`, `setTransform` to `zoomToFit` in
  `pane/settingActions.ts`) could become `viewportActions.ts`, below
  `settingActions` and `loadActions`, which call into it
- `relayout`, `switchLayout` and `switchForceEngine` sit in separate action
  blocks in `pane/renderingActions.ts`; only `relayoutFrom` needs its own, since
  hosts override it
- `dropGraph` in `pane/loadActions.ts` repeats `dropLayoutOfReplacedGraph`
- `locatedSpans` in `pane/viewFrame.ts` is a copy of core's private one: export
  it from core with the next core change that touches it

## Adapters

- `GbzBaseSyntenyAdapter` goes with the gbz-base removal (gfa-to-tabix
  `agent-docs/todo/gbz-base-removal.md`); its duplicates go with it
- `recordsAreAlignments` (`synteny/ComparativeAdapterBase.ts` 42) is overridden
  only by a test
- `wholeBp` (`GbzBaseSyntenyAdapter.ts` 235) floors and ceils a region; the walk
  adapter passes fractional coordinates into its cut and status text

## Ports from panbandage

- Spacing and component-separation controls: a spec's `layout.spacing` and
  `layout.separation` reach the engine, and no menu or dialog sets them
- Node thickness, Rerun layout, the node details panel and genes in the node
  hover. panbandage `agent-docs/ideas/collections/share-with-bandage-core.md`
  lists what both apps could share through core
