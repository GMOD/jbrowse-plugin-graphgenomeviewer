---
name: decode-off-reference-charcoal
description:
  Walk rows paint off-reference sequence one charcoal, so most of a KIV-2
  expansion is a dark bar; give the charcoal a meaning a reader can decode.
---

# Decode the charcoal in walk rows

- Walk rows paint shared sequence in the reference-position hue and everything
  off the reference charcoal. On KIV-2 most of HG00133's 147 kb is charcoal: the
  extra repeat copies
- Colin called the view compelling and wants the charcoal decoded too
- Candidates, none measured:
  - place off-reference nodes on GRCh38 by k-mer homology and draw them in the
    ramp hue, visibly distinct from shared sequence
  - shade by how many haplotypes share them
  - node-identity colours
- An encoding that is only a function of x tells the reader nothing new
- The call: shade off-reference sequence by how many haplotypes share it, from
  the walks the cut already holds. Homology placement needs an aligner pass and
  node-identity colours say nothing a reader can compare across rows
