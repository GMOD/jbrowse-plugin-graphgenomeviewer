# The next release is a major (13.0.0)

6b320bcf made the GfaTabixAdapter `uri` shorthand resolve `<uri>.graph.bed.gz`
when `format` is unset; a config whose `uri` names an older `.segs.bed.gz` and
`.links.bed.gz` pair now needs `"format": 1`. The commits carry a
`BREAKING CHANGE:` footer, but git-cliff marks breaking changes only in
conventional commits, so the generated changelog will not say it: write the line
into the release notes by hand.

Ship it with gfa-to-tabix 6.0.0, which writes only the one file. Delete this
file in the release commit.

It also carries bandage-core 31.0.1 to 31.4.0. Show the owner a before and after
of the figures first (`scripts/shoot-figures.mjs --compare`): the key loses its
"sites under 1 kb folded" line and the graph takes the space, at GSTT1 over 300
kb the 2.2 kb node draws as thick as its 464 haplotypes, and a skip in a graph
without walks draws solid near-black where it was dashed, its key arch solid
too.
