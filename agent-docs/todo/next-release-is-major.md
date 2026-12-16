# The next release is a major (13.0.0)

6b320bcf made the GfaTabixAdapter `uri` shorthand resolve `<uri>.graph.bed.gz`
when `format` is unset; a config whose `uri` names an older `.segs.bed.gz` and
`.links.bed.gz` pair now needs `"format": 1`. The commits carry a
`BREAKING CHANGE:` footer, but git-cliff marks breaking changes only in
conventional commits, so the generated changelog will not say it: write the line
into the release notes by hand.

Ship it with gfa-to-tabix 6.0.0, which writes only the one file. Delete this
file in the release commit.
