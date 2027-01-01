---
status: Accepted
summary:
  'Walk rows, a bar per haplotype read from the graph, are removed; a row per
  haplotype is a multi-way synteny row'
---

# ADR-050: No walk rows

## Status

Accepted (2027-01-01). Supersedes [ADR-043](adr-043-walk-rows-as-spans.md).

## Context

The `walkrows` layout drew one bar per haplotype from the graph's walks, and
"Show walk rows under the graph" drew the same bars under a layout of nodes.
They had ribbons, letters, sections by a sample table column, repeat tiling and
gene boxes of their own. JBrowse's `MultiWaySyntenyDisplay` also draws a row per
haplotype, with ribbons and genes, and this plugin's haplotype lanes feed it.

Measurements are in ggbandage's
[ADR 0001](https://github.com/GMOD/ggbandage/blob/main/docs/adr/0001-haplotype-rows-come-from-an-aligner.md),
which compares both kinds of row with minimap2 alignments. In ordinary regions
the walk rows' ribbons were right. At loci where copies differ in number, such
as KIV-2 and amylase, they left out sequence that an alignment joins.

## Decision

Walk rows are removed on 2027-01-01, with the strip, their cut (`walkRowRuns`)
and the `rows` and `repeats.key` spec keys. The reason is the maintainer's
choice: a row per haplotype should be a multi-way synteny row. The ribbons'
accuracy alone would not have been a reason.

- A row per haplotype is a haplotype lane (`GfaWalksSyntenyAdapter`,
  `GbzBaseSyntenyAdapter`)
- At a copy-number locus it is a minimap2 alignment of the haplotypes' sequences
  in a `MultiWaySyntenyDisplay`

## Consequences

- No graph display draws a repeat's copies as tiles, or a genotyped allele
  against a walk's length
- `repeats.data.track` stays, since a bubble is named by the repeat array it
  lies in
- A sample table column splits and colours tube maps alone
- A cut of every haplotype over KIV-2, 4.41 M steps, is over `walkStepBudget` in
  a tube map or Bandage's drawing, and is drawn folded to threads
