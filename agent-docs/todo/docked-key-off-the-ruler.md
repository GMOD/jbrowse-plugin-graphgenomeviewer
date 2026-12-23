---
name: docked-key-off-the-ruler
description:
  Beside the docked key the graph is drawn narrower than the ruler, so a mark's
  place read off the ruler is wrong, by about 200 kb in a 3 Mb view.
metadata:
  category: visual-call
  area: key
  first_move:
    "Draw arabidopsis Chr1:19.6 Mb at 3 Mb and human CTRB in stress with
    `legend.placement: 'overlay'`, and compare each arrow with the ruler."
  order: 4
---

# Marks beside the docked key don't line up with the ruler

The key's column takes room from the graph and not from the ruler or the
reference strip (see [GRAPH_TRACK.md](../reference/GRAPH_TRACK.md)). On a 1,386
px track the graph got 1,160 px, and only its colours say so. A first-time
reader read the dog chr11 inversion as 8.22-10.0 Mb where it was drawn for
8.65-10.86 Mb.

| Arrow                         | Under the ruler at | Drawn for        |
| ----------------------------- | ------------------ | ---------------- |
| arabidopsis Chr1, a 3 Mb view | 19.37-19.43 Mb     | 19.58-19.64 Mb   |
| human CTRB, chr16             | 75.204-75.217 Mb   | 75.206-75.223 Mb |

Making `overlay` the default for stress would give the graph the ruler's width.
The key can then cover the graph's right end on a short track, and a layout's x
is still not bp, so measure what offset is left before changing it.
