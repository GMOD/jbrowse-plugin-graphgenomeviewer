---
name: reads-on-an-rgfa-or-a-standalone-gfa
description:
  GAF reads now reach GfaTabixAdapter tracks and whole GFAs; the reads
  follow-ups remain, from fetching only for tube maps to genes per haplotype.
---

# Reads on an rGFA or a standalone GFA

Built: a `GfaTabixAdapter` track (`readsLocation`, or the `reads` shorthand) and
a GFA opened with **Add → Graph genome view** (the view's `readsLocation`, named
in the import form) take a GAF read whole, up to 50 MB, through `GafFile`,
picked by the cut's own segment names (`s1`, `s2`, … on a minigraph rGFA). The
whole GFA's reads are read on the main thread with the file.

## The reads follow-ups, which remain

- Fetch reads only for the tube map layouts. A track that names reads fetches
  them in every layout (`namesReads` in `pane/loadActions.ts`), though only a
  tube map draws them, so a switch into a tube map then has to fetch.
- Keep mismatch text visible in a squeezed track; today it shows only once the
  track is dragged taller.
- Add a hover leader on read marks.
- Genes per haplotype as GAF transcripts:
  [genes-per-haplotype-through-gaf.md](genes-per-haplotype-through-gaf.md).
