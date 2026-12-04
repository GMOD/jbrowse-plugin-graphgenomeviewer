---
name: reads-on-an-rgfa-or-a-standalone-gfa
description:
  GAF reads reach GfaTabixAdapter tracks and whole GFAs, but a pathless rGFA
  still draws none, since a tube map needs paths; that and the reads follow-ups
  remain.
---

# Reads on an rGFA or a standalone GFA

Built: a `GfaTabixAdapter` track (`readsLocation`, or the `reads` shorthand) and
a GFA opened with **Add → Graph genome view** (the view's `readsLocation`, named
in the import form) take a GAF read whole, up to 50 MB, through `GafFile`,
picked by the cut's own segment names (`s1`, `s2`, … on a minigraph rGFA). The
whole GFA's reads are read on the main thread with the file.

## What remains

- Draw reads on a pathless rGFA. Both tube map layouts run only on a graph with
  paths (`hasTubeMapPaths` in bandage-core's `tubeMapLayout`). A minigraph rGFA
  has none, nor does a segments-and-links or format 2 cut, since gfa-to-tabix
  writes no P or W lines into one. Such a graph reads its GAF and `graph.reads`
  holds the records, but the layout falls back and draws none. A whole GFA with
  P lines and a walk-file track draw them. The likely route is a backbone path
  per stable sequence, its rank-0 segments in `SO` order, for the tube map to
  lay the reads against. The add-track workflow's reads field stays GBZ-only
  until then, since its indexed GFA choice cuts without paths.
- Fetch reads only for the tube map layouts. A track that names reads fetches
  them in every layout (`namesReads` in `pane/loadActions.ts`), though only a
  tube map draws them, so a switch into a tube map then has to fetch.
- Keep mismatch text visible in a squeezed track; today it shows only once the
  track is dragged taller.
- Add a hover leader on read marks.
- Genes per haplotype as GAF transcripts:
  [genes-per-haplotype-through-gaf.md](genes-per-haplotype-through-gaf.md).
