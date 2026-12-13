---
name: loose-ends
description:
  Small cleanups: model caches as computeds, keyboard on the pane, the package
  manager's release age, highlight files that could move to core.
---

# Loose ends

- Model caches (hitDetection, edgeCurves, graphLabels, GeometryBuilder,
  forceLayouts) are WeakMaps that could be observed computeds; force and ordered
  could cut with margins and re-cut only when the window leaves the cut
- The pane takes no keyboard: its canvas has no tab stop and no key zoom or pan,
  only the label chips do
- `pnpm-workspace.yaml` has `minimumReleaseAgeExclude` but no
  `minimumReleaseAge` of its own, so the age is pnpm's default; stating one is a
  policy call
- `highlightSpans.ts` and `highlightLabels.ts` do not depend on JBrowse and
  could move to bandage-core. There, `layoutLabels` could place highlight labels
  together with the other labels instead of afterwards
