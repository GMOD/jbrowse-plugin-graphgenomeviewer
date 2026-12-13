---
name: walk-departure-in-sample-rows
description:
  On a walk-file track, Sample rows leaves CFT073's row empty at E. coli
  chr:1,004,651-1,004,740, where the segment index over the same graph draws
  CFT073's route.
metadata:
  category: ready
  area: walk files
  first_move:
    'Load the E. coli pggb walk track at chr:1,004,651-1,004,740 in Sample rows
    and log what the cut returns for CFT073#1.'
  order: 4
---

# A walk departure in Sample rows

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
