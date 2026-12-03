---
name: tube-map-reverse-strand-walks
description:
  A walk on the reverse strand end to end carries backwards heads on every node
  in a tube map; turn it round only if real graphs show such walks often.
---

# Reverse-strand walks in a tube map

- A walk that reads its whole cut against the reference strand runs every box
  right to left, as `docs/tube-maps.md` says. With
  [the backwards heads](../../todo/land-tube-map-backwards-heads.md) it carries
  heads on every node, which is true but heavy.
- Colin's lean (2026-12-03): such walks are rare, or a sign of a contig never
  oriented to the reference, so probably not this plugin's concern.
- The number that would reopen it is the share of walks that read most of their
  bp reversed, measured on a real minigraph-cactus walk file (HPRC, on ada). The
  one local example is GI262359905 in bandage-core's
  `test_data/cactus/cactus_240_280.gfa`, a slice of sequenceTubeMap's test data.
- If that share is high, show before/after shots before choosing a fix. The fix
  would turn such a walk round in `tubeMapTracks`
  (`bandage-core/src/layout/tubeMapLayout.ts`): reverse its steps and flip each
  strand. That changes the documented picture. Core's `unstranded` cannot do it,
  since it merges links that differ only by strand and would erase the inversion
  too.
