---
name: say-link-overlaps-in-the-key
description:
  A plain GFA whose walks cross overlapping links draws them too long, and the
  plugin doesn't say so. bandage-core has the sentence.
metadata:
  category: visual-call
  area: key
  first_move:
    'Draw `walkOverlapsText(graph.walkOverlaps)` as a note in the key, where
    `walkOverlaps` is set, and show it before and after.'
  order: 6
---

# Say in the key that link overlaps are counted twice

Where an `L` line states an overlap, such as `500M`, and a walk crosses it, the
lengths and positions along that walk are too long. bandage-core sets
`Graph.walkOverlaps` (`{ walks, largestBp }`) on such a graph and leaves it out
otherwise. panbandage prints the sentence as a note in its key, at most 240 px
wide so that it doesn't squeeze the drawing.

A graph read from an indexed walk file can't have this, since gfa-to-tabix
refuses such links. None of the GFAs tracked in our repositories has both
overlaps and walks, so this is not urgent.
