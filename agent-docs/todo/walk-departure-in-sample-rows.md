---
name: walk-departure-in-sample-rows
description:
  Sample rows leaves a haplotype's row empty where its walk-file departure spans
  the whole window, so a deletion the window sits inside draws nothing.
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
  `chr:1,004,651-1,004,740`, layout Sample rows. CFT073 gets a row label and no
  mark.
- The data is there: the walk file has a CFT073 `departure` record from K12
  573,859 to 1,211,630, and the MAF shows CFT073 absent over the window's left
  half. gfa-to-tabix writes departures so a reader still sees a haplotype that
  skips a deletion the window lies inside.
- The segment index over the same graph (hosted `ecoli_pggb.graph.bed.gz`)
  draws the skip as a bar on CFT073's row, so jbrowse-components' figure
  `pangenome/pggb_locus_sample_rows` reads it through a session track until this
  is fixed; move it back to `ecoli_pggb_walks` after.
