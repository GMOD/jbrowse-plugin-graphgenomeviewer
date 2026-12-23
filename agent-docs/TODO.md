---
name: todo
description:
  Index of the open action items in todo/, grouped by what to do first. Read
  when picking up work, and before filing anything new here.
---

# Todo

One file per item under [todo/](todo/). Each carries its table row in its own
frontmatter: `metadata.category` picks the table, `area` and `first_move` are
the columns, `order` is where it sits. This index has no generator, so add or
remove a row here when you add or remove an entry.

Commitment, not size, separates an item here from a proposal in
[ideas/](ideas/).

## Ready to take

| Item                                                                  | Area     | First move                                                                                                                                               |
| --------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Circular contigs](todo/circular-contigs.md)                          | circular | Add an optional `Graph.circular`, set at load when a link joins the reference path's last step to its first, with the five ring fixtures as tests.       |
| [Drop the gate's save workaround](todo/pan-steady-save-workaround.md) | gates    | Check the hosted jbrowse-web holds jbrowse-components `3275d7df94`, then delete `persistConfigurationNow` from `scripts/pan-steady-gate.mjs`.            |
| [WebGL2 backend](todo/webgl2-backend.md)                              | drawing  | Copy bandage-core's scripts/render-lab/glPrototype.ts to src/renderer/WebGL2Renderer.ts implementing `Renderer`, and point the lab's 'gl' painter at it. |

## Needs a visual call

| Item                                                                   | Area     | First move                                                                                                                                |
| ---------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| [Halo behind arrowheads](todo/halo-behind-arrowheads.md)               | drawing  | Prototype the barb-only stroke and look at an abutting joint.                                                                             |
| [The tube map's arrow marks](todo/tube-map-arrow-marks.md)             | tube map | Start the heads past a bundle count of drawBundleCounts, or move the count, and shoot a route-bundled inversion before and after.         |
| [Marks beside the docked key](todo/docked-key-off-the-ruler.md)        | key      | Draw arabidopsis Chr1:19.6 Mb at 3 Mb and human CTRB in stress with `legend.placement: 'overlay'`, and compare each arrow with the ruler. |
| [The tube map names no inversion](todo/tube-map-names-no-inversion.md) | tube map | Label the inversion at human CTRB, chr16:75.195-75.235 Mb, in the tube map and show it before and after.                                  |
| [Link overlaps in the key](todo/say-link-overlaps-in-the-key.md)       | key      | Draw `walkOverlapsText(graph.walkOverlaps)` as a note in the key, where `walkOverlaps` is set, and show it before and after.              |
