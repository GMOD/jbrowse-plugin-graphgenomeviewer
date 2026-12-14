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

- `pane/fitViews.ts` still holds walk-row sizing (105-230) and figure export
  (562-670), and `pane/graphViews.ts` is 1247 lines; the tube-map views already
  moved to `pane/tubeMapViews.ts`
- Viewport placement (`pane/settingActions.ts` 399-530) could become
  `viewportActions.ts`
- The host branches of `setTransform`/`zoom` (`settingActions.ts` 399-416) look
  unreachable: gestures return on `hostPlacesX` (`usePaneGestures.ts` 27, 153)
  and the toolbar renders only with the pane's own chrome. Confirm, then delete
- `relayout`, `switchLayout` and `switchForceEngine` sit in separate action
  blocks (`pane/renderingActions.ts` 291, 298, 304, 413); only `relayoutFrom`
  needs its own, since hosts override it
- `dropGraph` (`pane/loadActions.ts` 656-675) repeats
  `dropLayoutOfReplacedGraph` (190); `engineSettingsOf` (`loadActions.ts` 59)
  and `figureSpecSettings` (`fitViews.ts` 629) list the same engine fields
- `ENGINE_NAMES` (`pane/launchActions.ts` 44) hard-codes the two engines the
  dialog reads from core's `LAYOUT_ENGINES`; a
  `Record<LayoutEngineKind, string>` would make a third engine a type error
- Four group-into-a-Map loops: `tubeMapPanels.ts` 151, `walkRowGroups.ts` 103,
  `repeats/walkCalls.ts` 139, `launchFromGraph/contributors.ts` 105

## Adapters

- `GbzBaseSyntenyAdapter` goes with the gbz-base removal (gfa-to-tabix
  `agent-docs/todo/gbz-base-removal.md`); its duplicates go with it
- `recordsAreAlignments` (`synteny/ComparativeAdapterBase.ts` 37) is overridden
  only by a test
- `wholeBp` (`GbzBaseSyntenyAdapter.ts` 227) floors and ceils a region; the walk
  adapter passes fractional coordinates into its cut and status text

## Ports from panbandage

- Spacing and component-separation controls: core's `engineSettingsOf` takes
  both, and `loadActions.ts` 57-67 passes neither
- Node thickness, Rerun layout, the node details panel and genes in the node
  hover. panbandage `agent-docs/ideas/collections/share-with-bandage-core.md`
  lists what both apps could share through core
