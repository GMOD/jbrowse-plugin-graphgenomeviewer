# How it works

The plugin runs the same JavaScript as
[panbandage](https://github.com/GMOD/panbandage) and
[ggbandage](https://github.com/GMOD/ggbandage).
[graph-fmmm-layout](https://github.com/GMOD/graph-fmmm-layout) holds Bandage's
own force-directed layout (FMMM), compiled from C++ to wasm, and bandage-core
bundles it next to the reference-anchored layouts from bandage-core and
graph-stress-layout.

## Libraries

- [@jbrowse/bandage-core](https://github.com/GMOD/bandage-core) (npm): bandage
  layout and drawing engine
- [@jbrowse/tubemap-core](https://github.com/GMOD/tubemap-core) (npm): tube map
  layout
- [@gmod/gfa-tabix](https://github.com/GMOD/gfa-tabix-js) (npm): walk file
  reader
- [@gmod/gbz-base](https://github.com/GMOD/gbz-base-js) (npm): `.gbz.db` reader

## Graph layout libraries

- [@jbrowse/graph-stress-layout](https://github.com/GMOD/graph-stress-layout)
- [@jbrowse/graph-fmmm-layout](https://github.com/GMOD/graph-fmmm-layout)

## Data preparation

- [gfa-to-tabix](https://github.com/GMOD/gfa-to-tabix): writes walk files and
  segment indexes from a GFA
- [gbz-haplotype-index](https://github.com/GMOD/gbz-haplotype-index): names
  every walk in a gbz-base cut
- [gfa-to-pairwise-paf](https://github.com/cmdcolin/gfa-to-pairwise-paf-rs):
  graph to PAF, for synteny views

[Data and track config](data.md) covers preparing a graph for the plugin.
