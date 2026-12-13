---
name: walk-departure-in-sample-rows
description:
  bandage-core 30.3.0 fixes Sample rows leaving CFT073's row empty at E. coli
  chr:1,004,651-1,004,740; only moving jbrowse-components' figure back to the
  walk track remains.
metadata:
  category: ready
  area: walk files
  first_move:
    "Point jbrowse-components' figure `pangenome/pggb_locus_sample_rows` at
    `ecoli_pggb_walks` and check CFT073's row draws."
  order: 4
---

# A walk departure in Sample rows

bandage-core 30.3.0 fixes the drawing: a walk-file departure's steps stay apart
where they break, so the loose ends either side of it draw. Only the
jbrowse-components figure move remains, and with it this note goes.

Where it stood before the fix:

- Repro: jbrowse-components' `demos/ecoli_pangenome/config.json` track
  `ecoli_pggb_walks` (hosted walk file `ecoli_pggb.K12.walks.gz`), window
  `chr:1,004,651-1,004,740`, layout Sample rows.
- Actual: CFT073 gets a row label and no mark.
- Expected, as the segment index over the same graph (hosted
  `ecoli_pggb.graph.bed.gz`) draws it: a bar on CFT073's row over the K12 span
  it skips, and CFT073's own node `416848` (93 bp, walked by CFT073 alone) where
  it rejoins K12 at 1,004,686, inside the window.
- The walk file's CFT073 records around the window include
  `K12#1#chr 573859 1211630 departure CFT073#1#chr 1397321 22017 ...`, 638 kb of
  K12 against 22 kb of CFT073. Whether the cut misses the rejoin because of that
  record or for another reason is the open question; read the cut before
  guessing.
- jbrowse-components' figure `pangenome/pggb_locus_sample_rows` reads the
  segment index through a session track until this is fixed; move it back to
  `ecoli_pggb_walks` after.
