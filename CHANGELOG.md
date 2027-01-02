## [19.1.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v19.0.0...v19.1.0) (2027-01-02)

### Bug Fixes

- An exported figure keeps the whole of its highest gene's name, which lost its top 12 px to the band kept for the reference strip ([aed8444](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/aed84446b567a677adf91a4e74eda064074bb08e))
- A track's key runs its titles and classes along one line and takes the track's width, so it no longer scrolls, overprints a gene count or changes height as the view pans ([41f805b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/41f805bf6b3a1729742b1890e8d189c79abdba04))
- A track's key keeps its size under the pointer, fading a haplotype the hovered node is not on, and its rows fit at every width ([33462e5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/33462e5079b56b86eff3738a07caea72c3fc1a36))

### Chores

- Take @jbrowse/bandage-core 46.1.0 ([eae7e36](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/eae7e364b6a72675f8d1552d1dd2002f3290785e))

### Documentation

- What two runs of the browser suites at once need ([3edf209](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3edf2092bc3a4bcbdc2ed4b4253629a7519e99d0))
- The figures drawn again with the two-line key, whose tube maps and short tracks gain the height it gave up ([17529aa](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/17529aad754eb072f42be688f7bb673ec9756859))
- BandageJS is named by its own name ([6e0d7b1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6e0d7b1b9f33c7f5e3a9881710d3d9764575808f))

### Features

- A track's key is two lines: what each symbol means, and under it in grey what is said of the drawing beside the layout switch ([a1902b2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a1902b2859a9bf66bcf73ea252449d1554fe6a47))
- A track's key says its position colours run over what is loaded, "160.37-160.76 Mb on GRCh38 chr6 (393 kb loaded)", where the ruler over it shows less ([afe0817](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/afe08172752ff8762172f9f06843f59f26794692))
- The band a track leaves its key is two lines tall, as the key now is, so a short track takes 34 px less and FMMM draws up to 12% larger ([2c8f3e8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2c8f3e864785aa21f703f1171e0fb0fd3d5b866e))

### Tests

- The key's height where its headings took three lines ([ba4a9b4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ba4a9b476a33d364bad275e1e2baabb214f0802a))

## [19.0.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v18.0.0...v19.0.0) (2027-01-01)

### Bug Fixes

- The key says what the "hap." in a size label counts, with a haplotype highlighted too, and draws a band's pale stretch dark to pale ([97b6c23](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/97b6c23ddb9b8d4a64d3983560cc065c248bca8e))

### Chores

- Take @jbrowse/bandage-core 46.0.0 ([89189a7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/89189a7d0556a603de97d31dbbc737faef80efc3))

### Documentation

- Nineteen figures drawn again, with the layouts named FMMM and Stress, the haplotypes a skip stands for and tubes that turn less ([fe8f990](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fe8f990eda0fc8c77506207da0c3b41687fbe927))

### Features

- The layouts are FMMM (Bandage-style) and Stress layout in the key's switch, the Layout menu and the settings alike ([1d42670](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1d42670af8c186eef3ef00e3d78dc141c7c98a3d))
- **BREAKING** Walk rows are removed: a row per haplotype is a haplotype lane, or an alignment in a MultiWaySyntenyDisplay ([f698142](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f698142ef3f939c4c866a2104c801fd432f16de0))

## [18.0.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v17.1.1...v18.0.0) (2027-01-01)

### Bug Fixes

- The walk rows' key names the ribbons, salmon for the same stretch and blue for one turned round ([9d5dd21](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9d5dd211657721aa8885eae267673c36f1c55b6a))

### Chores

- Take @jbrowse/bandage-core 45.0.0 ([ed20f8d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ed20f8dd5dec1d8d605f0640266ae6ae45c5ac57))

### Features

- **BREAKING** A length on a graph folded to threads says how many haplotypes have what it is on, as "skips 94.2 kb, 373 hap.", and the key what that counts ([d56ada8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d56ada8a25e1ffa61b66422ade5278565ff46a5d))

### Other Changes

- The @jbrowse packages at 5.0.0-rc.5 ([2c7798d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2c7798da63692f92a6ab167a32c47c91d7f62a14))

## [17.1.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v17.1.0...v17.1.1) (2027-01-01)

### Bug Fixes

- A skip that the window's edge cuts has as many of the haplotype's own bases as leave what the whole skip shows there ([17f1b3f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/17f1b3f8d72e5c76024e23f2bab4fc49201fda29))

### Chores

- Take @jbrowse/bandage-core 44.0.0, whose walk row ribbons are salmon, and blue where a row walks the stretch backwards ([d2b08ae](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d2b08aeddc47b7489d681b210f1cc61d40d75658))

## [17.1.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v17.0.1...v17.1.0) (2027-01-01)

### Bug Fixes

- A lane read against the reference says nothing where the list of moved copies has its haplotype down as having near by what the graph has it skip ([3257850](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3257850324918cdc2d15bef878858d1a522d0fff))
- Lanes read against the reference are not drawn where the track's list of moved copies cannot be read, and the message says why ([35a141e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/35a141eb8ffddcaf2962e23fc3ba48f28dae7222))
- A lane read against the reference states no change across the reference's own N, where JBrowse hands it the assembly's sequence ([d22994e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d22994e53e7692c01330e1a84a2588724acfd799))
- A skip or an insertion of 10 kb or more is stated by the lane pieces either side of it, not only cut out between them ([6992c32](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6992c320ba9e08834454e32a1b6c3c78d828b56e))
- Lanes read against the reference are not drawn where the reference sequence cannot be read, and the message says why ([a86616b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a86616bc68dc6d0ad8a793e7ecd2513931be8386))

### Chores

- Take @jbrowse/bandage-core 43.1.1, @gmod/gfa-tabix 14.10.0, @jbrowse/graph-fold 6.3.2 and @gmod/bgzf-filehandle 6.9.0 ([03bd78b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/03bd78ba0e921ac8bc4761034b3178c85bc7facb))

### Documentation

- Every figure on 17.0.1, and a graph view with a reference is said to draw it level ([57f90fb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/57f90fb9ddfc08f23133d7bc23fa70a4bedf3460))

### Features

- A small variant of an insertion is left out as one of the reference is ([4b5596c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4b5596ccff7bd5b4a4038f0b330ec03d1015d27c))
- A lane read against the reference states the part in the window of a skip that crosses its edge, for a JBrowse that keeps it ([650937b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/650937b951bf3a9ea6b4e677ead266bbbe0ab783))

### Performance Improvements

- The clip reads the gaps beside a record's pieces in one pass, where it walked the record again for each ([c7cb83e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c7cb83e19b5f45f43010747c31562db1e377138a))

## [17.0.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v17.0.0...v17.0.1) (2026-12-31)

### Bug Fixes

- A haplotype highlighted on a thread it shares colours, keeps and labels its own walk row, and walk rows following the highlighted haplotypes are no longer empty ([55c3420](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/55c3420704219214d0fb94cde158af417b9df732))
- The SVG export leaves out the wash over a selected node's genes, and writes the length of a skip that runs out of the view as large and bold as the screen does ([387df8c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/387df8ca41c8075f17036055280844183291b791))
- Haplotypes' genes come back when the view pans off a cut and returns before the next one lands ([0aeccf8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0aeccf8022da7c9386cac2551c60f9f4d2db85a4))
- The segments lane sizes a window over a collapsed repeat, where the walk file refused to and the lane showed its error ([c45131d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c45131d85fac9f670e46dc081567ded45065b90c))
- Where both haplotypes of a sample share a lane and both were read as length only, its records say so of both ([3e15d3d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3e15d3d76c6cc1b45823c9154cfdacd32d4ac771))
- A graph view opened from a track no longer outlines the track's pinned bubbles across that track ([e8ffc2e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e8ffc2e58e90806d942a1228e601c706227a8096))

### Chores

- Take @jbrowse/autogen 2.0.3 ([efff468](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/efff468ab367a91dfeedd7cdbf2dd199118e9392))

### Documentation

- Say why a hosted pane's setTransform and zoom still reach the host ([9e99fd3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9e99fd3169335c3657e50fa0e2e73c1cb2496344))

### Refactoring

- A refused cut keeps the cut options it was refused under, in place of six setters that each forgot it ([ef8eb58](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ef8eb581e0e335463324d0e32dcac169e6f9e664))
- Three grouping loops are Map.groupBy, the engine names a record that a third engine would have to join, and a view nothing read is gone ([b5eaa1d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b5eaa1d471e3b86fe27253fc4e25fb525630ad35))

### Tests

- The host checks and figures read the walk file the hosted config names, with gap marks ([91e8838](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/91e88380b18b1f3c1d5d767d3afd77fe2087e0ad))
- The pan and fit gates fail where the host never loaded the candidate bundle ([df4ba38](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/df4ba38a56baa66f14f0a5f2cb989b8a1084ce8d))
- The closed view's read is held until the test lands it, where a busy machine outlasted its 200 ms ([33a2be1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/33a2be1e1bbb32de6bfe4a62fe6b5cf2d23fec13))

## [17.0.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v16.3.0...v17.0.0) (2026-12-31)

### Bug Fixes

- A graph track drawn with stress lies under the linear view's ruler, each base of the reference at its bp, and only height is fitted to the track ([78c5b53](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/78c5b533cfde4dd68289daa1dd2ac7ab6c72087f))
- With haplotypes highlighted each skip keeps its length, and its arrow where it leaves the view ([50ac6ae](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/50ac6aea13242411d9c5d1b6ea9ddca5d9b68f34))
- A graph drawn under the linear view's ruler starts at the top of its track, under the row of buttons, and leaves its spare room below ([2e32d07](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2e32d0761dd458a7f10cb822b39e6a14ed8e8580))
- The ruler is given the contig in view, and the fit gate holds a ruled drawing's height ([562fb5c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/562fb5c6719c0e3194f65422760a96a215a7c25b))
- On the ruler a bubble's leader drops to the reference under it ([905ceaa](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/905ceaab17aae27fc8d5f34496fc452ce61de7c2))

### Features

- The track draws the tip of a skip that runs out of the view, and its tests hold gene names to exons in view ([54f8d67](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/54f8d6728983b8547729bae85994df86c5def625))
- A base keeps its colour as the view pans: in a track, position colours go once round the hue circle in three snap levels, by absolute bp ([798b19c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/798b19cc09c6eeff80587767b47bef6cef1886c9))
- A track's position colours run from green to violet and back, over two held cuts' width ([05495e8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/05495e8035a94dd219a3aa9f12532a09017d6c66))
- A gene's exon boxes are those of the transcript JBrowse's gene track shows, MANE Select where there is one ([a836d9d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a836d9d56bd1efff3004c375fe412ef908058c77))
- The length of a skip that runs out of the view is written larger, in bold ([777104d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/777104de987e680cb48cc9c4dbf4b8a00b182a9a))
- The two force-directed layouts are named for what the picture does, Reference straight and Settled freely ([4bfe4d9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4bfe4d9800177801a5fb7943af9c1700f2485261))
- A size label says what its number is, counting replaced reference from the size the key says is hidden ([5846394](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/58463940d6b38108cd6a8c6af3bc22bdb84c1088))

### Other Changes

- The graph view draws a graph with a reference level, as the track does ([6004382](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/60043828be99be383c31a6ac2b7f2bbffdbeff6c))
- Take core's exon outlines, which need no span ([918dc09](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/918dc093ea4bcbef5035e32f65b3707c0ff9312c))
- Core places the drawing on the ruler, unfinished when its builder stopped ([1506bfb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1506bfbe645f625dd34926b3bd2d7a8a9a1cf28c))
- Ruler checks run at both widths through a pan, a zoom and a flip, on the drawing core places ([cdc9926](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cdc99265dd49326a07907a1d361bb2d80f315e38))
- Links and skips are drawn 1 px wide, a Bandage drawing's links too: takes bandage-core's one link width ([457def7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/457def77c8a24d1d4352d82b9f8da89f6cc35054))
- The key draws a skip's row in the dots the graph draws it in ([90c28d6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/90c28d6a63e4898fffcfc0e516a097f892279b2e))
- Haplotype threads' nodes are up to 7 px thick, where they were 14: takes bandage-core's thinner fold ([668a647](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/668a647c48f05a42ce9b22905fb128c27bcca009))
- The key no longer says which genes on a loop it leaves out ([fa7c959](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fa7c9599efa252e05ee09036dbefc313f9e58ddd))
- Bandage-core 43, and the @jbrowse packages at 5.0.0-rc.4 with mobx-state-tree 7 ([d37a12f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d37a12ffb8dc41596944fc400f438b88d60a42a1))

### Reverts

- Position colours run over the stretch drawn again, a full rainbow, as released ([c05c40f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c05c40f1d5cc96c5be0d61e06098d99b6d345615))

### Tests

- Genes on one point are named in full in one chip ([72ce7ca](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/72ce7cab89dcf96019b3f94b0b4d8cffefad4d96))
- The gates read a ruled drawing by its two scales, and the engine's e2e fixture asks for the engine ([9f9b7c8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9f9b7c8ad2ba0c581eb049ff22f06d0a20c710a5))
- The pan gate compares what a base takes on screen, and the fit gate what a loop's own length is due ([3687854](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3687854bac0cc77595c142e9ef2ca3e5dc98da59))
- Threads are curves through every point by the engine that keeps every point ([9fdd455](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9fdd45591b1464db2934781c4ae9695b90721246))
- The ruler test and the fit gate hold a cut whose last haplotype goes on alone past the reference ([00cf97c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/00cf97cc5c2854c27f353632051f2bc8caca6593))
- The hover box has a test id, and a haplotype's contigs share a lane on JBrowse 5.0.0-rc.4 ([d996f94](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d996f9468ee7cdffc296855b00c089f96e75d2a8))

## [16.3.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v16.2.0...v16.3.0) (2026-12-28)

### Features

- Haplotype lanes ask the display for every contig of a haplotype, side by side on its lane ([1e8143a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1e8143a688eff67c08a70039403e590eee7067ad))

## [16.2.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v16.1.0...v16.2.0) (2026-12-28)

### Chores

- Take @gmod/bgzf-filehandle 6.8.8 ([dd9d81a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dd9d81af5a10f678e98d174a969b134078a74783))

### Documentation

- Redraw the maize founders' force figure, which the arrow rule of bandage-core 40.3.0 changed ([e2c0b23](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e2c0b23cf241b679919c127288f83add49bda322))

### Features

- Haplotype lanes are drawn over a whole chromosome, from the haplotype paths of the track's events file ([8dda562](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8dda562798a7eaa8157aab33b7f4042276725019))

## [16.1.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v16.0.0...v16.1.0) (2026-12-28)

### Chores

- Take @gmod/tabix 3.13.4 and @gmod/bgzf-filehandle 6.8.7 ([64b7215](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/64b721524cecf7e2213be2ac1c6b0da4d5eae985))
- Take @gmod/gfa-tabix 14.8.0 and @jbrowse/graph-fold 6.3.0, whose reads fold small changes away ([de182cd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/de182cdd6cc06ee29ac3792156bc8d7bc5441586))
- Take @jbrowse/graph-fold 6.3.1 ([a7688e5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a7688e57c058df9f7b458e448980819a689698b2))
- Take @jbrowse/bandage-core 42.1.0 ([6c67928](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6c67928cdf200a609d8158e93bb47abec537334a))

### Features

- A graph of haplotype threads is drawn over a whole chromosome, from the haplotype paths of the track's events file, and megabase windows read two to three times faster ([32c9a96](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/32c9a96f42ebb13c00cdfecb811c92c6cbfd69c6))
- A track with both a coarse pair and an events file draws the haplotypes' paths when zoomed out ([954bafd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/954bafd6ca7d3edda429affb3d43e022b1c938d0))

### Other Changes

- Preversion starts with own-deps, and our packages move to latest ([f9da3df](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f9da3dfafa351e2c4226ee33a6c3d883d07edcfa))
- The haplotype picker counts contigs as contigs: over a window where 33 haplotypes are in 66 pieces it said "1 of 66 haplotypes" ([cc3e80a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cc3e80a0522174bc81ea0a6b6e00622a811d6577))

### Tests

- An end-to-end suite draws a window over the bp cap from an events file's lines, and shows why a file of another walk file is not used ([0e9b748](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0e9b7486e36e17a51675a596f4875b482ab8eb26))

## [16.0.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v15.0.0...v16.0.0) (2026-12-27)

### Documentation

- The core commit names the branch here that its CI tests ([02ecc18](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/02ecc18b1e75be7752d387ade59a1eddf71a623a))
- Two pictures of a hovered allele redrawn, as the hover says which two bases of the reference it lies between ([68100b1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/68100b160c0e68d5f65c982cfb02d5f9bf5dc6d2))

### Features

- **BREAKING** A label says what a haplotype's walk does, skips 45.5 kb or adds 4.9 kb, and never deletion or insertion, in every species. A graph can have a haplotype skip a stretch that its own contig has near by, and nothing in the walks tells that from a loss ([42a1752](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/42a1752751f1900c4f791878f3930eacdf971519))

### Other Changes

- Bandage-core 42.0.0, whose labels say what a haplotype's walk skips and adds, and never deletion or insertion ([0a6fd53](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0a6fd533fbd9c596653acabad05ead57f4144628))

## [15.0.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v14.8.0...v15.0.0) (2026-12-27)

### Bug Fixes

- The reference's gaps are read off the list a .2bit keeps of them, 70 kB, for a view of any width. Past 1 Mb of read they counted as unknown and no skip was called a deletion: UGT2B17's 117 kb read "skips 117 kb, 229 haplotypes" in a view of 600 kb, and "deletion 117 kb" in one of 195 kb ([56b90c4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/56b90c4f8d3db1c83f533b94047460b239c203d4))

### Documentation

- The human config's gene files name KIR and FCGR genes from each haplotype's sequence since 2026-12-26, so the 28 kb loop at KIR has a name, KIR2DL5 ([95e2e0d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/95e2e0de76cb7f271885fe13447ac64feb13a40a))
- Config.md lists labels.carriers.show, new in bandage-core 40.4.0 ([c0a10de](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c0a10de0a1d6c8efb9c60ebae9f9054b79f797e6))

### Features

- A loop's label says how many of its haplotypes have the gene there. Where the five read all have it that is all who take the loop, GSTM1, 86 hap.; where they differ every one is read, FCGR3B, 43 of 82 hap. It had said in how many the gene is an extra copy: 82 for that FCGR3B, where 42 have one. Needs bandage-core's branch loop-counts released ([87c940f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/87c940f695eb7d994f8490713e2681b1e2007ea2))
- A track can name a list of moved copies, and no label then calls a deletion what a haplotype has near by, turned round or a little further on. movedCopies on GfaTabixAdapter and GfaWalksSyntenyAdapter (movedCopiesLocation) is read whole, once, beside the reference's gaps, and handed to the fold in the worker and to the fold of a cut in the view. At chr11:1.89 Mb the hover says skips 21.7 kb, has as much of its own beside it, 463 haplotypes, where it said deletion 21.7 kb. Where the list can't be read or does not fit the walk file, nothing is called a deletion or an insertion, the console says why, and the window is read again when it is next looked at ([0a756d4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0a756d43f08fcbaa39a73c38228335103fda1f59))

### Other Changes

- TypeScript 7.1.2 and tsrs 7.1.0, both out of prerelease, gfa-tabix 14.6.0, gfa 1.2.0, oxlint 1.99.0 and oxfmt 0.84.0. mobx-state-tree stays on 6, which JBrowse 5.0.0-rc.2 asks for: 7 would give the plugin a second copy ([e4b325e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e4b325e0a3de56606bff452484c85568d71b2ef9))
- Bandage-core 40.4.0: a wide view with a gap in the reference is folded in seconds again, where 40.3.0 froze JBrowse ([97a5103](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/97a5103f3c84dfe2eadf345698938338a923879c))
- Gfa-tabix 14.7.0, whose MovedCopiesFile reads the list of moved copies ([91c3800](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/91c3800825cd065c3affd80aa6d0078590e71251))
- Bandage-core 41.0.0: a gene on a loop is labelled with how many haplotypes have it there, and a list of moved copies tells a deletion from a stretch that a haplotype has near by ([3b007f7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3b007f7425f1eb5e548de4a53a43afae45da5c0f))

## [14.8.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v14.7.0...v14.8.0) (2026-12-26)

### Bug Fixes

- A gap in the reference is no longer drawn as sequence that haplotypes lack or have something else in place of. Human chr10:47.78 Mb said 47.4 kb in place of 90 kb for 459 haplotypes, where GRCh38 has 90 kb of N ([9be674d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9be674d3aafbe146563a777b915a37400a4bffdf))

### Documentation

- The hover's words for a deletion, as bandage-core 40.2.1 writes them ([6cc06f9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6cc06f9da08a57f46197a98befb72b0e8124ee3c))
- Five figures redrawn with bandage-core 40.3.0: arrowheads only on links that go back or turn strand, and the length of an inversion ([63e8fea](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/63e8fea49917289796693165012a83f2a474fd6a))

### Features

- A link has an arrowhead only where it goes back along the reference or turns strand, with bandage-core's next release, keyed "link goes back or turns strand". One was drawn wherever it fit, so at HLA-DRB small insertions had one and the 48.1 kb one none. `links.arrows.show: false` on a graph track draws none, and `links.arrows.every` one on every link with room ([3548226](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3548226dca79f9ce04085879297352e66e84a773))

### Other Changes

- Bandage-core 40.3.0: a deletion counts only the haplotypes that lack the sequence at the place, 46 and not 155 at C4 and 4 and not 347 at HBG1 and HBG2; an inversion gives its length; an arrowhead stands only on a link that goes back or turns strand ([488d240](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/488d2404067f30d0d341a579457fe743a05f50a5))

### Tests

- The hover's line of what a link skips is told from the event's label, which says skips too where it is no deletion ([faafba3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/faafba38128003bc3a9f610b7ee0ba74dd9f752a))

## [14.7.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v14.6.0...v14.7.0) (2026-12-26)

### Documentation

- A figure of GSTT1, which GRCh38 lacks, named on the loop of the 215 haplotypes that have it. No figure drew a gene on a loop, so a comparison of them could not have seen one go ([bf5a729](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bf5a729bff07379e737f81a0a12fbba6689b4155))

### Features

- A loop off the reference is named for the genes on it, their exons outlined, with how many haplotypes take it, read from the gene tracks of five of them: GSTT1, 215 hap. on the 54 kb insertion GRCh38 lacks. Where GRCh38 has the gene too, the label says in how many haplotypes the loop is an extra copy: 2 of 86 at GSTM1, where the other 84 skip GRCh38's, and 10 of 106 at C4 ([276e004](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/276e0040b43db6d7271bcc042566c2293fe40df1))

### Other Changes

- Bandage-core 40.2.0: siteGenes names the genes on a site off the reference from the annotation of a few of its carriers, and says whether the reference has each one too ([798f297](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/798f297622235c461aafaaccebf3fdd6ccbf4b9b))

## [14.6.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v14.5.3...v14.6.0) (2026-12-25)

### Bug Fixes

- A size written beside a tube map's narrow box points at that box, and only a box that would be 60 px wide at the ruler's scale has one. Each size lies over the next box and read as that one's, and four samples over CFHR, 115 kb, had a dozen of 1 to 4 kb ([e68b047](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e68b047c824426a6b39abeac120ce3dfaa451050))

### Documentation

- Figures redrawn with the key along each track's foot. In the map of reads the key covers the last 15 px of one box, where it hid a corner 250 by 170 px ([125f36d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/125f36da88ad15da1c148fe42a27b0712118e923))

### Features

- A tube map's key says what its boxes are: DNA the tubes inside share. A first-time reader could not tell what the black outlines were ([7542405](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/75424055a01ea968f424351f66ae933713d6f4cf))
- Anchored, Sample rows and the tube map on the reference start at the top of the track, close under the genes they line up with, and their key floats at the bottom right without moving them. Since 13.24.0 the drawing went below the key: at the MHC with one haplotype a tube map 40 px tall stood 200 px under its genes, and where the track was shorter the key lay over its right end, an exon of UGT2B17 with it. A tube map that fills the track squeezes by up to a third to stay clear of the key: at C4 with 60 haplotypes in 460 px, by 23%. The SVG export lays a key in a corner in two columns, as the screen does ([77fb457](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/77fb45708d500ce8d0928cb6e5b4ff920fafbd9d))
- A track's key is a flat strip at its bottom right in every layout, and the drawing has the track's whole width above it. FMMM, stress and the plain tube map gave it a column a fifth of the track wide, or lay under it. The strip lays its groups in as many columns as the width holds, with the layout switch in the corner in one place whatever layout it picks. A tube map that fills the track squeezes clear of it, by 12% at C4 with 60 haplotypes in 460 px, where it squeezed 23% for a key measured before it stopped wrapping. A force drawing is framed over a band for it that a pan does not change. `legend.placement: column` brings the column back ([5d29dd1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5d29dd1244a33c90bbc320403954889e8cd76790))
- A graph track is 600 px tall by default, where it was 520, for the key along its foot. At 520, and at 560, LPA lost the lengths of its 22.2 and 5.5 kb deletions, which a key in a column left room for. The pan-steady gate asks for a drawn link only where a counted one is in view ([ca4198d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ca4198d929bd376c2350ae1e4f90c21abddb9519))

### Other Changes

- Bandage-core 40.1.6: a haplotype is no longer said to lack reference, or to have something else in its place, where only a break between two alignments of its contig, or contig the graph lacks, lies between. Mouse chrX:31.4 Mb said 57.9 kb in place of 90.7 Mb. The key says where such haplotypes break off and how much of each the graph lacks ([d0a9f27](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d0a9f27efd5835e298b00273ac4d7cae7fc3da91))

### Tests

- The facet placement test waits up to 10 s for its layout. Its first case loads the layout engine too, and on a busy machine that passed the 1 s default ([3cd4ccb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3cd4ccb844cc3c0d4cb784676429ef05979b419a))

## [14.5.3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v14.5.2...v14.5.3) (2026-12-25)

### Other Changes

- Bandage-core 40.1.5: a bubble's label says when an allele's length is not known, for a gap in its assembly, as `1 bp or unknown length`, where the file counts such alleles (gfa-to-tabix 6.8.2). A gene's name at the edge of a tube map stays whole, where in a crowded row it was cut off, as ATP6V1G2-DDX39B's was in the HLA region. The cost is that a crowded row leaves out a few names, so that none is cut off. A tube map's box outlines take less time to draw on each frame of a pan or zoom ([176abf1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/176abf18d0fcb879aaef3917bda8523b88dc3456))

## [14.5.2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v14.5.1...v14.5.2) (2026-12-25)

### Other Changes

- Bandage-core 40.1.3: reference is no longer drawn as deleted where a contig's alignment breaks off and another picks up further along. Neither steps over what is skipped, and in mouse the strain had it in about two of five: chr6:20.15 Mb said a strain skips 59.6 Mb. Real deletions that only two alignments show lose their label too, as mouse chr14:69.5 Mb's 218 kb. Graphs from Minigraph-Cactus draw as before ([753575e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/753575e4f7aba2c16c090de9139d1119da6d9fd2))

## [14.5.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v14.5.0...v14.5.1) (2026-12-25)

### Bug Fixes

- A tube map's lengths and counts are no longer struck through by its variants' ticks, which are drawn under them, and a count has the white edge a length has. A box's length that the pane's edge would cut, or within 6 px of another, is left out ([6b54658](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6b546587cafdea7b17212cf441ec9f448f316c0c))

### Other Changes

- Bandage-core 40.1.2: small variants and narrow boxes crowded on a tube map shade it, where four samples over human CFHR, 115 kb, had solid black blocks. A tube map on the reference axis keeps boxes and genes near their bp where many short nodes sit beside a long one, and writes gene names beside each other, not over each other. Two costs there: curves are narrower in dense runs, and once the amylase genes' variants merge, AMY2A and AMY1A are drawn up to 81 and 45 px off. A read stored on the reverse strand no longer loops back at an insertion no haplotype shown has ([b5d417d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b5d417d532d9a180f1dac9e4401490a94b48a775))

## [14.5.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v14.4.1...v14.5.0) (2026-12-25)

### Documentation

- The runs of N a walk file needs come from gfa-to-tabix 6.8.0, which marks the ones inside a contig too ([579f041](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/579f0410a0a4488550c392ece30efce1804d3116))

### Features

- Haplotype lanes state no change across a gap in an assembly that the walk file marks, and a window inside one says so. It needs a JBrowse newer than 5.0.0-rc.2, and an older one draws the lanes as before ([b59b099](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b59b09940ce3f4d5be531f9f4cdbc824686aaf75))

## [14.4.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v14.4.0...v14.4.1) (2026-12-25)

### Bug Fixes

- A track is no longer shrunk to hold the whole arrow of an inversion that runs past its cut, or any link that joins reference the cut clipped away: human chr17:45.54-45.60 Mb drew at two thirds of the ruler's scale, its colours and genes off those above it ([a58581e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a58581eed005c79e2a26840f5d7d65cdb324f3f6))

### Other Changes

- Bandage-core 40.1.1: an inversion with an end past the view is drawn again, lost since 14.1.0, with an arrow that runs off the view on that side and the length of the whole inversion ([bffa872](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bffa8723431adcd2e8e0d95efbd27bdfb3d5e116))

## [14.4.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v14.3.1...v14.4.0) (2026-12-25)

### Features

- A walk stops at a gap in its assembly, so the reference across one is no longer drawn as deleted. It needs a walk file whose gaps are marked, which gfa-to-tabix 6.7.0 writes with --gaps ([b303b1d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b303b1d2dafa384f87feddd6258c26cd2f713250))

## [14.3.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v14.3.0...v14.3.1) (2026-12-25)

### Other Changes

- Bandage-core 40.0.1: two blocks some haplotypes read in swapped order are marked with no fold as with one, and named under FMMM, and a coarse tier's key says not every change is drawn, without "at this zoom" ([78ea6ef](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/78ea6ef4e84b1091575e9d697a0aae5d39dba731))
- Bandage-core 40.0.2: a name on two swapped blocks no longer covers the length of a deletion, an inversion of two blocks is no swap where strand is dropped, and a haplotype with two contigs there counts once ([8fef196](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8fef196452cba62057568227694e88484e47ce88))

## [14.3.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v14.2.0...v14.3.0) (2026-12-24)

### Bug Fixes

- A coarse cut whose events file did not load is read again when next asked for, where it was kept without its large changes for as long as the pane was open. A gene track whose filter does not compile or run leaves every gene on the graph and says so in the track's corner, where the graph's genes, key and SVG export all threw ([ab35b83](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ab35b8302d26f17e30969848f8a3ad0c6e4317f2))
- "Loading HG002#1" is no longer said after that load is stopped, its graph closed or its layout replaced by a change of setting, where the next file opened said it throughout ([1b5b190](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1b5b190599fb42a90cc2e5d2b78bbd77b67aa383))
- Lanes of paths named sample#contig go by the sample, as the walk file lists them, a reference guessed from a file's name gives way to the one the file holds, files picked in Chrome and Edge count as files, and a synteny view of two regions draws no deletion between them ([6d9d9cf](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6d9d9cfa6020a2af678fc13610149a99cd782ddf))
- An SVG export draws a tube map's faint outlines faint, pinned leaders, and no key where the key is hidden. Choose samples keeps the samples picked that this cut does not hold, and a loop's name is drawn where it is the only label ([38ecda1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/38ecda1a269213e95e8cc14f41815fb3e516071f))
- The graph view places what it draws, hovers and opens on the right bp: on a merged or folded tube map box, with x along another walk, and for genes named by another spelling of their contig ([5ced49a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5ced49abb3c74557c2f520b4968a6aa397672615))
- A pan or node drag whose release never reached the page ends on the first move with no button down, as after the browser's menu a Mac's ctrl+click opens, where the drawing went on following the pointer ([3cf0641](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3cf0641f098d8ad839094ade3a179a50f9f5094f))
- A whole GFA drawn merged in a force layout is drawn with all its boxes and reads in a tube map, as when opened in one, where the merge carried over and took the reads on the joined segments off ([6f66cb7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6f66cb76ec29cf336fa458bbd64c17c6b9325341))
- Over a graph folded to threads, pointing at any row of the strip finds the node that draws it, and a node is marked on every haplotype that passes it, where haplotypes sharing a thread had one row that answered ([a24fc8e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a24fc8ec89678fbfd14210a7bf600589271c390c))

### Features

- The graph track names, in its config notice, a key it states that changes nothing in any window, such as a scale beside a value or an order of panels with no panels, where it was ignored with no word. A key of a layout or part that is off, or a haplotype the window lacks, is not named ([f9b6e16](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f9b6e16ab5916900f501ffca44618cd6bb703499))
- The graph track names layout.along, data.frequencies, axis.show and legend.compact in its config notice where a config states one, which it keeps for the tools that share its spec and does not draw ([5b2b06a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5b2b06a7554356eea2dd19259511c00acf2cbef0))

### Other Changes

- Bandage-core 39.2.0, whose big insertions are smooth loops, whose force layout is drawn 2.1 to 2.5 times faster and keeps its sides as a track pans, and which needs a browser with WebAssembly SIMD: Chrome 91, Firefox 89, Safari 16.4 or later. The gene colour tests take an ink written as rgba() or as hex ([4ca86fd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4ca86fd694e3f11c2f8ede9e3df83e16cebffe16))
- Bandage-core 39.3.0, whose changes are to the haplotype figure, which the plugin does not draw, and to how a gene's colour is written in an SVG figure ([6c1fa8a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6c1fa8a631a299b0485eeb9f03dd3ab35529bbca))
- Bandage-core 40.0.0 and gfa-tabix 14.4.2: a fold's labels count the haplotypes that span the variant, a folded tube map has each haplotype where it is on its own contig, an unrolled one keeps to the reference's own nodes, and a cancelled read of a one-file graph no longer fails the reads waiting beside it ([3b8b68f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3b8b68fc41c79ddc449b08da4d6498837925fb81))
- The @jbrowse packages the plugin builds on are 5.0.0-rc.2, the newest release and the oldest host it supports, in place of 5.0.0-beta.25 ([85aeb6e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/85aeb6ebb7a8c1a980429dcd83e0bf48f588b7de))

### Tests

- The end-to-end suites run by default on the newest JBrowse release in scripts/hostReleases.mjs, 5.0.0-rc.2, as CI's do, where they ran on 5.0.0-beta.20, older than the plugin supports ([b2b47e7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b2b47e7f951728779b755560afe85f104d5b954f))

## [14.2.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v14.1.0...v14.2.0) (2026-12-23)

### Bug Fixes

- A gene on the graph takes the colour its track gives it or stays gold. A field is read off the transcripts before the gene, as the track reads it, a callback off the coding parts, and a gene with no value takes the track's own colour for one. A gene whose transcripts the track paints apart, or whose value it deals a colour, keeps its gold outline. A filled gene lights with its node, hovered or selected. No key prints an expression, one that does not compile is said in the track's corner, and `legend.invalid` names a colour key's row for what has no value ([20cf27a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/20cf27ad70094d2491096882c6df2e3661c44894))
- The graph track's nodes.encoding.color takes legend.invalid, which docs/genes.md states and the track refused with its whole node colour ([5f3b6f1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5f3b6f17681b18585cc5514fa70eddfb5b7e144d))
- A gene colour stated by `gene` reads the gene's name where its row has no such attribute, where it was greyed ([dafd192](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dafd19291dde4907f138a2df90dc04cbdd045765))
- A gene on the graph takes the colour JBrowse paints its boxes, compared as colours and not as values, so a pseudogene, a childless transcript, a CDS with a colour of its own or two transcripts that both fall under `unknown` match the track above. `genes.encoding.color` is a gene track's own `encoding.color`, colour names, schemes and presets included. Each gene of an operon is drawn, named and coloured as its own ([a3bbbc0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a3bbbc0e4f9e4dc79884b7593c6956522c386f77))

### Documentation

- GeneModelsFrom's comment says what it admits ([8d0af74](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8d0af742aade5b46bea8688f6bde28ff70f3d46a))
- Six figures drawn again: a gene's name points at its own box, and the maize founders' graph has its skips' sizes ([a1c2deb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a1c2deb6d8de7984dbdd289ceedaca2d05c9c2ea))

### Features

- Genes on the graph take the gene track's own colours where it sets `encoding.color`, a CSS colour, a callback or a field's listed values, so a gene matches the linear view above. `genes.encoding.color` on the graph track wins, and takes a feature attribute or a `jexl:` expression as its field. Over nodes of one colour the genes are filled, and over the rainbow or a highlighted haplotype outlined. A track with the stock colour keeps the gold outlines. Needs the bandage-core release with `genes.encoding.color` ([723cc92](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/723cc92615a1529a9cc83b38dd905bc9870a543f))

### Other Changes

- Bandage-core 39.1.0, whose genes take the colours the plugin reads off the gene track, whose gene names point at their own boxes, and which counts the haplotypes an inversion's one link stands for ([68ae02f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/68ae02fb6dde14e6a54edead36a58f70dd43b667))

### Tests

- The gene the key counts for a deeper zoom is looked for at 3x, where its name stands on its own box. At 2x it had room only on a line that ended outside the box, which bandage-core no longer draws ([ffa3a0a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ffa3a0a934dd31533e58d4fa119d1ed8026f4ca0))

## [14.1.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v14.0.0...v14.1.0) (2026-12-23)

### Bug Fixes

- A hover over a link that turns strand says how much of the reference is read backwards, where bandage-core can tell, as the drawing's arrow shows it ([4039876](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/403987657061b4f046bb4a4fb3d84613fbc8bf47))

### Documentation

- To-dos for marks beside the docked key, the inversion a tube map doesn't name, and link overlaps the key doesn't mention ([2af59f4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2af59f4faeaede57898e191271cffc0d8ec8a3e4))

### Other Changes

- Bandage-core 39.0.0, whose force layout opens each small variant as a loop on the reference, where it could fold into a hook, and whose inversion arrow lies over what some haplotype reads backwards. Five figures drawn again ([eb49460](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/eb4946054bb1bce3ad58d32bf3b6af927ee074a8))

### Tests

- The launch and layout tests take bandage-core 39's node ids, which the file's first walk orients, and its stated layout options ([9971ebe](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9971ebeb23ab56908b67861e578dd76da9a1d7ee))

## [14.0.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.25.0...v14.0.0) (2026-12-23)

### Bug Fixes

- A node or link width stating only its scale is drawn by it where a track folds nothing: `strokeWidth: { scale: { range: [1, 10] } }` beside `transform: []` drew every node at Bandage's 12 px, since that one width was laid under the scale and a channel with a value maps nothing. It is by depth over the range stated, as in bandage-core. The order of the transform steps and the fields a facet takes with no sample table are read from bandage-core's tables, where each was written out again here ([f80cc47](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f80cc47e3badd7ab9d95f5dfec6ee7cab9b17dcb))
- A hover over either of two blocks some haplotypes carry in swapped order says it is swapped with the other, where it said the block was skipped ([6251dfd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6251dfd09ee347d87f790e91dc71cf9dcbab9d63))

### Features

- **BREAKING** The track config takes bandage-core's new spellings: threads.encoding.strokeWidth.scale.rangeMin in place of threads.minWidth, tubes.encoding.strokeWidth.scale with domain and range from 0, and nodes.encoding.width with a value, a domain and a range ([79615eb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/79615eb0ce472d7edcfeafe0422f86c19656970a))

### Other Changes

- Bandage-core 37.0.0, whose tube maps draw a tube that turns around at its full width, and which takes the thread and tube map widths' new spellings ([23f441a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/23f441a894d352357e68454163073a02a7c9fa5e))
- Add pangenome graph track draws from the walk file a .graph.json names, as the config gfa-to-tabix build writes does. Its tier is folded for a track that does, and the index alone would read thousands of ranges before the tier takes over ([25e71b0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/25e71b061a78a2073ca31270480b04fc72f91e13))
- Add pangenome graph track reads the index, not the walk file, for a sample the walk file is not on, and takes the kind of the tier's index from the manifest ([aa7ef46](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/aa7ef46aafeed7d2a8787f51fa480d7b51575277))
- Add pangenome graph track takes a .graph.json whose walk file is named for a cut locus's range, as out.chr6:101-115.walks.gz, where it ignored the whole file ([496eb4a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/496eb4a4f0e5056a6ff3c039a06fcc872d1dbd2e))
- Bandage-core 38.0.0, which draws an inversion with a small piece at its breakpoint as one arrow in place of an insertion or a skipped arch, and labels two neighbouring blocks that some haplotypes carry in swapped order, which drew as two deletions ([502e879](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/502e879f603e8288273c41e05d4e0ada7c28990f))

## [13.25.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.24.1...v13.25.0) (2026-12-22)

### Bug Fixes

- A tube map's zoom floor finds the reference's tube by its walk, not as the first the layout lists, which the next bandage-core lists by where they draw ([4fc098c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4fc098c0f86a38a55513b908efc142adfcf50e5e))
- A tube of one haplotype has no ×1 on a bundled tube map, which tubes tall enough for a count now wrote over the lengths beside them ([03f5f93](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/03f5f9359b13885768fcd50cf39ebf9ff02f7064))

### Documentation

- The tube map figures drawn again with bandage-core 36.0.0 ([f1ee636](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f1ee636f439a446faecaa04bf458cdc0d3f81bdb))

### Other Changes

- Bandage-core 36.0.0, whose tube maps draw the same routes narrower with fewer crossings ([4dbdeb2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4dbdeb2d9d191803d8d92863689fbe1c2bb00892))

## [13.24.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.24.0...v13.24.1) (2026-12-22)

### Documentation

- Figures drawn again with bandage-core 35.2.1; a highlighted haplotype is thinner along reference it skips ([3f7b356](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3f7b3568b99db058ca9dbb0c93b557f74c73ffc7))

### Other Changes

- Bandage-core 35.2.1, whose folded tube map draws an inverted stretch as one box read backwards, whatever variants it carries ([a195b1e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a195b1e0aa7ee506009c073036ed3e0958b892f5))

## [13.24.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.23.1...v13.24.0) (2026-12-22)

### Bug Fixes

- A drawing laid on the linear view's own bp goes below a key that would cover it. Anchored and the tube map on the reference run the track's whole width, centred with no regard to the key over their right end: at UGT2B17 with three haplotypes lifted, one more row in the key hid GRCh38's strand and half an exon. Where the track holds both, the drawing's top row now goes a padding below the key, and it stays where it was under a key already clear of it ([4a1b6c9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4a1b6c944c1469f320e78bc13e05caf7afa5243e))

### Other Changes

- Bandage-core 35.2.0, which draws a highlighted haplotype's strand thinner along reference it skips and keys it ([698968b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/698968bae8de3d4a7c370a2590515c6264500cdc))

## [13.23.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.23.0...v13.23.1) (2026-12-22)

### Bug Fixes

- A gene whose GFF3 name is a list no longer breaks the graph track. ET-86.4's annotation names one gene over three of TAIR10's, and zoomed out past 500 bp per px the Arabidopsis demo's track drew `e.trim is not a function` in place of the graph. Such a gene is named by all of its names ([e72af9c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e72af9c5e19af1e3a3827d1bef40e38abfa3d93e))

## [13.23.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.22.0...v13.23.0) (2026-12-22)

### Other Changes

- The walks that state no start are found once a graph, where each node hovered summed every step of every walk again ([a0e40c3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a0e40c3cf53aca1b0c8bb7b51eb2242fb369db05))
- A bubble index a network error kept from reading is asked for again, three times in a row at most, where any one error left the pane without it. A missing file is still asked for once ([91f1be0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/91f1be06b6c25c8f1bce294820d241ca9a88e65e))
- A coarse cut whose walk events land after a newer cut, or after the pane is cleared, is dropped, where it drew the old window over the new one ([3b61f8e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3b61f8eb7e7baa9684d1c89867799344f75f2622))
- The stale cut's test holds that it asks for no narrower cut, and the bubble index's that a read starts its failures again, which neither would have failed on ([cc77ac5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cc77ac50f756cb9b34f9c1235883a75cf1f9711f))
- Reads still loading when their graph is cleared or replaced are dropped in silence, where a warning said the GAF did not load ([15b140f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/15b140f30c9c9045dc5f02a3ac74109662e9ac32))
- A stopped cut starts no narrower one and lifts no refusal, where Stop over a haplotype too large to read in full began another cut ([5b986cd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5b986cdd43203acc560384ee58b5c9a808f4bd99))
- The plugin takes @jbrowse/bandage-core ^34.3.1: a coarse cut no longer drops the links that hold a large change together, and the way back from a large allele to the reference is one a haplotype could take. Cattle's 62 kb insertion at chr2:132,589,153 was in no view ([73f8915](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/73f8915c3c388c8fe58aaa104ad1cb6efb7a192c))
- The gates photograph the track without resizing the window. Puppeteer's default shrinks it to 1 px for a clip, on which JBrowse unmounts the view, so the canvas the reference strip's clause had hidden came back shown, and the clause mostly compared the drawing with itself; a capture mid-swap was blank, which failed 13.17.0 and 13.22.0. The clause now fails where the drawing it hid is still in the capture ([628f19b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/628f19b30f74f75e8a39e8840620d29490153252))
- Pane-fit-gate's floor for chr15:23.21 Mb framed by the view is nine tenths of what bandage-core 34.3.0 draws. The gate failed there on a picture that got larger: the same reference takes 1,861 px where it took 1,318, but a layout unit grew more, now that skips past the read no longer stretch the layout, and the scale is px per unit ([2a22008](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2a22008f75159302f7945eb1bc8120f427585daa))
- Whether a load is live is read off its own signal alone, where a load counter, the display's own count of cuts and the canceled flag each kept a copy ([9aecea7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9aecea7ac366fce2f97648651e437fe9873bf6e9))
- The plugin takes @jbrowse/bandage-core ^35.0.0: highlighted haplotypes that skip reference past the window run on clear of it, and the key names the skip. At RHD the strand of 86 haplotypes that lack the gene stopped where the deletion starts. A deletion past the window keeps its size, exons too close to tell apart on neighbouring nodes share a box, and a highlighted walk's key states the stretch its colours cover ([6bba404](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6bba4045457902e5db404ab5b06bd6391e0829ae))
- Exon outlines, hover and labels reach as far as lifted walks are drawn: with eight walks lifted their lanes ran 16 px from a node's line where the pane took it to reach 3. nodeInk measures the drawing's own strokes (bandage-core's batchInk) at the zoom and on the layout they were built for, and the exon outlines read the widths by value, so a settled pan does not rebuild them. Needs the bandage-core release after 34.3.1 ([8192f18](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8192f18fedff6ef82cd24d84c6d89da72a213188))
- With haplotypes highlighted, a deletion that runs past the window says how much it skips. Their strand runs along it as wide as sequence and level over the exons it skips, and the plugin writes no length while haplotypes are highlighted, so nothing on it said it was none: at RHD it now reads `skips 70.3 kb` ([be5135c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/be5135c1772bb2a882b13d0512d9a0af6f80e8cb))

## [13.22.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.21.0...v13.22.0) (2026-12-22)

### Other Changes

- A tube map's colour scale deals the range colours past its domain to the values domain leaves out, where it dropped and withheld them, and a value listed twice keeps its colour ([3261aac](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3261aac412170f1e2a398e364152f83365dd5ef5))
- A hovered link that turns strand on the reference says it is an inversion, how many bp it turns and where, in the key's word, where it read "Edge: s3069+ → s3726-" ([6c8947d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6c8947d35cb3b6f95d1d42721d14a9ab2e8a1cee))
- The plugin takes @jbrowse/bandage-core ^34.2.0: an inversion's line has small open chevrons, reads at any zoom and is named wherever there is room ([fb62895](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fb62895532709596202c2f62b444dae73a26ab42))

## [13.21.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.20.0...v13.21.0) (2026-12-22)

### Other Changes

- The tube map's test reads each backbone box's colour at its middle on a ramp over the whole reference, as bandage-core 34.1.0 draws it: the ramp ran from the first node's middle to the last one's ([0c4b9f9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0c4b9f9c955ca7c97600ab49b71f72a453d57e2c))
- The plugin takes @jbrowse/bandage-core ^34.1.0: a coarse cut keeps a large change made of several small alleles, and a colour ramp by reference position runs from the reference's start to its end ([cbe3a62](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cbe3a62233230f1465a7023c4dc5e591657ac387))

## [13.20.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.19.0...v13.20.0) (2026-12-22)

### Other Changes

- The key and the drawing follow bandage-core 34: a small site a coarse cut kept is a capsule on its own links, as other nodes off the reference are, where it was a ring in one of three sizes, and the key names it by one row, "off GRCh38 chr15's path", in place of a row for each ring size ([a1827f6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a1827f60a8e28db33b437638730b11f2eb4e4af9))
- A hovered link that turns strand on the reference says it is an inversion, how many bp it turns and where, in the key's word, where it read "Edge: s3069+ → s3726-" ([ce9bdd8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ce9bdd840d0d44dda7486d6dd20998380492733d))
- Revert "A hovered link that turns strand on the reference says it is an inversion, how many bp it turns and where, in the key's word, where it read "Edge: s3069+ → s3726-"" ([e77c011](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e77c011df839c9b5ff1c7d796d5b77b74795b203))
- The plugin takes @jbrowse/bandage-core ^34.0.0: a small site a coarse cut kept is a capsule in one of two lengths, under 50 kb and 50 kb or more, each with a key row, where it was a ring; one of many nodes stays a capsule until its sequence takes 38 px; and a skip or site on a node the reference walks twice is measured at the visits its links join ([95a52c9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/95a52c96864fe788047472afb24dd9f68285d0bf))
- 28 figures redrawn with bandage-core 34: C4's key counts 440 hidden variants, where it counted 408, and a key states node and link thickness apart where their scales differ ([0dcc7da](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0dcc7da236b320c7fd2033614c822a00bd0bd09a))

## [13.19.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.18.0...v13.19.0) (2026-12-22)

### Other Changes

- A tube map coloured by a sample table column takes its scale's domain, range and unknown: the key lists domain's values first, each in its range colour, where the scale was accepted and ignored and the values took the default hues in sorted order ([bf68ce6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bf68ce625d454ee2e8fc5d6755b6d3cf23dde5d4))

## [13.18.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.17.0...v13.18.0) (2026-12-22)

### Other Changes

- Over a whole sequence drawn from the coarse tier the key goes in the corner, so the drawing lines up with the ruler: in its column whole HPRC chr1's marks stood a median 28 Mb off ([3988e4f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3988e4ffc92d122e6b66b95f79febbd6695b843c))

## [13.17.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.16.0...v13.17.0) (2026-12-22)

### Other Changes

- Main-thread-gate --published loads the published plugin again: candidateServer takes no dist for it, where it was handed a folder that does not exist and, since a missing candidate file is a 404, nothing loaded ([69cfa6d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/69cfa6d4b7148a403f0f6bda05c248973b2c18c8))
- False also leaves out the strip's row per lifted walk (bandage-core's lane-strip) ([371f549](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/371f549de30c791b81aa3996a5f31b2faf85107c))
- Line: false draws no line from the strip, only the name under the bubble and the span's outline, for a figure whose lanes the line would cross ([8b6ae7b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8b6ae7bdb0ab6a33dd52af7e3958192cd13810f0))
- Outline: false draws no outline on the linear views, leaving the name under the bubble the pin's only mark ([843ef8c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/843ef8cbbfff2beb017e53c9b0c716ac3f61a30c))
- The ramp key's locale test reads the stretch as bandage-core now writes it, '1-123 kb (122 kb)' ([7073847](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7073847158d97ed59ba69fe1d947a447ea9a6969))
- The plugin takes @jbrowse/bandage-core ^33.7.0, which writes a stretch in the key to a twentieth of its length and, with strip.walks.show: false, draws no strip row per lifted walk ([5e4c503](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5e4c50316671fb002145c771abf8c929f2fc0dd9))
- Fix six ways the pane drew nothing, drew the wrong thing or dropped a setting with no notice: a merge or unstrand step on a node layout drew nothing, since the cut's graph was laid out in place of the stepped one; a view zoomed in from a refused window and back out kept the narrower graph with no notice, and options changed in the config did not retry a refused cut; a folded thread's panel title and colour row acted on the thread's first haplotype in place of the one picked; the SVG export coloured lifted walks by their place in the cut, not as on screen; haplotype names that are all digits were read as numbers and refused; and a graph view opened from a track took the display's own id ([f2b7008](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f2b700838d1513665433c5246f70fe45891738ae))
- Haplotype lanes: an assembly mapped to a diploid's sample names neither of its two lanes, where both were declared under the one name and drew in one lane labelled for the second; and a pair of lanes where a haplotype was read as length only says so and states no identity, as a lane against the reference does ([3cb37d0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3cb37d041c78b134c39f783926953b70451f1efd))
- Launch view on a graph with walks offers each loaded haplotype the cut walks, on the whole stretch it covers, where it offered only those a node was named for, on that node; and a haplotype on a contig name its sample's other one shares is not placed on an assembly named for the bare sample, in a hover band, a launch, a walk row or its genes ([11fab91](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/11fab91e01c5d877601c16aa247afaf76bba4339))
- Counts, keys and notices say what the data does: a tube map panel counts haplotypes, not their contigs; a hovered callset row lights the route's tube that bundles its walk; path colours are keyed only where ribbons are drawn; a gene or repeat track, or the list of haplotypes with repeat names, that does not load says so, and the list is read again; length-only details say a haplotype was loaded only where it was asked for; Reference path is offered only where x can move to it, and keeps the site width stated; Choose samples lists the strip's samples; and a tube map folding to its px follows its pane's width ([c97372e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c97372ef444332b2c0125daeaf7ea1f178e8598a))
- The strip of walk rows under a graph folded to threads draws each haplotype at its own length: its rows were read off the fold, which holds a path per thread, so haplotypes that share one drew as one row of the thread's length. A cut the strip stands under is folded on the page, from the walks it keeps ([16b7f07](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/16b7f07e2a63cfdcbb2fd5b015d3d69462080af2))
- A lane fetch that asks for a diploid's assembly by name, as a track listing it does, answers under that name; a refused cut stands only for its own tier, and no longer once a layout draws its window; a launch places no haplotype on a bare-sample assembly where any contig name of the two clashes, and offers a haplotype x is drawn along beside the cut's reference; and a cut through a merge or unstrand step keeps its force layout across a pan ([f7ac599](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f7ac59923ddd0ea4a278db556f248bf09027c2e9))

## [13.16.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.15.0...v13.16.0) (2026-12-21)

### Other Changes

- False draws the reference strip's blocks in one band, where touching ones alternate between two tiers by default (bandage-core's strip.tiers.show, which this needs released) ([45d47a1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/45d47a14835949730b6f87b140bb761d626ade0c))
- False draws the reference strip's band alone under threads.mark line, with no line per lifted walk (bandage-core's strip.walks.show, which this needs released) ([e11c79b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e11c79b50a9b5a790c1bd6c0e1f09f8e8e80158d))
- Strip.collapsed replaces strip.tiers.show: true draws every block on the reference strip in one band, as a feature track's records.collapsed packs features onto one row (bandage-core's strip.collapsed, on core main 36d1caab, which this needs released) ([8ac77d1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8ac77d15fac80141a3252415ca7b1d2d3b859133))
- On a cut of the coarse tier, a fold the zoom sizes also keeps the largest site in each column of the reference its snap level draws 12 px wide (bandage-core's columnPick, from the cut's fold, so the columns hold through a held cut), and the key says "Not every change is drawn at this zoom; crowded ones are thinned out"; a fold stated in bp keeps what it says, and a cut of the fine tier folds as before, where a site kept every 12 px split the reference so often that the drawing no longer followed the window (13 display tests). On whole chromosomes cut from anchored fold10000 tiers, the sites of 50 kb or more painted go from 0 to 43 of 53 on HPRC chr1, 0 to 19 of 23 on chr8 and 0 to 217 of 340 on tomato chr1. Needs a bandage-core with columnPick (the overview-marks branch) ([0126b45](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0126b4562e164863aeaecf07cf7cde781d7e0ef1))
- A track's key says what the reference strip's ticks are, the linear view's gridlines crossing it, by bandage-core's stripTicks line "ticks on the strip: the ruler's marks above", wherever the strip is drawn under a linear view. Needs a bandage-core with stripTicks (the overview-marks branch) ([d130160](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d13016004b2d2b50aaf6984ad2321f3890e3e96f))
- A coarse cut's key says "Not every change is drawn at this zoom" again, as bandage-core keys a picked fold: "crowded ones are thinned out" stood over HPRC chr8:38.4-40.4 Mb, where nothing was left out ([febc0d4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/febc0d49b3c1d1d21dc8adc9c985aed346f1ec23))
- Exon outlines are measured by each exon's bp at the reference's px a bp (bandage-core's exonStretches given referencePxPerBpAt), so a few bp of exon on a site drawn larger than its scale is no longer outlined for the ring's length: lone gold boxes stood on rings at whole HPRC chr1 and chr8 and bovine chr25 ([7744869](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7744869c9d172ce3b1cc81fa73bb904a1f4d95c2))
- The legend draws bandage-core's ring key motif, the three ring sizes a kept site is drawn at on a coarse cut, as its other motifs ([152e817](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/152e8173ae1b59715cf2ffd7f09a865e9bedd6e1))
- A track's key no longer says what the reference strip's ticks are: bandage-core drops the stripTicks key line, since at 2 to 10 Mb the drawing drifts up to 113 px off the ruler and the line invited a reader to read places off it. The strip draws what it drew before ([a1ae36f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a1ae36fa7b636fc3c920cd98e33f9d37ca804f19))
- A coarse cut's pick keeps the largest site in each column bandage-core now makes 24 px of the snap level wide, where it was 12, so whole chromosomes no longer draw as a wall of marks ([371a280](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/371a2808cc127fd1c4cff73085b2f832a3b1941c))
- A coarse cut's fold records how the track draws the cut, its span and the bp the view's window takes in, so bandage-core sizes its kept sites' arches in px at the scale the track draws at ([fa04ebc](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fa04ebc7010cb209f7558481f2fcb82a89bc7d1b))
- A coarse cut whose kept sites bandage-core draws as rings sized in px is laid out again when the pane it is fitted to changes width, as it does once the key's column takes its width: laid out first at the pane's whole width, the rings drew at 0.83 of their size steps on every view with genes ([07ef852](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/07ef8527a833ab235fb662468996d2466513f9c4))
- A legend row holding one of bandage-core's ring motifs is as tall as the ring, which the key now draws at the size the drawing draws it ([edf4d7b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/edf4d7bdd09ae63584e731c71e347fb1039194cc))
- The coarse-cut pick test cuts an anchored tier, one whose text says it holds its bubbles whole, and checks that a contig-layout tier's cut picks none, as bandage-core now picks only on the first ([23c206c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/23c206c8c2ceea932f99c06d619aa13faacd83bc))
- A coarse cut whose kept sites bandage-core draws as rings and arches sized in px is laid out again when the view zooms within the held cut, by more than 5% of the bp its window took in when the cut was laid out: the layout is handed the cut with its fold's `drawn` at the bp the view takes in now (atViewBp), so its rings and arches are sized for the scale the track draws. Laid out once per cut, one zoom step in (0.62×) drew rice chr1's and HPRC chr15:20-30 Mb's "under 50 kb" rings at 18 to 19 px and "50 kb to 500 kb" at 31 px beside the key's 12 and 20; they now measure 12 to 13 and 20 to 21 px at 0.8×, 0.62× and 1.25× ([4b56a66](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4b56a66db523029b11d52b430b85c4cfeb896f82))
- The legend draws bandage-core's tube key motif, the piece of tube its row for nodes off the reference now keys them by, as its other motifs ([47c86da](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/47c86da1f253becc079efe451bdac031d4dafa01))
- Exon outlines are drawn as bandage-core outlines them again, every exon a box however short on screen, but for the nodes the cut draws as a kept site's ring or arch (LayoutResult.kept), and none where the cut's genes lie closer on average than half the smallest box over the px the drawing spans; a ring's node writes no length, which lay over the ring. This reverts the measure by bp at the reference's scale (b10be1ee), with which mouse chr1:60.0-60.6 Mb drew 5 of its 60 gene boxes and HPRC chr7:100-102 Mb only MUC12's. The key's frame holds through the settle of a zoom, at which the outlines are measured and the exon row can come or go, as through any move of the view ([80e65d6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/80e65d6f215c822f233c6302583d36e44f5f5783))
- The plugin takes @jbrowse/bandage-core ^33.6.0, whose coarse cuts of an anchored tier keep the largest site of each 24 px column and draw the sites too small for their own size as rings of three size steps, deletions as open arches and inversions floored, so a whole chromosome shows its large changes, where 33.5.0 drew it as a plain line ([da84735](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/da84735babb5b58feca5f97b8926cf54db73d6f6))
- The hosted releases the plugin is booted on include v5.0.0-rc.2, the newest jbrowse.org serves, so the e2e job draws on it and the host check no longer stops at beta.20: the bundle at da84735b boots, cuts 36 nodes and draws on rc.2 as on beta.20, while main, redeployed at 19:48 UTC, hangs at Loading... with 13.15.0 as well ([74feb16](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/74feb1683f1dcc11eebd65c402feed25da06f795))
- Every host check runs on v5.0.0-rc.2 alone, the release the plugin supports: host-compat, host-names, the pan-steady and pane-fit gates, the line-ends check and the figure and preview defaults used jbrowse.org's main, which deploys on every jbrowse-components push and hung at Loading... after a faulty webpack build at 19:48 UTC on 12-21, failing 13.15.0 and da84735b alike. On rc.2 host-compat cuts 36 nodes and draws, host-names is ok and the pan-steady gate holds all 5 loci ([323c35c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/323c35c774ecf2fea8ba9b827c974c10e0a74d3d))
- The end-to-end tests add a track through v5.0.0-rc.2's one-page form, whose button is addTrackButton, where the two-step form's Next button they waited on is gone; and a plugin file the candidate dist lacks is a 404 in the figure and gate scripts, where the published plugin was served in its place: figures shot beside a rebuild of dist drew the published plugin and said nothing ([e9f5b60](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e9f5b60c64099bce93b1bb54c5b2a22adb2f943b))
- False leaves the counts out of the key, as docs/config.md says and bandage-core's own figures do: the slot was declared and never handed to the key, so BXD demo 14's key read "1 to 19 haplotypes" beside a mark's "1 of 18" ([310e76c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/310e76c032b67649d7f2a819f65ecc8d4581d4f6))
- The plugin takes @jbrowse/bandage-core ^33.6.1, whose fine cuts draw as 33.5.0 drew them: 33.6.0 drew sites under about 38 px as smudges there, and stretched short inversions ([90e0315](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/90e031528ed97a57be0818ff03e3ee37e31fe816))
- A fold to threads is made in the worker: GetSubgraph folds the runs it read (foldBelowBp in the cut options, in place of foldRuns) and sends the folded graph, a few dozen nodes, where the page was sent the runs and folded them on its main thread. At chr12:65.6-66.4 Mb with every HPRC haplotype, plugin 13.15.0 held the page 10.5 s in one task to draw 9 nodes; no task there now passes 0.7 s. PathVisits crosses as its columns, since a structured clone drops a class's methods. Runs graph-fold refuses are cut in the same call, a fold the view moved on from is dropped before it starts, and the arrays of a cut's gaps, three deep, are transferred where they were copied. scripts/main-thread-gate.mjs opens 200 and 800 kb views for every haplotype and fails where a task holds the page over 2 s, as the published bundle's does ([1f909f9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1f909f956ba07a6e468d02294cde4181eacc72e9))
- A force drawing in a flipped linear view is mirrored, so it reads the way its ruler and reference strip do, where it read against them; and it takes the held cut a forward view takes, framed by the view, in place of the window alone, which at chr22:23.945-23.995 Mb left out GSTT1's 37.2 kb deletion for running past the window's edge. Flipping a view mirrors the layout it has, with no cut or layout. In a view of several regions the key says which range the graph covers, since it draws the widest region alone, and the reference strip is cut at that region's edges, where it ran over its neighbour's ruler and answered a hover there ([140e5e4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/140e5e43ba710730fd0ecbf1ba6aaf7618d8b451))
- Bump deps ([be50965](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/be50965832e4d746cdbc6e437ca191f3b48a2630))

## [13.15.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.14.3...v13.15.0) (2026-12-21)

### Documentation

- Docs/config.md lists strip.tiers.show among the spec keys the display has no slot for, as bandage-core 33.4.1's SPEC_KEYS gives it a description ([7fec54e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7fec54e1ea3f7a1012d3d4862e6276002289e462))

### Other Changes

- A force layout is sized beside the key's column whether the cut lands before the key is measured or after: the key mounts with the display's lazily loaded component, and a cut that landed first was laid out for the pane without the column, 1388 px where 1160 px is drawn on a 1400 px page, and never laid out again. On HPRC's coarse tier chr13:60-70 Mb drew its band 3 px lower on one load than the next, IGH's FAM30A arches routed their inner nodes two ways, and chr22:17-27, chr1:116-126 and chr15:20-30 Mb flipped too. Until the key is first measured layoutFit takes its column at KEY_MIN_WIDTH_PX, the least it measures; a hidden key, a key in a corner, a faceted pane and a tube map of reads take none, as before. Shot with each order forced, the five views draw what 13.14.3 drew when the key came first, to the pixel ([590a48d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/590a48d6d02500ef92a01ed739295b2e843c98b0))
- A cut of the coarse tier draws the walk file's own large changes, read from the events file GfaTabixAdapter's new eventsLocation slot names (eventsIndex for its directory; unset reads none): the cut reads the window's rows beside its GFA (GetWalkEvents, the coarse unit alone from 100 kb) and bandage-core's withWalkEvents draws them for the view's bp a px, keyed by the rows the tier prints for its own nodes and skips. A hover over a mark says how many haplotypes take it, their own sequence and the reference it stands in place of, each change drawn on one stroke at its own breakpoints, and that it is read from the walk files; the pointer finds its links on the `nodes` hover as it finds a fold's skips, and a failed read is said once and the cut drawn without them. The marks hold no part of the view's frame, so they move nothing a reader holds against the ruler: at chr15:20-30 Mb a 476 kb skip 70 kb past the right edge had widened the frame, moving ENTREP2's name 54 px and the gene line from "10 of 192" to "9 of 201", the cut itself unchanged. GfaTabixAdapter's reading of an events file is the overview branch's (7a4a4531), its rows under the walk file's name for the sequence ([2bbc6ef](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2bbc6ef443b358b59a9e7306db67366bf7f35d6e))
- The plugin takes @jbrowse/bandage-core ^33.5.0, whose cut of a coarse tier draws the large changes an events file holds where the tier draws none, and whose long arches no longer leave their node backwards before they climb ([b6cd1df](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b6cd1df91c98cc2ff05705f2e5114475fc091052))

## [13.14.3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.14.2...v13.14.3) (2026-12-21)

### Other Changes

- A link drawn for a fold's event no longer adds a share of the haplotypes drawn under the event's label, which already counts them: ACTB's 3.7 kb deletion read "deletion 3.7 kb, 6 of 462 haplotypes" and then "1% of the 464 haplotypes drawn", counting the same six again among a total that takes in GRCh38 and the haplotypes whose walks break on the site. A link no event was drawn for keeps its share ([c77cf08](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c77cf08cdc09b98130bdd3569a5036973fc21e7e))

## [13.14.2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.14.1...v13.14.2) (2026-12-21)

### Other Changes

- The plugin takes @jbrowse/bandage-core ^33.4.0, whose "N of M" counts M as a VCF's AN does, the haplotypes aside from the reference's with a walk across the site: at GSTT1 the inversion's rail read "inversion, 89 of 463 hap." and reads "inversion, 89 of 461 hap.", the raw VCF's AN at chr22:23,969,581, and ACTB's "deletion 3.7 kb, 6 of 463 haplotypes" reads 6 of 462, its AN at chr7:5,567,234. graph-fold 4.6.0 joins minimumReleaseAgeExclude ([e5f402a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e5f402a8512e9cfd0f9bc0fffee5b1e412959fae))

## [13.14.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.14.0...v13.14.1) (2026-12-21)

### Other Changes

- The plugin takes bandage-core 33.3.1: a node's hover no longer says an inversion inside the window continues past it, and drops an inversion's own line where its line of haplotypes running opposite to the reference already names every carrier (GSTT1's 2,159 bp node) ([94dd62d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/94dd62d5de105a4c785a544fb868420f0ddc83f0))

## [13.14.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.13.0...v13.14.0) (2026-12-21)

### Other Changes

- The reference strip is as tall as core draws it under lifted walks, 8 px a walk where several are, each walk's row staggered (bandage-core referenceStripPx): its hit area, the zone labels and the key keep clear of, the drawing's top clip and the pinned leaders' top end follow it. The fit still reserves a one-row strip's zone (layoutFit), which a force layout is cached by, so lifting walks does not lay the graph out again: two walks' 16 px strip takes half the gap under it, and three or more clip the drawing's top at the strip's foot. ([73f561b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/73f561bc64da99650246fdbf5fb2cd8a62e45fa4))
- A track config states the bandage-core spec keys ggbandage takes that it could not: labels.loops, labels.shares and labels.reference, resolve.scale.color and strokeWidth, genes.data.names, threads.minWidth and reversed, tubes.encoding.strokeWidth, nodes.encoding.width, legend.compact and counts, layout.spacing, separation and along, axis.show and data.frequencies. Each is a slot of the display's config passed into the spec it renders, bounded as core bounds it, with resolve and axis added to the slots configSpec reads, and the config reference regenerated. ([6f70a66](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6f70a666b7c977b99133654f147348f3cbb9daff))
- A track config states bandage-core's threads.mark: line draws each lifted walk as a thin line over nodes that keep their own colours, as a slot of the threads part beside reversed, with the config reference regenerated. Under line the reference strip keeps its one band and draws a lifted walk's line under it, 5 px a walk (bandage-core stripLines), which its height, hit area and zone follow, and the node colour scheme stays pickable while walks are lifted. ([dffc18a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dffc18a3f3a7b6bf5f0f86594ddc2371aaa168c9))
- A track config states each walk's label, bandage-core's walks[].label, as `label` beside `name` in the walks slot, with the config reference regenerated. The pane names a lifted walk by it wherever it names the walk: the key, the pickers and pass bars (walkLabel), its copy of a gene on a chip and in a node's hover, a loop's names, and the reference strip under threads.mark line, which writes each walk's label, else its sample, at the left end of its line (bandage-core stripLabels), in an 11 px row a walk: two walks' strip is 34 px. ([09371b7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/09371b773b3f5acd9bfd4bd224de37b1723a3fd5))
- A track config states bandage-core's axis.ticks: coordinate ticks along the reference's own nodes on any layout that draws nodes, each `interval` bp, or a ruler's interval over the window where unset, written as the linear view's ruler writes them. The axis slot becomes a part with `show` and a `ticks` part of `show` and `interval`, a whole number of 1 or more as core bounds it, with the config reference regenerated. The pane hands the label layout the spec's axis (none under a tube map or walk rows), the linear view's window as the ticks' region and its bp a px as the ruler's, so a tick under a ruler reading 75,080,000 reads the same. The label layer draws each tick and its coordinate in #555 over a white halo, beside the other labels in the layer that pans with the drawing. ([42a660d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/42a660d7624cffddecc66404ecc7adbc67791063))
- A track config states bandage-core's genes.copies and genes.encoding.strokeWidth and opacity, the exon outlines' copies, px line and opacity, as slots of the genes part bounded as core bounds them, with the config reference regenerated; a channel whose own members have slots, as nodes.encoding.width and labels.loops.encoding.color, is no longer listed as unslotted. The pane outlines the copies genes.copies keeps and draws their outlines at the stated line and opacity. ([294fa59](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/294fa591f5f6666e2b2d8e77847ab16007a90388))
- A pinned leader's span in another linear view of the graph's assembly is a wash of the leader's colour at 25% opacity, where it was 15%, at least 14 px wide on screen, where it was 8, and edged by a 1 px line of the colour at 70% at its top and bottom only, so it reads beside a genotype track's cell as narrow as JBrowse's variant display draws one, DBA/2J's 3 px mark at the dilute insertion among them, and no line stands beside a cell to read as a feature. ([0754803](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0754803fbbfa5c911c395ed4f4b5085b4f672eaf))
- The frame curves the held layout's links with the lane band the drawing does, bandage-core's laneBandOf given the pane's spec, so under threads.mark line a skip no lifted walk takes, which core now arches clear of the lanes where it skips at least the fold threshold, is framed as it is drawn. ([cbc6b6d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cbc6b6d956478a33e4ce5c71bf926e420d9c6d1d))
- Under threads.mark line, the pane cuts the exon outlines along the lifted walks' lines and their casings, so the lines run on unbroken over the gold boxes. It uses bandage-core's exonCuts over the settled batch, at the zoom the outlines were built for. The reference strip labels the reference's band at its left end as it labels each walk's line, in #555, with bandage-core's stripReferenceLabel: labels.reference's value, else the backbone's sample. The labels.reference slots say so, and the config reference is regenerated. ([7b8ad6b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7b8ad6bca82dd02c8f8bf1a52c8a869c9344d19b))
- A pinned leader's wash in another linear view multiplies over the cells, so a dark cell inside it stays as dark as its neighbours and only the paper takes the tint: DBA/2J's call at the dilute insertion read as a maroon tick on the pink, the faintest dark mark in the panel, where it is the one the figure is about. ([7bc6afe](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7bc6afec70316bd2a8a1bf1a3bf19a8f57206117))
- The keys the pane draws apart from bandage-core's graph key, the walk rows' and the walk strip's, name the reference as that key now does: labels.reference's value before the backbone's contig where one is stated, "GRCm39 chr9" at Myo5a, where they named the backbone's sample, mm39. ([e7e6cc9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e7e6cc96274bf7dcf4852b0ab07d6d3c2d95875e))
- A track's layout switch (FMMM, stress, Tube map and more) shows only while the key does: with the key hidden the top right holds the haplotypes button and the key button alone, and the switch comes back under them, at the head of the key, when the key is shown. The key button no longer moves as the key comes and goes. A track config states legend.placement `corner`, bandage-core's: the key lies over the drawing in the first corner keyCornerBox finds clear of the drawing's ink and of the buttons and switch, bottom right first, with the drawing fitted as with the key hidden, so it keeps the track's width; where no corner is clear the key lies under the switch. The labels keep out of the key and the buttons only (keyBoxes), and the SVG export draws the key in the same corner. The config reference is regenerated and layouts.md says so. ([efc8946](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/efc8946abb0c73345d0cf67227ae8a0cbedf9be1))
- A key in a corner (legend.placement corner) on a track tall enough for both takes a band along the track's foot, and the drawing the window places is centred in the room above it, under the strip's pad and the buttons at the top right (keyFootBand): a translation alone, the scale and the layout as with the key hidden, with 20 px left under the drawing for a pinned leader's name. Where the track is too short the drawing is placed as with no key and the key takes a clear corner as before. A key in a corner lays its groups in two columns, the taller as short as it can be, so at Myo5a its ten lines take seven. The layout switch shares the buttons' row, to their left, while the key is shown, where it took a row under them; a pane too narrow for both wraps it under them. At Myo5a the key now sits clear at the bottom right of a 340 px track, where it needed 440. layouts.md and the config reference say so. ([7949d33](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7949d33bbe6593e3822d11dee8ce55174eddd464))
- The layout switch is the key's first row again, inside the key's box: under legend.placement corner it goes with the key to its corner, so the top right holds only the haplotypes button and the key button, and at Myo5a no button lies over the pinned leader. A band along the foot now starts 20 px below those buttons as well as below the strip's pad (KEY_BAND_GAP_PX), the room a link's arch over the nodes takes, which their reach leaves out: at Myo5a the arch near 75,110,000 rose under the haplotypes button. ([3b54b74](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3b54b740d6b628a3d7a31016d0e5e43dd6885e27))
- Format import order after the rebase onto 13.13.0 ([c7fbd5f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c7fbd5f9d592cd428755e8ecb1be353358d8aa22))
- The plugin takes bandage-core 33.3.0: walks as thin lines packed inside the reference (threads.mark: line), walk labels, coordinate ticks along the reference, gene copies and exon styling, and the corner key ([2ab0a43](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2ab0a4380c4e2b9f4d540077b8bd00de8254fb1c))

## [13.13.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.12.2...v13.13.0) (2026-12-21)

### Other Changes

- The key's row for an inversion reads "inversion", as bandage-core words it, in place of "turns to read GRCh38 chrX backwards" ([5c9c727](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5c9c7276a085a1ed5b7273127af8f3638db18a37))
- The hit tests' own tests read against a bandage-core whose Drawn carries how wide the nodes are drawn (Drawn.widths, 33.1.0, which drawnOf fills) and one before it ([7eba708](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7eba70851fab4f7eeeeaafef9c5d71d1bb9b3592))
- The plugin resolves its spec with the picks it lifts, so a haplotype picked alone shades along its contig in one piece or several, as bandage-core's walkLift does; and a folded node's hover, where a piece of it ends or starts, says how much of its contig the graph lacks there: "62,760 bp of HG03017#2's contig is not in the graph here" beside chr7:13,506,579 ([6e6e546](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6e6e546e94d8a8af4daa6602921167ffafc535e8))
- A coarse tier's cut keys what it hides as bandage-core words it, "Not every change is drawn at this zoom", which the legend shows as it is: the tier's "Variants under 440 kb hidden" stated a size the tier cannot back (chr15:23.29 Mb, haplotypes 501 to 556 kb longer than GRCh38) ([eec7cf9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/eec7cf94354e2060213c2fb9888de757673864f9))
- The plugin takes bandage-core 33.2.0: a site where a route can read a segment again is drawn whole on wide views, a coarse tier's cut keys what it hides as "Not every change is drawn at this zoom", and a haplotype picked alone shades along its contig across the pieces a thread fold leaves apart ([2508a80](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2508a8036a6d7ab3f77598d9757ce175919176b1))

## [13.12.2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.12.1...v13.12.2) (2026-12-21)

### Other Changes

- The plugin takes @jbrowse/bandage-core ^33.0.1, whose thread fold no longer joins a haplotype's two walk records across 1 kb or more of its own sequence the graph lacks: at GSTT1, HG02583#1 drew as one thread across 15,804 bp of it, read as the two ends touching, and is "2 pieces here" again, as 13.5.0 drew it ([a60af39](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a60af399886832bbb0a4f0f1a7d5ff0606ae94ee))

## [13.12.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.12.0...v13.12.1) (2026-12-21)

### Other Changes

- A pinned leader's label sits centred under its bubble's lowest node, and the key and layout buttons over the leaders, so no line or bubble crosses a name and no line crosses a button ([1f2a507](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1f2a507a0bcd9a229acb2d101573747ef088d154))

## [13.12.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.11.0...v13.12.0) (2026-12-21)

### Other Changes

- On bandage-core 33 the hit tests take the model's drawn, drawnOf's Drawn read off the options the drawing was built from and the batch it gave, in place of eleven getters passed one by one, held on core-next until the plugin moves to 33 ([9a7e095](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9a7e095c02590293fdd2f6e3403f8464fcf7e238))
- The plugin takes @jbrowse/bandage-core ^33.0.0, whose hit tests take drawnOf's Drawn ([17ce3e0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/17ce3e0f5d3d73b5c53a88815732be28a3da7078))

## [13.11.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.10.1...v13.11.0) (2026-12-20)

### Other Changes

- A page can pin bubble leaders, so a link or a screenshot shows a variant's leader line and its outline in the linear views with no pointer on it: a display's or view's `pinnedLeaders` lists reference spans, as `keptGeneNames` lists genes, each with an optional `node` to pick one of several bubbles in the span and a `label` written beside the bubble and atop its outline. Each pin leads to the innermost bubble on the reference within its span, so a span read off a VCF a bp wider still finds it; a pin that finds none draws nothing. A pinned leader is drawn solid and the pointer's dashed; its outline goes to every linear view of its assembly but the one the graph is a track of, where the line already leads to the span and outlines the height of the view would cross the drawing. A span is outlined once per view though a graph view opened from the track carries the same pins, refNames match with or without "chr", and pins leave the hover band alone. On the BXD Myo5a demo, `pinnedLeaders: [{ refName: "chr9", start: 75087600, end: 75087690, label: "DEL 53 bp" }]` on the graph track opens with the 53 bp deletion led to its column in the genotype view ([9e2a0ad](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9e2a0ad4ca574434849de9e43e02c6c466ed7e92))

## [13.10.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.10.0...v13.10.1) (2026-12-20)

### Other Changes

- @jbrowse/bandage-core ^32.3.1, whose thread fold no longer joins a haplotype's records across a same-strand gap the graph leaves out, so HG03017#2 at chr7:13,506,579 draws as "2 pieces here" where it drew one thread along GRCh38 over 62.8 kb the graph lacks, and whose names side by side in a row stand two characters apart, so "ACTB RNF216" at chr7 10 Mb reads as two names ([787dae1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/787dae1dbf57cbaca3d8ae98549034bdbec31525))

## [13.10.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.9.0...v13.10.0) (2026-12-20)

### Other Changes

- A display or view keeps the genes in `keptGeneNames` named at every zoom, as it keeps the feature selected: they join `highlighted.genes`, which the name thinning from 500 bp/px keeps beside each column's longest gene and core's label layout ranks first. A page that opens the graph for a gene asked for by name writes it on the LinearGraphDisplay track entry, so ACTB keeps its name zoomed out to 1 Mb, where a longer gene took its column. An empty list names what 13.8.0 names ([fc2c650](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fc2c6509905d730c1bb3584a91a789269de3b387))

## [13.9.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.8.0...v13.9.0) (2026-12-20)

### Other Changes

- A bubble leads to its place on the reference: hover a bubble, or hover or select one of its own nodes, and a dashed line runs from its span on the reference strip to it in the drawing, while every linear view of the graph's assembly outlines that span, so a genotype track in a view beside the graph's own lights the variant's column. On the BXD Myo5a demo, hovering the 53 bp deletion outlines the wild-derived strains' calls in the genotype view. The outline stands 4 px outside the span with no fill, so even a 0 bp insertion keeps its cells in view, and it takes the place of that graph's hover band. It is drawn from the pane's hover and selection, never written to the session's highlights. A node leads to the innermost bubble holding it; a hovered node wins over a hovered bubble, as on the reference strip, and with hover off only the selection leads ([5790342](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/57903420401f633154433c0a3a8e1322a8719798))

## [13.8.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.7.0...v13.8.0) (2026-12-20)

### Other Changes

- A folded node's hover names the variant the fold kept it for, under its length, and a deletion's skip names it above its "skips" line, in the words the tube maps print beside it: "500 bp in place of 3 kb, 1 haplotype", "deletion 3 kb, 3 haplotypes", or "263 of 406 haplotypes" where some haplotype shown has no walk across the site. A variant drawn as no node or skip of its own, as a deletion running on past the view, is named on the nodes at its ends: "breakpoint of deletion 86 kb, continues past the window, 2 haplotypes". The lines come from bandage-core's nodeEventLines and linkEventLines over the pane's threadEvents ([ba32bfd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ba32bfd866e205af7f61cd5479862ee246d22038))
- @jbrowse/bandage-core ^32.2.0, whose nodeEventLines and linkEventLines the hover reads ([796a6de](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/796a6deac3ca65f95dfc06c43970a14c30953465))

## [13.7.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.6.0...v13.7.0) (2026-12-20)

### Other Changes

- Wide views name fewer genes: at 500 bp per px and wider, the drawing names at most one gene per 120 px column, the longest in each, plus any gene the linear view highlights or selects. Exon outlines stay on every gene. The key's "N of M genes named" still counts every gene drawn in M, and a node's hover lists all its genes with a count of those not named at this zoom, e.g. "ACTB, FSCN1, RNF216 (2 not named at this zoom)". Nearer in, gene names are placed as before ([3a87a47](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3a87a47515dff7c7471e1f9e9e9db2cfb0f8e006))
- A track whose coarse tier, walk file or reads file is named by a relative url draws once its config is rebuilt from a snapshot: the shorthand's derived locations kept the config's folder only on the first load, since `baseUri` is no slot of the tier, and a rebuild resolved them against the page. The E. coli tutorial's pggb and Minigraph-Cactus tracks (coarse `uri: "ecoli_pggb.fold50"`) showed "The index ecoli_pggb.fold50.graph.bed.gz.tbi was not found (HTTP 404)" at every view wider than about 7 kb, asking jbrowse.org/code/jb2/main/ for a file beside the config; they draw the graph ([8400264](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8400264f0ff29044054c918e976758e4854f0a72))

## [13.6.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.5.0...v13.6.0) (2026-12-20)

### Other Changes

- The key counts the haplotypes a cut was chosen for of the walk file's own list, the length of the header's haplotypes the picker already reads, so at chr17:44-47 Mb on the HPRC demo it reads "8 chosen haplotypes of 463 in the file" above "1 to 9 haplotypes", and nothing where every haplotype was read. Needs the bandage-core release with the key's fileHaplotypes option ([70db351](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/70db351e35b84a25d62faf1e9e6da1b2d32ae159))
- The key keeps core's turn row, "turns to read GRCh38 chr17 backwards" with its loop, among the marks wherever the drawing lifts a link that turns strand, which it dropped: at chr17:44-47 Mb on the HPRC demo HG01123#1's turn across the 17q21.31 inversion drew over and under the band with no row saying what the loop is. Needs the bandage-core release that draws a turn through hollow nodes ([8038635](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/80386354361b29b11aaea15929e6c8e9a8970e21))
- A link a thread fold drew across a haplotype's own sequence the graph leaves out hovers as "HG01123#1: 167 kb of its sequence here is not in the graph" ahead of its ends, and the key's chosen-haplotypes line names the reference drawn beside them, "GRCh38 and 3 chosen haplotypes". Needs the bandage-core release with the link's ownNotInGraph and the reference in that line ([8dd68d0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8dd68d08350586d4c3a09c72607c62513753b180))
- A coarse-tier cut is folded with core's foldedCut `cut: false`, since a tier's cut holds its bubbles whole: an allele there with a link-less end folds by its length, where it was kept however short as if it ran out of the window. The anchored cut's whole-graph check leaves out what @gmod/gfa-tabix's cut now drops as lying outside the window on one side: a bubble whose every link lands on the backbone there, and a backbone link between two places there. Needs the bandage-core release with foldedCut's `cut` option and the @gmod/gfa-tabix release with the anchored cut's landing rule ([3eeebed](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3eeebed3fb0040624eec3ffad5be45b3a1d58447))
- A coarse-tier cut is folded by what the cut says of itself: core's foldedCut reads from the cut's header whether it holds its bubbles whole, as @gmod/gfa-tabix's anchored cut says and a contig layout's cut, which hops along links, does not, so the plugin no longer passes `cut: false` for every coarse tier. On a pggb graph's coarse tier a short allele with a link-less end is kept as one that may run on out of the window, where it was folded. Needs the bandage-core release that reads `wb:i:1` and the @gmod/gfa-tabix release whose anchored cut writes it ([bf147f0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bf147f00b72cf719793f221c8a71229440bff763))
- A cut of a track's coarse tier keys what is hidden with no number, "Variants < 250 kb hidden": the pane records whether the graph on screen was cut from the coarse tier and passes core's graphKey `coarseTier`, since gfa-to-tabix folded that tier when it built it and keeps no record of what it folded. At chr1:1-30 Mb on the hosted HPRC fold10000 tier, a coarse cut, core's walker-credit branch keys "89 variants < 250 kb hidden", which read as every variant hidden there. Needs the bandage-core release with `coarseTier` ([1a034ea](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1a034ea6cae443e10a02bf7342567765cd0ad132))
- The hover on the key's hidden line says "at this zoom" and "Zoom in to draw them" only where the fold follows the zoom: under a stated fold, which folds the cut whatever the zoom, it read "393 variants under 340 bp are hidden at this zoom, 94 of them carried by most haplotypes. Zoom in to draw them", and zooming in drew none of them; it now reads "393 variants under 340 bp are hidden, 94 of them carried by most haplotypes" ([963afc0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/963afc0e498f9c29e418c4e602bfe341a2fb7d6a))
- The key's column holds still while a pan brings hidden sites in and out of view: the key it is sized by keys every site a fold hid before the drawing wherever it lies, so the hidden line it holds no longer comes and goes or changes its count with the view. On the fine tier at 50 kb, panned 5 kb at a time within one cut, the line on screen read two and three variants and the column took two widths; it takes one ([fb1ecfb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fb1ecfbc4e7d9c8215a890d38e2a20117507ca8b))
- A gene's label reads its name alone, as core 32.1.0 writes it: the test and the docs drop "(partly in view)", which the hover's amount already says ([2adcb28](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2adcb289f9b08af249edfbc27cab3321fb1fbd73))
- @gmod/gfa-tabix ^14.4.0, and graph-fold 4.3.0 to 4.5.0 and gfa-tabix 14.4.0 join minimumReleaseAgeExclude for core 32.1.0 ([53515f1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/53515f1fe3b794638e4f46a76598c2257710d0b9))
- @jbrowse/bandage-core ^32.1.0 ([7b34c1b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7b34c1bce16c888f326b6bea5bfdf1b1c956afac))
- Model.geneNames.test.ts is formatted as oxfmt writes it ([d648971](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d64897135bff3bcc7b7ac63176af3b4f7f2a35f8))

## [13.5.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.4.0...v13.5.0) (2026-12-19)

### Other Changes

- The key's column is as wide as the key's own rows, 223 px where the layout switch set it at 277, and a key button over it hides the key, column and all, and brings it back ([3682202](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/36822021cea505cb05868ddc37552a2fdd3bdcdd))
- 27 figures redrawn with the 223 px key column, its controls without headings and the key button; syng_c4 is unchanged ([23db610](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/23db610a6305f4028598156a1c13d8a3b8421df5))
- The key's column is 228 px at least, so it is the same from its first measure: a fresh open, measured at the controls before the key's rows were in, laid out other positions than a pan handed over to the same cut, which failed pan-steady at LPA and chr18:20.85 Mb; 10 figures redrawn at that width ([bd2189b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bd2189bb67392b638e9af84ebbd7b818411f14ac))
- The line under a key row's name, a walk's coordinates or a ramp's range, is set at 10 px in the notes' grey, so the names stand out and a ramp's range fits one line; the hovered position that stands in for it keeps the words' ink. 14 figures redrawn ([bc905b5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bc905b5e7c2352fc4e17e26836d5bca2e0a32ca2))
- The screen's key writes a lifted walk's length after its name, with its contig and range in the row's hover, and what a fold hid in one line, "393 variants < 340 bp hidden", with the count most haplotypes carry in its hover; three lifted walks took nine lines and take three ([3832dce](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3832dceb4877756d74bc662e5ceb2185af3153dd))

## [13.4.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.3.0...v13.4.0) (2026-12-18)

### Other Changes

- A hit test and a fit curve the links with straightLayout, as bandage-core 32 draws them, so an inversion lifted into a loop under stress or the anchored and ordered modes is hovered and framed where it is drawn ([f543c0f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f543c0fb5e704bea3c9504a9894b23881f287681))
- The legend draws bandage-core 32's turn swatch, a lifted inversion's pair of links, as it draws a skip's ([3c46e96](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3c46e968ecb9a49234d83621450409bd4931532b))
- The plugin takes bandage-core 32.0.0, under which an inversion under stress or the anchored and ordered modes draws as a keyed loop and a long skip lying flat under stress arches ([2d9d310](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2d9d3100dee87a1bdf25bcaa75184b478ecfd08e))

## [13.3.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.2.1...v13.3.0) (2026-12-18)

### Other Changes

- A graph genome view launched from a track whose config names no engine draws FMMM, as ADR-048 decides, where it took the stress the track fills in ([6f85102](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6f851022074489f16da73f96c4fbae6b551fcc13))
- The data docs no longer send users to gfa-to-tabix alleles or a .alleles.bed.gz, which gfa-to-tabix 6.0.0 removed, and list what build writes ([dd84f16](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dd84f164cc54b4247f70bf1135a79101e311ecf2))
- The menu test's title says the graph genome view keeps the track settings, its pick of FMMM among them, where it said the view draws as the track draws it, which a track left at stress no longer does ([162985f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/162985f26d368830ae5c4ea3e628d30a7639d687))
- The plugin takes bandage-core 31.10.0 and graph-fold 4.2.1, which the release-age exclusions let in; the three KIV-2 force figures are redrawn on it, their labels moved where FMMM lays the loops out a little differently ([549572c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/549572cb375f74eeec30c1f3a02185a3c7ee1f60))

## [13.2.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.2.0...v13.2.1) (2026-12-17)

### Other Changes

- The plugin takes bandage-core 31.9.1: under FMMM a highlighted walk that skips a loop runs straight beneath it, where 31.9.0 arched it ([a4cf318](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a4cf318a33f3992cde8067ae0c194f656f1c40cf))

## [13.2.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.1.0...v13.2.0) (2026-12-17)

### Other Changes

- Highlighting every haplotype no longer fails with "Maximum call stack size exceeded" where the lanes are wider than the pane ([9357ebc](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9357ebc0ad5fb4f8a15b67898586b33b8f7e9549))
- The frame curves the links of highlighted walks clear of the same lanes the drawing does, with bandage-core 31.9.0's laneBandOf in place of its own band width ([70fba65](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/70fba6595332826030ba057e1cb2c3248ce7a436))
- The plugin takes bandage-core 31.9.0: a highlighted walk that skips a stretch arches clear of the walks that have it and passes under them, where it hid them ([19f4af8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/19f4af82d41236eb4a3ffb61a906072c5bf81e1f))

## [13.1.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v13.0.0...v13.1.0) (2026-12-17)

### Other Changes

- The settled view's key is a row taller: bandage-core 31.8.0 keys link arrowheads as "link direction" ([811c5f2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/811c5f225e338e099bc210e4387a5535494ea57e))
- The seven figures bandage-core 31.8.0 changes are redrawn: no link arrowheads while a walk is lifted, and a "link direction" key row where heads are drawn ([4138498](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4138498dcbae1d520a93c42a47b96b5bc9451ea5))
- The layouts page says link arrowheads are keyed "link direction" and go while a walk is lifted ([fcbb1e6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fcbb1e64a23fdf049eeef45c1b515a91d4db622c))
- The plugin takes bandage-core 31.8.0: links draw no arrowheads while a walk is lifted, and elsewhere the key names them "link direction" ([ee4de07](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ee4de07e5a8f4c7d73f84ba86e46c15f35134a18))

## [13.0.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v12.1.1...v13.0.0) (2026-12-17)

### Documentation

- Docs/config.md lists bandage-core's threads.reversed and threads.minWidth, for the next core ([e577619](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e57761975840a824abe42e29270868b48ad3eb3a))

### Features

- **BREAKING** A GfaTabixAdapter `uri` with no `format` now reads `<uri>.graph.bed.gz`, the one file gfa-to-tabix 6 writes; a config whose `uri` names an older `.segs.bed.gz` and `.links.bed.gz` pair needs `"format": 1` ([2597808](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2597808f963f1976d2f49fd582809760c9640137))

### Other Changes

- The gate and figure scripts write the gene track as JBrowse main spells it, transcripts.mode and compactness, since they drive jb2/main, which reads geneGlyphMode and displayMode only through its lift ([ee01f2e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ee01f2ef7f8f03d62e689725592e88fd918551d3))
- The uri shorthand resolves <uri>.graph.bed.gz by default, as gfa-to-tabix now writes only that file; format: 1 resolves the older segs and links pair, and format: 2 still works. Every hosted config already says format: 2 ([6b320bc](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6b320bcfd325ecaa35eaf802821ad100306fb4a6))
- The coarse tier takes the adapter's format unless it states its own, so format: 1 reads a gfa-to-tabix 5 fold pair too; the e2e demo and two test_data configs say format: 1 for their pairs, and data.md says how to read an older pair ([7cb0dca](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7cb0dca75bb682d3013c6972102de6466d6ce590))
- A todo: the next release is 13.0.0, since the uri shorthand's default changed, and its notes need the breaking line by hand ([15d2321](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/15d2321830c0bc032f739b2e50de28f28221195a))
- Revert e5776197, which reached main by mistake: docs/config.md lists settings of a bandage-core not yet released. It is on core-next for that release ([b1ae74f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b1ae74f2852b2efaff28eb67e037c9b0afe3a090))
- The plugin takes bandage-core 31.3.0: a folded node's hover counts the haplotypes whose short inversion it holds, and says they run opposite to the reference ([139fd8f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/139fd8f773580e79c4be6cfc122e9f94db695fb5))
- The next release's todo names the core it carries and what to look at ([3f856a5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3f856a538110c47dd4da8ae96284c2282ad5f12f))
- Dead code goes: extent.ts, which bandage-core's EXTENTS replaced, five exports nothing reads, the display's setLengthTicks override that only called through, and the export on names used only in their own file; @gmod/bgzf-filehandle moves to devDependencies, since only scripts/build-assembly-repeats.ts imports it ([4f9d316](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4f9d3167f72777859f1ff54d2653c2e84f5a253e))
- Skips in a graph without walks draw solid, never dashed, and the legend's skip arch is solid: the plugin follows bandage-core's solid skips ([9e2ce40](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9e2ce40f23d53b3fdfc36e116ef10e9833c24992))
- The plugin takes bandage-core 31.4.0: skips in a graph without walks draw solid, and the legend's skip arch is solid ([bfb8127](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bfb8127e48c89491523fd00e3a43ec30184b7c6c))
- The next release's todo says it carries bandage-core 31.4.0's solid skips, for the before and after ([59b3b6a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/59b3b6a05c66545dfc90a26d90f374c3947f4b32))
- A graph track's coarse tier says in its key how far to zoom in for haplotypes, and a re-cut that shares no node with the drawing on screen replaces it at once instead of fading in from a blank track ([28741b1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/28741b115dc989302dc66fe98e98e4cb3b48287b))
- A haplotype keeps its colour across zooms: each pick that states none takes the colour core's default gives its haplotype's place among the picks, and every thread and piece of it takes that one ([4a7b125](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4a7b1258bad7bc90655068933708459023a07e2f))
- ADR-044 is superseded for the track's default engine, which went back to FMMM on 2026-11-15, and GRAPH_TRACK.md states the key column's rule: the window fits beside it, at (pane − column) / pane of the ruler's scale ([98147cb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/98147cb26cd00de13dae2366f373b43e8b48c78a))
- A tube map folds by default, under `auto`: none where every column the walks need gets 16 px, else under the smallest of 3, 10, 50 and 1000 bp whose columns do ([92413f8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/92413f80a388bf2277d2fd83912f546b75d3ea1f))
- Oxfmt over the two files 4a7b1258 left formatted by prettier ([19a08b6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/19a08b6223ef5531fadc2cd1a3b2198436eda8cf))
- A graph track whose config names no engine lays out with stress again: the reference stays level under the ruler and a zoom's re-cut keeps the drawing's shape, where FMMM tilted, curled and reshaped it at each step ([bb503ed](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bb503edc0a6be1f02ecc710f883b067dfe67a165))
- The key and the exon outlines read the settled view: a walk drawn wholly off the pane loses its key row, and exons closer on screen than their outline is wide are outlined as one, one shorter as a capsule that wide ([67453df](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/67453df9b8c2b71a03a95204098634d752eddb77))
- The KIV-2 caption says HG00133 adds two loops of its own, as its walk does, and the two KIV-2 bubble figures name FMMM, which spreads the array's loops ([d6ae6c9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d6ae6c9f6c8d0f9c04620d377efedcc519b52c1f))
- ADR-048 states what two reviews measured, and the docs say stress holds the reference level, not under the ruler ([ae1390b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ae1390b5517e969b3c8a37aba550060bd0c59ac7))
- ADR-048 says stress's extra crossings come from AMY1 and LPA alone, with the totals ([245f6e0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/245f6e0dc4f1e1c4be9f400fa6edd3d9650eb812))
- FollowPads says the ruler-scale drawing under the key column was tried and declined, with its numbers ([da84035](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/da840354b8a5777cc20f8537f1aa98eaa50c2281))
- The key's exon swatch is a square box, as bandage-core 31.7.0 draws exons at a scale ([123dd51](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/123dd51fcc385f918637b6dc8ab060b05cb1875d))
- The plugin takes bandage-core 31.7.0: exon outlines end flat at the exon and neighbours stay apart at any zoom, a walk split into records under the fold threshold is one thread, and bubble lengths stand clear of the drawing ([2054ff3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2054ff33656c0a199d7eb9f34e44183e5cf316c1))
- A facet panel's title runs its walk's range on one line, ending in an ellipsis with the whole of it on hover where the panel is narrower, instead of wrapping at the key column's 180 px to a third line the title's box cut, length and all ([554b247](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/554b24768aab038fe04fc28b3f1155eeabdce171))
- Every figure redrawn on bandage-core 31.7.0: tracks lay out with stress, exons are square boxes, the key says "variants hidden" and draws thickness as one wedge; the KIV-2 overlay caption puts its two loops side by side, as drawn ([8490c60](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8490c60dbd05868301def13d03b11e67b461d1e0))
- The gates read the drawing 13.0.0 makes: pan-steady knows the fold's key line as "{n} variants under {bp} hidden", and pane-fit's floors are nine tenths of what stress draws, the default since ADR-048 ([5b7467c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5b7467cc54601954e703e6ee4d18df6b10d6bb88))

## [12.1.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v12.1.0...v12.1.1) (2026-12-14)

### Other Changes

- Agent docs triaged: the walk strip's two todos go, since walk rows are not shown to users; the 10.28.0 release handoff is done and leaves one todo, the pan-steady gate's save workaround; GbzBase cleanups go with the gbz-base removal, and two ideas stop saying only GBZ tracks take reads ([d608f19](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d608f199390f8d60b04b94db6f5e300b0f69e277))
- A node's feature details list where each walk passes it: the haplotype, the span on its own contig and the strand, one entry per pass, the first 500 listed and visitCount counting all. Walk-read nodes had no samples field, so their details named no haplotype at all. nodeAssemblySpans reads the same visits through nodeVisits. Suggested by a lab's local build, which showed these in a panel of its own ([4948ebe](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4948ebea07b1e190fe0b0227de4249de9f1fcc52))

## [12.1.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v12.0.0...v12.1.0) (2026-12-13)

### Other Changes

- A link's hover gives the share of the haplotypes drawn that take it under what it joins or skips, from bandage-core 31's linkShareText, as a node's gives its own under how many walk it. A node a W line with `*` for its start places has no own location: its hover states none, a launch opens no linear view at it and its assembly lists no span, where they read a start of 0 the file never stated; its feature widget still names the assembly and haplotype that contributed it. The allele-frequency idea and the Sample-rows walk-departure to-do are done, the figure back on ecoli_pggb_walks in jbrowse-components 3eb1e98503 ([d499608](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d4996089abca75fd8d5c86026b957e7e037ee2f4))
- The legend draws core's thickness wedge, one tapering swatch from the thinnest end to the thickest beside its range, where core 31 keys a thickness scale as one entry and no longer as a bar per value ([612397d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/612397dfe66b8e732dcae2776dbce00ef8fa2af0))
- The plugin takes @jbrowse/bandage-core ^31.0.1 ([554dec9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/554dec984747eaf4238bb8d18e401983c6b7c64d))

## [12.0.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.13.0...v12.0.0) (2026-12-13)

### Documentation

- Docs/data.md has no Structural forms row or section, and names only the graph adapters' former names ([03e6ac5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/03e6ac5454ec1546401e355183ca797ff6fd4f68))
- Docs/config.md says a removed forms track keeps none of its settings once its session is saved again, so its walksUri is copied out first ([83037ac](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/83037ac16b7c3e13ed07ed7b6bf0c7af4d934e64))

### Features

- **BREAKING** The structural forms track is gone: GfaWalksFormsAdapter, its VariantTrack menu and its config slots are removed, and a saved track naming it or WalkFormsAdapter loads with an error saying the track was removed ([ea36642](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ea366425f6f8929385128b6603d4f5b36f87e2bb))

### Other Changes

- The forms track's end-to-end suite, walkFormsMenu, and its row in DEVELOPING.md's table of suites are removed ([c0ac257](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c0ac2575864f80bf64cbf29d1035f7c92a367519))
- The host-compat probe checks the bundle, the cut, the force layout, the linear view's graph track and the walk lane synteny, with no structural forms track ([78c26bf](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/78c26bfb30328dce57313272664cf1a6c313b39e))
- The pan-steady gate holds the fold's key line to the fold the cut holds, where it failed on any key line stating a fold: bandage-core 30.3.0 says a thread fold in one line, "10,341 sites under 440 bp folded, 475 carried by most haplotypes", which failed 11.13.0's Gates at chr7 and chr18. A zoom fails on a second fold line, a line not in that form, or a threshold more than 5% from the cut's ([c328158](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c328158326a0c9eba7064cf3e6baf7a7907e78c9))

## [11.13.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.12.0...v11.13.0) (2026-12-13)

### Other Changes

- A todo for Sample rows leaving a walk departure's row empty ([0be69e2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0be69e290ad15e71efca957b2d7007d214b38050))
- Drop the stale four-strain copy of the E. coli build script and its MAF reroot helper; jbrowse-components' scripts/build_ecoli_pangenome_graph.sh is the one that builds the hosted demo ([c214709](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c214709883191311a40630cefd8dab9ee844df03))
- The walk-departure todo names the hosted segment index, since the demo config no longer carries a segments track ([f119a57](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f119a570d6aff140de378a6fff094b35e97e2cda))
- The walk-departure todo states actual against expected and quotes the departure record, without guessing the cause ([412b908](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/412b908f3276744b5a939170fa6ec584884c2344))
- Backlog notes already done or superseded are removed: the tube map's reverse-strand walks idea, and loose-ends' DisplayChrome and Auto colour items ([019f89f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/019f89f86a07d7394500150e5334f3895f6a83b5))
- Bandage-core 30.3.0: a node's hover states its depth only where the file stated depths, through nodeDepthText, and no longer carries the (rank N) after its location; the walk-file departure's loose ends draw, and the thread fold's key line counts the sites it merged. The figures that show them are reshot, and the walk-departure todo is down to moving jbrowse-components' figure back to the walk track ([d4cc8ca](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d4cc8cad5d5d0172cca0f1c9ff6995589f438c39))
- The e2e tests find a node's hover by its head, its name and length, where any tooltip with a length matched once the hover dropped ", depth": a skip's or edge's tooltip stood in for a node's, and the hover layer it lit was empty ([c2874a1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c2874a106c30539e70b2ff13f934eabe486bfc5c))

## [11.12.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.11.0...v11.12.0) (2026-12-13)

### Other Changes

- The pane-fit gate's floors for chr7-102451348, chr15-23213108 and chr18-20851485 are nine tenths of what bandage-core 30.2.0 draws: ADR-008's layout rule lays a long route out as long as the reference it replaces, so the fitted track zooms out 11 to 21 percent ([1a516fd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1a516fd378b627a7ca332f5d3ad84c4bf2f01aec))
- The bubble guesser claims a file not named .bubbles.bed.gz only when the hint names MinigraphBubbleAdapter, so an empty hint from the add-track form no longer turns every indexed file into a bubble track ([a21d27f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a21d27f9044baccfd59c22a7670b7b39757358ad))

## [11.11.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.10.0...v11.11.0) (2026-12-12)

### Other Changes

- @jbrowse/bandage-core ^30.2.0, whose force layout lays a long skip and a short allele out as long as the reference they replace and draws an allele too small to see as one dashed skip: the labels are laid out with the fold's skipAlleles, so such a skip is labelled with the reference it skips. The figures are reshot: force_mhc, the GSTM1 force and gene figures, the KIV-2 bubbles, hover and open figures and maize's force_founders change under the new core, and the rest were behind the hosted JBrowse and its data and draw the same under 30.0.0 and 30.2.0 ([dedb50a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dedb50a3d3b8b04a29d05b2bb5620ae124e66e0d))

## [11.10.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.9.0...v11.10.0) (2026-12-12)

### Other Changes

- A folded site's node opens on each carrier the walk file states, at that carrier's own start and length, so Open in and the hover band reach a haplotype's allele at the HPRC launch's zoom ([f91468e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f91468e2ff87f4496436bdfd715d4a900397cea5))

## [11.9.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.8.0...v11.9.0) (2026-12-12)

### Other Changes

- A node read from walks opens on each loaded haplotype whose walk passes it: one target is an Open in item, several a submenu, none picked ([b517c4b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b517c4bd66dac119d9ea86e035ac1f1a0c8a4c5e))
- A walk-read node's stand-in location, one walk picked by name, no longer stands for where the node is: Open in and the hover band list only the walks that state it ([e688498](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e6884982347e2a524fce32bf2e827fc4dbbe7b0e))
- The Open in menu test reads labels and submenus through MenuItem's own types ([e1aaaef](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e1aaaef766e9299b50bdfb012dc82b5a8db9d207))
- A backbone node keeps its exact Open in item on the reference, and the e2e launch tests read Open in targets as a list ([9ae5951](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9ae59517c269e23c9d2dcaa5f2ba52d955bd44e8))

## [11.8.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.7.0...v11.8.0) (2026-12-12)

### Other Changes

- Bump @gmod/gfa-tabix to 14.1.0, which adds an onProgress option to getFormsForRange and a performance fix. ([ff838f4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ff838f41c3239e9736cf2ff1f58040f00464e3dd))
- Tests follow bandage-core 30: a force layout folds under 2π node thicknesses, and gene names read geneLabelText ([092215f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/092215fbe700f0cd19c42fa0bd2ddf0979f0dc49))
- The skip strokes test folds a skip under the 3 px line where no zoom lifts it to 2π tubes, as the core now does ([65bd135](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/65bd1355c90e1c3a065a9225866c31e0b0b88113))
- @jbrowse/bandage-core ^30.0.0 ([710a54f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/710a54fcf3e744fb4a062afb51202e9c730ccd59))

## [11.7.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.6.1...v11.7.0) (2026-12-11)

### Bug Fixes

- A forms track's counts and grey cells agree with its rows ([fc5e771](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fc5e771998c7d4dd2c6a97a32e9bdca51f711bf2))
- A forms track's hover and stand-in records say nothing untrue ([bbcc3cf](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bbcc3cf1cdce7cc83b4d7323ee0b412037cbeb7f))
- A forms record counts its change among haplotypes with data ([03630fa](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/03630fa5dc4d0742b3064e909c9e08f1a7a7da21))

### Other Changes

- 4 figures reshot with 11.6.1 on bandage-core 29.1.1, which dashes a skip without walks at its link's width: force_mhc's 86 kb skip and the KIV-2 skips in force_kiv2_bubbles, force_kiv2_hover and force_kiv2_open draw as thin dashed links, set apart from the dark chains off the reference; tube_map_reads, whose ruler text only renders apart on CI, is unchanged ([efd6609](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/efd6609a75c1e5649da800792809e5d89bf5062e))
- An indel beside a gap cut belongs to the gap, under a test: HG02055#1's 13,267 bp replaced by 13 bp keeps its 13 bp between the runs ([b04bca8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b04bca8d4c14cc2274f79c085adb9d12a9f4b50b))
- The graph track's layout switch carries Tube map as a third button beside FMMM and stress, disabled with the menu's reason on a graph without walks, so the tube map no longer sits behind "more" ([80aff04](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/80aff049c6e78c90121068473b3c380182c99ae0))
- The forms track draws every site gfa-tabix 14.0.0 keys, edge sites included, and states only what is true there: a row carrying a change is 1, a row of another call 0, a row with no call `.`, and a rarer row and the other form get no genotype rather than drawing as no call and reference; a site gives the changes its own rows carry, and only where they carry none but one has no call its most carried change, so that no call draws; each record's description counts its carriers among the placed haplotypes, "13 of 450 haplotypes (3%)", where core's share counts each row once; docs/data.md says so in place of its garbled bullet ([53d5540](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/53d5540eb6a5d786a460711a77a65030ef0646eb))
- The forms e2e suite's track and the host-compat probe's set genotypes.reference.show, as docs/data.md's example does, so grey draws only at a row's real reference call and a blank cell stays blank ([b11ea6d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b11ea6da8c01bfde35e23d13145d3222135be27d))
- @gmod/gfa-tabix ^14.0.0 and @jbrowse/bandage-core ^29.1.3 ([e7a091e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e7a091e674843f35c57c03ba180cfe0e0b98c911))

## [11.6.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.6.0...v11.6.1) (2026-12-10)

### Other Changes

- 14 figures reshot with 11.6.0's key and labels on bandage-core 29.0.0: "skips part of GRCh38 chr6" beside the skip's arch alone, "off GRCh38 chr6's path", "(partly in view)" and gene names with no gold frame; the other 14 are unchanged but for tube_map_reads, whose ruler text only renders apart on CI ([6667529](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/66675295d387110ad64bf9a936d643017628c751))
- The key's length-only count test expects 84 unlabelled placeholders, 96 bp or less, as bandage-core 29.1.0 draws its graph with no reference at FMMM iterations scaled to its size, so three more of the hundred take a label ([46bbd0a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/46bbd0a4aee6903f1d4f9c984e9224af745c028b))
- @jbrowse/bandage-core ^29.1.1, whose force layout of an rGFA cut keeps reference the cut reached past its window at the window's edge and arches its skips over the reference, where MHC class II's 86 kb skip hung to a lone red dot and AMY1's upstream segment sat in the copy hub, and which dashes a skip without walks at its link's width, so a chain of short nodes off the reference no longer reads as one ([9fe6c94](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9fe6c94a0d7612b71d6c50c5848654cf91659d2d))

## [11.6.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.5.1...v11.6.0) (2026-12-10)

### Other Changes

- @jbrowse/bandage-core ^28.2.0, whose label source reads the model's nodeColor, the node colour channel, to colour a loop's names, so the plugin drops nodeColorColumn, and docs/config.md lists labels.loops.encoding.color among the keys the display has no slot for ([8fa3500](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8fa3500df3252aa30e772a8ad7e3c797bd8a910c))
- A gene the region holds part of is labelled "GSTM2 (part shown)", as bandage-core 28.4.0 labels it, where it gave "GSTM2 · 15 of 15.9 kb"; the docs say its hover on the label gives how much, and the deletion key reads "(short ones solid)" ([ce0ede2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ce0ede23d434e094b34a66f3aa9303dfd3d7eb46))
- @jbrowse/bandage-core ^28.4.0, which labels a gene the region holds part of "GSTM2 (part shown)" and gives the amounts for the hover on the label for every such gene ([1e8a29a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1e8a29ad96ce3d98573081ab43f7f6c87392f0d1))
- The walk rows' key names the reference as the graph's key does, by a new keyReference getter on core's keyReferenceName that both read, so the strip and the legend say "off GRCh38 chr6's path" where they said "sequence not on GRCh38#0's path". A gene's name stands on its pale backing with no gold frame, so gold means exons alone. Tests, e2e and docs take bandage-core's figure-wording words: "skips part of GRCh38 chr6" for "deletion from", its hover "skips 1,839 bp of GRCh38 chr5", a skip's swatch the arch alone, "(partly in view)" for "(part shown)", and a gene the drawing holds none of named alone ([ea9fb4d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ea9fb4d59ff51fcbe681bf19b282077db69bc8e0))
- @jbrowse/bandage-core ^29.0.0, whose figure words the plugin's keys, labels and docs now take: "skips part of GRCh38 chr6", "off GRCh38 chr6's path", "(partly in view)" and gene names with no gold frame ([532a741](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/532a7411cf8dab04a16bc848a45d0fee03a0d9ea))

## [11.5.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.5.0...v11.5.1) (2026-12-10)

### Documentation

- Docs/config.md lists labels.loops.field and labels.loops.max among the spec keys the display has no slot for ([a8114dd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a8114ddeb79fc083c2d81de5af389eaf434b41fe))

### Other Changes

- Typecheck and typecheck:tests run tsrs 7.1.0-rc.2, TypeScript 7.1's checker, where they ran typescript7's tsc, as jbrowse-components does; tsrs fails on a type error planted in src and in test. The typescript package stays on 6.0.3 for typescript-eslint alone, whose 8.75.0 throws "typescript-eslint does not support TS 7.0" when it loads beside 7.1.1-rc, and typescript7 keeps 7.1.1-rc for autogen's API ([4f040f7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4f040f7ff8e1eb2a26df2df08c2f363bcd848e45))
- Pnpm lint runs oxlint --type-aware through oxlint-tsgolint in place of eslint and typescript-eslint, whose 8.75.0 refuses TypeScript 7, so typescript is 7.1.1-rc alone and the typescript7 alias, typescript 6.0.3, typescript-eslint and the eslint plugins go: oxlint.config.ts enables every rule the old recommended, strictTypeChecked, stylisticTypeChecked, import-x, react and react-hooks sets had on that oxlint has, which is all of them but react/no-deprecated, no-octal, semi, spaced-comment and react-hooks' compiler config and gating checks, and oxlint.plugin.mjs runs the spread-argument guard and @jbrowse/display-kit's conformance selectors, imported from display-kit, as local/no-restricted-syntax, which the twelve disable comments now name; tsconfig.json covers the whole repo as tsconfig.test.json did, since tsgolint types a file by the tsconfig.json that holds it, and typecheck checks src alone through tsconfig.src.json; the scripts, now linted too, take a loop for Math.min and Math.max over spread rects, a named puppeteer launch, startsWith and a typed autogen Map, and four test casts read through an optional chain ([61457cc](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/61457ccac3af04a60a81f1c5c58b614591d1f1bf))
- A loop that labels.loops.field names by its walks writes its names in the loop's colour, along it or, where nothing along it is free, on a chip beside it with a leader in that colour, on the canvas and in the SVG export, as bandage-core's figure draws them; the label source states which node table column colours the nodes ([da726e6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/da726e65f70da633c785a137d9dc2b5aceaabfd5))
- @jbrowse/bandage-core ^28.1.0, which names a loop by its walks under labels.loops.field ([bc9bc3e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bc9bc3e57b326c8e049beb4514f43f04c56258d0))
- A form variant's "N of M" counts every carrier of its state, the haplotypes in the "other forms" row included: it summed the forms in that state, and the other form answers `*` at every site, so at chr7:142,764,515-142,814,515 "ins 20.4kb" read 228 of 463 where 232 carry it ([731a7a0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/731a7a04282c6379bac0b2c50fd1a3ee31c2ba2e))
- The forms track's notice for haplotypes without a row says they are left out of the rows because the file gives no single path for them across the pinned window, where it said they have no walk over it: gfa-tabix leaves a haplotype out for having no path there, for two paths overlapping, for a change past the window's edge or for covering none of the places the forms differ, and only the first has no walk; docs/data.md says the same ([ff64b10](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ff64b1004d5cdc62c3353e88f6913a91e5ac8c38))
- The forms track's notice says haplotypes are in no row because their walks across the pinned window could not be placed, where it said the file gives no single path for them: that was false of a haplotype gfa-tabix leaves out for two overlapping paths, for a change running past the window's edge or for covering none of the places the forms differ; docs/data.md says the same ([0f64d1b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0f64d1ba2c4c7bafaf3258524819ad0ed1aff8d5))
- @gmod/gfa-tabix ^13.4.1, whose forms decide a chain's orientation from its stretches along the reference that have length, so a point on the reference no longer turns a walk's covered stretches round, with its release-age exclusion ([f326c80](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f326c8049dec19e56c60cd89c9453c6fc2098967))

## [11.5.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.4.1...v11.5.0) (2026-12-10)

### Other Changes

- 27 figures reshot with the 11.4.1 key ([1180a6f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1180a6f8c5b070d1031053e0f8f1f24d6360ed37))
- Dev dependencies move to their latest: gfa-tabix 13.3.0, puppeteer 26, typescript-eslint 8.75, eslint-plugin-import-x 4.19, globals 17.15 and oxfmt 0.82; typescript stays on 6, since typescript-eslint refuses 7 ([54a6164](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/54a616483f1bcfaf7add7b37e841ff75d6f73385))
- The lockfile keeps every host package on 5.0.0-beta.20: the dependency update had floated the hosts' own dependencies to beta.25, and the mixed hosts failed formsMenuHost.test.ts on a config slot ([8027030](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/80270304ebf4a8b8a58234e26396fc5a44ee4be8))
- The display config's range bounds are checked on a range of two ends, which bandage-core's reader next takes alone under a linear, log or sqrt scale, where the test wrote a range of one ([126ccdd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/126ccdd7e5ca487d1bab931c2639324bbc073b0f))
- Layout.mode 'anchored' names the anchored layout in the config slot's docs, docs/data.md's example and every test, as bandage-core's next major spells it, where it was 'auto'; a stored 'auto' is refused like any value outside the list, a track config at its slot's enumeration and a view's snapshot by core's reader, which adds that the anchored layout is "anchored", and docs/config.md lists $schema among the spec keys the display has no slot for ([750f8ab](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/750f8ab39932309ff097f2df2d9484395eb21008))
- DrawnSpec hands core's resolver a spec's node width channels as stated, where it left nodes.encoding.strokeWidth out under a tube map and nodes.encoding.width out under any other layout because the resolver refused the one its mode does not draw: bandage-core's next major draws without it and names it an inapplicable fallback, so the nodes draw as they did, and the settings' Node width shows the width a spec states under a tube map, where it showed the default's ([ee414ed](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ee414ed2cdd1cf9db04fdd2091d3751a53aaf23d))
- A Figure export states rows.show as its pane shows the strip of walk rows, so a track's facet panels export no strip though rows.show asks for one: bandage-core's next figureSvg reads the strip a spec's rows.show asks for off the graph where it is handed none, where it drew only a strip it was handed ([028ab7b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/028ab7bc3141cf3a5ca8fa7559497fab5cb3ec20))
- A display config's node and link channels take their fields from core's own tables, NODE_COLOR_FIELDS, NODE_WIDTH_FIELDS and LINK_COLOR_FIELDS, which hold haplotypes and leave lifted to a node's opacity, where the schema filtered lifted out of NODE_FIELDS, NODE_NUMBER_FIELDS, LINK_FIELDS and LINK_NUMBER_FIELDS by hand; Bandage's node width is typed by NodeWidthField, since a node width takes no lifted, and the nodes slot's docs name haplotypes and no colour by lifted ([369be2f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/369be2f47ee45fce7ca1031282f431ec05e874c7))
- The band tests expect a stepped fold to carry the lightness it states none of, since bandage-core's next siteEncodingOf gives each site channel its own default where a band by reaching dropped the lightness, and a view's spec is held to turn a site's lightness and the nodes' opacity off with null ([89aefb0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/89aefb09958f5bde0dd61e96b3e8187a464a987d))
- The plugin takes @jbrowse/bandage-core ^28.0.0 from npm, with the lockfile on graph-fold 4.0.0 and tubemap-core 6.0.0 that core 28 depends on and their release-age exclusions, where it took ^27.2.2 and the branch's checks had run against the packed tarball ([ba477bd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ba477bde38d449fdc6aac32ff06aa704dcf7c912))
- The plugin takes @gmod/gfa-tabix ^13.4.0 and @jbrowse/bandage-core ^28.0.1, with the lockfile on tubemap-core 6.3.0 and their release-age exclusions, and header.GRCh38.gaf's hg002_allele read runs >2>7 over 1150 bp, the nodes its 400-700 alignment covers: it listed node 4 past its end, which gave the tube map a final node cover of -450 bp that tubemap-core 6.3.0 refuses; the .gz and .tbi are rebuilt with bgzip and tabix -p gaf ([d4ae040](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d4ae040e301943906476c422fc11430998e7188c))
- Pnpm host-names fails on a name a host lacks only where the bundle keeps code from the module importing it, read off esbuild's metafile, so @jbrowse/synteny-core 5.0.0-beta.25's index, whose colour ramps, block lines and track scans import names beta.20 does not serve, no longer fails the floor for modules the bundle leaves out and never runs; an import of getBpRangeDisplayStr planted in src, and a top-level use of synteny-core's getSyntenyTracks, each still fail beta.20 ([4c8e129](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4c8e1296301f91c396e14e3a88bd751659c1a3bb))
- Every @jbrowse host package moves to 5.0.0-beta.25 together, with one @jbrowse/core in the tree: formsMenuHost.test.ts failed on the mixed hosts because plugin-variants beta.20's ^beta.20 ranges floated plugin-features to beta.25 with a second core, whose ConfigurationSchema registry is a module-local WeakMap beta.20's core cannot read, so RecordsBandLabels.name looked like a slot with no type; the pane installs its reactions once by a flag of its own, since render-core keeps autorunsInstalled in a closure now, the reads FileSelector takes the app's rootModel, TrackScanSession's assemblies are BaseAssemblyConfigModel as getTrackName now asks, and the tests follow core: a blank samples cell is no value, a Launch submenu core makes carries core's icon and the rocket fills only an icon-less one, a restored view cuts once its width is measured, and the fake assembly loads and knows its refNames ([6ba4e30](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6ba4e30249074f3ee8f6cf564d471c4d15c88bef))
- The plugin takes @jbrowse/bandage-core ^28.0.2, with the lockfile on graph-fmmm-layout 1.1.1, whose linear layout runs RHD left to right again where 1.1.0 folded it into a hairpin ([1a3e3bf](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1a3e3bf2179c1aee25f0655e94fe92f53fb50454))
- Tube_map_reads is reshot on tubemap-core 6.3.0, which turns the two contigs the cactus graph stores back to front to run with the reference, so their backward arrows and the key's "walk runs backwards along the node" go; the other 27 figures draw pixel for pixel as on 11.4.1 ([4c46f0d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4c46f0d9cdf953eca43c1cc4d61a8edf753d160d))

## [11.4.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.4.0...v11.4.1) (2026-12-09)

### Other Changes

- A key row's words wrap at 160 px, so a long row grows the key down and its column narrows to about the layout controls' width ([1f20825](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1f208254a60222fb1def5fae5e1f9e5d9a047c5d))
- The key's rows say less on bandage-core 27.2.2, the strip's faded row reads 'not on the walk', and the line under a row wraps at a colon or hyphen so a walk's coordinates no longer set the key's width ([1ebd703](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1ebd703edd9bbb97180c1929b4e40dd8a7a38ccc))
- Format the legend section tests ([e6c2568](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e6c2568133a313602d5bacf09f2802df86a3d3db))

## [11.4.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.3.0...v11.4.0) (2026-12-07)

### Other Changes

- The typescript7 alias moves to the 7.1 release candidate, 7.1.1-rc, and @jbrowse/autogen to 2.0.1, while typescript stays on 6 for typescript-eslint, which refuses 7; both new versions are exempt from the release-age quarantine, with TypeScript's native binaries, whose name pattern cannot pin a version. scripts/autogen/configDoc.ts reads its docstrings through the alias's TypeScript 7.1 parser, typescript7/sync's createSourceFile and typescript7/ast, in place of 6's ts.createSourceFile, and docs/config.md comes out unchanged ([dd7307e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dd7307eb2180b8f8f3ac7040ed6868d30d770825))
- A linear view's highlight drawn on the graph's nodes, as a wide stroke in the band's colour along the stretch of each node in the span and the off-reference runs nested between them, with the band's label over it ([29e62b2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/29e62b2ce2bbc374c78a46f35a1dc6b56afe1c27))
- Cap the highlight stroke at 24 px past the node, so thick nodes do not fill a loop's inside, and leave out a label a gene's own name already shows ([3e28a3d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3e28a3d6d05b73fff18ec2de17bda1258d1fab1c))
- Highlights that overlap, abut or share a stretch of a node draw one merged mark, in the first one's colour and naming each, rather than stacked strokes ([3920620](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3920620129694d3c10c52c2dd820ac9c217c9bfb))
- A highlight's label is a chip in LabelLayer, placed after layoutLabels around its chips, sizes, row labels, key and gene leaders, so it no longer lands behind a gene's name; a label a gene already writes is still left out ([1102819](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/11028199902a79a3715fc3c903dcf93183e2491b))
- The SVG export draws the highlight's mark, in JBrowse's highlight colour where no app theme is mounted ([b232997](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b232997f86dde69eee93d5bf5c37c634eaeb3259))
- The layouts doc says a linear view's highlight marks the nodes it covers, and loose ends notes the highlight geometry could move to bandage-core ([3270f76](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3270f76b283b9922a96d43976bef209b8286efd3))
- GraphCanvas sorts the HighlightSpans import with the others ([e3009ea](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e3009ea35c4279eaf0416c5de5cf7f1cfb88ad34))
- Which stretches a highlight marks is its own computed on the graph and the regions, and a frame that moves the nodes only slices them, skipping what notDrawn leaves out; no region, or only empty or reversed ones, reads nothing of the graph ([f36669a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f36669a7c2c7255780fc19d7f479a29c66d0ea27))
- A model test shows a frame that moves the nodes recomputes nothing with no highlight and keeps the marks with one; the export test restores the session's views in a finally ([04c25dd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/04c25dd5a71b4d9898cae446c043bbed3117ae97))
- The label placement tests assert a label was placed before reading its place, with no non-null assertions ([67d2ef1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/67d2ef169d4dc4f20a4721c6ff614fab68ecb6fb))
- Drop the highlight files' header comments, and reword the loose-ends note plainly ([ffb8857](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ffb88576d197da52504c69f508e098dccd9ec935))
- Highlighted reads the genes' contig names through a computed that compares them by value, so a frame that moves a gene's node keeps the highlight's regions and its marks; the frame test now moves a gene's node ([fbfe943](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fbfe94310b78c0f0a7b1eafd172feaed117f36fd))
- A node a highlight covers whole draws its own line, not a slice of it, which halves a frame for a highlight over the whole cut ([e0066cf](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e0066cf9de5c8d69b4758b88257a1d2ac4fc6700))

## [11.3.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.2.0...v11.3.0) (2026-12-07)

### Other Changes

- Take the published @jbrowse/bandage-core 27.2.0, in which a lifted walk that is a circle draws its closing step from its last node back to its first, and a gene on a reference that passes a node twice is outlined on every pass, so a circular mitochondrial genome's lifted walk is drawn closed and its genes whole. ([310c52b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/310c52bc80fee52530eeaec8121c89fcd5d15199))
- A gene's leader stops at the exon outline that rings its pin, as core's exonOutlinePieces gives it from the pane's node ink, walk lift and undrawn nodes, where it ran through the ring to the node's edge, so HLA-DRB5's no longer aims at the DRB4 node below its exons; the empty label layout names no nodes ([f27254d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f27254db179a02dda93058dea934e602ceb40b77))
- Take the published @jbrowse/bandage-core 27.2.1, in which a gene's leader stops at its exon outline near the pin, the thickness key writes no "0 walks" row, a walk facet's panels follow the spec's walks, node names from labels.nodes.field stand beside their nodes on a leader rather than over another, and labels.lengths.show false hides loop lengths too ([c761402](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c761402a52981e717bc991bb7199e52d7e49fad5))

## [11.2.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.1.0...v11.2.0) (2026-12-07)

### Other Changes

- Take the published @jbrowse/bandage-core 26.1.1, in which a tube map on its own axis fits its width to the pane and keeps its tubes at their pixel width, where it fitted both axes at one scale and a wide map drew as a hairline ([3e4f8df](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3e4f8dfff8d5f6b0eb83be56fa63ad6c24ac7d2c))
- Take the published @gmod/gfa-tabix 13.2.4, whose haplotype total reads "12 kb not read yet", with no "across the region", since the total covers the region and the context read beside it. The pane menu's Load for a length-only haplotype has no line under it, which would now only repeat the haplotype's bp; a ribbon's Description reads "HG002#1: 550 bp not read". A read over unabridgedNodeLimit only by its length-only haplotypes' marks now reads them in full where they fit, and calls none too large for it ([9084041](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9084041015cb9f508a58994155fa8b38e23724c3))
- Take the published @jbrowse/bandage-core 26.1.2, in which a folded tube map draws one box for the carriers of one structural copy that differ only by small variants, with their range of lengths where the copies differ. ([eeae6d7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/eeae6d70117216420af7d138cea8ec311bcf0d30))
- A length is written on the node, loop or skip it names, with no leader, as bandage-core's next release places it, and the key keeps a line under the gene outline only where a deeper zoom names genes the pane leaves unnamed, so a key with every gene named, as at worm's glc-1, ends at "exon" with no blank line under it. ([823dbe1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/823dbe1732dbf59e8c35ae7ba40337a5c2b46c27))
- Revert 823dbe17, which reached main by mistake: it drops the size-leader drawing and takes `genesForDeeperZoom` from a bandage-core not yet released, so main did not build on the published 26.1.2. It returns on core-next once that release is out. ([4d1095d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4d1095d7da2f5b1aa6f4b35315f4b2e70753df56))
- GetSubgraph always hands a cut's tables back from the worker, as bandage-core's gfaTables always returns them; tests read a graph with gfaGraph, and the tags a producer wrote with @gmod/gfa, where they used parseGFA and convertGFAToGraph, which core removed ([581f191](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/581f191496470679b92f5227a569f58fbeaf803b))
- Take the published @jbrowse/bandage-core 27.0.0, in which every GFA loads through @gmod/gfa ([41472f4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/41472f4c28bbdff2f7dabf30733120d34e4c6401))
- Take the published @jbrowse/bandage-core 27.1.0, in which a length is written on the node, loop or skip it names, with no leader, a gene's leader keeps 2 px off another name's chip unless both run to one point, so HLA-DRB4's no longer runs down past HLA-DRB5's corner, and the key keeps a line under the gene outline only where a deeper zoom names genes the pane leaves unnamed, so a key with every gene named, as at worm's glc-1, ends at "exon" with no blank line under it. ([934145c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/934145c610e3b31deabd72550ad7d5a6caa0b931))

## [11.1.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.0.1...v11.1.0) (2026-12-07)

### Other Changes

- The 11.0.1 changelog lists as fixed the two known issues 11.0.0 listed under unabridged: none, and states the trade-off kept: under none or { only } a Load can be offered for a haplotype that then comes back too large, with advice on how far to zoom in. ([a4e31dc](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a4e31dcd21b888288db761be7f7ead4daca59e4c))
- Take the published @jbrowse/bandage-core 26.0.3, in which gene names keep off deletion arcs and plain links, a name's leader no longer runs under another name, and leaders that cross are penalised, so a gene track's names sit clearer of the drawing ([033b06c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/033b06c1fbbe6b6e7de1b9719e7d10840578868d))
- Gene names the linear view highlights on the gene assembly, or the feature selected, keep their names however crowded the graph, and the key keeps a line under the gene outline that says how many genes are named where the core's decimation left some unnamed, so the key's height waits on no label ([af33780](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/af33780a072fa0e06d940e825cc8e0a342f77c19))
- Take the published @jbrowse/bandage-core 26.1.0, in which a crowded graph names genes beside their pins only, thinned evenly and the same at every zoom, with genes no zoom would part named once with a count ([50efa40](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/50efa40641038f9f8d609c7cd6c6b50ff2a13830))

## [11.0.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v11.0.0...v11.0.1) (2026-12-07)

### Fixed

- Under `unabridged: none`, a haplotype is no longer called "too large to read here" when a Load would read it: the reader calls a haplotype too large only once a read has measured it.
- Under `none`, a hollow loop's details no longer say "to keep the region quick to open" where the user's setting is the reason; they say "Only the length of this stretch has been read so far."

### Known issues

- Under `none` or `{ only }`, a Load can be offered for a haplotype that then comes back too large, with advice on how far to zoom in.

### Other Changes

- The 11.0.0 changelog lists two known issues under unabridged: none: a haplotype a Load would read can be called too large to read here, by the reader's estimate, and a hollow loop's details can give keeping the region quick to open as the reason where the user's setting is. ([60b33d8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/60b33d84924914269575766c253c48395e5a1f18))
- Take the published @gmod/gfa-tabix 13.2.2, whose cut calls a haplotype too large only once a read has tried it: under none at KIV-2 with the eight figure haplotypes HG00133#1 and HG00128#1 are offered a Load, which reads them, where they were refused as too large with advice to zoom in to about 64 kb. A not-read-yet stretch's details say Only the length of this stretch has been read so far, and one left out to make room that read alone it may fit here; the tests take those sentences, and docs/haplotypes.md says a haplotype is offered a Load until a read has found it too large ([4e82f93](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4e82f93ff3839e8ae4e09ed062f6cd4b9e42476d))

## [11.0.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.29.0...v11.0.0) (2026-12-06)

### Other Changes

- BandageJS is panbandage, at GMOD/panbandage, and haplotubemap is pantubemap, at cmdcolin/pantubemap, in the README, the docs, the agent notes and three comments. The changelog keeps the names its entries were written under ([d8c1d0c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d8c1d0c1e22cb0faef9bd45c105b3e0720b9227c))
- A hollow node's right-click menu offers Load its steps, as its strip row's does, for the walk the placeholder is part of where the cut abridged it, so a stretch skipped in the graph can be loaded from the graph. The tests and docs take the words of bandage-core's key: a placeholder is "a haplotype's sequence, skipped so the region opens quickly" in a graph's key and a hover, "skipped for speed" on a tube map box, and a node the reference does not walk is "not on GRCh38 chr6's path"; the docs say the walk file keeps such a detour without its nodes and opening a region skips them. The tests read NOT_LOADED_KEY_TEXT and NOT_LOADED_REASON_TEXT, so they pass only against the core that exports them ([4c4f3c7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4c4f3c7f3f425d7d508d43d55935714c463893f7))
- Data.unabridged replaces data.expand, auto by default: a walk-file cut hands the value to the reader, which reads every abridged walk in full where the cut then keeps to its budget and none where it does not, so a tube map no longer cuts twice or writes the names of the walks it shows into the spec. Load HG002#1 in full, the right-click item of a hollow node or its strip row in graph-walks' words, adds the walk's name to the list the spec states, a list of that name alone after auto or false and nothing after true. A walk asked for in full that does not fit its budget is cut again with none in full: the drawing stays, the mark stays hollow, and a notice and a row of the key say how far to zoom in. The walks a lift or a comparison of walk rows reads in full are held by the pane and sent as the reader's expand, never written to the spec. The tests and docs take the key's new words, length only: sequence not read yet, from bandage-core's constants, so they pass only against the core and graph-walks that export them ([d68e29d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d68e29dd0c75cb5ad76e498113ed9841446f1ea9))
- Read walk files with @gmod/gfa-tabix 10.3.0 ([714b5ac](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/714b5acf6e4c483481a61a01f4e239622abf36d3))
- Take the published @jbrowse/bandage-core 22.0.0 ([67bc962](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/67bc962fa4dbdf5dd0811729f5c0e57d8dffb00b))
- Take the published @jbrowse/bandage-core 22.1.0, whose key names a node colour by depth, length, rank, order or frequency as a bar of its colours, and one by node as a random hue per node, keyed under Color ([99119c7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/99119c74b7c3e43ea3dac464e817748053680a67))
- Lane pairs pair every pass of a shared node, by our own aligner rather than gbz-base's ([44fe6f8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/44fe6f88ac1d7b5d161c862a7f7f27cf50eb7ccb))
- PlacementRecords' test takes PairChain from our own aligner's module, so nothing in the walk-lanes path or its tests imports gbz-base, where the test alone still took the type from @gmod/gbz-base ([9ce8dec](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9ce8decbde6875dc2dd9eb353e752ba741e3cc4b))
- The graph track reference describes the shared-node aligner, under laneRibbons neighbours, where it described gbz-base's weightedLcs, walkAligner and the deleted parity test; anchorAligner's comment says a reversed copy of 10 kb or more is offered; tests pin that, a node passed three times against twice, and each lane pair record's pairing ([4859a25](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4859a252885a9019737b5a15db6ae4b84fee71f9))
- Read the length-only words from @jbrowse/bandage-core/abridgedKey, where the next core has them from the reader, in place of the constants gfa/departures no longer exports, and let pnpm install @gmod/gfa-tabix 11.0.0, which that core reads walk files with ([129b38f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/129b38f9032691c24c3382364be3a95d6dabad6e))
- Take back the read of the length-only words from @jbrowse/bandage-core/abridgedKey, which the published core 22.1.0 does not have: it was pushed here by mistake and waits on the core-next branch for the next core ([562489a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/562489abcc7d8c6ea8fdc90213a8088d4d3cc315))
- Lanes are placed from the walk file under either laneRibbons, and a lane pair's records are runs of a chain ([b9c2eb8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b9c2eb8586c2144f3a0ce17e0db623cb479b2dfd))
- A walk-file cut reads as many haplotypes in full as fit, one by one and within the view's node limit, with @gmod/gfa-tabix 11.0.0 and @jbrowse/bandage-core 23.0.0, where it read every one or none, and Load HG002#1 in full adds that haplotype to the list the spec states, read first in every region, where it replaced reading as many as fit with that walk alone. A haplotype asked for that does not fit stays hollow in the cut the reader made, which the key says with the reader's advice beside an "Always read in full:" list whose × takes a haplotype off it, where the plugin cut again with no walk in full and so took back the loads before it; Load all N in full states every haplotype, listed as one entry. The key's hollow row says whether a walk here can be loaded and counts the haplotypes with a hollow stretch under it, a hollow node's hover says to right-click to load its haplotype, its menu leads with Load or with why it cannot be read here, and a click opens details with the same sentence and button and lays nothing out again. A load says Loading HG002#1… over the drawing it leaves in place and, as it lands, that the haplotype is read in full and how many others it pushed out. A fold to threads keeps reading runs whichever walks are read in full, where naming one switched it to a cut, the synteny lanes read as many as fit, where a lane too large failed the window, and where the walks read in full take a window past the node limit that draws without them it is read again with none. Zooming a linear view reads again: a snapped cut that missed for its size gives way to the window's own, and a held cut that missed no longer holds once the window's is narrower. src/hollowWalks.ts is the one module that reads the reader's result. The docs say it in plain words and the figures are reshot for the key's words ([689869b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/689869b3d98bbeb2c014c09e202be6952ea99fac))
- A tube map of routes split by a sample table column lays out again once the table is read, where a table that landed after the first layout left each route one tube in its first haplotype's colour, as it has since the display took the graph grammar and the layout stopped waiting on the column; the two C4 population figures, which had drawn a route of 35 haplotypes as one EUR tube, are reshot ([2c12b84](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2c12b845c12f64dcd5138007a97492cc74ac9a96))
- The docs say where the genes on a graph come from: a page of its own, Genes on the graph, starts from a gene track's config, lists the adapter types read, how the track is picked and how Graph settings and genes.data.track choose another, the Show genes on the backbone toggle, haplotype assemblies for walk rows, the repeat track beside it and what the plugin does not do with genes, where the README said only that genes are marked and no doc named the picker or the toggle; the README, layouts, data, config, examples and haplotypes pages point to it, and two new figures draw one cut of GSTM1 without and with its genes ([63d44bd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/63d44bd842fee392abc6c1f2d0227e71c233270c))
- Genes on the graph says how a haplotype with no annotation gets a gene track, by lifting the reference's genes with Liftoff as the C. elegans tutorial does, and which track each drawing reads: a walk row the automatic pick on its haplotype's assembly, a synteny lane the display's laneGeneTracks or JBrowse's pick by track type, and in both a track added in the session ahead of the config's ([6a90280](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6a902802d9468b89c73405181ecc72977679db6c))
- Under laneRibbons neighbours a lane pair states, on one withoutRibbon record that draws nothing, each lane's bases on nodes both lanes walk, either more than once, that no ribbon joins, so the display can warn of repeated copies without a ribbon even where a pair has no ribbon at all; and each placed record carries the stretch of its haplotype's walk the read holds (readStart, readEnd), so the display draws a row only where its walk was read. A JBrowse without these display changes draws the same picture, pixel for pixel ([7b05dd2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7b05dd2033c27da1b5c0a8fdc4a82109cc8a7a5f))
- The plugin reads walk files with the published @gmod/gfa-tabix 12.1.0 and @jbrowse/bandage-core 24.0.1: data.unabridged is "auto", "all", "none", a list of names or { only } with a list, where it was true and false, and a cut is handed the most nodes the view draws as unabridgedNodeLimit, which counts hollow marks too, so the reader reads fewer haplotypes in full to keep to it and still hands back a window that is over it with none read, for the view to fold or refuse. Neither the view nor the adapter cuts a window a second time: the view no longer reads again with none where the walks read in full put a drawing over the node limit, and the adapter no longer cuts again without the limit. A haplotype too large to read in a region has its own advice under the disabled line in its menu and its details, whether or not it was asked for, where only one on the list had any; a view of its own says to open a region of that size and a graph track to zoom in to it, and a cut refused as too large is worded the same two ways where a view of its own said to zoom in. A name on the Always read in full list that matches no haplotype of the cut is listed as (no match here) with its ×, over the reader's sentence on how to name a sample, a haplotype or a sequence. Every haplotype on that list is the reader's "every haplotype", whose × says Read as many haplotypes in full as fit. Under "none" a Load reads that haplotype with no others, taking the last one off goes back to none, and a walk that is highlighted, followed or compared is read with { only } at cut time and never written to the config. A length-only stretch's details find their pane by the view's or display's id, so a session opened again has the Load button where it had the sentence alone, and they wait for the cut before saying a haplotype is read in full. A synteny lane whose haplotype was too large to read in full says so in the Description of its records, where nothing said it. docs/haplotypes.md states the values and these behaviours ([b50828d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b50828d1d2e0d21f14e5b70d5e9e6eaa5c2da923))
- Take the published @gmod/gfa-tabix 12.2.0, whose cut reads no haplotype in full on its first try where the window with none read is already over the most nodes the view draws, so an unfolded drawing of every haplotype at KIV-2 under the default node limit is refused after a fetch of about 1.5 s where it took about 14 s; the walks tests build by hand state fragmentBp. A Load keeps Loading HG00133#1… on screen until the new drawing lands and then says Loaded HG00133#1 in full, where Computing layout took the line's place as soon as the cut was fetched, well under a second on a normal connection, and the Loaded notice came up before the drawing did ([dde96d8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dde96d867e730e55dce87f1793c5b2501d52fd21))
- Take the published @jbrowse/bandage-core 24.0.2, which is built on @gmod/gfa-tabix 12.2.0, the reader the plugin already reads walk files with ([190d8c6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/190d8c69be8bfc44e73e569b983bc2802890c1c4))
- The shared-node aligner keeps to an anchor budget: where query passes times target passes, summed over the nodes both walks pass, is over 1,000,000, the nodes with the largest products pair each query pass only with the target passes in its place counted from either end of either walk, largest first until the sum is under the budget. Under the budget every pass still pairs with every pass, so no hosted record changes (the hosted maximum is 62,515 anchors), and a node walked 3,000 times by one lane and 2,500 by the other yields at most four anchors a query pass where it yielded 7.5 million. Tests pin a tandem pair just under the budget whose record is unchanged, one just over whose record changes, and the anchor count of the 3,000 by 2,500 node. ([a97f5ec](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a97f5ec61f96f081b947da9b97f51391f8e27944))
- What the read-in-full UI says is true of the cut on screen. A length-only stretch's details say it was left unread to keep the region quick only for a haplotype a Load can read; one too large to read, or whose sequence could not be read, has its title, where it sits and why, and details with no pane or no cut yet give no reason. The Load line in a menu says how much is not read across the region, as a lane's Description does, where both gave the haplotype's total over its stretches with nothing to tell it from the one stretch a hover and the details measure, 106 kb beside 105 kb. A synteny lane read as length only states no identity, numMatches or blockLen on its records, where its hover gave an identity for sequence never read. The sentence on a name that matches no haplotype keeps its example walk from cut to cut. A graph that replaces the one laid out waits for its own layout before it is drawn, so during a Load the loop being read stays on screen with its length until the new drawing lands, and the details say Loading until then where they said Loaded as soon as the cut was read. The × of an asked-for haplotype has a tooltip that is drawn, where it had a title ([a45e420](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a45e420f829c14fbc2ea02ca7d7d07a88363dd5e))
- A Load's status line reads Loading HG00133#1 with the one ellipsis the status line draws, where the reader's own ellipsis before it made six dots; the details and their button keep theirs. The key's Always read in full list breaks between haplotypes, where its heading broke after "in". While a Load's new drawing is still to land the key goes on counting the cut that is drawn, 4 of 8 haplotypes beside four hollow loops, where it gave the new cut's count at once. The package description says haplotype lanes are read from gfa-to-tabix walk files, where it said a gbz-base database ([c6571aa](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c6571aa02b8fbbc554d48e09f7b57a4046185b29))
- Take the published @jbrowse/bandage-core 25.0.0, whose key's marks read apart at a glance: a deletion's row draws the arch the drawing paints, solid or dashed, over three reference nodes in the position colours, deletion from GRCh38 chr6, where a bare arch, dashes or a dash said skips GRCh38 chr6 sequence and short skip; a line end's row draws its tip leaving a node, continues outside the region, where a bare arrow said leads to sequence outside the loaded region; and a plain link has no row, where a short dash said link. A skip's hover says deletion of 50 bp from GRCh38 chr1, in the key's words, where it said skips 50 bp of GRCh38 chr1 sequence, and Show's menu item, the config and the docs say a tip where sequence continues outside the region. Both motifs are drawn from core's keyMotif, as wide as core draws them, and the key's swatch column widens to hold them so every row's words still line up. 25.0.0 also keeps gene names off walks' threads ([07047b1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/07047b1b67d2da11ab76b4d6e91824fff21518dd))
- Lane ribbons default to neighbours: each lane against the lane above ([4b59ceb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4b59cebb46e82cd19a4bae04b6b3427e823200fb))
- The plugin reads walk files with the published @gmod/gfa-tabix 13.2.1 and @jbrowse/bandage-core 26.0.1, whose cut says a haplotype left length only to make room for the others is crowded, where it said too large. Such a haplotype is offered Load as one not read yet is, in a hollow node's menu, its hover and its details, with the reader's words under it, and nothing calls it too large. Its Load puts it first on the Always read in full list, since a name after those that fill the room is missed, where a Load of one not read yet goes last as before, the same under a list read with no others; a Load under every haplotype asks for that haplotype in their place, where it changed nothing. A crowded haplotype already on the list is listed as (no room beside the others), and its menu and details say it was not read to make room for the others and to read fewer haplotypes in full, in place of Load. A length-only stretch's details read title, why only its length was read for every status, where it sits, then Load or the one line of what would read it or the error, where a too-large one repeated that it is too large a third time. A haplotype's total in a menu and in a lane's Description is the reader's hollowTotalText, the sentence for a name that matches no haplotype takes the reader's own example, so the view keeps no walk to name from cut to cut, and the key words a cut whose hollow haplotypes differ in why as length only: sequence not read. Load all is offered only where some haplotype is not read yet. docs/haplotypes.md says so ([57eb49a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/57eb49a294db56e5baceffff1fbe48ccabf63a45))

## [10.29.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.28.0...v10.29.0) (2026-12-05)

### Other Changes

- Cite the JBrowse 2 paper in Frontiers in Bioinformatics ([0a4bd6c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0a4bd6c79fa8f6f9573ef1f52e916bebc030ef0e))
- The select that writes data.hops is labelled Hops, where it said Graph context while data.context became the bp past the region, and data.limits.nodes stays a drawing limit here, so the plugin keeps its adjustable one ([5ce13cf](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5ce13cf9bdb16e9e0497622581174b7ada0756f1))
- Seven waiting ideas take their call and move to ready, link width by walks is said to read best in Ordered, Tube map on reference is named as the layout that boxes an off-reference allele with its bp, and the synteny adapters keep their own getFeatures dispatch ([bf9d34c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bf9d34cd3962962e0e091a86fbe6bc38a9cd6af4))
- Simplify the README: a prose intro, a few words per Docs and See also link, and format detail moved into docs ([9b6a260](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9b6a260c71e24a20741a3d5d337ca5762aad8d08))
- Add CITATION.cff naming the JBrowse 2 paper as the preferred citation, so GitHub offers Cite this repository ([0771ffb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0771ffb8737872a1f127b839e756b800fbe9358b))
- Format with oxfmt and the config the GMOD graph repos share, in place of prettier: oxfmt now sorts imports, so eslint's import-x/order rule is off ([84b637c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/84b637c82405ba2a68bb63d74f332ffe1d40c42b))
- The reference-position key stays its swatch and range line, and the idea of a ticked bp bar under them for Ordered's stretched bp leaves ideas/ready, declined as too busy ([bc523e4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bc523e440a4ed740f09de99f77d9d6ad23d9abf9))
- The ideas to shade walk rows' off-reference charcoal by sharing and to give requested haplotypes empty walk rows leave ideas/ready, since walk rows are to be replaced by train two's synteny rows rather than improved ([4522abb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4522abbf31da0c5987eb4686e1de312e5427907f))
- A GfaTabixAdapter track takes reads from readsLocation (or the reads shorthand), a GAF read whole up to 50 MB and picked by the cut's own segment names such as an rGFA's s1, s2, where before only gbz-base tracks took reads ([8046eb4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8046eb4608c625f2eddaf724ce70f095bbb8bf48))
- A GFA opened with Add → Graph genome view takes reads from a GAF named in the import form, read whole up to 50 MB with the file and kept beside gfaLocation as the view's readsLocation so a saved session reopens both, where before a whole GFA had no reads input ([1287312](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1287312657efd1d2ac136ff870be0d0f4ad11f32))
- Data.md and layouts.md say a GFA tabix track and a GFA opened whole take a GAF read whole up to 50 MB, with minigraph --vc for an rGFA's s1, s2 names, config.md lists both readsLocation entries, and the reads idea keeps only its follow-ups, which the genes-per-haplotype idea no longer waits behind ([1dd4473](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1dd4473fa1ae3ea91c8ea03ec5488b30260e9611))
- Reads draw only on a tube map, which needs paths or walks, so data.md and readsLocation say a pathless rGFA reads its GAF and draws none, the add-track workflow keeps its reads field to GBZ since its indexed GFA choice cuts without paths, and the reads idea keeps that gap as its first remaining item ([751e55e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/751e55e72de9e2375b004da5c03e5bd724a7774e))
- A walk-file GfaTabixAdapter cut takes reads from an unindexed GAF over its node ids, and the tube map lays them out with its walks, pinned by a GAF beside the header walk-format-8 fixture ([db15454](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/db1545428eb3be8a8424fc986d28f5eda5573551))
- A GfaTabixAdapter opens its GAF on the first ask for reads, so a bad reads location fails the reads and not the cut, and its reads shorthand means what gbz-base's does, a .gz with its .tbi beside it as the new readsIndex slot over any readsLocation given, so a walk-file track reads an indexed GAF by its numeric node ids and only an unindexed one whole ([bd7fdeb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bd7fdeb247710c0c352b78390928067a75cf7f92))
- An unindexed GAF over 50 MB once unpacked is refused as one over 50 MB stored is, where a small gzip of a huge file passed, and the refusal says an index helps only a graph with numeric node ids rather than telling every route to tabix it ([797bb06](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/797bb065e197a9faedc3f8a234edf01da7578543))
- Reads are fetched only in a tube map layout, on a track and a whole GFA alike, so a track naming reads cuts in any other layout exactly as one without, folding to runs and keeping its cuts, and a switch into a tube map fetches them, where before naming reads changed every cut ([f9bac9b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f9bac9b9d0eeff0cac57cc0466c115781d2f3976))
- A GAF that fails to load, too big, missing or refused, tells the user once through a session warning as a failed samples table does, on the gbz-base, GFA tabix and whole-GFA routes alike, where before it only warned in the console and the tube map drew without reads unexplained ([cd9859a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cd9859a85060d6f58e1e9e908087fc81922d5a87))
- A GFA opened with reads in a tube map fetches its GAF beside the GFA rather than after the parse, through GafFile.prefetch, so the two downloads overlap ([f0f6f3f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f0f6f3f7af629e1be16a563f32c14496b1da5cb2))
- An emptied reads field in the import form names no reads, where an empty url was passed on as a GAF to read ([3eb8f78](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3eb8f78e92a36a65e81880cfe264f35b13f70300))
- A layout switch with no whole-GFA reads to read lays out at once, as before, rather than a tick later behind an empty read ([e86cdf2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e86cdf258075e31fe83fdb27eed53dc0bdc5fcf9))
- A gzipped GAF read whole unpacks as a stream through pako, member by member so bgzip output still reads, and stops as soon as it passes 50 MB, where before a small gzip of a huge file was unpacked in full, seconds and gigabytes of buffers on the main thread for a whole GFA, before the cap refused it ([3af3dc8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3af3dc8ce7000382d3998fca35bb70a3b705dadf))
- Reads a switch into a tube map read for a whole GFA are put on the graph only while it is still the graph they were read for, where a GAF landing after a redraw, such as a new reference path re-anchoring the graph, put the old graph back with the reads on it ([51b2a57](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/51b2a576a36597fa216855d9dbc97560517b2eb4))
- A whole GFA decides whether to read its GAF when the GFA text lands, by the layout chosen then, so a switch into a tube map while the GFA downloads ends with its reads drawn, where before the choice was made as the load started and such a switch drew the tube map without reads, silently ([e036e83](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e036e831460b158e60b137d1df4c74bb2dd8ab2f))
- One load of a whole GFA fetches a failing GAF once, its reads waiting on the fetch started beside the GFA rather than fetching again once it had failed, and a GFA that fails stops that fetch, where before a GAF failing ahead of the GFA was fetched twice and one beside a failed GFA kept downloading into the retry ([859207d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/859207d03bf60fd7a4cf144ae124dae1331e6921))
- An indexed GAF asked for reads over segment names that are not all numeric, such as an rGFA's s1, s2, is read whole within the 50 MB cap as an unindexed one is, where before its index was asked for no node ids and the track drew no reads without a word; a GAF over the cap says so in the warning that already names numeric ids as what an index needs ([598034b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/598034bf970362c416d947cecd0e0d04940ae550))
- GGV takes @jbrowse/bandage-core 21.1.0, whose key names a picked haplotype that shares its walk by its own name and gives its panel title its own contig stretch ([d369b20](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d369b209c1ee9c2795f5cf6e8b97d856084368e2))

## [10.28.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.27.0...v10.28.0) (2026-12-04)

### Documentation

- Docs/config.md lists every slot of LinearGraphDisplay and the five adapters, the keys of the graph spec a display has no slot for, GGV's defaults and a GraphGenomeView's props, generated as jbrowse-components generates its config pages: each schema's `#config` docstring gives its description and examples, each slot's `#slot` docstring or `description` what it does, and the live schema its type and default. The view's props take `#property` docstrings, `pnpm autogen` writes the page through scripts/autogen/configDoc.ts, `pnpm autogen --check` names it stale, and a test fails when the page and the schemas disagree; data.md's display table gives way to a link. ([4c48ddc](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4c48ddc47ad83f802f9da92b29ecde7a13259a6f))
- Docs/ holds five pages: tube maps join the layouts page, the maize and syng walkthroughs become one page of worked examples, and the developing notes move to DEVELOPING.md at the root, with the README's list of docs and every link repointed ([5952840](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/595284048be9cc9335a1daeb76cddf8609ed8046))

### Other Changes

- The pan-steady gate's session clause holds again: since the gates state the track's haplotypes as the display's `data.haplotypes` slot, core writes them into the track's config on a spec open but, unlike a menu's edit, never saves them to the session, so the session saved after the pans reopened on the track's eight default haplotypes, another graph and another fit. A fresh open now writes each track's config to the session, with the --frame pick, before the pans begin. ([fcc8317](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fcc8317f48c6ea0e5a88775d6a33f7d77cd362cd))
- Pnpm autogen's runner and markdown helpers come from the published @jbrowse/autogen package, imported by the runner, the generator and the staleness test and run under `node --import @jbrowse/autogen/register`, where scripts/autogen/lib.ts kept a copy of them ([a91a66e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a91a66e5643ba6b76ab6a283799fe0ac3504cefb))
- DEVELOPING.md's table of end-to-end suites lists facetPanels, launchOnScreen and walkFormsMenu, which it had missed, and a test fails when a suite in test/ has no row ([e0b7175](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e0b71756b2ae5bbf1e8baccfbf350d616c8e827e))
- The README's quick start is a bullet list ([3bbc087](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3bbc0878c19a0025e4c86a67c4c58bfed4863b49))
- A test fails when a graph spec in a docs page's json example is one core's reader refuses, and DEVELOPING.md names the tests that hold the hand-written pages to the code ([c3b4be9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c3b4be90171840bd58aa1a12eaa2fc33a4540df0))
- @jbrowse/autogen 1.2.1 ([1161cab](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1161cab2f71a7deb348b35c64b67bd7b7b5cbfc8))
- A display config value core's reader refuses is left out alone, the narrowest member holding it (the key, the whole list, pair or map it sits in, or the object a missing required key belongs to), with the spec read again until it reads and each problem still named once, where one refused key dropped its whole top-level slot, so a bad `data.context` no longer took `data.haplotypes` and `data.limits` with it ([ccba101](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ccba101dc5bfa4bbe99bd73a7ece48a881b1d798))
- A display config refuses on a write the numbers and lists core's reader refuses, `data.context` below 0, `data.limits.nodes`, `data.limits.bp` and `facet.columns` other than a whole number of 1 or more, `data.haplotypes` other than a list of names, and a number channel's value, unknown, invalid or range entry below 0 or, for the two opacities, above 1, where each slot took any number or any JSON and left core to drop it; a test writes boundary values through each slot and core's reader and expects the same answer, and configSpec's test of a refused key moves to one the slots still take, `links.encoding.strokeWidth.scale.invalid`, with the bad `data.context` kept as a row of the reader's table ([cdedf1b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cdedf1bd7c04ecc8c61440fed9a603abc7e632c5))
- A display config loading a value a tightened slot refuses, a negative `data.context`, a bad `data.haplotypes`, a limit or facet column that is no whole number of 1 or more, or a channel amount out of core's range, names it once and loads with that key unset, through core's refuseOnWrite in each part's preProcessSnapshot, while a write still refuses it, where the slots' models threw and the whole display failed to load; `exclusiveMinimum` gives way to the same mechanism, and a test loads a track holding each kind of bad value and expects it drawn, each value named and unset ([02cce58](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/02cce586a74a13bcf9e57f9544c4be2303f66576))
- GGV takes @jbrowse/bandage-core 21.0.0, whose reader takes `data.hops` and reads `data.context` as bp for every host and no longer reads `repeats.show` or `repeats.names`, which GGV never stated and docs/config.md no longer lists among the view-only keys, where it took 20.1.0 ([7421c92](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7421c9259366653441439ae7ba328fa56e4fd5d2))
- The hops an rGFA cut from segment rows follows past the region are `data.hops`, a whole number of 0 or more that a display config refuses on a write and loads without, which the Graph context select writes and the cut reads, and `data.context` is the bp a GBZ or walk-file cut keeps past the region's ends, over the adapter's own `context` slot or graph-walks' preset, as core 21 reads it, where GGV stored its hop count under `data.context` and a spec moved to core, its CLI or ggbandage cut that many bp; the shoot script drops the `context: 0` its graph views stated, a hop count no walk-file or file view reads, and tests pin both keys from the spec and the display config to the cut's options and from those to each adapter's read ([cf73544](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cf735445494e9fb1e558a7a1260106aa9c646307))
- GGV takes @jbrowse/bandage-core 21.0.1 and data.context is a whole number of bp, as core now reads it, where a fraction passed the slot and made a GBZ cut throw; a later problem at a path already named is reported unless it is the required-key echo, and a list where a config object belongs is refused as a bare value ([c486443](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c486443f9bafc40a09b9e26cd437a442afd05073))
- A handoff note lists what the refused-key-only branch holds, what was checked, and the order to land, release and promote it in ([84551a2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/84551a264cb50a91a8303fcfc06430e5b48216bc))
- Move the README's library lists and technical note to docs/how-it-works.md, leaving See also the sibling apps and R packages, with BandageJS at GMOD ([9622f55](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9622f556380492319e46333c85951017b61b7f36))

## [10.27.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.26.0...v10.27.0) (2026-12-03)

### Documentation

- The tube map's backwards heads are filed to land, an inversion's thin turns as an idea, and reverse-strand walks as waiting on a number ([5376866](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5376866a7ce8aebf955b21643a8ab41ff29660c9))
- The tube map's arrows are called arrows in the docs and the track config, as the key and menu name them, and the todo to land them gives way to the marks they left: a bundle count over the first arrow, the key swatch's taller head, and a key row read along x alone ([4071553](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4071553e685451e7ba7ae1f43a9d14a4dc949208))

### Other Changes

- The six figures with haplotype threads reshot on 10.26.0, the threads drawn thick and curved, and the maize page says the key gives thicknesses in haplotypes, as it does ([0a9e91e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0a9e91e73b96102188d9588736eebb97f988683d))
- The graph track's config and the graph view speak bandage-core's graph grammar: the display's frozen encoding, size, layers, rows, walks and the flat layoutMode, layoutEngine, lineEnds, links, drawing, sites and key slots become closed schemas nesting as GraphSpec does (layout, transform, data, nodes, links, deletions, bubbles, paths, ends, strip, genes, repeats, sites, threads, tubes, walks, rows, labels, facet, legend), built from core's tables with display-kit's colour slots and core's scale types and schemes, and the view's props, its flat color among them, become one `spec` read through core's reader. The pane's own grammar props, tube-map fold, routes and tube colour, layout quality, spread and linear, reference path, gene and repeat tracks, connector width, caps, context, haplotypes and expanded walks, move into the spec too, so Edit plot, Reset, a share link and a session see every setting. Each old slot and prop is declared retired and lifts to its new spelling, a config through its schema's `retired` map, a view snapshot through its preprocessor and a display's saved state into its config on attach; a value outside core's tables is refused rather than read as the default, as lenientSlotEnum did. Menus write the spec through core's presets, the auto colour carries its domain on its scale in place of keptDomain, nodeColor.ts, nodeSize.ts and graphLayers.ts go, the band is the site encoding's strokeWidth field, the pane draws from the spec core resolves on the graph (geometry, key, lift, strip, tube-map boxes, figure), runs the fold through core's foldedCut and merge and unstrand through its transformedGraph, keys link colour and opacity, and a tube map takes no fold to `auto` ([87bdc38](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/87bdc3800fe21aa2945616ceaddd9ae10e4909c3))
- Walk rows' ribbons and lettered blocks are drawn by core: the canvas paints walkRowShapes through paintWalkRowRibbons and paintWalkRowBlocks, as the spec's rows.ribbons and rows.blocks say, the SVG export, which drew neither, writes walkRowRibbonsTree under the bars and walkRowBlocksTree over them, and the key takes blockFill, blockLetter and COLORED_BLOCKS from core, so walkRowBlocks.ts and the overlay's own ribbon loop go ([1973295](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1973295dc2fbc28d2fe37ce3700fef1b83afcc27))
- The docs, the browser tests, the figure specs and the syng figure speak the graph grammar: docs/data.md tables the display's new slots and says once that the old names are retired and read as their new spelling, the haplotype, tube-map and maize pages and their session links state the spec, shoot-figures.mjs and the gates write each view's settings under `spec` and each display's in its nested slots, and test/ drives the pane through writeSpec and setShown ([3faabd5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3faabd5c2bfd4a77c7fe72ce7a43fb54e219cdbe))
- An old key is refused as unknown, with no fallback: retiredSpellings.ts goes, and with it the display config's `retired` map, its lifts of `links`, `sites`, `walks` and `rows` written the old way, the view's lift of its flat props into `spec` and the display's of its saved pane state into its config; the view and the display refuse a snapshot key they do not declare, naming it, where MST dropped it in silence, and the docs no longer promise old configs a reading ([960676c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/960676ca435a9073d60baa23dd56f16e8fbc8caf))
- The docs cite the grammar's decision where it now lives, bandage-core's ADR-001, moved there from jbrowse-components' ADR-299 ([83eab8a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/83eab8affcb7b6cf5ac32062b5230fc48c61775c))
- The graph display's facet is an object, as every host of the grammar writes it: its schema declares field, sort and columns of its own in place of display-kit's facet, whose shorthand read a bare string as the field ([da593dc](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/da593dc137605757e1f3e7e4cb22f78403124dad))
- GGV takes core's catch-up and writes the whole spec it draws: line ends are ends.show, paths draw as the resolved spec's paths.show says (off past 16) for the geometry, the hit test and the key, walk-strip rules read the rows part, the node width at a stated thickness is core's widthAt and an auto colour carries its domain on a scale alone, repeat names are labels.repeats.show in place of the repeatNames prop, and a tube map is laid out by core's tubeMapLayout on the spec resolved on its graph and the track's sample table, which routes, colours and widens the tubes and merges chains only where the spec states merge, so GGV no longer bundles routes. GGV's own defaults, threads drawn thick, Bandage's 12 px nodes under no fold, a tube map's merge and a track framed by the view, are stated in the spec a view keeps and a track shares (ggvSpec), never filled in at draw time, so the spec draws the same in BandageJS or bandage-figure, and a layout switch rewrites the transform the new mode takes rather than dropping the threads fold as a default. A fold with a stated bp threshold folds a cut at that bp in a layout drawing nodes, a view's whole file and cuts included, and keys the cut. The pane's leftovers speak the grammar: the fold's sites open (sitesOpen, foldSites) in place of Sites, the tubes' stat and sort in place of each/grouped/bundled, the legend's show and placement in place of a `hidden` placement, and the site band's width field, haplotypes or reaching, in place of plain and stepped. The view's refusal of an undeclared key leaves a snapshot of another type alone, as a union hands each member every snapshot, and the display refuses none, since jbrowse hands a display's state model its config keys ([9de908a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9de908a49be72cd51a6ca10e128b53f7556917ee))
- A view's spec is read where its snapshot comes in, so a refusal names the problem, where MST swallowed what the prop's own processor threw and named only /spec ([64e139a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/64e139a40f486a19c16a25104d711d92a3cc4445))
- The key's column is sized with a line-end row among those it could show, which core keys under marks.ends ([1c5fcf6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1c5fcf61165ea5d84911281eb838f3e0c28dc9eb))
- Imports in the order lint asks ([db04086](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/db04086c158d9a711041c61e59e6884ba4abab71))
- The unit tests speak round two's grammar: no test writes an old key, the lifts' tests are gone, a view that relied on GGV's defaults takes them from ggvSpec, the pane is driven through setSitesOpen, setSiteWidth, setTubeRoutes, setShown(['ends']), legendShown and labels.repeats.show, Auto is shown to carry a stated domain where another field drops it, and graphSpec.test.ts covers ggvSpec, the stated fold's bp, an object facet and the transform a layout switch writes ([19a1279](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/19a127944be0159d352ad00850181e72c1aac4ce))
- The paths getter's note names what it reads now, the resolved spec's paths.show ([f6145e1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f6145e1c47743636c69b2140fc433483bb62e45d))
- The docs, browser tests and figure specs speak round two's grammar: the slot table states GGV's defaults as the spec states them (threads drawn thick, Bandage's 12 px under no fold, merge under a tube map, frame view), says a spec draws the same in any host, that a stated bp folds a cut, that facet is an object and that labels.repeats.show names repeats; the tube-map figures and browser tests state merge, the node-layout figures that drew threads state them, and the browser tests read the drawn colour preset and an object facet ([8c0bbeb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8c0bbebb2984304efb2f1a637c1e62ab0537f833))
- GGV's copy of the foldedCut tests goes, since core holds them in src/foldedCut.test.ts ([9697fb5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9697fb5a33688cbdd8f70c520742ea0ba82dc5b7))
- Core's layout and fold inputs taken as they now are: every layout mode runs through its `run` with `{ keepRows, spec, samples }`, the tube maps included, in place of GGV calling tubeMapLayout itself, and foldThreads, foldThreadRuns and foldedCut take the fold step's own `sites`, so GGV's conversion to core's old Sites and openSites goes ([ffddceb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ffddcebc5c53ceaa8d1e70f391e6351f8e9584dc))
- The thick threads' width is stated only for a graph with walks: GGV's default under a fold states the 14 px width by walks where the graph has walks to count, a track by its loaded graph or its walk index and a view once a graph with walks is shown (onGraphShown), so a graph without walks keeps core's 6 px widths by depth, as it drew before the grammar, where the stated range had widened them to about 14 px ([1349fb6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1349fb6d21a39459ddc41474751c16f95766deb2))
- A switch to a tube map keeps the transform the node layout had, and a switch back gives it back, Bandage's no fold or the threads with their sites, where the way back re-added threads whatever was drawn before ([859c13b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/859c13b0656c97d0a136ee85e1a471367fc1976e))
- A test that a view switched to a tube map and back keeps Bandage's no fold ([547f8c1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/547f8c17dba40d49d2661e4c6cb1bfbb3dbc9ed5))
- Walk colour speaks the grammar: the highlight colour dialog offers WALK_COLOR_FIELDS and WALK_COLOR_SCHEMES, rainbow only beside position, and setWalkColor writes the walk's field and scheme into its walks[] entry as the spec spells them ([fafa9b9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fafa9b9d62a431dacd8ec5c94a903311c56c5fa4))
- The display config takes what core reads: a thread width's scale type only from THREAD_WIDTH_SCALES, log or linear, and a link colour's scale without invalid, which core refuses there ([cd082aa](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cd082aae337f60e12da7f4cd2af2bb56752fb113))
- Rows keep the names rows.kept lists beside lifted, in its order, lifted standing for the lifted walks' haplotypes, as core keeps them ([069bc7a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/069bc7ae5c7736e66fa5294b0691672b6ae53587))
- Take the published @jbrowse/bandage-core 20.0.0, the graph grammar's core ([0f521ad](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0f521ad9cab8eabb6edd61113c9035f3b57fad2b))
- The release-age exclusions take @jbrowse/tubemap-core 4.0.0, which bandage-core 20.0.0 depends on, as pnpm wrote when it installed it ([51133c9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/51133c9423065bce52efd2981423b8208d34048f))
- A tube map keys the heads it draws where a walk runs its node backwards, "walk runs backwards along the node", only while the pane shows one ([23e8c0e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/23e8c0ebab9b06c4556d7d79305e343cf0ecdd2f))
- Threads take core's width and the tube map's arrows can be switched off: GGV no longer states the 14 px width for a graph with walks folded to threads (THREAD_NODES, takesThreadWidth, onGraphShown and ggvSpec's `walked` are gone), since bandage-core's resolver now draws it for every host where a spec states no node width, and **Layout → Arrows where a walk runs backwards** writes `tubes.heads.show`, on by default, so a map with it off draws and keys no heads ([dcba3c0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dcba3c0ccf09da4cc4adfe2562a65e0a95b1d131))
- The tube map's switch is the grammar's `tubes.arrows`, which a track's config now has a slot for, so its menu item no longer throws on a track; switching the arrows back on states nothing, and a node width picked on threads stating none keeps the threads' 14 px, at a fold the graph did not refuse ([6d21a1a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6d21a1ad6e1a5f7c2b2ba2400067fc726c41274f))
- Take the published @jbrowse/bandage-core 20.1.0, which draws the tube map's arrows, takes `tubes.arrows` and draws threads 14 px for every host ([972b5ad](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/972b5ada392f562ec8d807bd5bed784fd142edc2))

## [10.26.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.25.2...v10.26.0) (2026-12-03)

### Documentation

- The MICB Ordered-layout picture goes; a line of nodes with nubs did not say why a reader should care ([a564709](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a564709eed0629e0eb6c987651cc9e7a42442b5c))

### Other Changes

- The 27 figures reshot on 10.25.2, the KIV-2 facet two panels a row so each panel draws twice as large ([d6af945](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d6af945de0ce629bb534c8750b80a1d315b81bdb))
- The MHC and maize founders figures draw only the graph branching in view, so their colour ramp spans the view red to magenta ([a083482](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a08348243e244b15765f95726f9af23081c37a0d))
- A Drawing setting, Haplotype threads by default or Bandage graph, which draws a walk file's variation graph unfolded, as Bandage lays it out ([2f964b7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2f964b7578a7c2ed90311eb70acb2e10d7dfb47f))
- Haplotype threads drawn thick and curved, on bandage-core's thick-threads branch (eef7fe1, unpublished) ([ff05deb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ff05deb04894da49fd03b569100878a790d3bec3))
- Threads take their curves from bandage-core's forceLayout and their thickness from its THREAD_CONTIG_THICKNESS, and a Bandage graph's node hovers as a folded node does ([da734f4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/da734f453b0c4aca1405762091b75e27a7323868))
- The view frame holds a link's lifted band whole, thread thickness holds across the fold, a width picked writes only the stated thickness, and the drawing setting is wired only where nodes are drawn ([70b82e9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/70b82e9b9287d8aad075667136a74d83452308d8))
- Tests follow thread thickness held across the fold: the CFH gene chip sits 7 px higher over the 14 px line, and the never-folded hit test states 6 px nodes so its three lanes still widen the ink ([4fd5f12](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4fd5f124be5285849269bac6a88c6915839bc2c5))
- Take the published @jbrowse/bandage-core 19.2.0: haplotype threads drawn thick and curved ([1945111](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/194511190653756dd883cb9ea2f499f4b2a219e0))

## [10.25.2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.25.1...v10.25.2) (2026-12-02)

### Other Changes

- The key's column is as wide as every row the key could show for the track, laid out unseen beside the shown key, so a row that comes or goes on a pan no longer rescales the drawing ([dd573bc](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dd573bc15b8201dbefdb3e53c81dc8d832c6233f))
- The key's unseen sizer is a bare panel, with no test ids, hover readouts or close button of its own, so nothing in the page names a key row twice ([1de4ae4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1de4ae44abac706c698018fb1f84da597c89bddb))

## [10.25.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.25.0...v10.25.1) (2026-12-02)

### Other Changes

- The legend lists bandage-core's key row for the tip that ends a line leading outside the loaded region, in the track and under facet panels, which it never had a section for ([3c45d3f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3c45d3f791863728f0e60ebe9d0d00c542716c66))
- The key reads the marks of a framed drawing from the reference strip's lower edge, where the drawing is now cut, rather than the strip's zone below it ([a0cae52](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a0cae52d2e25b122151a7d4b918a73e08893d436))

## [10.25.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.24.0...v10.25.0) (2026-12-02)

### Other Changes

- Frame 'view', a fitted force track framed by the part of its held drawing in view ([ce423be](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ce423be105e5059a1aba033fcaf40fdb26fee9b8))
- ViewFrame test: the reference's stable coordinate as the type states it ([30b19ee](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/30b19eea98cd7c0225d8df7cbcea76d100808de0))
- View keeps every counted allele that meets the window whole, eased by how far its nearest end lies from it ([c710efc](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c710efceb0d9272b002da6b077dc3224a06227d0))
- The view frame keeps whole every link whose stretch of the reference meets the view as well as every node, places a node deeper than the flank search by its neighbour's stretch, frames only a view of one region outside facet panels, and frames the held layout at the cut it was laid out for ([e021849](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e021849b81483e5375caf290e7f9062991f6648b))
- A drawing the view's window places runs on to the pane's own edges and under the key in every sizing, its canvas, hover layer, overlays and both exports cut only there, since a clip at the key's column ended lines in open paper where the sequence goes on ([2e82189](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2e82189ce0de88eb94a06e7bc0d0099bfa4b4e18))
- A fitted force track frames the graph around the view by default, the whole loaded graph one pick away in the Track sizing menu's one list of four sizings, saved in the track's config, and the config and docs say what each does and no longer promise edge marks that were removed ([b7ab072](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b7ab07262eee91227cc1511cbe0925fa2ef6009a))
- Both gates judge a frame that follows the view rather than failing on it: what touches the view is whole inside the pads at the tightest eased scale, a pan rescales no faster than the ease allows, a view frames the same however reached, the menu's frame is the one drawn, and no line read off the page stops short of the track's edges or the key, under either frame ([e7fbdeb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e7fbdeb3a78236cf1197c4da4b498606c20ab2d3))
- The hosted gesture tests hold a dragged track to where its window frames it by default, and to the ruler under the whole-loaded-graph sizing, dragging that one leftward since the drag before it can leave the view at its start ([e15a59e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e15a59ebccadd1ecfa0893302c90804a1766e5bd))
- The view frame boxes each link by the curve the drawing gives it, a bow round what it skips, a hairpin or a route, measured at the whole cut's scale on the layout as it landed, and measures fixed parts against the view without allocating per pan frame ([ffe396f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ffe396fb0a0da19f066def57aa6f88cc41d924a2))
- A track frames the view only while the linear view displays one region, so a pan across a boundary between two regions no longer switches it between framing and fitting the whole stretch ([16419a8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/16419a8af4f303e1c2dc17e6979f95c947d34193))
- A drawing the window places is cut at the key's column again, now with a hairline rule there on screen and in the SVG export, so a line that runs off ends at an edge the reader sees and nothing is drawn under the key ([00f65bb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/00f65bbde11ee05717560af06e74b7b884f33eed))
- The view frame boxes a link by points along its drawn curves rather than their control points, curved again at the scale the frame gives in 1/64 doublings and cached, so a frame is no smaller than its links need ([8495454](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/84954547ec2df12e80d2fc71f10bf7aeb9ba5497))
- The gates read what is painted: each node line's ink may stop only at an edge a reader sees, links count as the drawing curves them, a 1 px pan across a variant's entry is held to the ease and fails with no step compared, floors are recorded for the framed default, and a restored session must frame exactly as saved ([ab29bb6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ab29bb67c7c4fb758c048ef1574f23e147c89338))
- The key's column and its rule, what a view past the loaded graph shows, and that an older session or a link opens framed around the view ([d42573b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d42573b6c81be7f76f366b7663bae8ab0f729940))
- The entry clause pans across the variant drawn largest within a view's width past the view, since the nearest is often a small allele whose entry moves no frame ([55d6952](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/55d69527ffbf227ab1baaba3f3fefbef0f77d229))
- The gates sample each drawn link curve at 64 points, finer than the frame's own 16, so the curve's true reach is what they measure ([fb12316](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fb12316f99d6b7dca0c6c0a45b1777a5f11cf747))
- A drawing the window places is also cut at the reference strip's lower edge on screen and in both exports, its labels are placed inside the cut rather than cut by the rule, the key keeps a fixed offset from a slightly darker rule whatever its rows, and the docs say so ([22ba2d4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/22ba2d474429de8722a98f3c8df46a23c6bea3af))
- The painted-ink clause also fails where hiding the drawing changes any pixel above the reference strip's lower edge ([5fa3977](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5fa39771342b42c978dc238ca1c2a4ed59ebb16d))
- Pan-steady-gate holds a framed track to the frame clauses on main's condition waits and side-by-side loci: --frame picked as the menu does, ink read at each settled step, a 1 px entry pan, and records with every read ([fc6a98f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fc6a98f6d99a62d94484c5796e8712d8ce0697bd))
- The reference strip's band is masked off the drawing rather than clipped, so the canvas under the strip still takes its hover and click: a strip segment lights and selects its node again, which an e2e test now holds ([d351cea](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d351ceabbb1bd4b1defcc82dbf05b5cd5b4651c1))
- The framed links are cached on everything their curves depend on, the deletions shown among it, with the whole stretch's scale pinned and stepped so a zoom curves anew only each 1/64 doubling; and a track too narrow for the key's column lays the key over the drawing, so no export width goes negative ([16afbfd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/16afbfd0b436cad083ca8a717af991ed25318555))
- The frame clauses fail where a settled drawing's counted links give no drawn point to check, and where a drawn node in the track shows no ink along its line ([01709a9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/01709a91ba3105119330b5767dcd67e9b4f94b5c))
- The key rule's style is typed rather than cast, the viewFrame tests assert nothing non-null, and the docs say the rule stands wherever the drawing follows the view ([83bc2be](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/83bc2beaa9561c884187c4df0c2004e1c32f0239))
- The painted-ink clauses read the track in page px whatever the scroll, wait for the drawing painted and held still, and take only captures that show anything, three agreeing half a second apart, so a blank capture under load is never read as a drawing with no ink ([4cb0ee0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4cb0ee0ce07f0ec967807dd248864cb03dbd2d2d))

## [10.24.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.23.1...v10.24.0) (2026-12-02)

### Other Changes

- The tube map fork's links point at its new name, cmdcolin/haplotubemap ([7642ac8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7642ac8435a79f95df73039edd9e985a86463df7))
- Pan-steady-gate settles a step on the display waking on the view, the paint, a rested network, no morph and three equal reads in place of fixed sleeps, and runs its loci side by side, in one minute where it took nine and a half, reading every state the same ([c40487d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c40487d621915389d591802998b3a7f0402ca500))
- LinearGraphDisplay.test.ts, five of the unit suite's five minutes in one file, is eleven files by topic beside displayTestSupport.ts, every test as it was, so the workers share it ([a57b296](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a57b2969f6850f0ddf561fc945b5d78083d0c2f3))
- Three check tiers: check for iterating (typechecks and the unit tests importing what changed), check:push before a push, check:gates for what opens the hosted files in Chrome, which a Gates workflow runs on a release tag or by hand ([f53f639](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f53f639c91614c1abe31b1955ba79e930b00e294))
- Pan-steady-gate names the wait that gave up and what the display held then ([7912005](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7912005b8e742f869f2f33d19f7ce907cd4520a8))
- A line whose sequence leads outside the loaded region ends in bandage-core's small arrow tip, keyed, in the drawing, its SVG and the figure; Show › Line ends picks tip or stop, saved with the track or view ([5ab3599](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5ab35992e8d08304aaa2c04160298c02a54690d9))
- Take the published bandage-core 19.1.0, whose lines that lead outside the loaded region end in a small arrow tip ([1ba01ec](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1ba01ec073ce37519391900a13c5fd8314160b45))

## [10.23.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.23.0...v10.23.1) (2026-12-02)

### Other Changes

- Take the published bandage-core 19.0.1, whose walk rows on a repeat pick again give each row's repeat units and TRGT call in the line beside its bar ([fca52e5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fca52e52a0cd2f35f717c3d691780b9e4776d804))

## [10.23.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.22.1...v10.23.0) (2026-12-02)

### Other Changes

- The legend drops the runs-on tab's swatch and stops asking the walk rows key for its ruler note, both gone from bandage-core 19 ([3c26893](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3c268938bff6f9a8a138fab1a871d995aadbbf12))
- The gallery drops its two walk rows pictures, which the docs pages on walk rows keep ([c41ee50](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c41ee50420ce71bbc89611b105f047ef3c32c1aa))
- Take the published bandage-core 19.0.0 ([ff31404](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ff31404c82bbf0c94bc14c44828ead016f20a18e))

## [10.22.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.22.0...v10.22.1) (2026-12-02)

### Other Changes

- The reference strip's key says "the walk" of a lone lifted thread, where it named the thread's representative: GSTM1 with HG00133 lifted read "grey where HG00097 does not pass through" ([1575f41](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1575f41c0370bb94516ac291c8e2ad17c0a7374d))
- Take the published bandage-core 18.1.1 ([b7cd0b3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b7cd0b331f0337c91a95aac082faa24a59164d33))

## [10.22.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.21.0...v10.22.0) (2026-12-01)

### Other Changes

- The pane asks for no length line, keys the reference strip only where its colours say what no row above does (its grey where a walk does not pass through, or a scheme no other row keys), draws bandage-core's site rows in the Marks group, and keeps no note for variants folded into the reference or for walks drawn whole because graph-fold refused them; the key reads no fold before a build, which no line keys ([d7d9441](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d7d944193d5dedc0cd4460c7ae94ee7bc817f292))
- Pan-steady-gate holds the graph's fold to the cut's and fails on a key line that states a fold, which the key no longer does ([5e4ddfa](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5e4ddfa18844af455e696d656eb79a384de9bfb3))
- No key line counts the sites left out as too small ([900add0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/900add07d15d3622458cd8f84990aea32f40016b))
- Pan-steady-gate matches a fold's bp in a key line, not any line about what is not drawn ([4ee9a84](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4ee9a84b9f206e91421df452e6fe1e9a1f1ae708))
- Take the published bandage-core 18.0.0 ([4c6f970](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4c6f97089ae2a04b5425beed11c5fa7977749c90))
- Take the published bandage-core 18.1.0 ([533a7a9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/533a7a913660dbac7e911d0d0dbcc66f42b6f87d))
- The walk strip's key passes the strip's frame to bandage-core's key, so a strip of rows too close for the grey on-path strip no longer keys it ([108567f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/108567f4fd1164ab8fac259e4b148afed3256374))

## [10.21.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.20.0...v10.21.0) (2026-11-30)

### Other Changes

- Repeat names: a fold of a window's runs gives each site's node its carriers (@gmod/gfa-tabix's ownRuns); siteNameCarriers picks, among the sites whose lengths are placed, each one's chip carrier of a haplotype with an assembly hub, and siteNameOf its chip and hover lines; the pane's siteNames, a plain map by node id that each new cut empties, put a site's chip on its size label before its length and its lines in its hover; adapterAlignments reads a RepeatMasker alignment off each feature JBrowse's BigBedAdapter makes, the first .out line it keeps, and gives none for a read where any feature lacks one, its fields integers inside the feature; on four stretches of BigBedAdapter's own output they equal the first lines of the rows' descriptions ([2a82356](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2a823569e1f1d4b613dbc4400d11db903feabdb6))
- Repeat names: a "Repeat names" setting, off by default, names a collapsed site by the RepeatMasker family of its chip carrier's own stretch, asked of the track's own adapter in the worker (GetRepeatNames, GfaTabixAdapter.getRepeatNames over a repeat name source, which names no haplotype until one is given): asked with no stretches it says which haplotypes it names, then each wanted stretch one at a time, a name, none or failed; the pane asks only for sites whose lengths are placed, once the view is still, and keeps each answer by the file and stretch read, so the chips are a view joining the graph on screen to those answers and an answer for a cut that is gone names only a site of the same stretch; a new cut aborts the request under way, which keeps nothing; a file that fails is not asked again, and after three files fail one after another nothing more is asked this session and the user is told once; an SVG export waits for the names request to settle; the BigBedAdapter field mapper and its fixtures are gone with the UCSC source ([5e0bdd9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5e0bdd9f33b2b671468e44621e3bbb04cff44228))
- Repeat names: the walk track's assemblyRepeatsLocation names a map of each haplotype's RepeatMasker alignments, a bgzipped BED4 with a .csi index per haplotype, one row per alignment named family#class on the contigs as the walk file names them; the adapter reads the map once and each carrier stretch through JBrowse's own BedTabixAdapter at the contig name as written, and a row that does not read as an alignment, a file that refuses or a host with no BED tabix adapter fails the read, so the site keeps its length ([f270f18](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f270f18e6abf7c9055dbb069ffee4a2d38535804))
- Repeat names: scripts/build-assembly-repeats.ts writes the assembly repeats map and each haplotype's RepeatMasker BED4 with a .csi index from HPRC's own .out, skipping its header lines wherever they recur; a haplotype gets an entry only where its first chr6 departure's own bases equal its assembly's FASTA, read by range through the FASTA's .fai and .gzi, and differ at the shifts +1, -1, +37 and +ownBp, and where every walk contig its assembly names is in the .out at the assembly's length with its walks inside it; a walk contig the assembly does not name by that name, as four mitochondria the walk file has as version .2 beside the assembly's .1, is listed, since a read on it finds no rows ([73a16fc](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/73a16fc7a17c694a34ba1065716d8d5f3bfe368c))
- Repeat names: a named site's hover ends with its name's lines after what the fold says of it, and the hover tests' panes answer siteNameLines ([65bc824](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/65bc8243d63d2c5978f479b4d32854730fdb851a))
- Repeat names: tests take bandage-core's chip as the family and haplotype, written after the site's length ([65a95d6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/65a95d6173867b02ffcfffdb636d2ab2a8744476))
- Repeat names: a run aborted by a new cut asks again while the drawing is unsettled, since a new cut wanting the same stretch changes nothing the asking reaction watches and would leave names unread and an export waiting; the stop notice says no more sites will be named, since names read before stay ([9e87ef8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9e87ef81946e6115276433030158c52a493b71d8))
- Repeat names: tests take the hover's covered bp as the carrier's ([009eb7e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/009eb7e066e48f75ed03b001363defe6484a333e))
- Repeat names: the test display's rpcCall answers a Promise<unknown>, so a test can hand GetRepeatNames an answer of its own shape ([f9e5717](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f9e57171523d51629234e91b7904d6a167c16a76))
- Take the published bandage-core 17.1.0 and @gmod/gfa-tabix 10.2.0, which Repeat names reads site carriers and own runs from ([5972dbe](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5972dbeba3577d5368957f563d9c5d9981d87e7f))

## [10.20.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.19.0...v10.20.0) (2026-11-30)

### Other Changes

- Every dependency is at its latest release but typescript, held at 6.0.3 for typescript-eslint's peer range, the @jbrowse 5.0.0-beta.20 host pins, and eslint-plugin-import-x, held at 4.17.1: eslint 10.16.0, typescript-eslint 8.74.0, @mui 9.6.0, mobx 7.1.8, mobx-react 10.0.4, @jbrowse/mobx-state-tree 6.10.1, @gmod/bgzf-filehandle 6.8.5, jsdom 31.0.1, vitest 5.1.2, puppeteer 25.19.0, prettier 3.10.1; the display and view lists come from getDisplayElements and getViewElements, typed, where a cast of getElementTypesInGroup tripped typescript-eslint's new no-unsafe-class-instance-assignment ([575fcc4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/575fcc435b559a61a5f1b93e801aae6f3c970922))
- A held cut's fold is judged against the fold the view asked for before rounding (cutWantBp), so a fold rounded up, as 19.6 bp is held as 20, lets go at the second square-root-of-two step and not a step later; a restored session, which saved only the rounded fold, is judged against that ([f4cd113](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f4cd1138a1f0ba6996c88ef9c5043119c94ad0f9))
- Whether walks stay whole is read off the graph on screen only while it is the cut's own (graphIsCut), so a zoom while a cut is in flight is judged by that cut's fold and cuts again where it no longer serves, not held on the last cut's graph drawn whole ([c632fa2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c632fa2ba002a32a4732051909e5faaa75ec6bc8))
- Its clauses live in panSteadyClauses.mjs and each can fail: a value the page does not state fails it, a cut fetched or laid out again inside itself fails, zooms run in and out at chr7 and chr18 and fail where every step folds anew, the session clause says where a fresh cut would look the same, and a new clause holds the band to what the view shows of the drawn reference at each step; --record writes the states read; the band's test bounds its opacity and its tone on paper ([b509df8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b509df8d94a0c34a359174914af17c0c42f8a47e))
- A pane is never shorter than its key, whatever ceiling paneHeight sets, so the key's last entry is never cut off at the foot (ordered_micb_link_width's "exon" was, once the break's line joined the key) ([007ff03](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/007ff0358c04a4a5a8a94513e3878d3f6beafe1e))
- The key line under the panels wraps to as many rows as its entries need and is measured for the pane's and the track's height (facetKeyPx), each entry kept at its own width, so none is squeezed into its middle; the SVG export wraps its key line at the pane's width alike ([fd0c4fb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fd0c4fbf673d184d2ef9421aca81ba322239c8cc))
- A build that holds every node at the zoom on screen serves any window at that zoom, so a pane grown past its built window to hold a key taller than it rebuilds nothing; the 900 px key's test stands as it was ([0a48c13](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0a48c13aaac16ffa4e13c0a5aa10bd0fb986fe90))
- In view: the grey band behind the in-view reference, its key line, its swatch and its gate clause are gone; the owner finds it reads as a smudge that needs the key, and framing the part in view is the held layout's fix to come ([21ab59e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/21ab59ec216ad1e1071f09223605ca4d30d900e7))
- In view: the band's removal leaves no unused import and its host import on one line ([1d89a17](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1d89a171451e866fa98b71cf91ae0b6243a7a8a8))
- Its clauses live in paneFitClauses.mjs, and with the edge marks gone it no longer reads a painted mark over each run of crossings; it measures which nodes cross the pane's top or bottom itself, from the layout and the nodes the scale counts, and fails where a counted one does or none are counted; --record writes what it measured ([6b5ac64](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6b5ac64792d58bc1d9a8b8a478a3bc27d1994a4d))
- The triangles on the pane's top and bottom where the drawing runs past (EdgeMarksOverlay, edgeMarks, countedEdgeMarks, runsPastEdge) and the tabs at the reference strip's ends (referenceStripOverhangs) are gone, with their key lines, the overrun swatch and the SVG export's layer; tests hold a fixed track that runs past its edges, and a strip that runs on past both, to no such line or swatch, and measure what crosses an edge from the nodes' lines ([6e3f146](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6e3f146414b36d92e773c2fd3f3b2f88c7b11033))
- Format the gate's edges and the strip test's extent ([cdd09f1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cdd09f179bbdf5c224afa872f1d224f04c82cfb2))
- In view: the strip's pan test holds the key to no line for a shade over the part in view ([7745dbb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7745dbbee3c53b1eb811a2b9c3e7dd2f6f6b1875))
- Take the published bandage-core 17.0.0 ([91db6b3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/91db6b3dbc5ecbd6612cb05943d9a4610bfe244a))

## [10.19.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.18.0...v10.19.0) (2026-11-29)

### Other Changes

- The graph adapters are named GfaTabixAdapter, GfaWalksSyntenyAdapter and GfaWalksFormsAdapter, and the former names still load as hidden aliases ([599f3e1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/599f3e109e393cfd5d348d789564cd860bb5d928))
- The former adapter names carry their adapter's metadata, category and index suffixes included, so a saved session's walks track stays a synteny track; the host probe keeps the former forms name, which both bundles load ([ef7b92b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ef7b92b113840ced831194d678e8f870109cfba8))
- Format the former-names test ([abdeeb1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/abdeeb1bd29d51bffb3c0d431fac5530dbef76b8))

## [10.18.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.17.0...v10.18.0) (2026-11-29)

### Highlights

- A graph track keeps its layout while you pan. It fetches about four times the view, lays out again at most once per pan of two view widths, folds again only after a 2× zoom, and a saved session reopens to the same picture. The part of the drawing the linear view shows is shaded.

### Other Changes

- A force track cuts twice the snapped cut, three snap levels across, and holds it while the view stays inside, so quarter-window pans from chr7:102,451,360 to 102,576,360 make one cut and one layout where they made three; a lower node cap releases the hold, a refused cut holds nothing, and a restored snapped cut of no known rung is cut anew for its window ([a20548a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a20548a3d7cec9191ae22b0187147f6dbbe6bdd4))
- A held cut keeps its fold until the view wants twice it or half it, read unrounded with 1% slack, so a ladder of square-root-of-two zooms folds anew at every second step where it folded at every step, and a width change that moves the fold less holds the cut ([e3982bd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e3982bdd29003e33336e00ea5aa0edaa489d1112))
- Only a re-cut sets the fold, so a site opened, sites shown open or links drawn between, inside a cut a pan and a zoom hold, cut the held region again at the held fold, one fetch apiece, where the cut folded for the zoom on screen; a restored cut of no known fold is cut anew for its window if snapped, else folded for it as before ([91620ba](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/91620ba0415bf97441c08e110f73093b4a4dba22))
- A track saves the fold its cut was asked for and which cut of the ladder it is, so a force track saved after a pan inside its held cut reopens on that cut and fold, asks the adapter the same and draws the same, where it was cut anew for the window it reopened on ([ab79dbb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ab79dbb2039572e9b5d3db2b37479708b9e72d4a))
- A wide cut over the bp cap or the node limit falls back to the snapped cut, and that to the window alone, each refused for its own region; the snapped cut holds while the view is inside it, the window while the ladder still gives it ([20ad33b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/20ad33bae5d96306c78a186753afd93ae7a2da2d))
- A pan past a held cut morphs into the fresh layout of the new cut, its first frame drawing both ends of every node the two cuts share within half a pixel of where the old drawing showed them, its last frame a cold layout of that cut ([f684d16](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f684d16662a0b7fadffcbe78b9954da4206ddac7))
- Pan-steady-gate holds the hold to account: no re-cut with the view inside the cut before it, one cut's positions and offset unchanged step to step, a fresh open cut at its view's wide snapped cut, a hand-over drawing what a fresh open of that cut draws, a reopened session drawing the same cut, fold, scale, height and positions, six square-root-of-two zooms holding the fold within twice what the view wants with the key's threshold that fold, and a hand-over morphing; KIR joins its loci, and pane-fit-gate's scale floors are nine tenths of the held cut's ([d5c2fc7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d5c2fc78869bd9995c4899fc355a297d6bd0e556))
- In view: a soft neutral band behind the stretch of the drawn reference the linear view shows, under the canvas and in the track's SVG export, cut to the view's bp on every pan frame with no relayout, so a pan along a held drawing moves the band along it; the key says "shaded: in view" among the marks ([98bf0a1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/98bf0a143b55d2c7d728ce68b56be56cb80d4297))
- In view: the band marks the view only where it is on the drawing's own sequence, assembly as well as name, as the window's transform reads it, so a view of chr1 on another assembly gets no band over hg38's chr1 ([7b501c4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7b501c4058d0b65f66da01d03fa7c8d265ea2c0b))
- In view: the key says "shaded: in view" only while the band is drawn, not while a morph moves the nodes or the view is on another sequence ([c6adfe4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c6adfe41c29c1baa0b1e402e41d9bada8c6ac7f6))
- In view: the band is a soft-edged region in a grey of no hue, blurred over one and a half reference strokes, where a bubble's halo is a crisp slate stroke, and it keys with a soft swatch of its own ([48562f2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/48562f2575cd4a38964dcef44d53210138520769))
- SettleOn no longer guards against a stale cut key, which no flow brings to it, since the cut options reaction cuts again at once; a test pins that a setting cuts the held region again and the next pan inside it holds ([3de394e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3de394eb97367d6ece671881a52af1cc68cc0c0d))

## [10.17.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.16.0...v10.17.0) (2026-11-29)

### Other Changes

- The walk adapters declare `.idx` as adapterMetadata.indexSuffixes, so a host that pairs a selection by its format table pairs a walk file with its directory ([2817681](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2817681973e4bb9f2e0cde6c227744350c07dbc4))

## [10.16.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.15.0...v10.16.0) (2026-11-29)

### Other Changes

- A folded node's hover is bandage-core's: its length or its alleles' range and span, how many haplotypes walk it and who by sample#haplotype, and no node id, rank, event sentence or folded-node count; a link's ends on a fold are places on the reference ([bf918fb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bf918fbae8da96b1f6a527ffdf329198461b8426))
- A folded node's hover takes its span from bandage-core's replaces, so the linear view lights what its carriers replace and an insertion whose carriers skip reference is no longer "inserted after"; the key says what a length beside a line measures ([b47ec69](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b47ec69e4ec5c82c444bf647678916aae5ba66db))
- Tests follow the key's line for length labels: the settled view's pane is a line taller, the walk-row facets key it, and the label-order test turns lengths off so its key keeps its height ([859dd75](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/859dd753af69eb26983cf702d37d7be3bf85bac3))
- A track's sites setting, 'collapsed' by default or 'open', in the graph menu beside Links drawn; a collapsed site draws as bandage-core's stepped band, a click on it opens it and a click on a node of an opened site collapses it again, and the cut key holds both so the fold is made again ([0038651](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0038651936c511cad54074abaf740573343689d5))
- Track sizing: grow by default, its scale from bandage-core's trackScale against growMaxHeight so the whole cut is drawn and nothing runs past the top or bottom; the key band and the reference hold apply to fixed only, and scripts/pane-fit-gate.mjs fails a dist where a default track at five loci does ([d18fd94](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d18fd9443f33f59c0badf9fa7e47de4bbff02cba))
- Track sizing: fit by default in a 520 px track; a drag under grow leaves for fit, a force layout is sized for the room the scale reads, countedEdgeMarks says where counted nodes run past an edge, and pane-fit-gate and pan-steady-gate fail a dist whose default track clips counted nodes or changes height or scale within a cut ([d05c661](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d05c661c2c86206f86365bc9812a1efbc543243b))
- A click on a collapsed site shows its node details again and opens nothing, since opening one lays the whole cut out anew; openSites and toggleSite stay for a host ([420af82](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/420af8210706fdda8193e0228ab2bfa135b9c1ce))
- A track's band setting, 'stepped' by default or 'plain', in the graph menu under Sites, carried in the cut key and handed to bandage-core's fold of a cut or of runs; the Sites menu calls collapsed one band per site ([bb807f7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bb807f710e3ec83c7645a8cadffd99cf775289a9))
- Pane-fit-gate reads the edge marks off the pane's paint: the row 4 px inside each edge of the edge-mark canvas, inked #18181c, grouped into marks, and every run of crossings within 16 px of each other needs a painted mark over it, so a dist whose marks are reckoned and never painted fails ([4c9a784](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4c9a7840ab6ae4470501ed3b2070a1e916df491c))
- A Length ticks checkbox beside Sites and the band, off by default, a drawing layer handed to bandage-core's buildGeometry as ticks, so turning it on or off leaves the cut key and folds nothing again ([f08e063](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f08e0631103cb97d1eb81f0ca9575e69ab65e890))
- The band and Length ticks are presets writing the track's encoding.site, bandage-core's site encoding, in the existing encoding slot; the band slot and the lengthTicks layer are gone, the cut key carries encoding.site less its ticks, so ticks fold nothing again, and the drawing and the key read the whole statement; a change of node color keeps the site encoding ([dabcbdb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dabcbdb43f9fdb38460e5d00022980f46c44c6dc))
- A cut asks for the site encoding, and the key has no length-beside-a-line paragraph, so the label run settles a line shorter ([1788d1e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1788d1e23014d1b00d8ae5c524d7a3ca04177931))
- A track stating no band draws bandage-core's plain band, first in the band menu, and a cut stating none folds plain; tests that took stepped for the default state it ([de3dbcd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/de3dbcd515506f2b2043494fd1d9bebe7f4ef00b))
- The key says what a length beside a line is again, a short line, so the label run settles a line taller and walk rows key it ([cb77232](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cb772328188e22f9d95d46622c5bd84782c21952))
- Core's not-drawn line says a fold also leaves out an inversion under its size ([2190f49](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2190f49beb7bd82b6695fa7ad932433343675091))
- The band menu shows the band drawn, plain where node width as drawn does not count haplotypes, though stepped is stated ([95d8700](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/95d87006259440b53a096d61fd28ef0109e3ac83))
- Core's not-drawn line reads "sequence under N bp that a haplotype adds, skips or inverts before rejoining <reference>" ([0898575](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0898575afe1eb8ca957c63356c7a0ef91f0d5a66))
- A graph view launched from a 520 px track opens on screen and draws, as the host scrolls a new view into sight for a person's browser; launchOut scrolls to its saved session's graph view, which starts below the track ([1bdb496](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1bdb4967395f28355e9c55c489798c519c6f3701))
- Graph-fold 2.0.0, which bandage-core 16.0.0 takes, installs the day it is published ([e28746e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e28746e1e9ed0c21bf61e4f492c1ac29e6c5c59a))
- Take the published bandage-core 16.0.0, on graph-fold 2.0.0 ([e62fd0a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e62fd0a2519801582ef66ab4a39edc9c216d1a61))

## [10.15.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.14.0...v10.15.0) (2026-11-27)

### Other Changes

- A node's hover band places it on a walk's assembly only where the walk's records state spans their own steps fill (bandage-core spanStated), as the node details and the hover position do, not wherever a record states an end ([9bb984d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9bb984d943481d562424803bc61cf74aebbdb890))
- Take the published @jbrowse/bandage-core 15.1.0 ([767b41f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/767b41f0eb54f98726aaa2842d24dca9bfba7134))

## [10.14.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.13.0...v10.14.0) (2026-11-27)

### Other Changes

- A node hovered on a lifted thread of a folded graph says nothing of where it lies on the thread's contig, as bandage-core's walkPosition now returns { onWalk, at } and gives no position where node lengths are not the walk's own, and a node off the walk still says it is not on it; the linear views' hover band places a node on a folded graph only by its own location, not by the walks passing it; the haplotypes guide says a folded graph's key gives no position and no range for a thread several haplotypes share ([195fa6f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/195fa6fbadd906072817a102e815a1855195e87b))
- The haplotypes guide says a walk whose GFA record gives no start gets no range or position in the key ([be96423](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/be9642326d6592b402dcfe316f6884db58048928))
- The linear views' hover band places a node by a walk's visits only where the walk's record states its start, as a GFA W line with `*` counts its visits from a 0 it does not state ([560b9a9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/560b9a9b81a58eab2157615292b8d6aa946797c7))
- @jbrowse/bandage-core is taken at ^14.11.0, the release this stated-spans change ships in, whose walkPosition returns { onWalk, at } and whose GraphPath states its end: against 14.10.0 a lifted walk's hover reads no position and the hover band places no walk. 14.11.0 and the lockfile's PLACEHOLDER integrity are filled in by that release ([3aa38c4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3aa38c4c3625c1c0cab060ea0e129c7781cddbc1))
- Take the published @jbrowse/bandage-core 15.0.0 ([5586434](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/55864346b43eea5497d04724b1a1200f36aec768))

## [10.13.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.12.0...v10.13.0) (2026-11-26)

### Other Changes

- @gmod/gfa-tabix 10.1.0 installs without waiting out the minimum release age, as graph-walks' releases do ([be00aed](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/be00aed3419b33490c4ddb355c8ade43afb4c678))
- A graph track folded to threads reads the window's walks as runs, bounded by walkByteBudget and the node limit rather than walkStepBudget, so HLA class II draws where its 9.3 M steps were refused; the cut stays for every layout that draws the cut's own nodes and wherever the file or graph-fold refuses runs, and the pickers, path count and row hover list the cut's walks from the runs ([7062ce5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7062ce58fc8d0e2488bf63c0b06aad819fe62c3e))
- A fold reads its runs contained, since graph-fold refuses a stretch a walk takes on the reference past the window's nodes, which a plain read keeps where a walk leaves the window and comes back; the fold equals that of the contained cut of the window ([1d7c335](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1d7c3351b5a2d61d2034fb19f583c704ddbd003c))
- The budget slots and the graph track's reference say a fold to threads reads runs, bounded by walkByteBudget and the node limit ([d513a65](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d513a658eaedf51bb605a5a28bc3d5e066a4d5a4))
- Walk files are read with @gmod/gfa-tabix 10.1.0, graph-walks renamed: a WalkFile opened from the track's filehandles, its getCutForRange, getFormsForRange and GfaTabixFile in place of the reader's cut, formsCut and rgfaCut; a fold reads getRunsForRange contained, for haplotypes rather than a keep, and a pinned forms window on a sequence the file lacks places no haplotype as before ([0c48e62](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0c48e62c2325e7390f9cf9cfcc7bda7de2734ac5))
- Hovering a node outlines it in the strip's ink in place of the leader from its span, which ran from the pane's corner and across the key wherever the span lay past the edge or over the key column; a branch that continues past the window spans the reference out to where it rejoins, on the strip, in the hover and in the linear view's band; its hover leads with its length rather than the fold's name for it; the tooltip stands in the bottom left where it would cover the hovered node ([c16f451](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c16f451a0964f3411e7fdde6cec5e41afb3225e3))
- A node whose span the data does not give, as one with a single flank in the window, gets no strip box, no reference line and no band in the linear view; hover off lights and outlines no hovered node; a link's hover and the node details name a fold's own sequence by its length, never the fold's name for it; an allele's hover says the GRCh38 stretch it stands in place of; the outline is a hairline with a gap, so a thin branch keeps its thickness; the docs say a bubble name's hover boxes its span alone ([b1188e7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b1188e7cd59ba8511dbf5d8d7a26590a1616d952))
- The lockfile takes bandage-core 14.10.0 and graph-fold 1.3.0 as published, in place of their placeholders ([70a65eb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/70a65eb3cfef44dead572fd438430dd3f4a78ece))

## [10.12.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.11.0...v10.12.0) (2026-11-26)

### Other Changes

- Graph-walks 9.2.0 installs without waiting out the minimum release age, as its earlier releases do ([2b4bda4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2b4bda4012f7637bb3c66fe3257b121baccec098))
- Bandage-core 14.9.0 and graph-walks 9.2.0 ([1e86c51](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1e86c514a535637e52c89bed38dec6dfce542bff))
- A folded node's hover writes each thread's line from core, its count first, so a lone haplotype reads "1 haplotype: HG00097#1" rather than a bare name that looks like one of the wider thread's haplotypes above it ([6273f4d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6273f4d0a73f86fa8850641128a68ec183021a0e))

## [10.11.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.10.0...v10.11.0) (2026-11-25)

### Other Changes

- The graph key is handed the haplotypes the cut was asked for, as the PanSN prefixes its walks carry, so it counts those the cut holds no walk of where the window drew as if all of them matched the reference ([c0c2e94](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c0c2e94924134105ddac783fbeafeef23f132e4a))
- The graph draws nodes and links by walks by default, a node as thick as the passes the walks make through it on one scale with its links, and a cut for thickness by walks fetches every node of the walks it keeps, as far as the step budget allows, so no pass is left uncounted in a placeholder; the legend heads core's one thickness section as core names it ([95ccc7f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/95ccc7f6de0021633f688628f1a4b9fcce9fe777))
- A hovered reference node that some walk reads against the reference names those walks, beside the heads core draws along it ([2c61712](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2c617122e98466e169c3dde706eb0be0f6d17c14))
- A cut no longer fetches every node of the walks it keeps for thickness by walks: where placeholders remain, the thickness is not drawn and core's key says whose stretches are not loaded, so no window is refused or refetched for it; the legend test keys the one dashed skip entry and reads link passes for the link key ([d6b295a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d6b295a0f1e2c7dfbe0fe105df369287934a11df))
- The plugin's tests follow core's graph-truth rules: a skip is dashed at any span a pixel or more across and folds by its bp, the reference's nodes carry no length, a depth key's view tests draw by depth, and a fold fixture's reference is long enough in bp to fold a 3 bp site ([aeb8748](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/aeb87482fc535c3b0ebcca4a70603d339fba40d4))
- The walks thickness is documented as it draws, the most passes in the graph `value` px; the labels take the graph so an rGFA track keeps its reference's lengths as before; a depth key reads "depth N" ([56be8a8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/56be8a8c1111049bf9f2c4e2273519acec938d77))
- The plugin's remaining tests read core's graph-truth key: a depth key reads "depth N", and the label lengths are taken from the graph ([66e9e29](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/66e9e29b81c373fc9e1b81f9f5e72807a33c3fba))
- The absent-haplotypes note counts the haplotypes the graph on screen was cut for, recorded when its cut lands, and says nothing while the picker asks for others, so a changed pick or a stopped load no longer puts the new list beside the old drawing ([0b2d9bf](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0b2d9bf58aa0dfefb786b9cc015967ef2355f51a))
- Hovering a padded foot a force layout routed says what its walk's run skips, the bp replacing it and where, through core's skipAt, as hovering a deletion does ([1288828](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1288828a9f72262dedb129eb9a2d09496e95b294))
- The pane declares cutStale, false until a host says, as it does cutHaplotypes, so the key that reads it typechecks ([0f03675](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0f03675aeddd1785b45d5fb1dae15afd8076e6be))
- The plugin's skip tests follow core's: with walks a skip is dashed wherever its span holds an arch and left out and counted where it holds none, and showing small sites folds nothing and keys no fold, though a skip too short on screen is still counted ([8283a3f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8283a3f4facfb3a2a3ad931e20c405d1ea2370a4))
- The skip test reads the skips too short on screen from the fold, where core now keeps them ([b50a8e8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b50a8e8cc078df8bf1f3e81bdb05a898d810f415))
- Show small sites' help text and the docs say it draws every node and every skip long enough on screen to arch, and the skip layer's docs say how a short skip draws with walks and without ([02ef7fe](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/02ef7fe5951686a957ef7e8a648ef5d07861764e))
- The absent-haplotypes note reads the haplotypes the drawing on screen was cut for, with no cutStale gate or base getter: it stays true while the picker asks for others, while their cut is in flight, and once that cut is stopped ([907c47b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/907c47bb22b74c844775fc1ac5b9e6c29cf30ca8))
- A padded foot's hover says what its walk's run skips and where, and no longer what replaces it ([72d185a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/72d185aed52160feb616a61e697c876b4233079d))
- Show small sites' help text and docs say again that it draws every node and skip at any zoom, as it does now no skip is left out for being short; the docs say a skip too short on screen to arch is a plain line at its walks' width, and the skip test reads such a skip as a plain, headless link ([aa1cecc](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/aa1ceccdf55cc033fc04962f3d7c0b62d160ba36))
- While the view is fitted, the key's frame only grows, so a key that loses a mark at the fitted scale keeps the column and floor the fit was made beside and cannot move the fit back and forth; a new layout, pane width or fit takes the frame afresh, and a view the user moved follows the key. The small-sites test asserts again that nothing is keyed as not drawn once sites show ([9cf3f76](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9cf3f7692a2035fdd3c0f6ad5b6fc09d2525c3cf))
- A padded foot whose walks skip different stretches hovers as skipping reference sequence, with no number and no region ([43da386](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/43da386eff908acf50464e99aafa826b966f5fdd))
- In a graph with walks the key names link ink, "link", whenever a plain link is drawn, as a skip too short on screen to arch now is; the rGFA track's key, with no walks, is unchanged ([62c2012](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/62c2012a0917a874195f8ad7bcbaa5565e8733e5))
- The small-sites test's title says what its body does, the setting off by default and turned on, and two comments that repeat their code are gone ([8bbbc33](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8bbbc3309414a876ee3114269e833e0e13e64273))
- A folded node's hover counts the nodes folded into it without the stretches the cut did not load, and a node core folds to a placeholder of its own walk hovers as that placeholder ([1290d15](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1290d15d621400b37f4f8de8b5ef5cf1c5ea6d14))
- A graph folded to threads takes its fold line from core's key, which says what the fold does not draw, and the legend's fold note keeps only the walks with no steps here; "variants under 600 bp folded into the reference" stays for a graph without walks ([5c142a7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5c142a7ae4bae9affe197a7bb9c3c86165d45547))
- The reference strip greys a block outside an open bubble whole, dropping the ramp pieces core now cuts a long reference block into ([8f8232b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8f8232b530239d19e92ceab8b419473dba2d350a))
- The thread fold test expects the departing names core's fold now carries, none in its toy graph ([b5ce33a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b5ce33ae24f00b3d56c20cff7988b9c63c26a90d))
- Show small sites draws every node, and its help text, the docs and the test say a skip too short on screen to arch is drawn as its plain link and counted in the key either way, as core's skips rule has it: gap571 with small sites on keys "2 skips under 3 bp not drawn" ([36f40b9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/36f40b9109c64a2b252d2f86646c9dcce997e577))
- In a graph with walks the legend keys a skip by a small arch in link grey, as core now draws every such skip one solid arch, and the skip tests and docs say so ([86786db](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/86786dbe42802d511c32578f1e15c36e34ce12b4))
- Bandage-core 14.7.0 ([f383f0e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f383f0e9f4a3ed64e56a2a286f7f4d75c953c822))
- The MICB link-width figure turns on Show small sites, and the haplotypes page says why, since alleles of a few bp are left out at a whole gene's zoom and the figure exists to show them hanging below the reference ([b7b1f4b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b7b1f4b9f017cae6536329f20b3853b45a50aca2))

## [10.10.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.9.0...v10.10.0) (2026-11-25)

### Other Changes

- Walk rows in a linear view draw a ruler-aligned strip of the reference's colours and a scale bar of the rows' bp, and the key says the rows are not on the ruler's scale and draws a reversed swatch's chevrons ([81ac482](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/81ac482ec33ecf0a6e027501cc35a8fd75573a63))
- The walk-file adapter's rows test reads a stop per end of the bar ([a78ef77](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a78ef77c6307d03050c35e6d3afce13842fedf0a))
- Walk rows drop the ruler strip, the reference row's colours tying them to the ruler, and keep the scale bar on screen ([e849799](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e8497997e5276a25197fc9b1f061e9bf1afd952e))
- A walk row key swatch's chevrons are typed from bandage-core's swatch, with no const assertion ([d2e3a14](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d2e3a1414d4dcf87df1d97fa8f047e3de95f2dcb))
- A walk row's hover outline and hit test start where its bar does, a repeat call is scored against the bp its walk walks, not those it spends away from the window, and the scale bar under the rows is tested at the rows' own scale ([b2b89a5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b2b89a5dabf83ce2d05dca16ba5c81905555382d))
- Walk rows fit their bars to the width left of the key so every readout is drawn whole beside its bar, where it was cut to "…" at H-8p23, H-MAPT, H-SMN, H-TSPY and R1M-06 ([26857c5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/26857c577ea5bf672cb3b20fa3fa6f72b362f184))
- Walk row readouts are drawn with no letter spacing of the page, so each is as wide as measureReadout measured it; JBrowse's inherited spacing drew them about 3% wider, and at H-SMN one ran under the key once its bars left it just enough room ([490f082](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/490f082665dbd90681933cdd4f1ed10f7381d1e8))
- Walk rows follow bandage-core's left-aligned bars and one-line readouts: the hover outline and hit test run from the bar's left end again, and a row's hover gives its full readout wherever the line drawn leaves some of it out ([cea85d8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cea85d8eb0a745bd520104fe2faf1bcad17b0a8b))
- The plugin's own test fails if the walk row trees drawn over its canvas bars lose the chevrons of a stretch walked against the reference, or draw any on a forward row; the outline test that read the dropped bar offset is gone ([8acd92a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8acd92a218b445a456aa1855995427ee78ea833b))
- Bandage-core 14.6.0 ([a781230](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a781230fa6edfbe606c3fb95bb9d96cdad5c448e))
- The walk-rows gap e2e test reads the gap from HG002's hover, "5.0 kb, of which 1.0 kb not drawn", since the row's one line beside its bar now says 5.0 kb and the grey stretch between its pieces is keyed not drawn ([0c6f5f8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0c6f5f89ee96384e91c5aff68d0774e9af0b85c9))

## [10.9.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.8.0...v10.9.0) (2026-11-24)

### Other Changes

- A drawing under extent view follows the window with a walk lifted and coloured by reference position, since whether the pane is faceted no longer reads the lanes' colours ([39d4fe6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/39d4fe60fc055a81155b45f84eb48bacc170d12b))

## [10.8.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.7.0...v10.8.0) (2026-11-23)

### Other Changes

- A linear graph display publishes each one-colour walk's colour by PanSN sample and haplotype, so a variant track's row labels in the same view match their threads ([4bdd127](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4bdd12761e0773b8c2e213a34461790c01fe8019))
- A walk named by its bare sample publishes its colour with no haplotype, the shape the host reads ([6460e71](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6460e719f793fd4c6816e01f924a4dc165d1e182))

## [10.7.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.6.0...v10.7.0) (2026-11-23)

### Other Changes

- A graph with walks zoomed out past the fold draws one thread per route, as wide as the haplotypes on it, through bandage-core 14.5.0's foldThreads ([f657fc8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f657fc852e1cb9ad96580cc0d2fe377e28fe6847))
- Split by walk, each pick of a folded graph has its own panel lighting its thread, so two haplotypes on one thread no longer leave the pane without panels ([a4ff1eb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a4ff1eb76d80678b2ce2690cecb00ebcbaa8d0ec))

## [10.6.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.5.1...v10.6.0) (2026-11-23)

### Other Changes

- Bandage-core 14.4.1 and tubemap-core 2.1.1: a tube map of a few hundred thousand nodes is laid out where it ran the tab out of memory, with every figure drawing as before ([07d0bc3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/07d0bc3f9523fa907bd176bb10c36fe2e716a855))
- Walk-file lanes read each haplotype against the reference from where the walk file places its steps, reporting each stretch where the reference passes the same nodes more than once as a repeat, and a new laneRibbons setting chooses whether the lanes are drawn against the reference or against each other ([c91c5be](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c91c5befb0c7d8c8eb66d6e2ae49afdc98c81ff9))
- Walk-file lanes draw exactly as before on a JBrowse whose lanes display does not say it reads lanes against the reference, whatever laneRibbons says ([c7f4634](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c7f463401621f9e9b79ea1bfa1e141d0967d19b4))

## [10.5.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.5.0...v10.5.1) (2026-11-22)

### Other Changes

- Bandage-core 14.4.0: geometryFold gives the fold a build will make before it is built, which the key is sized from, with every figure drawing as before ([9942c93](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9942c93c23024f4fd64be45196030c816159e959))
- A tube map whose cut abridges walks it draws cuts again with them before laying out, so it lays out once where it laid out the abridged cut and then the full one ([8d1a942](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8d1a94291b5ac3a2cf8882d453db6f5d9717dd43))
- A first draw and a layout switch build the drawing once: the upload waits for the key, written from what the build will fold, to be measured and for the fit and build window to settle beside it, and the canvas is sized by the paint, so a key that grows the pane after the build builds nothing again ([a713c91](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a713c91c1f53f48ba2548517f7fe911a48e0a37c))

## [10.5.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.4.4...v10.5.0) (2026-11-22)

### Other Changes

- A graph track's key can lie over the drawing or be hidden, and a drawing that follows the view's window draws and labels only the view ([fa8e1f8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fa8e1f8b5c93fe9dd2d660653ad02beadd0666f2))
- Bandage-core 14.3.4: a dense graph window seeds its layout in a tenth of the time, so the 14,142-node window of HPRC release 2's pggb chrY graph draws as fast as it did in 9.1.0, with every figure drawing as before ([2394354](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2394354233ec0c1db780b0d8b3775614326c53f7))
- Bandage-core 14.3.5: a dense graph window's skip-arch test reads only the segments near each arch, so the 14,142-node window of HPRC release 2's pggb chrY graph draws in about 9 s where it took 82 s, and under graph-stress-layout 1.1.0 a deletion nested in a deletion draws as two detours ([39b98e1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/39b98e1941d643a398694f2281988b02eec470c6))
- Six figures are reshot on this build, where a track that follows the view colours, labels and pins only the view: the MHC, founders, GSTM1 walk and three KIV-2 figures ([4936270](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/49362704532621d5743d2383d1159cd20acc0cb8))
- A graph track that follows the view draws, labels, pins and colours its whole fetched stretch as 10.4.4 did, and draws only the view under the new `extent: 'view'` setting, which suits a still picture ([2bb9a54](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2bb9a5447bae633ac246f16be38549c72ce3cb98))
- The MHC, founders, GSTM1 walk and three KIV-2 figures are 10.4.4's again, since a track that follows the view draws its whole fetched stretch by default ([400d8b7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/400d8b791f88f6a713a56e684c8ac49626a2a75b))

## [10.4.4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.4.3...v10.4.4) (2026-11-22)

### Other Changes

- Bandage-core 14.3.3: hovering a drawing whose links cross most of it no longer runs the tab out of memory, with every figure drawing as before ([d9c4f7b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d9c4f7bc0f8dd8aeae7da9c7892af582d83b6729))

## [10.4.3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.4.2...v10.4.3) (2026-11-22)

### Other Changes

- Bandage-core 14.3.2: exon outlines are tested against a grid of reach-grown bounds in 8 px cells, so a pan over the 414 RefSeq genes of the HPRC GRCh38 session lays out its gene names in a few ms a frame where it took ~700 ([ff24a5e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ff24a5e535ede928fb39f6eb5968c709c3ff43f9))

## [10.4.2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.4.1...v10.4.2) (2026-11-22)

### Other Changes

- A graph track restored with its session waits for the linear view to measure its width, where it read the width early, broke the key's reactions for good and logged an error on every pan ([0523fc6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0523fc6d8412efdbcc6880c69d0b73a41978048e))
- Bandage-core 14.3.1: gene names and node lengths are laid out against an index of the exon outlines, so a pan over a 25 Mb window of RefSeq genes no longer lays out its labels for seconds a frame ([d3b473c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d3b473c09f17c8ccd00288be13979ac0ac59d20b))
- The restored-session test makes its second view from the environment's own LinearGenomeModel, so the test typecheck reads it as one ([229614f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/229614f61eaf3b143277e94af59165a690de9694))

## [10.4.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.4.0...v10.4.1) (2026-11-21)

### Other Changes

- Graph-walks 9.1.0: over-budget windows are refused before their rows are decoded and departure-dense windows cut faster, with every figure drawing as before ([d4b15f3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d4b15f353913f4807f820a9162ef0863c07cde7d))

## [10.4.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.3.0...v10.4.0) (2026-11-21)

### Other Changes

- The tube map docs say forward reads are red and reverse blue, as JBrowse's alignments track colours strands, the read ramps bandage-core takes from tubemap-core 2.1.0 ([37f3bc5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/37f3bc5ea01193d1b65d81ad1a4aff174f672543))
- Bandage-core 14.3.0: tube map reads are painted forward red and reverse blue from tubemap-core 2.1.0's read ramps, as JBrowse's alignments track colours strands, and tube_map_reads.png is reshot with them ([d5d2e3e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d5d2e3e288c704611d8f6681a204552342b94a05))

## [10.3.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.2.0...v10.3.0) (2026-11-21)

### Other Changes

- A replacement on the forms track colours as a loss or gain by its net change alone, and the docs and the test name it as graph-walks does once a change is a deletion or insertion only with 0 bp on a side: repl 6.46kb->94bp where the tag read del 6.46kb->94bp, with no lopsided field read from a mark ([23298fb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/23298fb90ccfbbc70ab00d02caeabd5140d71e30))
- The adapter's test names HG002's 20 bp walked in place of 600 bp of GRCh38 as graph-walks does once only a 0 bp side makes a deletion: its row reads 33% · repl 600bp->20bp where it read del 580bp, and its feature is CPX, complex_substitution, where it was DEL, deletion, still coloured a loss ([6f6871b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6f6871b9cb1d4265e02c47cb5d3fa712b053d7f9))
- The forms track docs give the tokens graph-walks now writes, a shift with both sides as shift 32.7kb->32.7kb and CYP2D6's gain with a 1 bp deletion joined to it as repl 1bp->13.7kb, and say a variant's mark holds both sides as refLength and altLength ([a3f0ce0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a3f0ce0072744b5e5d5a6bc234589d758557e05d))
- The forms track reads no shift: a variant's consequence is loss, gain or inversion, a deletion and an insertion elsewhere are two variants, a row that would read like another names what tells it apart as del 2kb, ins 800bp, and the docs' colour key and tokens follow graph-walks ([472e824](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/472e8242fde9fee5960cc70e31bc0644d2f5ce01))
- Graph-walks 9.0.0: the forms track names a change a deletion or insertion only where one side is 0 bp, joins no indel under 50 bp to a larger change, names no shift, gives a duplication both sides where it leaves the reference out, and tells apart rows that would read alike ([26f1906](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/26f190614de70562f08dc63bcc91e1357882d4a4))

## [10.2.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.1.1...v10.2.0) (2026-11-21)

### Other Changes

- The key reads the strip's tabs and the drawing's top and bottom edge marks from bandage-core as two entries, each with its own swatch ([fbef00b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fbef00bad8f18aef488333cbfa0806e85512108f))
- Bandage-core 14.2.0 and graph-walks 8.0.2: the key's two edge-mark rows come from a published core, and a gene copy the reference walks over an earlier copy's nodes is named in that copy's name ([145c94b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/145c94b1ae1130f7148b53c271c7d5f599f91292))
- Eighteen figures reshot on bandage-core 14.2.0: six for the key's reworded reference strip row, three more for strokes whose edges moved by a few pixels, and nine whose committed copies 10.1.1 no longer drew ([632d556](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/632d5565266c72589a7cf61bcda3c0bdf5a1fa81))

## [10.1.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.1.0...v10.1.1) (2026-11-20)

### Other Changes

- The walk-strip todo notes what a track needs beyond the host clause: a strip framed by the host's bpPerPx, a toggle in the track menu and room in the track's height ([1129151](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/112915118059b4a5ecd0b73982b7a3a1f712c9a3))
- GPU_RENDERING.md states that Canvas2D paints the 15k-node fixture in 71 to 139 ms a frame on screen, where it said 11 ms and ruled a GPU backend not worth it below 50k nodes ([6a049a1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6a049a1dbcd422aadbf9b50ce9149048379bf419))
- Highlighted walks are the graph track's `walks` config slot, so a hub config, a share link, Edit plot and Reset track settings all carry them ([8534847](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8534847ee7648094a0b94788048f85f91cf121e6))
- GPU_RENDERING.md rules for a WebGL2 backend: an instanced prototype holds vsync on whole-graph views up to 50k nodes on both GPUs, where Canvas2D draws 3 to 26 frames a second from 15k nodes up ([5f10a4b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5f10a4b0238b622229a51ffbe63ae329e5b0c7a1))
- ADR-047 decides the graph view draws with an instanced WebGL2 backend, and todo/webgl2-backend.md holds the work, so a session picking it up starts from the decision rather than a reference page ([8cb6559](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8cb6559d353651e3867167195a1f10eb9879298f))
- A length on a node the drawing greys fades with it, as a bubble's name outside an open bubble does: force_kiv2_open wrote 53.6 kb, 10.2 kb, 1.2 kb and 942 bp in full black on the pale nodes outside the KIV-2 array, on screen and in the SVG export ([8792204](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/87922047da8da14d46d82027c2b6d4a93f6e5bc1))
- Seventeen figures reshot on bandage-core 14.1.0, each one whose drawing changed from 10.0.9's: the KIV-2 bubbles, hover and open figures, MHC, the MICB link-width figure and the maize founders write node lengths, the open figure's outside the array faded; both syng C4 figures draw the loop at the right as threads, and the GSTM1, KIV-2 facet and tube map figures move by a few anti-aliased pixels ([49b8b23](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/49b8b233ca9cf8a0e6ff47c4dbf46049fd6ba947))

## [10.1.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.0.9...v10.1.0) (2026-11-20)

### Other Changes

- Agent-docs/todo/circular-contigs.md files what an audit of five ring fixtures found wrong or missing for a circular contig, the Graph.circular proposal and the three calls it needs ([bdf252f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bdf252ffbe46fe7099cfe1caf320f4eefd2faf86))
- Five figures reshot on 10.0.9, whose cuts draw the links their shown haplotypes walk: the KIV-2 overlay and facet, both GSTM1 force figures and the MICB link-width figure ([d52d707](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d52d7077b203e47fae9299b6dab3995a7b8ed992))
- The graph track's tests follow bandage-core's node lengths default rather than pin it off: each test that drew labels with lengths off by default states the layer it needs, so the track writes every node's length once core's default turns them on, and its tests pass on either core ([df72ffd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/df72ffd40e99016f80b6a89a3ab90107b5e744c0))
- The graph track's tests follow bandage-core's length rule, under which no length covers an exon outline or a node it does not name: CFH's lengths stand along their nodes clear of its exons and h0's off its node on a leader, with CFHR3's name above it, and 84 of 100 placeholders drawn over each other are left for the key to count, where 19 were ([ad978c4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ad978c4aa66b86d6396e46b7c201dc6e39328bb0))
- Bandage-core 14.1.0 writes each node's length by default, keeps a length off exon outlines and nodes it does not name, and keeps threads on the nodes they walk at any pane size ([5d7fcbb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5d7fcbbb32ca72c58f51efd739ff6c2c2bed4df7))
- Walk rows write no node lengths: with bandage-core 14.1.0's lengths on by default, the maize shared-insertions figure wrote two lengths of nodes the rows hide, half covered by the HP301 row ([ebacca5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ebacca5873b744427e0e20f2c6d038a0f083a76e))

## [10.0.9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.0.8...v10.0.9) (2026-11-20)

### Other Changes

- A graph cut draws the links its shown haplotypes walk again, and a `links` setting, Links drawn in the track menu, switches it to the links any haplotype takes between the nodes shown ([6842149](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6842149d4a41c8435ecab004f130367efcee9f6d))
- A facet's order is its `sort` alone: the `domain` key 7.x wrote is no longer read ([b0fe5f3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b0fe5f3effb889eef43d074104a22909ccd4cd4c))
- A faceted graph track keeps the layout switch and the Haplotypes button, at the end of the key row under its panels ([10b3b22](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/10b3b229759d72292f410c365cb2ee201867a985))
- A layout switched right after a zoom, before the window settles, cuts and folds at the window it is switched in ([4eff9a7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4eff9a7d00ca2a272c81614c7da567193129ee92))
- A reference path that undo or a session delta writes re-anchors the graph and lays it out again, as the picker does ([ed23954](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ed23954f545503d3095060fd46c3db11837823bf))
- A track config naming a layoutMode, layoutEngine, hover or links value this build lacks opens on the slot's default, and the config editor still lists every choice ([8cd9571](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8cd95710adcfd3326c69a7190cb71ba44cc27003))
- A walk-rows cut parsed whole for a layout that draws nodes anchors on the track's reference walk and keeps its reads, as a cut parsed whole at once does ([096ab5d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/096ab5d3b0bb3341a506f527d6432a5a2b7574cc))
- A walk-indexed RgfaTabixAdapter track keeps its samplesTsvLocation, so its walk rows offer Group by ([48c089b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/48c089baae18cc9219601b894dd1f4f6d9da9eb5))
- The faceted key row's test takes its panels' handlers from the pane's own hook ([7120e9a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7120e9aee88d6d267a85eb75d809d36ba036bd5f))

## [10.0.8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.0.7...v10.0.8) (2026-11-20)

### Other Changes

- Two repeat arrays over one span take keys of their own, so the Repeat picker can pick the second ([92b20b8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/92b20b89edbb2f859beaba652cb5750ea3788cc7))
- The reference walk row takes the gene track's genes only while x lies along that track's assembly ([f6435de](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f6435dec641dbe91a5151a4971a353f3cfd5498d))
- The graph track's key column gains a Haplotypes button under the layout switch, which opens the track menu's Highlight list and counts the walks highlighted ([2ead608](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2ead6081c45f9434ce242e88df05e5b1f7ce8bd7))

## [10.0.7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.0.6...v10.0.7) (2026-11-20)

### Other Changes

- Haplotype lanes align each walk to the reference with less repeated work ([8dd0e9f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8dd0e9f355f16356f5a269697842c846207239af))
- The graph track's key column opens with a two-button switch between the force engines, FMMM and stress, and a button for the track menu's other Layout rows ([a2bc52d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a2bc52d434e53ca4663408a9af31e5e3354ce5e9))
- Bandage-core 14.0.2 names a lifted haplotype's copy of a gene only where it lies on that haplotype's own sequence ([76c828f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/76c828faa3f7da5a5ac03494e2f0b98dc326cf47))
- A gene chip's hover gives the gene's span 1-based on its contig's own name ([3aee522](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3aee522fcbcfc17d5b8cc4fff7f2b0c8d72678e7))
- A tube map's column value reads a walk's haplotype row as the samples table spells it ([8da0369](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8da03690bcd482972a8b55537a07fd6846d2bef8))

## [10.0.6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.0.5...v10.0.6) (2026-11-20)

### Other Changes

- Bandage-core 14.0.1 keys a "0 walks" link thickness for links no drawn walk takes, and four figures reshot on graph-walks 8.0.1's links 'between': the KIV-2 facet and both GSTM1 force figures draw the loops other haplotypes take around the shown walks, and the MICB link-width figure keys its 0-walk links ([08c91b1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/08c91b1921fe7e68bc70696a83a76ca33672dc5d))

## [10.0.5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.0.4...v10.0.5) (2026-11-20)

### Other Changes

- Graph-walks 8.0.1: a window inside a hole in the reference returns the jumps a piece makes across it, and links 'between' adds the reference's link from tile to tile under a keep without it and an abridged piece's step across two abutting reference lines ([eadce3b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/eadce3bd905777c932105407e48dd11047e44ac8))

## [10.0.4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.0.3...v10.0.4) (2026-11-20)

### Other Changes

- A graph cut draws the links every haplotype takes between its nodes, with graph-walks 8's links 'between', so a few haplotypes over KIV-2 run its copies as loops again (17,984 edges for the overlay, 17,634 before); walk rows keep the walked links and the synteny lanes ask for none. The KIV-2 overlay figure reshot ([9427bf9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9427bf9112c2ff94e9bb9e6fe4575b03c0529bb5))

## [10.0.3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.0.2...v10.0.3) (2026-11-19)

### Other Changes

- The drawing is built for a settled window the pane tracks, not a counter bumped over untracked reads of the transform ([b189842](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b189842101b0bf73bd3bf3efa775f9c7af8e4b8c))
- Every figure reshot on main, the KIV-2 force tracks grown to hold their loops, a MAF lane over MHC and a synteny view under the KIV-2 panels ([9dd7f7b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9dd7f7baa12d75a3f91d3534912cb025deff93e7))
- A pan or zoom settles the build window once it rests, and an SVG export draws the view as it is ([665f5ea](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/665f5eae15ee2939b993228dead9a257886a1af2))

## [10.0.2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.0.1...v10.0.2) (2026-11-19)

### Other Changes

- A build made for a view the pane had already left is rebuilt ([73a4cfe](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/73a4cfedac84a209618d22b34e5b695d0be20153))

## [10.0.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v10.0.0...v10.0.1) (2026-11-19)

### Other Changes

- Shoot the CFHR, C4 and MICB figures under their callset rows ([4e202d3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4e202d3c3a607e99cef4ce624132edfd6b1bdff3))
- A facet panel built before the pane's fit is built again for the fitted view ([eea19e8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/eea19e8be4e1fa51ae54f52e096d48717373c924))
- Type the facet rebuild test's panels without a non-null assertion ([069f501](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/069f501de808b22d55c2ce3b99648809c1d087b9))

## [10.0.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v9.1.0...v10.0.0) (2026-11-19)

### Documentation

- A force-directed track holds a cut snapped to a grid and slides it with the ruler, keeps four cuts, cuts the window alone over the node limit and in a flipped view; a pinch starting on a node stops the drawing following the view until the next cut lands, and a dragged node returns to the layout's place once its cut is dropped ([a914864](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a914864e8aa0d30cad3ca289983445d9c6f28c1c))
- The key lists what the pane shows; placeholders on one spot share a length; where a gene is named, collapsed copies, and the note's units ([7c62ca1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7c62ca16f781cb213a9fc38a8884016cf887641b))
- The key lists what the pane shows, under the key included, its last line counts the sites left out where the pane shows, and a pan or zoom never moves the pane ([b316209](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b316209c565ffdd64428fc239369649c15925805))

### Other Changes

- Add a technical note on where the layouts come from to the README ([524eaf4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/524eaf477ff13b7738122e8c9ab1e6987e0e30ac))
- Read walk format 8: fixtures rebuilt, forms with no expansion or net mark ([08a9e4a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/08a9e4a4a33bb92c2e44e8180996b29175d47eba))
- Offer the load action on every row holding steps not loaded ([595d386](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/595d3865e805dffb13f2192d4778b4aa3f41fa46))
- Draw runs not loaded hollow on the canvas and in the key ([e8b8682](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e8b8682cfce8d05d9f37487cfdd1ef673d929a22))
- Key the load action on a row's step count alone ([10fa398](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/10fa398ceae489aac36f5a50d84d26300caeeed4))
- Draw a run not fetched as walk rows draw any run: revert the hollow bar ([b921376](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b92137674b413515ff028c1de456ba7a2ce84a88))
- Say what the load action does in plain words ([774c178](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/774c1785861d65cd6a3245717e0c44073ae813d8))
- Read the routes the comparing layers need, or say how many are left out ([0191123](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/01911236ab0c15d9e30c8eee40e740561aa298e5))
- Lay out the reworded docs and the expand reaction as Prettier does ([2d9818f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2d9818fa97541d7d6778c9cf5c2685bed882b334))
- Follow bandage-core's marked strip, comparison key, placeholder hover and readouts ([d4c0d6e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d4c0d6eba48ac51d949e8b6693ca0b59b7622d2f))
- Fetch nodes only where they change the picture ([50b3367](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/50b3367be8a676f5f447ba37af219910852d308f))
- Lay out the two changes as Prettier and lint do: an import order, a needless cast ([f4e8112](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f4e8112cad651f91cf4688bc47c3100b229db619))
- One readout placement: the core's, for the pan key and the hover tip ([796cd0f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/796cd0f6a97ac5b6398c8ec7b029a3d0a857e792))
- Say what is fetched in the key's words: comparison help text, tube map note ([3fc25e1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3fc25e107e85a859ef34648adbb769264306e48b))
- Give the overlay test's pane the comparing flag; lay out the key note ([4a4eb39](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4a4eb3964d257d74c8042593c272d97d938ff969))
- Measure readouts as drawn, and show a cut readout's full text where it is ([e13193a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e13193acfecde2c80499e769ad91d02f82bf671f))
- Name where a tube map's haplotypes are chosen in its key note ([a41f729](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a41f72918725bf7dfa3e4c4a19797f490c5e75ba))
- Read the pitch's readouts flag as the boolean it is; lay out the strip tip ([cd36920](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cd36920245b500639f1b2380e8c33100ccbf3fe6))
- Write no event or net size on the graph; node lengths behind a toggle ([0b33cbf](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0b33cbf0cb0b61356304361f838586088d012ac3))
- End walk rows and their readouts short of the key's column ([9c94f5e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9c94f5e4f51fe33304cff685f2a6379f3045a9c0))
- Lean a gene's leader to its pin where the name slid ([d3539a4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d3539a449e50596c488c0a18b989035aa18de181))
- Call the skips toggle what it shows; read bubbles from core's bubbleLabel ([65c82ed](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/65c82ed4951e8154725e6af2ec54a60f722f640a))
- Write a placeholder's length with node lengths off ([9b147bb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9b147bb60d9e17653a3083762ecc03e830d138d1))
- Test the skips the canvas strokes at the 571 bp gap ([2e2a402](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2e2a402ca9e6486179055cbd8ab7484a7e78e9d5))
- Key node thickness by its thickest and thinnest nodes, as they draw ([ef18d73](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ef18d73f9ec28c5c9a40f9f87d78688ea4fe8d54))
- The skips toggle by its new name, placeholder lengths, the dash rule ([d807ab9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d807ab970eaf1d175cc90159c098751be393fef9))
- The hosted probe and every example read the format 8 HPRC walk file, hprc-v2.1-mc-grch38-f8 ([75be1d2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/75be1d298496a2f20f4d2054f5704f03766b3dc0))
- The key shows the plain stroke of a skip too short to dash beside the dashed skip ([d8dba49](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d8dba490af520db2dc3cf7a1ab0e90061d52d8ba))
- A walk-rows cut's light tables carry its revisited count, and the tests expect a gbz-base cut to state none and amounts under a kilobase in bp ([0bae94b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0bae94ba8ead442b45eda87ab7d024b0dea9c4a1))
- A tube-map panel counts the walks passing a hovered node by bandage-core's walksThrough on the cut, so a walk that reaches it only through a departure counts as its thickness does ([1dc02a2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1dc02a27e25d86198970e68372e6f5551c79fd5d))
- The walk strip paints each lifted walk's row in its thread's colours under bandage-core's on-path strip and key, the walks key adds a thread per pass through a node, the strip offers Samples with its rows following the lifted walks' haplotypes, and one click shades every lifted walk along itself ([52cdd94](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/52cdd947466d3ea96dd5a5184ba386af6bc2b66b))
- The key takes a column of its own beside the drawing and the walk rows alike, and a track grows to show the key's last row ([ad648f3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ad648f31c729909bb55553857c8132bf7bc8c7e3))
- A placeholder's length stacked off its loop draws a leader to the spot it names ([a88739c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a88739c945a3673ed6f1f2fafe208f1e3fe1e24a))
- The walk rows' pan key parts its rows with a tab, so a test can still split it by row ([c82487f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c82487f1113b4fa0474a82323dbcf5b9b37b685d))
- The walk tables fixture of the load tests states revisited, so the tests typecheck ([0fd60b3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0fd60b36910cf8769a191bae47dc58ac79d5fd8f))
- A note in the key wraps at 260 px, so pggb's placement choice note no longer widens the key to about 550 px ([4335e3f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4335e3f61d99667e05cc32be8651995b523f2593))
- The key says "node lengths compressed, not to scale" where bandage-core's layout compressed them, and the fit takes its padding from bandage-core's fitAssumptions ([ad11252](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ad11252b6e14ba74c057f518b57d9c4d2f5490d3))
- A folded tube map's panels light and count a hovered box again, its walks counted on the fold the panels were laid out from rather than on the cut, which holds none of the fold's boxes ([8f2f468](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8f2f468e342787aa5e6b7835342383609b317da9))
- The figure shooter and the candidate preview read the hosted HPRC config with its walk files swapped for the format 8 one, hprc-v2.1-mc-grch38-f8, as the host probe already did, by one shared function ([cec36eb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cec36ebd84f949985a65278deaad39aa045f06bc))
- A phased callset row's HP counts haplotypes from 1, as JBrowse has named them since v5.0.0-beta.20, so hovering HG00133 HP1 lifts HG00133#1 rather than its other haplotype; the figure shooter names the rows so, reads a lane's rows as drawnRows on JBrowse main or sources on the releases, and points under the records band at rowsTopOffset ([c7aac67](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c7aac67611d1e1c6f5978832d605edae62d7d520))
- The key draws bandage-core's graphKey, so it names a skip's dashes or plain stroke only where one is drawn and fades nothing it does not fade ([d9fa0a5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d9fa0a55e52fd63ae86e9d64c6cb12c422d15678))
- The key reads bandage-core's drawnMarks off the batch on the canvas, so a faded node, a thread or the charcoal is keyed only where one is drawn ([feb4cf8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/feb4cf80b226d56f1dea7f9de546131d2f396891))
- The facet panel test's model paints from facetDrawings and holds a graph key, and the legend tests' graphs are named, so the tests typecheck ([96008ed](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/96008ed943a52eb9614cd9d6e62c928fdee9470a))
- A force layout is sized for the pane the fit maps it into, the width to the key's column and the track's height less the reference strip, rather than bandage-core's assumed 1200 px figure ([c111d6a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c111d6a336d564c2e951abe18968ef47b23a9d10))
- A walk file is cut by graph-walks' browser preset, for the graph and the lanes alike, with the budget slots over its budgets ([adf2843](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/adf2843b2ba931c1eee869d55f5373b2a2d0c91a))
- A cut carries the walks it abridged by graph-walks' abridgedWalks, and a strip row's "Load its steps" says abridgedText's words ([a03fe15](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a03fe1565775e43156123de7183c8460c3777cfd))
- Hovering a link that skips reference sequence says "skips 50 bp of GRCh38 chr1 sequence", naming the reference as the key does, and no event ([6b82892](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6b828922da6d6488a86e01c4b645b50b1713aaf5))
- The haplotypes doc names the strip row's "Load its steps" item ([fb0d2af](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fb0d2af2cc27608abad87e162df2a41c16246542))
- The load tests hand the view a cut through walkCutFor, so it carries the walks it abridged as the adapter's does ([0a81172](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0a811729f29c2741ee6f3b2b79b7a089e11558c2))
- An abridged walk is its bp off the reference not loaded, as graph-walks' AbridgedWalk { name, bp } and abridgedText now say it, so the tests and the haplotypes doc drop the step count ([770d08b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/770d08b93d8803efdddf3b0a5f17a0e3c4b5b3f9))
- The key's nodes not shown entry says how many placeholders the labels left without a length and how long they are, as bandage-core's graphKey words it from the label layout's unlabelled count ([9e3c97e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9e3c97e53e14c2bbc5506c7bfc249c2773f73c95))
- The drawing fits into bandage-core's fitBesideKey, the pane less the key's column, rather than the whole pane with the column added to its right margin, so the fit and the force layout's size come from core's one helper and draw where they did ([e6ee441](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e6ee441d65f5a92d6d4ed9c03e0a6346b5ecd7ae))
- The force layout's FitSize import sits where the import order lint puts it ([8449293](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/84492935968b5a1f17cc7a73e8b67a777b21383b))
- A graph track whose config names no engine lays out force-directed with Bandage's FMMM, as the graph view already does, and stress stays a pick in the Layout menu, the settings dialog and the track config ([ff220c5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ff220c5a8f901be08fd216af064abddcb0b49759))
- The legend test expects bandage-core's new words for a skip drawn as one plain stroke, a short skip ([839332f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/839332f8dca385ad69e9ec47aba0f5726b937e51))
- A key measured again at the size it already has changes nothing, so the labels are not laid out a second time for it ([31818f9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/31818f99c603c94465986c674c2c1e838ff3a5c2))
- The key-size test also changes the width alone and expects the labels laid out again ([ec8b02b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ec8b02b841bee4cff9aaeac2f6c0878039560a4c))
- The live view hands genePins the layout's stranded flag, so an exon on a node the reference steps against its id sits at the end the exported figure puts it ([1b184c0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1b184c0ce495fd90321315b65152d0816c1d4aa6))
- A haplotype's own genes keep their names, and bandage-core's namedGenePins decides which genes the drawing names: each once, on the reference where it carries them, a lifted walk's own copies with its haplotype, and no gene that has only an accession for a name ([57a3072](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/57a30729abcea2d4e52a53fe164725b2115b7dbe))
- Gene pins equal to the last ones are the last ones, and no pins are always the same empty list, so a gene list read again or still empty changes nothing the labels or the key read ([496f0c6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/496f0c634392e948ba958ae03b4f974786840c5a))
- Labels are placed once a view has settled: the layout is in, no read of genes, repeats or bubbles is on its way, the key is measured as it is drawn now and a track has grown to hold it, and the key keeps its line for the unlabelled count whenever placeholders are drawn, so placing the labels never changes the frame they were placed in ([cbfe5b9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cbfe5b95a4ff9e513a27fdcab593cbd2666f7d99))
- A cut's labels wait for its reads only until they are first placed and no longer than 1.5 s after its layout lands, so a read that never lands still leaves the view labelled, and a gene track read again or a sample filter on the rows no longer blanks labels already placed ([81d2fdf](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/81d2fdf7add59e45e13aaced07dcaeee083ac1d9))
- The key's line for the unlabelled count carries, unseen, the widest words it can come to, every placeholder the drawing holds unlabelled with the longest one's length, so the count is never clipped and the key's size still waits on no label ([8dc9cb6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8dc9cb6c5ef87324e2895c7f1d7587e77932a9be))
- The key keeps its line for the unlabelled count only where node lengths are labelled, so a lifted walk's view, which labels none, has no blank line under nodes not shown ([c0c2149](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c0c2149a46251790491c029817684ffa377703f6))
- A folded node's tooltip lists the genes over it after what it stands for, as a drawn node's does, so a gene outlined on a placeholder is hoverable ([8f36fb8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8f36fb8ba3eedeef0d6a5a404a107be200b7b5aa))
- A read that lands after its view was closed does not count itself off the dead model, which MST warned of twice ([0796ba2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0796ba27f457aa2dee848b44c2426d7eaac5585d))
- Tests that labels wait for the key's measure and a track's answer to its floor, that a failed read is no longer awaited, that the track answers each floor, that the key on the real model says and measures its shape, that the count line clips past its sizer, that the export's key carries the count, and that a chip's readout names a copy with its haplotype ([306a570](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/306a5701457090f92eb4bd99e927cece41db492e))
- Test that a second cut's labels wait for its own reads again and are laid out once ([a25ca98](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a25ca98181b1d8ab4118799babaea1c79e0cba2b))
- The track tests' fake engine lays out the cut's own nodes where they were seeded, the reference along x, rather than two node ids no cut has, so a force track's placement is exercised against the drawing it places; and the tests run under reduced motion, so a re-cut lands without a morph's frames ([87ccfec](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/87ccfec228f375b275c461ff1c4e65018816f9af))
- A force track in a linear view cuts on a fixed grid, levels a square root of two apart, the smallest holding the view, each cut a level and a half wide on a multiple of half a level, so it holds its cut while the view stays inside it, re-cuts only on crossing to another, and the same view is always the same cut; the stretch clock is off for a snapped cut, and the other layouts cut as before ([8f93949](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8f93949a966701705f631ae50854237e93a2b2d6))
- A force track's drawing is placed by its window alone, with bandage-core's referenceExtent and followTransform: the window's stretch of the reference across the track, the whole cut no taller than it, so between snaps the drawing moves with the view while the strip keeps every block at its bp on the ruler and marks where the graph runs past the window; the reference is read as the layout landed, so a morph or a node drag does not move the placement ([6fb502d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6fb502d20287bf8f9431197eb390784ecd7f8098))
- An rGFA force track folds by its snap level rather than the settled zoom, and holds its cut only while the fold the level asks for is the one it was cut with, so a zoom inside one snapped cut folds as a fresh view of that window does ([b4f5ddb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b4f5ddb0964f7a38750fa8de26dd03341c475c51))
- A snapped cut wider than the bp cap, refused by the adapter over its node limit, or over the track's node limit to draw falls back to the window alone: a window gets its snapped cut unless that cut is over a limit, which depends on the cut and the track's options alone, so a view is drawn the same however it came; the snapped cuts found over a limit are remembered, the last 64, so a pan does not ask for one again, and a new node limit settles the view afresh ([6035ebd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6035ebdb5cbe60717d9c9e2a745b4207d3173d8a))
- A force track keeps its last four snapped cuts, each the parsed graph its force layouts are cached against, by the region, options, fold and adapter they were cut with, so a pan back to one draws it again with no fetch and no layout; the cut's parse and its showing are split so a kept cut is shown as a fetched one is ([6008d9d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6008d9ddf653cd4ed7d272146760eabf26b8343f))
- A drawing placed by its window is clipped at the key column, its canvas, hover layer and overlays alike, since its cut runs past the window and would otherwise draw under the key and on past it ([a37679a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a37679a0c773d777416ec02181120c5d805fcec9))
- A press on a drawing placed by its window is the linear view's unless it lands on a node: its drag pans the view, which the drawing follows, rather than shifting the drawing up or down and leaving it the user's to place, and a node still drags; the wheel was already the view's ([fc9f052](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fc9f05201c3f9dabb92896b547229977238c3730))
- The linear view's SVG export clips a drawing placed by its window at the key column, as the screen does ([341b3d1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/341b3d11ab25ff1f4f71ac41a9919b348abd938c))
- A force track draws each snapped cut at one scale, bandage-core's cutScale over every view-width window the cut holds, and between snaps only translates it with followTransform, so every held step of a pan is a pure slide; a snapped cut carries the view width it holds, and the reference is read once as the layout landed ([e94593a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e94593aa7e6d2fcaa850ffa318c2b74fe96b4ad5))
- A force track's scale is its cut's at the view's own width rather than the widest view the cut holds, so a pan at one width is still a pure slide while a zoom inside one cut magnifies the drawing about the window's reference as the ruler zooms; a snapped cut no longer carries a view width ([3ef46c1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3ef46c1c16bf6b6fb4e7e6dbca7f5f5b56535965))
- A held cut is never refitted to a view it does not cover: a window past its reference slides the drawing away with the ruler, as the release line's stretch did, by bandage-core's followTransform placing the reference's nearest end at its bp, and a window on another sequence puts the drawing past the pane's edge, where fittedTransform used to fall through to fitting the whole cut into the pane under the new ruler until the new cut landed ([fec85e9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fec85e990a8fe356721b2a896624852fe5b1f955))
- A force track in a flipped view does not snap its cut: snapsHostCut is false where the cut's or the window's sequence is shown reversed, as hostPlacesX already tests, so the track cuts the window alone and the stretch moves the drawing with the ruler, where hostWindow and followsWindow read bp left to right and slid it against the ruler ([a9569f8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a9569f84826374693927364c59e4bb1e542591dd))
- A restored force track fetches its cut once: the restored cut waits until the view shows a window, unless the settle clock has cut first, and a cut reads the view's window when the settle clock has not yet woken, so it asks for the fold and the keep the settle clock asks for, where it read settledWindow before any settle and the settle clock then fetched the same cut again, aborting the first ([4aeeb42](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4aeeb42a6ea55536b38c8c9b3368285ce0024f75))
- A snapped cut over the node limit is not shown: cutSubgraph checks the node count before resetCut and resolves true, so the drawing on screen stays until the window's own cut lands and the track never passes through the draw-limit error on the way, where showCut installed the over-limit graph, the layout threw, dropLayoutOfReplacedGraph dropped the drawing and the pane went blank ([0e1a96d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0e1a96deb9f057af2b2a620141a6084ff364f76d))
- A force track's height cap is what the windows inside its cut show, bandage-core's shownBounds read once as the layout lands, so a structure hanging from where the cut's edge runs through a reference node no longer shrinks every window's drawing ([4c39e3c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4c39e3ce921dedf2a007eb320c54883d77785585))
- Tests that hold the snapped cut where planted faults passed: a width that changes the fold fetches the cut again rather than holding it or reusing the one kept; a cut kept under other cut options, another reference path or another adapter is fetched again; a snapped cut over the node limit stands for its own region, tier, fold and options alone, and 64 are remembered; a snapped cut past the bp cap is never asked for; the drawing sits centred between the pane's pads; and the canvas, hover layer and overlays are each clipped at the key column ([37b63c1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/37b63c14f617c73d3f03e73048968ce7d499bab2))
- Tests that a span a rounding error past a snap level stays on that level, that a force track restored with a viewport of its own is placed by its window once its cut lands, and that a viewport the user zoomed is the window's again once the next cut lands ([b3a4b44](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b3a4b44d00ec00260ee52e7f903c9f229f255e9b))
- CutSubgraph types what it resolves: `keep` is a typed parameter rather than one flow types as any, the fetch is inline rather than a nested generator, runLoad returns undefined on a failure, and the graph genome view's load resolves to unknown, since a cut now resolves whether it was over the node limit; the tests and docs pass eslint and prettier ([e2c3853](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e2c38531034662218c14d1b94ecef0d85579d9f6))
- The key draws bandage-core's heads swatch, and the key and skip tests follow the core that folds small sites ([d9ec60a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d9ec60a7b3a900bfddb0ec2ba323736c286246f1))
- Hover, click and labels take the fold of the drawing on the canvas, so a site folded as too small to draw is neither hovered, selected nor labelled as if drawn ([288afc4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/288afc4004bc729e73635c8d69ae95f5210ec24c))
- The key ends with bandage-core's line for what the drawing does not draw, "N nodes and M skips under B bp not drawn", in the pane's key and in a faceted pane's key line ([10c9828](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/10c9828cf13bf813cbc4fecbc77fb36743c62c6d))
- No bubble halo, tick, selection light, strip line or strip ring lands on a site the drawing folds ([33b2d31](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/33b2d31bb64c6d8f5aa153e47f7a40e4d96ee9c9))
- An exon is outlined only on nodes the drawing draws: the pane hands bandage-core's exonStretches the drawing's folded nodes, as figureSvg does ([a324ba7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a324ba7965300a5874143717c949073d811de11c))
- A node inside a run of folded sites is hovered and outlined as wide as the drawing strokes it ([acc9480](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/acc948099e6a57e8e55a4df01853000d9a44e43a))
- Show › Show small sites draws every node and skip at any zoom: off by default, saved with the session, and followed by the canvas and the SVG export ([8f57da8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8f57da8ced04c94b7f612e98825f6b2944926841))
- Test that the pane's link hover takes the layout's stranded flag, as genePins already does ([c48bc73](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c48bc73d12ac0e56e8916b7de91497e85672aecd))
- Each pass of a walk lifted by pass is named on the graph, beside a thread of its own, as bandage-core's figure names it ([eadb33c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/eadb33c6e58294a50e39e3e98184ec8746ace58f))
- A graph view of its own draws bandage-core's pass bar under the drawing for each walk lifted by pass ([c3dea2b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c3dea2be62a4124b4f864ec4fbe1b60c920eda87))
- The labels are laid out once per settled view again: the fold they read is kept while a rebuild folds the same nodes ([dff807f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dff807f54f6c63c97b1f160c5b12ebfe4b452d98))
- An exon is not outlined on a reference node that only the lanes across a folded site draw: the pane hands exonStretches bandage-core's nodesNotDrawn, the folded nodes and those lane-only nodes, as figureSvg and the figure data's exons table now do, where it handed the folded nodes alone ([6beb29a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6beb29ac227af937109f21039e22047dde35b83f))
- The key's unlabelled count rides the "nodes not shown" row after its words, so a key whose placeholders are all labelled has no empty line under it ([11c310b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/11c310b2ae83a4d697db6f9cdb2a474b65b8e7f5))
- The key's row says only how many placeholders are unlabelled, "nodes not shown · 219 unlabelled", and their lengths are its hover title, so the room it keeps for the count is a few words wide ([95d1250](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/95d1250d9cb1a7be33b361081594db9cdec35ebf))
- The fold tests follow bandage-core's fold of what is small as drawn (482ecd5): the labels and selection tests fold a 2 bp not-loaded stretch, and the skip test measures each skip as drawn ([42fb4de](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/42fb4de25bef3115f0ee005e99706911030d6805))
- The tests' gene pins carry anchored and body, the fields bandage-core's label-fixes gives every GenePin ([9e6c7e8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9e6c7e87fbf4be5c177d50c4b62c037b80a32e35))
- The key reads its marks off the view the pane shows beside it, so it lists only what the pane draws ([88a1de1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/88a1de153399d6fc8fc5947b7badbb7a0a77c85e))
- An attached pane keys the view a pan or zoom settles on, so the key and the labels that wait on its measure hold still through a gesture ([967bdd8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/967bdd80cda534b8d56b7c6cb5f298eddadb1394))
- The model's PaneLayout type import sits where import-x/order puts it, and docs/layouts.md is wrapped as prettier wraps it ([cf46363](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cf46363c15aa21dd8e00d01dcc37d3289c3cadea))
- The key's unlabelled count follows core's label-parity rule: placeholders on one spot share a length whether or not their loops hold it ([c3de5a9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c3de5a9b2a2727e5ac7d7243323f6dfd2e0938ce))
- A track's Export SVG draws the scene its pane shows: the drawing beside the key at the track's height, framed as the screen frames it ([c7efa5c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c7efa5ce720f5f893e4b34edfb7b4211f89483e8))
- The pane keys what it paints, the drawing under its key included, as bandage-core's keyedView now keys the whole pane ([1c0d832](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1c0d832e0a70194ab29364d0f84d1007e538bfc2))
- A pan or zoom never moves the pane's height: the pane is framed by its key as a layout or a setting leaves it ([abf4223](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/abf422388ecfd6b1fdaaf4be7ff93f77ae9ff6c6))
- While a morph slides a re-cut in, the labels wait and the key holds the frame before it ([c40391a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c40391a8020a6ca93828b76c79eacc74f5a43ae6))
- The track's sizing is its heightMode slot, fixed by default: the drawing magnifies with the zoom and marks where it runs past the top or bottom ([56ec065](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/56ec065d6453435695e29747cfde5cf943507854))
- The track's sizing is `fit` unless set, as core's trackFit default now is ([b7ad97c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b7ad97cf23b4d919b2a83819dc72f914bdf5133c))
- The merged branches pass the suite, the tests' typecheck, lint and format against core's merged candidate ([e3dd0d4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e3dd0d48c08dd0db3f28ef9ed310d77a9685bb32))
- The track's fixed and grow sizing keep the window's reference in frame, at core's referenceScale, and hold the reference whose bp the window shows ([c90569b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c90569b8a7c2833fd86f6020a6a8c1ca97c9e0d1))
- The track's sizing is `fixed` unless set, and the key's grey row reads as core now words it ([81df0d3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/81df0d39c433a18cf8621f2e41c234017f1f160f))
- The labels read the pane's ink through a view that changes only when a rebuild paints the pane differently ([508bb72](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/508bb72486153c16c399f4a3f311672cc34dfc3a))
- A walk lifted by pass draws no pass bar while the walk strip draws its row, which core now paints in its passes' colours ([3a53a9d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3a53a9df2b4cc39369f3a0d60388812587ccff67))
- A haplotype's samples sheet colour paints its lane and its lifted walk alike ([e8f9e66](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e8f9e66ecb07e3e0151b2fcba9f804da900c0801))
- A samples sheet that fails to read leaves the lanes uncoloured ([b809af3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b809af3485dcf635afe66fa221d55376cf482c3e))
- Reference strip key says what a walk passes through, and draws grey as a break in a row ([707dac8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/707dac894859f2489e2c8c13e7f250d50c62f8e8))
- Key the strip's grey only while the window shows some ([04eda8b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/04eda8b5c59163a3ae1d1f089fb7e3022ff6edc2))
- Add → Graph genome view shows a session graph track in a linear view ([bb6605f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bb6605f9eeb02a251dc79da65937031c0c85f2b0))
- The import form opens with a tip that a pangenome graph reads best as a track in a linear view ([c68f05d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c68f05d70f0d23e53c1567473ca4e23de57e8f4d))
- The lockfile resolves the published bandage-core 14.0.0 and graph-walks 7.0.0 that package.json pins ([7b06f38](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7b06f3811078c3c2fa435a565347fd7cd0014cbf))
- A force track's drawing slides with its window past its sequence's ends ([a1e6126](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a1e612610458d0e304e98a504134b08d96e8e836))
- The forms track's walkByteBudget is 1.5 MB by default ([cc37e4b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cc37e4bc599a9ca4a132a812c00760b4c5c0cab6))
- The gesture tests hold a force track to its window's placement ([251735a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/251735a5090d4cf6826756e2856b95f208b24f81))
- The right-click test aims at the middle of a node's line ([f1c6345](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f1c6345700e6b080c3cbe4fcfb4fe7ce12afeafa))
- The forms menu test names the 1.5 MB budget and the MHC window's 12 forms at 1 kb ([0108e3b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0108e3b8f30051d2a52a1ae40a31ee68b0bbcf7e))
- The forms budget's docs say what the default admits and that bytes stand in for memory only roughly; the gesture test's title says what it asserts ([7c99a97](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7c99a97ab4a3586ec2dcb0742717244735164dec))

## [9.1.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v9.0.1...v9.1.0) (2026-11-11)

### Other Changes

- Re-cut from one reaction on the cut options, and offer the cut settings on a graph view of its own ([ecdb533](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ecdb533685424b725a891dc31096534a82280251))
- Drop the readers for config and session shapes retired two majors ago ([abe84e1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/abe84e11374b8e37c56e56bd4e11ba6484eb65b7))
- Keep the data readers out of the plugin's entry chunk ([c2dcce4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c2dcce4a45a3cc4b2ef4ba70ae80158a8311f42b))
- Label the add-track button Reading… whatever file it reads ([4850f09](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4850f0914c5a82ae294828b072f76dab217b5267))
- Offer a way back to the import form from a failed or canceled load ([641a804](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/641a80476dbdea5bb79646c98f5724a40acc1b01))
- Take the toolbar border and perf text colours from the theme ([593a405](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/593a405333f0de1d145bf589a05074feae3c8bef))
- Build fileName on locationName, and print sub-kb spans in bp ([73e36d6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/73e36d6aeb9c2d0667ef7f6cbcb82c1b64b09691))
- Declare the add-track fetch timeout once ([7ee27e0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7ee27e0ef289b540875975d3176c56fbc29a3f83))
- Give an off-reference node's tooltip its span on the reference ([8ab2f3b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8ab2f3b253920daaaa985cbe5d208de12ac0e21e))
- Load a GFA dropped onto the import form ([74ec5f4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/74ec5f407fbd47dccfa7cdef3d2f97bdc814d88b))
- Name layoutEngine among the strict track config enums ([304f794](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/304f7943155990ef8d0aa07c176d263cd73db2e9))
- Build the set of open view ids in one place ([90a1796](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/90a179684508087cbc793d289d6a5fefeebcce28))
- Split the pane model's tests by stage ([8c2fbe5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8c2fbe5daf635aa4538d02e037d73c9f51ea4203))
- Refuse a settings re-cut over its node limit, so zooming in cuts again ([32ce0ff](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/32ce0ffa0147b556c72fde0432de2a07d4ab2416))
- Hold the pane's rebuild timers outside its observable state ([f2f0a65](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f2f0a65d30f0fda310d7bb243208962f499d9f34))
- Abort a superseded annotation reload, and offer walk rows only to a graph with walks ([ccb2580](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ccb2580d62e8901dd355f4b8c2db7240c1bf1fa6))
- Dedupe open bubbles without a mutating filter ([c16345e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c16345e8ca4e3d066cead181091983dd46cac09a))
- Offer Force load for a walk cut no zoom fits under the byte budget ([69f2305](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/69f2305d1dff2dff6c655e1b3af2707df92db39f))

## [9.0.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v9.0.0...v9.0.1) (2026-11-10)

### Other Changes

- The host-compat probe serves the hosted HPRC config with its walks swapped for the file this bundle reads, so a walk format change can publish before the hosted config moves ([a867914](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a8679146776c62ff46e84ebac936d4fac91e8fe4))
- Match the dashed-link key by the reference sequence it skips, as core 13.1.1 drops "(a deletion)" ([129dd9f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/129dd9f50851044e1edbf6652442dd76d6af72a7))
- Agent memories about this repo's code move to the docs and sites a session reads ([5d5b9a1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5d5b9a1da4f3722847879e0d1c07b95e27871cf9))
- Fix small bugs a code review found ([86e15e8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/86e15e8852d191fd0f4ad0fe4cccb3aba8b18032))
- Keep linear-view hovers and pointer moves from redoing work ([9a67d04](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9a67d04ebd1f3cacdcabae639b9b97881d68463e))
- Type what TypeScript 6 and lint read as any, and drop casts ([ea7b1a9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ea7b1a9322c5fd314d294c377bc1df08358f5a37))
- A force run no live layout waits on is aborted ([c331189](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c331189f193fe216a66f95b392bb45871bac40d0))
- A layout aborted while queued in the worker is dropped before it runs ([016c816](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/016c8166f210dbc5c1939f1357631cfc96124c73))
- Haplotype gene reads are aborted when superseded ([8cfcd6a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8cfcd6a54296d460e1be3807fcb88356ccc4f253))
- Pin forms windows through the assembly's aliases, and cut only on the pinned sequence ([3e7fe91](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3e7fe913af3dd5550bbaddf62136de5dfe7012c8))
- Read a walk file's reference from its header in Open track, and guess no dotted sample from its name ([14770e1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/14770e17b8893c1592d203200c26441c8e83c467))
- Lint production code for values typed any ([69a0dc7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/69a0dc7dd7f60ec9933ef7af50259e69763e2d38))
- Keep walk-row trees across pan frames ([02403c3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/02403c38acfb1a70eed61df4c0f1bf5ca100f69d))
- Move gene pins' exon outlines with the pane's transform group ([125a6a2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/125a6a232afd6a03f53b897aac41201986a66076))
- Keep a label pan going off the canvas, and measure a key that mounts late ([11584e2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/11584e222c5a171380ddfc41f72f21c1c3ce217d))
- Read a picked sample's abridged walks in full without waiting for a pan ([f5d386a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f5d386ac3cd8dbc11510a8f750a5377f47d581a9))
- Take graph-walks 6.2 and bandage-core 13.3, and open walk files through one helper ([34d4af0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/34d4af067f8b570794c17cb0e4b9a547081330ba))

## [9.0.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.9.0...v9.0.0) (2026-11-08)

### Other Changes

- Walk fixtures in format 7, with graph-walks 6.0.0 and bandage-core 13.0.1 ([ebf11c2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ebf11c272abae94590280b8fede01106ab2a4087))
- Read walk format 7 through graph-walks 6: a walk file and its directory ([b07c45b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b07c45be85d51d909faffe7ced9ca6006f211251))
- Haplotype lanes read departures in place of skip rows and crossings ([056f94f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/056f94fcffc21671ee145ee40150876574af7809))
- Structural forms open the walk file through graph-walks 6 ([37b695b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/37b695b650c51d2476ca9068150042f76d71357e))
- Pin the graph-walks 6.0.0 tarball at a durable path, packed from e7259ee ([7499885](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7499885959df73182da05701e0e39f57e8a2b866))
- Test against bandage-core with the flank-only departure fix, from its tarball ([8a0242e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8a0242e3477cb65e42d178c1434b503974ea9995))
- Lockfile takes the graph-walks 6.0.0 tarball repacked from e6e5a74 ([2c2a25f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2c2a25f22967fe2ab773ecd1ab652235ee58bcd8))
- Depend on the published @jbrowse/graph-walks 6.0.0 and @jbrowse/bandage-core 13.1.0 ([abcad8f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/abcad8f889cfea8f144f895ccd4c0bd502723318))
- The gap e2e reads its GFA's W lines plain: the bp a graph lacks between a contig's lines are a walk file's departure records, which bandage-core states and tests ([619f27e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/619f27eaaf8faf84896fd1075415b758c2ca5c79))
- The host-compat probe, the forms e2e and the docs read the format 7 HPRC walk file hosted today ([46dc84e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/46dc84e120f1f2f72169da9a2b9781893beb1524))

## [8.9.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.8.2...v8.9.0) (2026-11-06)

### Other Changes

- Target JBrowse 5.0.0-beta.20 only, dropping what older hosts needed ([384b506](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/384b506b8e941fdb281dc907d5f790cd710ce091))
- Write LinearVariantDisplay and beta.20's variant and MAF slot spellings ([1cd6586](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1cd65866c08f0dd279cd45f2a7429bc211b887f6))

## [8.8.2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.8.1...v8.8.2) (2026-11-03)

### Other Changes

- Take bandage-core 12.7.1, which keeps the key clear of a line's halo ([8153701](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/815370133420a9201b291a417d47c7fd44561fb9))

## [8.8.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.8.0...v8.8.1) (2026-11-03)

### Other Changes

- A plain GFA's track reads <prefix>.contig, with a contig-layout tier ([376a77c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/376a77cbda14079364b11affeebee3a480ec9079))
- Move the key to the bottom left where the drawing runs under the top right ([762da98](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/762da9847a3a05f9e96c2ab370384f7df3bcda2a))
- Rewrap the plain GFA bullet ([80f53b2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/80f53b2827d580639fde736cf2d43cb9ae203073))
- Gfa-to-tabix 2.4.0 indexes a plain GFA in the contig layout at <prefix> ([0df0707](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0df0707f625ffb42736d91230eba7f7e69342096))
- Start the hosted pan drag past a bottom-left key ([43af0ef](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/43af0ef803b77004d74c50c4cbe6e308283f9286))

## [8.8.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.7.2...v8.8.0) (2026-11-03)

### Other Changes

- A graph track opens force-directed with the stress engine, and the engine is a track config slot ([3feb96f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3feb96fb1a1d6b30bec20d05cd472be5517a9cbe))
- An rGFA track naming no layout opens force-directed under stress ([0b34369](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0b343697b8d4f66c1ba3f1b81220d218af121b4f))

## [8.7.2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.7.1...v8.7.2) (2026-11-03)

### Other Changes

- A haplotype with no step on the reference, not a deletion row ([1404364](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1404364442c6781996b847550492c02a33642e70))
- Open track replaces the pangenome add-track workflow; walk files open with lanes ([777e7c0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/777e7c01551c248958e3375439f533ed89b91971))
- Offer the segments lane only on the rGFA adapter ([15c62fb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/15c62fb170e36424403b602cfc32919722b26e47))
- Restore Add pangenome graph track; its walk files open with lanes ([9316630](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/93166301879cf53ff90442ed77e93f8fb179e6c4))
- A walk file through Open track opens with the lanes adapter ([5615863](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5615863b1b506f5c6a0799f0ee2f1c48a15e0a7d))

## [8.7.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.7.0...v8.7.1) (2026-11-02)

### Other Changes

- Take bandage-core 12.6.2: no step on the reference, and pggb windows without false deletions ([a00b1af](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a00b1af3e88a3163412d699bef7776af91727e69))

## [8.7.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.6.0...v8.7.0) (2026-11-02)

### Other Changes

- The forms menu attaches by track type, not the variant display's name ([c8b0505](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c8b0505821e0088e8c893f629565a3af55d5b403))
- Figures find the callset lane under either variant display name; the name flip is a todo ([b2450f1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b2450f13f11d6cf959c664e008d688600aa04be9))

## [8.6.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.5.0...v8.6.0) (2026-10-31)

### Other Changes

- Take graph-walks 4.6.0, and draw a walk crossing the window as a deletion lane ([a33e999](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a33e999972dc74f6e81e34ffc6a013b0d5819b25))

## [8.5.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.4.0...v8.5.0) (2026-10-31)

### Other Changes

- Bump @jbrowse/* to 5.0.0-beta.19 ([a53a684](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a53a684b145a1f6811810315a420ff734b73919f))
- Build through @jbrowse/core's hostShim, with beta.18 as an explicit floor ([38ed522](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/38ed522cd318b553d6764bab84d8539c18eb3397))
- Fail a test on a contract report, through display-kit's contract gate ([c73588f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c73588f438b4365a175f54e187f64e0eb1bf338f))
- Feed the cut's refName index download to the pane's status line ([fcd0a3d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fcd0a3d16ea9870ceb16e4a5e3dbb4424482ab4d))
- Lint with display-kit's display rules, and make the components observers ([2b30988](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2b30988689f9ef867aa4b2b478e8af297ada1bae))

## [8.4.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.3.10...v8.4.0) (2026-10-30)

### Other Changes

- The graph display's facet is core's Facet; the coarse tier declares its shorthand ([2cb9fdf](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2cb9fdf30348619c9cf5bdd71ff4e4b25ebb61ab))

## [8.3.10](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.3.9...v8.3.10) (2026-10-30)

### Other Changes

- Bump @jbrowse/bandage-core to 12.5.1 ([b8d2ab5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b8d2ab5a3dfb03d52e2f1fd2f7392a29e3f49512))

## [8.3.9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.3.8...v8.3.9) (2026-10-30)

### Other Changes

- A deletion row takes the pointer along its hairline, and walk-row cleanups ([f6f703c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f6f703c400c4b984108f81c9b7a5150ed10c7869))

## [8.3.8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.3.7...v8.3.8) (2026-10-30)

### Other Changes

- Bump @jbrowse/bandage-core to 12.5.0 ([f026530](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f026530695c7d51ef8edcf4a4034a5f9efc8282e))
- The walk rows' gene note leaves deletion rows out ([0be858d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0be858d8916319c5ab7eff5ef933869afc92f936))

## [8.3.7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.3.6...v8.3.7) (2026-10-30)

### Other Changes

- HG002's HPRC gene track is RefSeq via JHU Liftoff ([1124db3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1124db3e37b36c91d4555c756e6b7a38686d0441))
- A deletion row runs under the whole of the reference's bar ([c854818](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c854818cca0aceb5919f4dd60996886450100d25))
- Bump @jbrowse/bandage-core to 12.4.0 ([fafa47c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fafa47c861eb17fd9a7954b95a938a73dd2ce961))

## [8.3.6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.3.5...v8.3.6) (2026-10-30)

### Other Changes

- A haplotype inside a deletion draws as a deletion row at the stack's foot ([011b58f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/011b58f623d4d961a866d6d5873ad37f349abd60))

## [8.3.5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.3.4...v8.3.5) (2026-10-30)

### Other Changes

- Docs lead with the format 2 graph index gfa-to-tabix 2.0 writes by default ([3dbc159](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3dbc159d9135f42c71c0bb72a7c36d9974cd37f0))
- Walk rows draw skip rows as deletion rows, and box each haplotype's own genes ([8131bf2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8131bf2471de316411484617464c04efc485f7c3))
- Skip rows date from gfa-to-tabix 1.5, not 2.0 ([ef4f827](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ef4f827d6f5ec1623241f1fbdc2fb3be956e80c0))
- Test that every display and view type publishes its loading state ([e18d299](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e18d299c5100d00ffc589e2c90df45d42655e1ce))
- Bump @gmod/tabix to 3.13.1 ([11a67c3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/11a67c3593bef44658339ff1345ea79fcf2db148))
- Lanes open for a haplotype whose deletion spans the window ([05d7f16](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/05d7f1656a6004d1cf5df2a3a8e44f7362b5c3e5))
- Format the haplotype lanes docs ([90e685a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/90e685acd1b03c97c3f69f4a1631c8006921bdbf))
- Skip rows cover deletions up to about 2 Mb, 64 kb is the default chunk, and HG00133#1's AMY1 copies match GRCh38's length ([5425534](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5425534196c2cb78578df7033c8f2bf054ab3682))

## [8.3.4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.3.3...v8.3.4) (2026-10-30)

### Other Changes

- Bump deps ([8beae00](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8beae006a97c7e9d68cd38182302a91a763b683a))
- Bump bandage-core to 12.3.0, which puts a gene's name above its pin where its node runs on under it ([db86063](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/db8606322ba7f138222fa2618fee0a51cd84fb5d))

## [8.3.3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.3.2...v8.3.3) (2026-10-29)

### Other Changes

- Docs, schema examples, the host-compat probe and a test read the -f5s walk files ([e465f91](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e465f91e04ea19b80f8fc0172520d672bbadfa1a))
- Bump bandage-core to 12.2.1, leaving an abridged walk's stray handle out of the node layouts ([bbc8b00](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bbc8b00bfaa91d937198b276e34548215780a4a1))

## [8.3.2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.3.1...v8.3.2) (2026-10-29)

### Other Changes

- Take bandage-core 12.2.0, which draws a lifted walk's deletion as a solid lane ([8272e84](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8272e84e0bbdda5fc2484252e9c0829b31248028))
- Lead the README with C4's syng graph, walks threaded under their callset rows ([19998c5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/19998c5b675f77c5074972bb39b1ba2b089cc29a))
- Walk rows read the samples they show in full where format 5 abridged them ([ddf1d9c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ddf1d9cb043c39127e9be386805378d3a8876d46))

## [8.3.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.3.0...v8.3.1) (2026-10-29)

### Other Changes

- Bump bandage-core to 12.1.2, flanking an abridged walk by a handle past the cut's reference ([13c1b33](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/13c1b33b22173feda253f48070ca173d9f8a9ab7))

## [8.3.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.2.0...v8.3.0) (2026-10-29)

### Other Changes

- Read a build manifest's format 2 coarse tier as its one graph file ([d3a3b60](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d3a3b603799d2282d127b3bf7bcd5d3b60c2cffe))

## [8.2.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.1.0...v8.2.0) (2026-10-29)

### Other Changes

- Read gfa-to-tabix's format 2: one graph file, carriers as bits ([0b2dddd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0b2dddd7ae36ba655d8e37de4ff74d7b6b9791db))

## [8.1.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.0.2...v8.1.0) (2026-10-29)

### Other Changes

- Draw skip rows as deletion rows, and say a moved component's stub is one ([d37c11d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d37c11d2d10db195639ac228cb6daf5b35daa8ba))
- Take graph-walks 4.3.0, bandage-core 12.1.0 and tabix 3.13.0 ([d0527a9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d0527a985e07ebe2d356ccd23c5d2e69e7691ff5))
- Bump bandage-core to 12.1.1, estimating a walk row whose abridged block runs past the window ([e0002e3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e0002e3bb18bc4713fa547fe243901f42fba13e6))

## [8.0.2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.0.1...v8.0.2) (2026-10-28)

### Other Changes

- Mount DisplayChrome for the graph track ([6ad9c9e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6ad9c9ea680a8e714dbe2422dfb1e71bb5477076))
- Key node and link thickness in the legend, every row at one pitch ([71254eb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/71254eb0d3a2304cbb1092d33b4f5123b86b83f2))
- Round walk counts in the width key, and reshoot the figures with the new legend ([87d3ea9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/87d3ea92c1932f9da333f4324bbdf290f5e9f503))
- Drop the ellipsis from the Show submenu label, as core's submenus do ([7bb4abd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7bb4abd78aa6df5e67befa18365d992c7a48bbee))
- Prettier: layouts.md and the legend sources ([40f56d1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/40f56d12afb2a77ef9eacefc831c7fdad1ee5b84))
- Park the link width follow-ups as ideas ([ea56da3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ea56da3b1f4b76f90d0f29c2a8ccedb583b980dd))
- Key colours with square chips, and walk passes where a walk loops a node ([5e70a3a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5e70a3a10999d8e83ea06eec233782bc63e7d307))
- Reshoot the figures with square colour chips in the legend ([dabe267](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dabe2676a188feda900e4a6e8d60dea0422c76b9))
- Line up legend words in one swatch column, and edge the colour chips ([2de08e2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2de08e29208daf78712a30afee4d0d9262465013))
- Back the legend nearly opaque, and shoot legends at a real 2x ([192e81a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/192e81aabce7081fb435acd0f45f1eb6bc8cc378))
- Reshoot the figures with aligned legend columns and an opaque key ([336f263](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/336f263b672c14d60d99d92936b07aee8c81608d))
- Group the legend under headings, in one order, with centred swatches ([e5824ca](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e5824ca85ed2f6f62bbf7d9a5540679254055a5d))
- Keep a tall legend whole: opaque, scrolling past the pane, room in two figures ([cb571b3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cb571b3768eef564af0283565072b1a776ff62e4))
- Reshoot the figures with grouped legends ([2e0ae30](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2e0ae30be1535068f2298b4a7dda8faa0f1c9bf5))
- Walk rows read up to 64 named haplotypes in full where format 5 abridged them ([21ee2c2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/21ee2c269d93017472bfeebc7e4dcdbadac87351))
- Float the legend over the drawing instead of fitting the drawing around it ([e640b21](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e640b21ff98395eec350a07cc61af721d3207fc8))
- Reshoot the figures with the legend floating over the drawing ([0e21c9e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0e21c9efe90e848d4a6a7dc3b23428284c7570e2))
- Bump bandage-core to 12.0.2, counting an abridged walk's bp once in its walk row ([97ab3e8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/97ab3e8557c36004c3b1c9bdad5a47cc0f5eedc0))

## [8.0.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v8.0.0...v8.0.1) (2026-10-28)

### Other Changes

- Add a figure of MICB's alleles drawn by frequency and links by walks ([5709c0e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5709c0e9c32886fdadea77ab1c9c6a7be52fac54))
- Bump bandage-core to 12.0.1, drawing a deletion by its walks ([6e6532a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6e6532ac587a7e2cb298fd3d8cee91ca79ff40b6))

## [8.0.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.7.0...v8.0.0) (2026-10-27)

### Other Changes

- An rGFA track's add-track config hides its labels as label parts ([f57dd4d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f57dd4db05e51835f4b3fe533cf8cdd35cedbf15))
- Test configs, docs and figure specs write main's display spellings ([dfd6082](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dfd6082fe1b6bd06c2a4c9b100e1d6c727de06ad))
- A facet orders its panels and walk-row sections by sort, as core's facet does ([5e4a26f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5e4a26f9dbae50341dec56a8f365ac825ebca293))
- Bundle render-core's shader modules instead of reading them from the host ([d5af255](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d5af255090fe603eb5c152cf53265398c9d1c55f))
- Revert the shader-key filter in the host shim ([bf17f41](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bf17f41c9562b7d33b1705b72d3b93b6e2675ba6))
- Require JBrowse 5.0.0-beta.18, reading session tracks as frozen entries ([bc0882f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bc0882fdb7db4cebbd57497f5acbe524d1833a14))

## [7.7.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.6.0...v7.7.0) (2026-10-26)

### Documentation

- A variant track of the founders' insertions over the walk rows ([82a87d4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/82a87d473e586f3abdfe3711d9e5873508d79af9))

### Other Changes

- Move to bandage-core 11.17.0 ([05d66a8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/05d66a8728e83f7e0e5738e84bf13106f2faaa5f))
- Key dashed deletion links and the faded drawing in core's words ([67e187c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/67e187c98117f09077eac610095cd6b4dd6457e7))
- Keep a node width of frequency through the session's size ([09e81c9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/09e81c94f0530f1c8b759d2b67e78339823df642))
- Draw the syng C4 figure as threads round the ring, as ggbandage does ([2cc4aff](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2cc4aff5773be16f9ae085a11511edb27f1cfa63))
- Read a lifted walk in full where the walk file abridged it ([2decf1b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2decf1bbb2a1c5ba3ff8b05d0cd656d6f4dce1f4))
- Shoot the figures from the walk-file track, and pair four with ggbandage ([bb4d513](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bb4d513c431eda0ca26f6c1f4ec05b98d01f30aa))
- Show the KIV-2 overlay in the gallery and haplotype docs, and note abridged walk rows ([417286b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/417286b42b3eca72b23084a3d1309b96d16a053b))
- Box each maize founder's own TEs in its walk row, and key them as TEs ([1d27145](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1d271450738afa2daf1a161dff803258007f1f2b))

## [7.6.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.5.0...v7.6.0) (2026-10-24)

### Other Changes

- Spell the graph track's node color as encoding.color ([2f2b020](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2f2b0205be595d08d410c6cff51aa879cb26b88e))
- Write the graph track's color and the forms track's key as encoding.color in docs and figure specs ([c5d60e4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c5d60e445aac72e4696057ee054200fb7ad92c0d))
- Expect bandage-core 11.14.0's faded key in the exported SVG ([47c6613](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/47c661366dd130b5d19a61bf6806437698614261))
- Move to bandage-core 11.14.0 ([919feb1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/919feb1fc4463a188e78c179dffff2bdb8f3096c))

## [7.5.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.4.4...v7.5.0) (2026-10-22)

### Other Changes

- Open a launched linear view with one gene track, not every FeatureTrack ([d5679d9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d5679d97a239177d0d5e8481731ebff6beff563a))
- Pan a bubble-label drag once, and never through a stale strip flag ([e36b1d8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e36b1d872f4d80f94f7d66355a051ad48d8c2b2d))
- Clamp the wheel zoom's frame gap at zero so a late wheel never zooms backwards ([54a86c7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/54a86c7eaa6b8d8f226cff9ac2a5bb36de1a54ce))
- Cut again for whole walks only on a GBZ track, and never for a tube map ([4c722d9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4c722d9664749520311048110763b47c602909e7))
- Keep the node cap when walk rows or a tube map fall back to force ([fef57e1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fef57e1214782ff5b5b31b823180523fd80cc74a))
- Name a contig the graph lacks as such, and drop walk-file detail names ([e75e422](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e75e4225861392b732f8d566775e4fa7c072aff5))
- Stop asking for a bubble index a graph lacks on every re-cut ([6404a23](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6404a231e6dd4ee2f9a614a60b0c3d6de06c332f))
- Keep the haplotype field's focus when it applies its own change ([cd60578](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cd6057884ed9dc65ed2411e2a6e29ba8c4d070c8))
- Land an abandoned morph's last frame, since the layout cache keeps it ([b86b0bc](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b86b0bcb2abcec9c08b935b4b541677ffcad4731))
- Show a graph track's render error once, in the canvas banner ([00f41d4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/00f41d4e499f0e4060b4174938f1daf0353e0e11))
- Don't open two haplotypes sharing a contig name on one bare-sample assembly ([9bc087b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9bc087b6975be2327c7abe35bd77a0f2312bff42))
- Ring and open a graph's bubble from a bubble or vg deconstruct record ([b8b9091](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b8b90911bf94342c1d5acf3880b46cc9902d05c7))
- Band a hovered node on each haplotype's own assembly ([91e64a0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/91e64a0046c1acdd8ac1d96330964a50e986576a))
- Drop a force layout aborted while it waited for the worker ([e88aed6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e88aed659420a736823273b5e134460b082ceb09))
- Lift the next lane row once the pointer settles on it ([057759b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/057759b020189dec63d84fb25195bbcdc2c776ce))
- Test a tube-map bundle's path for the hovered box once, not per member ([3402f6b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3402f6b3fc7df9e4d09b54ec7ac3f6759cad4435))
- Draw each loaded haplotype's own genes on its nodes off the reference ([55c232e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/55c232eb7d9e523a66da1f87c9c35e04bd97ebb4))
- Draw ribbons between neighbouring walk rows, as ggbandage does ([ff64d1c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ff64d1cb9e8f8696b8605acc57a3d2dcbb2d6b8d))
- Open a strain with no gene-looking track on its first feature track ([e4d3007](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e4d3007f68e0c1efbdd247980b6cdf1c86e729da))
- Export the haplotypes' own genes with the figure, as the screen draws them ([09d2067](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/09d206775dd8d381c46dea5f5defbb2ba39e4706))
- Add a Link width setting that draws each link by the walks taking it ([c04533a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c04533afa41ad613da9510b30d3e4fc6cc9d8f7f))
- Letter shared blocks on walk rows, and order rows by shared sequence ([252981e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/252981e53af864fdad5c5f94d4f181ab6c5521a7))
- Ignore a hover from a linear view other than the one a graph is paired with ([9247510](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9247510f2cc9a5bda7d84f8ac5ef21834b517ed0))

## [7.4.4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.4.3...v7.4.4) (2026-10-21)

### Other Changes

- Remove Copy figure spec and the spec embedded in exported SVGs ([421e825](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/421e825ce3f43f3b1928558f26b4b6d20420b76f))
- Drop the README tagline ([4afcee8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4afcee8cf3e3208741074c9281468f951817dfc1))
- Say the walk adapters read walk format 5, from gfa-to-tabix 1.4 ([ac17546](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ac17546a037d7fe776d48927bbc3344ad2930610))
- Rename the walks4_ test fixtures walks5_, the format they hold ([e3b3f2b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e3b3f2b610c146e3f5c43a76eaba69ac3738fbe1))
- Give the syng example its own page and keep data.md to data setup ([cf5593b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cf5593b2a6c93aa5e86f9da4ac85301e9db2256b))
- Fold bubbles.md and genes.md into layouts.md ([86af8ef](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/86af8ef08836c863e77b3253c16479c4adf9b981))
- Fold test/README.md into developing.md's end-to-end section ([9ffa8ae](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9ffa8aef816bb72b2145dab03c115f3eb1329fae))
- Reword the merged e2e notes around who does each thing ([0e97840](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0e9784024eb3c22eccb8111e9c485b72d890f526))
- Keep the graph genome view qualifier on tube map genes ([08e62ab](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/08e62ab4074f038194cd9355401fdbb34aa0e1a2))
- Point two agent notes at the docs' new homes ([2747db5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2747db5f28dcab45a4ed08121d7607564a213cbb))
- Rewrap the two agent notes the link fixes lengthened ([3e0a288](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3e0a2887f8ac87b4a2ed69531f820c0284c324cf))
- Require @jbrowse/graph-walks 4.1.0 for structural forms ([d130889](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d130889c20de3521d1012616b2687510e346637a))
- Add WalkFormsAdapter: a walk file's structural forms as variant rows ([e67bd98](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e67bd984a5246d58839ff679c100db895a4e6232))
- Document a structural forms track in data.md ([27f5988](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/27f5988cf0c0ad99a50a2b166b4498c51cbeb2d7))
- Cap forms at maxForms rows, label them short, bound the cut by bytes ([28f628c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/28f628ca3c8dbd55ab7f116cfaf0f9e2cce99bc0))
- Document maxForms, walkByteBudget and the short labels in data.md ([ff59a6d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ff59a6dc17ba2b0190a5f70cb79ce5a190ae01cb))
- Install @jbrowse/graph-walks 4.1.0, and keep a test's marks in a site too wide to sum ([a828ae8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a828ae8523e20449613e0c1482a494f52615ac2a))
- Add a forms track menu: the pinned window, re-pin, and the floor ([8e93657](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8e9365706565f0f04bc2584e26b9d02e5e3899b0))
- Pan, re-pin, floor and an over-budget re-pin on the LPA forms track ([d940690](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d940690f916437d56d08c89bfdcee5bfb0385339))
- Draw a structural forms track at GSTM1 and find its menu ([512f9e1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/512f9e1af739e14844f1de6200c2f4e51cb29503))
- Document the forms track menu and where a re-pin is kept ([461323d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/461323d2979af14b1bc81e44d0ffc833f1e24336))
- Take bandage-core 11.9.0 ([a46e014](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a46e014effaab39ef431fc62ee388a7d4dacde1a))
- Install @jbrowse/graph-walks 4.2.0: token labels, lopsided colours, whole expansion ([cfe0015](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cfe001542746aaf43b32955de1d39b76ceedb051))
- Give a forms query with no change a reference placeholder, for core before beta.14 ([d83c51d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d83c51dbf120058c2ed929067bc9fc8a280ebbdc))
- Take a forms track's old warning toasts down when its forms change ([c7f5a45](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c7f5a4535269e6424b718e98117a5d897d98756a))
- Document the forms track's token labels, whole expansion and window-named warnings ([2a4b787](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2a4b787bddac9fc7aa127d8e0d3177dbadb3c86d))

## [7.4.3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.4.2...v7.4.3) (2026-10-21)

### Other Changes

- Name each input file in the README and lead Quick start with a walk file ([ee5ec17](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ee5ec1735e20a1f0c6fb3f066a7fc0791864b8fc))
- Swap the README's full-size screenshots for a card gallery and list maize.md ([7238103](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7238103bc0f8b43a0a6d5c4530140bee720d4779))
- Lead data.md with walk files and drop the bandage-core 11.6.1 history ([8a12e9f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8a12e9f43e4b4463370a3604daf516fd4ae356f3))
- Open haplotypes.md on where walks come from, walk files first ([e3be369](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e3be3690a60594900ab36771851aa0fe33bedd16))
- Give drawn things literal verbs and fragment captions a subject in the docs ([4ba3794](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4ba3794183d8c21d7d5c85bd23fca6cf0b57aa7c))
- Take bandage-core 11.7.3 and fold a cut as a cut ([f6decc7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f6decc73eff5476dbece8a30ba46d6cd34cf0535))

## [7.4.2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.4.1...v7.4.2) (2026-10-21)

### Other Changes

- Take bandage-core 11.7.1, which stops calling a window edge a deletion ([c7f1217](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c7f1217fde7e22a169c8e760e1486b5eb1a58ad5))

## [7.4.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.4.0...v7.4.1) (2026-10-21)

### Other Changes

- Lanes load the walks they name in full where format 5 abridged them ([f56c3c1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f56c3c14bd22205bb2b5440dd1ead58c12df2ab1))

## [7.4.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.3.2...v7.4.0) (2026-10-21)

### Other Changes

- Forbid spread arguments ([e2f65a9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e2f65a9235ace329553c4728244f2bf2f9eef38c))
- Load an abridged walk in full from its walk row's context menu ([02bf042](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/02bf04209f5fa1f00885b8c5e13a84041516de79))
- Point examples at the format 5 HPRC walk files ([c035b4d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c035b4df1ff1e79cc44dfe12fa3a48b2af79e260))

## [7.3.2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.3.1...v7.3.2) (2026-10-20)

### Other Changes

- Note why the linear track's segment-only read keeps the index two files ([60846f7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/60846f7ec9970d2edf9d20c422d763e96a888b23))
- Name the node-only reader exactly: LinearBasicDisplay, not the linear track ([ea1b42f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ea1b42f7f42c94458a111b2dc4b63f72708d2ac8))
- Drop the comment that blamed LinearBasicDisplay for the two index files ([873678f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/873678ffb446cea0cd34d07e5af8367f077863f8))
- Take bandage-core 11.6.1, and explain the syng C4 figure's colours ([5288d40](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5288d403e9e980fc3020acf44b1b409b9b33ab2e))
- Take graph-walks 3.1, and give queryStart the window's refName and end ([86d6e5b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/86d6e5b3502f5206ade1b98f6052cf488f94f112))

## [7.3.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.3.0...v7.3.1) (2026-10-20)

### Other Changes

- Demo a syng graph from impg at C4 ([19bd5df](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/19bd5df51fd179a36c5897d2302240bb6938415e))
- Explain the dashed loops in the syng C4 figure ([a996658](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a996658ab3e62943b02757c32a0d1758cf048f81))
- Read walk format 4 with graph-walks 3.0.0 ([d742401](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d7424016858c745bf87936bc3a5afe6d7b889369))
- Host probe reads synteny from the walk lane track ([6e78cc0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6e78cc0a840018c2d5ddd2690a5e639c57a3c92b))

## [7.3.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.2.1...v7.3.0) (2026-10-19)

### Other Changes

- A walk turned against the reference gains a reverse-strand record ([1a19e45](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1a19e45ddd411707b14d5eeb21049d0cfd66d809))
- Prettier ([89da663](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/89da663c947f02ae11ac571d4e5190231ed89f93))

## [7.2.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.2.0...v7.2.1) (2026-10-18)

### Other Changes

- Move to bandage-core 11.2.0, whose gene pins also give each exon stretch as points ([49a16d0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/49a16d059f6a8e41ad97eb452d644aab54cc7324))
- Cut segment indexes with graph-walks' rgfaCut, which moved there from here ([5f1e898](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5f1e8987cc2e6864d3c78ffeba784ec828a0be73))
- Take walk-row runs from bandage-core's walkRowRuns, and drop the port ([72622fd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/72622fd1e43ce4666cec7f87345089429518ee94))
- Key the reference ramp with one off-reference row, as bandage-core 11.4.0 paints it ([4273473](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/42734735cae9323da77e17611182d0c355bae5cb))
- Key the ramp's charcoal only where nodes take scheme colours ([d5599e5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d5599e5a26e2d78ad2af87c45ec8930d73454b3e))
- Move to bandage-core 11.4.0, which paints every node off the backbone charcoal ([7a325f3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7a325f303a9509ba3457b097c4b840445879e674))
- Reshoot walk_rows_kiv2, whose key names the charcoal once, and tube_map_micb without a stray tooltip ([c9832ef](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c9832efab521ff0b7c40df94b2c74c0ce60eac11))

## [7.2.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.1.13...v7.2.0) (2026-10-17)

### Other Changes

- Reshoot figures on bandage-core 11 and the hosted config's phased callset track ([4ed0ebb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4ed0ebb9a065965c12c0f1cb005ad5a0f4839415))
- Shoot the KIV-2 walk rows on the position ramp, not uniform blue and purple ([1d9ec33](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1d9ec33fcbf9f129c7985d14ffc0555b381cd61f))
- Show GSTM1's three routes a panel each, and use the MICB view and C4 grouped figures ([a7a04a7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a7a04a7ae4354e95b8b7eae54fa87475f2091ba3))
- Refit a hosted drawing when its height changes, so split tube maps start at the top ([332fc1a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/332fc1a355a1436e7f0b0de2904f11f756b65b9d))
- Flag the graph display's color, size, layers, facet and rows as plot settings ([5cfd693](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5cfd6934ae44091d82d16d6213f8400bf347ae20))

## [7.1.13](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.1.12...v7.1.13) (2026-10-17)

### Other Changes

- Lane zoom-in notices name how far to zoom, not a span wider than the view ([af51c8a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/af51c8a3aa68e6d225da2aab3d11db8aadf6065d))
- Pin how an inversion between two lanes draws under each aligner ([1d421ed](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1d421ed4fa0f418401dc3222d9d94db567a01d1d))
- Lane pairs align by weighted subsequence unless an inversion lies between them ([4e553be](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4e553be50ec0e0f163ced9ca0d803949df9e0ec9))
- Lane pairs' aligner and its measured cost, and lane zoom notices ([1b4df45](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1b4df450fc76afab02fe3ce767d7bbe16888b2cd))

## [7.1.12](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.1.11...v7.1.12) (2026-10-17)

### Other Changes

- Clipped synteny pieces carry the recordId of the record they were cut from ([a84486a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a84486afe1c9d7724615e5aac2016bdb8abeb1c7))

## [7.1.11](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.1.10...v7.1.11) (2026-10-16)

### Other Changes

- Bump deps ([536b843](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/536b84396f0cdcb229a08e51b8a75342392c42ad))
- Status chrome hands each overlay model props and plain props ([8d5f951](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8d5f951dfde7c7d458967e1619fd16a9ad18cd2b))

## [7.1.10](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.1.9...v7.1.10) (2026-10-16)

### Other Changes

- Name what each walk-row gap leaves out, and read walk format 3 ([a6c0ae4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a6c0ae4a9505bdb08701cd0964683829c5482a02))
- Depend on graph-walks 2.0.0 and bandage-core 11.0.0 ([3aaa2a6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3aaa2a6ea82e553c1bf7dfff4c291420982dca53))

## [7.1.9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.1.8...v7.1.9) (2026-10-15)

### Other Changes

- Keep a GFA opened by URL in the saved session ([7c5c60c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7c5c60ce3a720cdf14ce464f6e3b26643f22f34d))
- Read a GFA and a samples TSV through the session's internet accounts ([c91690f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c91690fc70c62dff4dabb5bc95532e23c8926cbd))
- Let go of the drawn geometry and any morph when a graph is dropped ([b263885](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b26388591fd6ec8f64626e8a86252f4863d8911e))
- Give a walk-indexed rGFA track's cut the session's PanSN aliases ([21576c1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/21576c1a6901051bdb9e3d30f668544c7b5a43cf))
- Use tabix's own chunk cache size for graph files ([5ffaa3b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5ffaa3b0c672f733bbfef140954234c5bc3e2d79))
- Name the Graph context select for screen readers; wrap a narrow toolbar ([810ee35](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/810ee35eda66e122843f1196b2c3f0bd965536b4))
- Keep the walk strip's tip in the pane and its hover off the whole strip ([b47563e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b47563ebdbfd7f4e362b842810a7daaac0026e6c))
- Read gzipped GFAs, and show a picked file's read as part of the load ([0dd3498](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0dd349828d9bf5cdbbd5700f753505911148dbd1))
- Read a cut's annotations alongside its layout, not after it ([77f4280](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/77f428031748e33cc642d7c93611ca576a31e1f9))
- Report an unmapped PanSN prefix on the segments and bubbles tracks ([ebc586f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ebc586fa41fdf450de806cfc4bb65ff62bdf618f))
- Label the add-track name field, and show the manifest read on Submit ([90b2d96](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/90b2d96d093cfe5e37d3a5109d4d05fdff58b2b3))
- Keep the tube map key's transform-free parts cached through a pan ([e2928a3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e2928a34b646a53aa183a22b4076130aac84c123))
- Look up a session track in one place; correct comments that drifted ([abe3c68](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/abe3c680157c0e89fca969c9de34aa909b7a4653))
- Let the keyboard open and close bubbles ([bfced0d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bfced0dfc429a9c8ef19256601da79c2a71ac4b8))
- Add a gfa-to-tabix walk file as a graph track ([9a36f6c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9a36f6ca96e8d4ad6fb6fdd5ce286e367a745f26))
- Commit a typed haplotype on blur without MUI's autoSelect ([cc62605](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/cc6260525945f2b3953835e9ea49a211e69088b1))
- Raise the unmapped-prefix error only where every name is PanSN ([e08de46](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e08de46f3e400d1ccd40aabbe399bdba05201390))
- Fall back to the automatic track pick when the saved one is gone ([5f69e48](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5f69e488c32dbedc13990b52c2249de02793fe99))
- Leave the status line to the load that replaced a superseded one ([373b6c1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/373b6c1477c19ce37e2a6c79bcadbd7b96ae7162))
- Drop a name taken from a cleared GFA with the GFA ([b806694](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b806694424c209a891182eb3bb4b6b1a0c7b1230))

## [7.1.8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.1.7...v7.1.8) (2026-10-15)

### Other Changes

- Show loading while a restored view waits on its assembly; let a lone track be picked ([e3b41e1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e3b41e15c26ead575df331712353ffe993c35c25))
- Keep a typed haplotype on blur; keep haplotype names across assembly changes ([b7b1be6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b7b1be654735982e03180158cffc08e6f549c7a7))
- Leave a linear view of its own reference out of a graph track's launches ([2dbdeeb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2dbdeebc2fc7a56247917af3d572e5d8fd942098))
- Keep highlighted walks a picker can't list when it sets the highlight ([01be3f2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/01be3f217e8693c594816f1fb2ac5db02789abe9))
- Format GraphSettingsDialog and WalkSelect ([edc3eae](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/edc3eae3c44fafd3e7bd7bfbe639d58113a9e6ab))
- Repaint the pane when the device pixel ratio changes ([b2b686f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b2b686fad7611724635682f32e9437bcd568673f))
- Type the launch test's labels as strings, for tsconfig.test.json ([fa2ad9c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fa2ad9c5ba6d941652c4e8dbe740b064d479e47a))
- Say why the track's Graph genome view launch is disabled ([57f97a6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/57f97a6b22e9cfcaf874f4bfe54442142563ab8f))
- Label the toolbar's colours as the menu does; build repeat options once ([a108504](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a108504cfedab1e308153b87992a4cfa0fd61e61))
- Launch synteny views through launchView alone ([5b83d9c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5b83d9ca91d4a2e0a65a190e93eed2c23f853e1d))
- Keep pan frames and row hovers from rebuilding overlays that didn't change ([2031c65](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2031c65493ef5cc210cc6cea56513a5a5e46e42a))
- Ease wheel zoom, drag from bubble labels, and scroll the view from the strip ([a4e7af9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a4e7af99069851d4d86c617b09a33444cb4b8c75))
- Let the linear view drive a force-layout track's drag and zoom ([484088a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/484088a7d86fc1fcab06b3ae91fb2ecc5a678cde))

## [7.1.7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.1.6...v7.1.7) (2026-10-15)

### Other Changes

- Follow the linear view's wheel rules on a graph track, and pinch to zoom ([ca96562](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ca9656266418fe0af010863e4a9f7e087c9cc93e))
- Show a move cursor over a node a press would drag ([0aea6ba](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0aea6ba1da981983473a812e774ff163e31e478c))

## [7.1.6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.1.5...v7.1.6) (2026-10-15)

### Other Changes

- Keep a self-panning graph track's drag and wheel from moving the linear view ([97b017f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/97b017fab5ee516c6dfb146d69cb566e80175910))
- Type the second-finger test's model as a record, for tsconfig.test.json ([6ed71fa](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6ed71fa50b1599b4db5f2b6a4f9036b75e0dd6a7))

## [7.1.5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.1.4...v7.1.5) (2026-10-14)

### Other Changes

- Depend on bandage-core 10.2.7, which keeps a two-part walk name ([9068eb9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9068eb98094f802f2dce1dab40575970994450a8))
- Close the SVG export check: vector and raster match 7.1.1's ([5a8ea50](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5a8ea509597597b0d4e62a76fb026f4ace79dae2))

## [7.1.4](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.1.3...v7.1.4) (2026-10-14)

### Other Changes

- Keep a graph view's region by canonical assembly and refName ([154af4a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/154af4a22c3ad8b74a5f2e8fc76d393d7d7286bc))
- Send lane adapters canonical assembly names ([563c37e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/563c37e6cd1457acd37bc8d0512c9c8adf324242))
- Drop a recut's graph when a stop lands before its layout ([37a1d34](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/37a1d344e39ed7ef4cdc4a1d8738819956f78945))
- Grey an open bubble's surroundings in the SVG export too ([adadb57](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/adadb576a24f25811445512cdf1c8cfcba4c6445))
- Measure the legend only at rest, and again on returning to rest ([7157425](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/715742553e7508af08bce656a79bea6b516e2005))
- Give the dense-chunk walk-file test its own 60 s timeout ([0a657fc](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0a657fc24a0d02475c35e82f9cfed787e9891d78))
- End the strip hover before the bubble legend grows in the hover e2e ([a69f1e9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a69f1e9454b5e8a26ae41bde8ea130b97a6f8137))
- Trim preversion to what can change after CI, and publish.yml's no-ops ([94f0e09](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/94f0e09f3fc650b0706a04b07de6f8b56794aca8))
- Drop setPaneHeight and highlightInLinearView's return value, which only tests used ([eadfedd](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/eadfedd3dd00eb22ed7de0d2bd3ae8d95f605497))
- Colour walk-row hsl() runs with bandage-core's hslToRgb ([fe47e6c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fe47e6c3f9d9ffda5548b9daf6e49f5b39225436))
- Move the morph gate and frame loop into morph.ts ([abf9842](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/abf9842ccaf36ce955a10ca8426f1d20e8d49564))

## [7.1.3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.1.2...v7.1.3) (2026-10-14)

### Other Changes

- File the review's skipped cleanups and open items ([52c3734](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/52c3734b879528f65292f36c49723dc15c8338ff))
- File the review's open bugs as todos and its remaining cleanups ([5f30eae](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5f30eae24940dbd854ba1a43994ad32c7ef579f7))
- Lint against tsconfig.test.json and drop tsconfig.eslint.json ([786be27](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/786be27a3a0d6c30fd00970a61964cf19dd9f6a0))
- Move isNodeLimitError out of the display into src/nodeLimitError.ts ([453a2a1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/453a2a130bbfd054c1bdcfbe2c1e87c3d40304e5))
- Correct three comments on lane pairs, lane-offering adapters and subgraph cutters ([62bfe9b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/62bfe9bbe65d6da3066024e773bc959e63865df6))
- Draw the screen legend's swatches with the SVG export's SvgSwatch ([1610e76](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1610e76a7c25cd9671d4e894985fb1b4bf0dc4f5))

## [7.1.2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.1.1...v7.1.2) (2026-10-14)

### Other Changes

- Skip a missing genotype instead of calling it reference ([aeaac2e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/aeaac2e1a33d5240968d2488ceeb2f0ac545f146))
- Give a phased allele to one walk of its haplotype ([2579a7a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2579a7a3ec1db9e6f5ddef0740ee094395aefe51))
- Group walk rows by sample without copying the list per row ([61dc3ab](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/61dc3abd6116a14aad82f39ddaa560e4e1ac3ded))
- Share the feature accessor and track lookup of genes and repeats ([38d0854](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/38d0854c86f87098141746dd37b2498ae0d7e8fe))
- Pack walk row colours with bandage-core's packAbgr ([f8990b9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f8990b9ca25cee11ee9cd8797fdf54840d3207e2))
- Measure the longest walk row once per span cut, not per repaint ([74a3ced](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/74a3ced983e93dbf8d0805b422fe89eb51ba9532))
- Read graph layer settings through the shared isRecord ([1312d1f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1312d1f0428be9595a2a34f12977caf26486f805))
- Group walk rows and tube map panels by column through one helper ([ae3d18e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ae3d18ef3a84c3e46b95fd871e9834a160c1b40c))
- Build the tube, read and faded legend rows from one helper each ([65cba8e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/65cba8e27e16a9202161b92c3ac176c2fe059589))
- Write the ramp key's bp in en-US whatever the viewer's locale ([ccd2e9c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ccd2e9c47c157d697095745aaae284293da33a70))
- Stop exporting names only their own module uses ([7011bd8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7011bd8817759ad4c32550fb41643cfd8b2fbc4e))
- Push the release commit and its tag atomically ([1882d6b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1882d6be062a181b5d62257530ef855a7bb45eed))
- Drop vitest shims the suite no longer needs ([5972d57](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5972d5769e2a6e8547b2a2d94c448b8bdcfee2c2))
- Keep shooting figures after one fails ([76583a5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/76583a5083fd2103149a56a6ffda360ef17d794c))
- Fail host-compat when the candidate bundle was never served ([5cbf676](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5cbf67641f90c9900adf8e887369801bc6fa8b68))
- Read supported hosts from scripts/host-names ([76a5cd9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/76a5cd9d8f43658a47f01b90691936b00f4ed08d))
- Share browser launch and readiness waits in hostedBrowser.mjs ([9a7867f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9a7867ff6c5af3a60e5a88aba08210b6eede7342))
- Drop the explicit Chrome install from CI ([acabb5f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/acabb5f35b9eaa8e567052d9193c6b9b6a6501f6))
- Remove dead config and document preview-candidate ([646b262](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/646b262731af9b7a550b55a2e959e038fe1ec2b4))
- Fail the build on a namespace import of a name the host lacks ([b208b09](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b208b094825a22c2bda23eb65fdf43b25706f903))
- Keep a reference walk with a two-part name when haplotypes are filtered ([4adef12](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4adef125a18029d4fc4a8cc6da36f498ac5a42be))
- Group walk rows by the walk's whole name ([08ccd55](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/08ccd5511657e711c771e3e035608f395f21fd2b))
- Label walkRowLayoutOf's rows with bandage-core's walkRowLabels ([6314d9d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6314d9db0bb5edffa491a0031a6e32b6f1a50e6b))
- Leave a walk-indexed graph's nodes past the window out of its features ([9c45a5f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9c45a5fe7ead8e6f1c7456dc78347ff07a20aa22))
- Run dump-subgraph.ts on the adapter's own cut ([a4aa855](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a4aa8551c2ba14876ca234588730b41bfc09bc7e))
- Open MinigraphBubbleAdapter's file in field initializers ([0072c43](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0072c4384e84c9f8c829d4dde7788f0e704b63ff))
- Share the walk-indexed cut between the two walk-file adapters ([3a3abdb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3a3abdb0877dd21d2b6371f4db9be25f686a70c3))
- Estimate the tabix graph adapters' region bytes for the byte gate ([54d6e11](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/54d6e1117768d43741bc60b106c9aa08e12bd10d))
- Let AdapterType take the shorthand from each schema's preprocessor ([1b09963](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1b09963d05972abd22f1da818380982deef3eb71))
- Share the walksUri shorthand and file slot helper across schemas ([8fafbae](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8fafbae1641284f4a223ef0a4d8d95aeaa631619))
- Write walk lanes' CIGAR with gbz-base's pairCigar ([d054a74](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d054a74da0e15801db2b3893e9cace54f80e2e05))
- Drop header fields and exports that only tests read ([0e056ce](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0e056ce8099fabb8185ef6bb01d792a1deac69b6))
- Mark every backbone span needed without a set of all held ids ([f78f57f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f78f57ffe5049aa0ae9be4387b095a39b3d50cc8))
- Build both synteny adapters' pair records with one matchFeature ([95e14fb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/95e14fb8b57468f1e4bf95682a191fd92653e45b))
- Name gfa-to-tabix as the actor in the walk and link filing comments ([35f42af](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/35f42af50998a0d28d26ed17e3c524e0716f264b))
- Leave a split tube map's boxes to the colour scheme beside reads ([c9ff209](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c9ff209c902beb139cd45076ab5294fba1c32d88))
- Choose a tube map's tube colouring in one place ([26842c0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/26842c04a552b8f1501dd6d1daf7f1352c4665fc))
- Keep a lane row's hover from redrawing a split tube map's panels ([9bd7ee5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9bd7ee5bd0b8f497f123b98f40ec61dcd80281e5))
- Share one reference ramp between the nodes and the lanes ([86e700a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/86e700a017200a69f551f48c2a60b76d29c49936))
- Offer a track configured on an alias of the cut's assembly ([20570b5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/20570b598d806df750f60b38014d44b66cc3df82))
- Read the pane transform from one view ([34437df](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/34437df6c711093a7276a360863241fbb713a553))
- Hold the fit's pads and usable height in views ([13e1d36](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/13e1d368d8d3334016be05ae9b720a6d0bf9e690))
- Place a walk row on its contig in one helper ([9ed862a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9ed862a479519a7cc10f91d2406621e4e5e30328))
- Work out the figure spec once per SVG export ([aa9d1f0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/aa9d1f0fafe07670f05480e13f80c056416797ab))
- Drop the rowLabels view and the KEEP_IN_VIEW_PX export ([0ad9ba9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0ad9ba9949e1c0defc31efd22e892287d9211abd))
- Share the pane views' repeated lookups ([aa00b4a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/aa00b4a6aa03c682ee3e49ced1372ac8eef3017c))
- Stop re-cutting on every pan below 0.05 bp per pixel ([1e4b2ff](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1e4b2ff38de8c32e5d07bfb4555ec4713e1ee8b5))
- Keep an outrun cut from narrowing the refused window ([d364c3b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d364c3bcccd3ea8dd8e1e43f9f00656967eba2e4))
- Re-cut the window on screen when a setting changes after a refused cut ([152bc7e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/152bc7ed710c7d870235248e9c3fe1b531fddb1a))
- Export the graph pane model directly ([357d13a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/357d13a990cbee0c0147211c40cd1b559abc208a))
- Read the track display's adapter and track from the pane ([6b0c916](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6b0c91692979112e36fdb3a3cb44563ab9444d6d))
- Share the cut options between the graph view and the track display ([b3cf793](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b3cf79380f48e9f89ee57f20157029641dca7dfc))
- Match a track's reference to the window's assembly through aliases ([19481a3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/19481a339fca90ce42b4f7e8a7e03dbf6d098c85))
- Carry every pane setting into the graph view a track opens ([4e3ddc5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/4e3ddc5c5b8b1e128b32216bc9845562f86efdbb))
- Forget the index location when Add track's file type changes ([427d7de](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/427d7de26e8b9984784d58da1f8045d7bf49b83e))
- Abort a track's haplotype name read when it is superseded or removed ([6cb76ff](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6cb76ffa8250dd792c16e84670279a217b23ae99))
- Look up an RPC method's adapter in one helper ([df04869](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/df0486991427ccfa72f9c435914c0da560b4709b))
- Name the files beside a segments BED in one place ([8300825](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/83008258ccf82ad1523ff74812dc69bcb78a0a9e))
- Drop dead types and fields around the track display and launches ([ed3df32](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ed3df321614810ef85f134d682068241fc3aeb5e))
- Clear a declined graph's stale drawing ([787de8e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/787de8ebbd540559a034e0e1ffae1fa50563d471))
- Keep the spinner up for a layout that replaced a load's ([080f288](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/080f288061bd95baab40acd47ddd6bd60d2d725e))
- Lay out again on any engine setting or node cap change ([da7e2f2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/da7e2f22376e52308088d46f816b636ee001a2b7))
- Read annotation features through one helper ([512a50e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/512a50e90da702ff22536ed89b5e8fe68b364f9f))
- Run both loads through one lifecycle helper ([0696597](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/069659793ecb49cf4b37a6e35e00a960861cd5c9))
- Read a declared file's annotations inside its load ([d82af5e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d82af5eb3dff2c0368037c9c1321ae8304d72b52))
- Reset a cut's state in one place, and drop the layout's with it ([7f989d8](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7f989d8810d941d79d6f53449409843549f080b6))
- Clear the pane's hover with one action ([831417a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/831417a7dc45177af05a61e040023e344de202f4))
- Build the radio submenus through one helper ([e7712e3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e7712e330a0c21c50ff785755f0868786c1b4290))
- Toggle the Show menu's layers through setLayer ([be6e00d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/be6e00d62203b200cb3faff12faa43c6e7dcffbd))
- Drop a status that never paints and a cache clear that does nothing ([62ffc63](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/62ffc63814ded93522694e77c56d3353970d1c2f))
- Put uriOf's comment on uriOf ([a130a41](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a130a419bfdbf7b187f40a99908e5417c06819ef))
- Drop a test's stale node-limit step ([a3ebea5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a3ebea5a8908f2d8c859e12b9d493e7166353cae))
- Tighten three comments around the load and hover helpers ([300a891](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/300a8913e2e5539dc7ac8a1bab48170f3a82d252))
- Read the morph's transforms and the hosted fit's pads from shared views ([84314e5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/84314e55a525533a3efb90f31f00be4830ea79bb))
- Move the tube map's views out of fitViews into their own stage ([2555b25](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2555b25c4fa03669fd181dfaa6a5b83e9c356a95))
- Name an unnamed repeat's locus in en-US digits in every locale ([544147e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/544147e5aba3515260aba8743ec34ca5a2243f3b))
- Give TEST_JBROWSE_VERSION's default as beta13, as setup.ts has it ([9da6ca2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9da6ca283ccb10b31e6740743ba3803c0018008b))
- Set the e2e track's layers through setLayer ([458e38a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/458e38aaf682d9c6d0c6c1ba66ee88c845add378))
- Read every piece of a cut's reference walk as the reference in walkRowRuns ([1834416](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1834416e16c9bd1059ba3d0040464bc8e61efc8a))
- Keep a gene or repeat read from landing over the track picked after it ([9b062e2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9b062e2109020258b08d8fc01c01dd1248848335))
- Take walk-file naming, the keep filter and budgets from graph-walks ([f139504](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f1395043d53c156a1284416e9de7b5351f30c1e6))
- Use bandage-core's regionLabel in place of the identical locLabel ([5caa75c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5caa75c602e3af58dab836bacdf6180e04dd0078))
- Drop the darkMode view and the dark branches it never took ([5d23de2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5d23de28a0d1be1150050de246884a80a45fcbe0))
- Share one overlay canvas and one SVG layer across the pane's overlays ([6a9763e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6a9763e5b8925aedc25023da5bd7b2bebc98f8a0))
- Read out one hover tooltip, not a tube's and a walk row's at one spot ([74f0254](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/74f02543fec94c2507b366c98c5b524a986c8359))
- Open the node and walk-row menus through core's ContextMenu ([8515a1f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8515a1f63a3c601f4e3b405d6de992d381a08f69))
- Give SettingSelect a caption slot, as SettingSwitch has ([fb9e87a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fb9e87a746b6cd6deb7d712ac94ce33c8a48ddb0))
- Queue the graph settings dialog through the session ([c624ee5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c624ee5b11ca6c02d2f30332a5f853e4f026777c))
- Clear the pending hover every frame, and hit-test in pane px ([27abd05](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/27abd057bc87f4d46a0d566d846c9e679f3efeec))
- Place row labels and walk-row marks through toScreen ([be3a79d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/be3a79d3de4dc7cacf81d2b623a570c50b94d3c2))
- Set up PaneSvg's renderer once for raster and vector ([446993e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/446993eed3aa5a40d0f584694e690f51fd7eb562))
- Return the pane canvas's pointer style from usePaneGestures ([f6ef264](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f6ef264903749ab860e7a0499956076365a57cef))
- Share one SVG-safe useId, and import EXON_COLOR from bandage-core ([a8ee84b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a8ee84bf349045ce435a092ee54c87b57e004711))
- Trim small duplications in the legend, chips, toolbar and SVG export ([8899b0b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8899b0b066ce9875de3c23c70f6aa09a585e5398))
- Resize facet panels inside their autoruns, keeping the renderers ([8c93cef](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/8c93cef4facc6554ca18b398d56fe6452545ee53))
- Move walkRowTrees beside sectionPlacement in walkRowGroups ([880124d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/880124d3c97d44340a7851d3b09f9faeadbcf01f))
- Depend on bandage-core 10.2.6, whose walk rows find a split or tagged reference ([2fcb118](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2fcb11897d31a9e243c3c5346fb581e25f05baad))

## [7.1.1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.1.0...v7.1.1) (2026-10-14)

### Other Changes

- Organize see also ([0eb5fb5](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0eb5fb541a094c1d5cf918b5d21815d2bb1fe263))
- Bump deps ([da2837b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/da2837b9a50a8cbf7af3fb6df5f0e51c442c272e))
- Triage agent-docs todos ([140feba](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/140feba4eba01f125e4483e3891910789c0c1d1b))
- File ideas by what they now wait on ([dd86dce](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dd86dce9210829bfc0ce57060e3cf696daa26f9e))
- Bump @jbrowse/bandage-core to 10.2.5 ([be80de1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/be80de180bf4ffc5738040cf0b9ab19840f8e7a2))

## [7.1.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v7.0.0...v7.1.0) (2026-10-12)

### Other Changes

- Update bandage-core to 10.2.3 ([381faf6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/381faf684d213deb2e1d8eefe2bb0e142a3e0a5a))
- Pare README and docs, split layouts.md into topic files ([ab200d2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ab200d23bacc4b13f208e4a88450ac54bfdd1488))
- Order the README as quick start then docs; move Export to layouts ([584f5c1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/584f5c114cc5b6a1c5a3e3f9cdc5bfadb984d73d))
- Drop the maize page from the README index ([f4c20a2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f4c20a2285d05edccfb08dcb9d43b2cbf822bd38))
- Match Arrange menu labels in docs ([ccfadb6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ccfadb6a6a3e1add666f88b8d3da8e69b26526d9))
- Drop route chips, which bandage-core no longer places ([fedee4e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/fedee4e56aacf8c5f73b28187524fa239172fa81))
- Bump @jbrowse/bandage-core to 10.2.4 ([ff3572b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/ff3572b655e16d8f4df723fd40d22dbecec12f6a))
- Track menu: force-directed once per engine (FMMM, stress) ([79a43bb](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/79a43bbf26b44c23c7fff5286579fa0c895ae947))
- Track menu: name the engine in the Layout header ([5592502](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/55925029527f48c26f73a6080e627f2983e4e063))
- Format docs; add a pre-push hook for the fast CI checks ([c64596e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c64596e8cfdae1e9f8fec4d197dea6f46d8acc5c))

## [7.0.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v6.27.0...v7.0.0) (2026-10-12)

### Other Changes

- Read walk files with @jbrowse/graph-walks, walk format 2 only ([c786390](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c78639099de1d9cbcac987cb83b1831faf6fc0b9))
- Point the walk-lane example at the hosted format 2 file ([7fc6858](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7fc6858eaf991a67280490f3ee3d9787e96e2a70))

## [6.27.0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/compare/v6.26.1...v6.27.0) (2026-10-12)

### Other Changes

- Faceted pane keys its faded grey on a line under the panels ([5593dcf](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5593dcfbb9fbbf67ec43ee004d3c8cdbff531eb0))
- A track's "Force-directed" layout runs the stress engine's placement ([990e5a2](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/990e5a21d383f9f7ed63134a4549cb36ad1fd1e4))
- Prettier on the force-label item and its row ([a0849b9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a0849b9878bb4eed8a078a4ab105fb777cc7bc6a))
- Graph track launches pair with its host and carry its layout settings ([99647fa](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/99647fa468d878a6b2648c52d3f790184a67afe3))
- A click on empty canvas deselects without closing open bubbles ([6c4d047](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6c4d047476e2eb82934aa1cb5f3a85b83acc9474))
- Gene and route chips read out in the hover tooltip; legend takes the pointer ([a521031](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/a521031c66e94fc45e68ace27fcb8d1da1ede8c5))
- A repeat-named track is never the gene track unless named ([7c09c4d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/7c09c4d7600b08a6319bb214dfc6cb00e1f119ed))
- The too-large chrome keeps the track's test id and data attributes ([2f5709e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2f5709e8ad385329d2cdd7c505dcb1e38d791f2b))
- Settings hide what the cut or engine ignores ([72502b0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/72502b06d3903285a057566b69440ed5f56fd296))
- One trackAssemblies helper for the three session track scans ([c30ca0b](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c30ca0b83c915ce57069bcb13523f5330681c68b))
- Cut the launch types' history comments to their one-line why ([d2e460e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d2e460ed64fefbfd203de5741f3699b3030e530c))
- Walk row spans paint from an autorun keyed on the model ([c8b2683](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c8b26830c168499ffa8ca35b8d5805e8877fc7db))
- Walk strip tip renders from the model's strip hover; key drops its prose ([82ef1d6](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/82ef1d62bd4a1c3a79cdda81d08ae7a7433d84ab))
- Name graphManifest's array-rejecting record test isPlainRecord ([6bd3015](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6bd3015e5c4e357b28c329911f70f530fc092276))
- One walkSubgraph cuts a walk-indexed window for both walk adapters ([e16f85f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e16f85fb65bae78df486b3b4276cdbc737219609))
- One tabix index schema and tbiBeside serve the four tabix adapters ([57c190a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/57c190ad43c10028f01dc33d74ec34c90ee0a366))
- LocationIsSet and snapshotNamesFile answer whether a file slot is set ([5b0dc2e](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5b0dc2e80d23d24239de1b8df36f0beac5033468))
- SEGMENTS_SUFFIX lives in locationName.ts, imported where it was private ([0a5255f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/0a5255fe85daad6a89f42d11f5e8e3edd837b649))
- One laneAssemblyName in lanePairs.ts names a haplotype's lane ([06e185a](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/06e185a431e932c17de3af02775307ece7f78824))
- Step notice names the walkStepBudget slot and the 8x a read may hold ([b6fbe12](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/b6fbe122b2986499c0da9697fb89cae7a60dc44d))
- A walk cut on a signal already aborted throws before reading ([f585a08](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f585a0834980ab09b066089e7b0e177e9583ce20))
- TabixRange.ts moves to src/ and guards the bubble adapter's reads too ([133a4ec](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/133a4ecb5b4521d5a61a2a368a24ef63d85b74ce))
- Walk-indexed getFeatures drops lookback nodes that end before the window ([5168226](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5168226d4b1c0f8fc093c869551c48ef8420f535))
- Walk-indexed lane tracks learn the session's PanSN aliases too ([08851d9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/08851d9b9645bbb2f33dc3bd12a1fa445af70cf7))
- Prune GBZ adapter exports nothing imports, and a check its caller makes ([d44d90f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d44d90f2ef699be8ba8bed4c78b37720c19776a0))
- Cliff.toml links compare and commit urls to GMOD's repo ([f7e47d3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f7e47d3da5b2cf76914f02063f85ef72960c5308))
- Bring reroot_maf.py beside the E. coli build script that runs it ([dc17572](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/dc175721a64ef2feb5d45b058c67f3640bcda6e2))
- Host-name scripts find themselves with fileURLToPath ([37a902c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/37a902c3095fed93e0fbc9c1b8b4c7e16c1aed6a))
- Host-compat probes 5.0.0-beta.11 again, the floor the README promises ([9ecab19](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/9ecab1913b639576ba07ee7bceb4d54dac6a0dd5))
- An aborted cut leaves the fold note and reads count of the graph on screen ([1578721](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/1578721c6cf27df364395d728c7b95b613cdf0c9))
- Clear the tube, row walks, strip and pointer hovers with the rest ([f338607](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f3386070bdcb359894bf526d45aaefca2ca1ccde))
- DrawsNodes reads the mode that drew the layout on screen ([3d171a3](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/3d171a3ac7a22b812df311ce56c4364a4441690f))
- A tube map fold relayouts through the reaction its routes and panels use ([d9e7a43](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/d9e7a439828c7f35cdd7da4723c660a60e2a18fe))
- Retry a samples TSV that failed, and drop the table with the graph ([96c4f99](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/96c4f990a130559c070f4121c03dcbde34674576))
- Only the force run the live layout waits on writes the status line ([714e017](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/714e01791faaa5efd4694cae9b923b25cd8124a1))
- One hostBpFrame for the host's bp frame, one fitRoom for the fit's height ([bfb9cff](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bfb9cffeb312d4bb476106e37757b3e0f01e6ce0))
- Node launch targets and details read nodeSpan ([bbb923f](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/bbb923f9dc603c76624b7598f7ebaf67ca5bb55b))
- Genes and repeats load and reload through one annotation loader ([2daeb95](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2daeb9531e9296e7ee5dcf45bb49520b864b90c6))
- Delete canAnchorLayout and setFacetColumns, which only tests read ([acc76b9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/acc76b99c219d9aecf32a3a130ef9853470b406c))
- Move dropGraph's comment from wholeGraph onto dropGraph ([f3aba5c](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/f3aba5c0d41663a1b1608808b8373dea150af0d9))
- A stated colour domain survives a switch to another scheme and back ([abed671](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/abed6711131eba082afc3c8b5b6b210081ce8893))
- CI runs once per PR, pins typos and pnpm 11 everywhere ([60111f7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/60111f77c4fab6c3848d897a9b7527e4e59a3de0))
- Figure scripts skip too-large tracks; one build script; strip reads hostBpFrame ([2d317ce](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/2d317cef6190f243706de54f6792a2991a344f3e))
- Lint the release scripts; drop three unused devDependencies ([c8d49e7](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c8d49e7f8c148d6e599fd7ffcaee3c3f24afea9d))
- RGFA tests narrow a cut to GFA text before reading it as a string ([28ce646](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/28ce646a25524949dfc83d5ff43702ef9796fd10))
- Adapter and RPC tests type their spies and fixtures instead of casting ([e1f95f0](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e1f95f0b4c6c4a5fbce052ba53c1ccd31fbee634))
- View, display and e2e tests type what they read instead of inferring any ([5eef2a1](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5eef2a1dfef03a4d8c451f6637effcca4e17b6a8))
- Tests runs in preversion and CI; eslint's program sees vitest's globals ([e851f43](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/e851f436036f259a7724931739fb92fd93766598))
- Take @jbrowse/tubemap-core 1.1.0 through bandage-core ([6ad20e9](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/6ad20e97420d84f5a70dbc9f2eb819fbbc07808d))
- Read gfa-to-tabix's walk format 2: one walk file of ref, nodes, route and walk rows ([c5f28fe](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/c5f28feada6b8b1bcd3ddbcafa3909e5fa28646e))
- Take @jbrowse/bandage-core 10.2.2 ([5777c96](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/5777c960d7d35fca8d735289ec4452706b39cf51))
- Bump deps ([819715d](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/819715de3544f2da6faf9ffd016eac9eab6788ca))
- Prettier-format GRAPH_TRACK.md ([52ac2ca](https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/commit/52ac2cadfa0a847ddc0d59a195e501ce31a4b0ea))

## [6.26.1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.26.0...v6.26.1) (2026-10-11)

### Documentation

- MaizeGDB's NAM founder graph at Zm00001eb332160, three launch links ([579d9ca](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/579d9ca451efafd2d67ced634743f7452c95717c))
- B73 chr8:1-450kb, its genes and TEs, and the NAM clip and full graphs ([eb82517](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/eb82517f74920bd7cc75c478ea7a3b4ebb75e44f))
- The chr8 rebuild's founder lengths, clip vs full and force layout, and Tzi8 lifted in MaizeGDB's GFA ([3c9c030](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/3c9c0305efacdb8603635bb139f428b4e8e403d4))

### Other Changes

- The stress engine draws anchored graphs by placement alone ([9b71b4e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9b71b4e53586ca750adea77fcb1a447c7d12f9bb))
- Link × link, seed independence, and the early-shipped caption ([2ba5b79](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/2ba5b7949be9b8a54758ed8793c4a5d1ebb553ee))
- The placement follow-up and the view's engine default ([a02abc6](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a02abc644e2a391a4fc00a3f6fef975c28966c28))
- The placement commits of the review round, as a table ([ec7fc64](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ec7fc64df67b813b207ac9a36622541087cc0b5e))
- Updates ([bc850d1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/bc850d1ca796914e2e8f5e9dccdff6a5fbe0e19f))
- One panel of left-aligned keys, ramp as bar plus start-end (length) ([8b67f27](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8b67f2703dd6c570f61748c6cc675786f1eb5ed0))
- Aligned bars per section, muted notes, shorter strip and halo rows ([20ca860](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/20ca8606b388687bc05bbfff7a5960a2e647ee0b))
- 'Graph settings...' with a help tip listing its contents, rocket on Launch ([79eed2f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/79eed2fe642bdedc2ded8f998a50eae894b17487))
- Reshoot every figure for the one-panel legend ([5007c25](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/5007c25fcd6ff54895f793120e42cfb73e60c19b))
- Graph settings: Subgraph, Drawing and Force-directed layout groups ([17b7882](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/17b7882b477cbe8d752a4b127993afb84a0e0b3b))
- Layout menu: 'Force-directed' like its heading, not 'Force-directed layout' ([57d853e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/57d853e83409589d52643e83945621e149db5abe))
- Maize NAM recipe: pass Toil a --maxMemory ([13d6792](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/13d679240357c706b066eaaadc906564b0bfb1de))
- Maize NAM recipe: run cactus in a memory-capped systemd scope ([82e962d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/82e962dce18e2082eaf421068deb8b287daf6294))
- A fold of a fold closely matches a single fold, not exactly ([a84e609](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a84e609efebe642456ef3f41303ba436677c2110))
- Rewrap the fold paragraph for prettier ([1fa0d9c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1fa0d9cf9b036201020e34dc2cd3280484f2ba75))
- Tube map beside tinted boxes: grey role tubes keyed reference and haplotype ([155ec1d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/155ec1d91f4a4f9cb92d5aac544a4a768c6f341a))
- One list of rows drawn by both the screen and the SVG export ([7c9f49f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7c9f49f5bb750230e1ad9cf09815bfe0dbe84f6c))
- Terser tube map and strip rows ([2e7e804](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/2e7e8048c69fa96b42b8cdc715e7fcb4943d0517))
- Hover tooltip moves beside a legend that reaches its corner ([3a26bd2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/3a26bd2475dfaa2e3e8c2a6af2b2915a1db15baa))
- Legend review fixes: grey role key beside reads, facet tooltip, read marks named ([3e6488a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/3e6488a0a00706df5d553eb7a719124089c675d3))
- Reshoot figures for the shared legend rows and grey role tubes ([2b7497f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/2b7497f9655b2a58f7fba8d38bdbe2359539b4eb))

## [6.26.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.25.0...v6.26.0) (2026-10-11)

### Other Changes

- Build a Minigraph-Cactus graph of B73 and the 25 NAM founders over chr8:1-1.6Mb ([23526a9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/23526a9542a2c314b0d60ec9300bacf02afb3a4e))
- Cut each NAM founder slice at the end of its collinear chain with B73 ([50abfa4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/50abfa4a2bfe7a4bd1d34c9dd211d63520f1ea43))
- Build a whole maize chromosome, or a window of it, under docker or singularity ([4edb173](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4edb17310c855dc5eaf9091030b2f279afd575b2))
- Serve fixture byte ranges whatever case the Range header arrives in ([3adcd3c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/3adcd3cfa48af5c0e64ef2e4cd96ffdc0b34dbed))
- Run cactus-pangenome natively where installed, else its docker image ([b3e9a4d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b3e9a4d473c758609e880a1c2abb50676f0a6757))
- Bump @jbrowse/bandage-core to 10.1.0, for vg fragment path names and sub-kb walk-row deltas ([e408fdd](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e408fdd8709573d7fcfa2a1cf329c7f56b72085a))
- Let typos read NAM, the maize founder panel ([2295863](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/2295863065c513a0be00b97449fe11721def7fea))

## [6.25.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.24.1...v6.25.0) (2026-10-10)

### Other Changes

- Point the fold and index references at bandage-fold and gfa-to-tabix ([6f88713](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/6f8871340c70f3da59fc06c14a99ecae99006b33))
- The paths and bubbles commands ([a91095b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a91095ba61854cb5bb5586ee741ce3dc0e41d4f9))
- Point the fold references at gfa-to-tabix fold ([47830ba](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/47830ba396ecfa61a840a05ec1757cd747dd0c6b))
- Read the graph.json manifest in Add pangenome graph track; coarse.foldBelowBp ([81aea67](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/81aea674bfd5029e384046baafb41f5f23c12143))
- Gfa-to-tabix build replaces the script ([1539985](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1539985479889ef48001b8f69c8dc8eaa19bd361))

## [6.24.1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.24.0...v6.24.1) (2026-10-10)

### Other Changes

- Update README.md ([68b5997](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/68b59977a46dd9a390b2d4e9da347f9804e38eff))
- GBZ cuts cross as tables built from gbz-base's typed arrays ([35a82ad](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/35a82adf565d74139e7c3dd02d191112b26504d0))
- Link the do-it-yourself tutorials and outline the data formats and tools ([4254ae4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4254ae40840c001f096b4535c52f01c468b5865b))
- README's see-also lists the graph repos and pangenome tutorials ([a7ba21e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a7ba21eac6413974560339c476e0aeeb34f95e1c))
- README's see-also leaves the tutorials to the list at the top ([66bba7c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/66bba7c327f192f25f33625f2c532ba884a325c4))
- Data formats as a list, not a table; fix the coarse tier script name ([7ed5aad](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7ed5aadf3b72a79b199fe47af675bb970cadc1d3))
- GBZ walk rows cross as runs, as walk-file cuts' do ([0c60ca2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0c60ca206c0d04f2d3c2aad503cd5b6461db8884))
- The alleles command; name the fold tier script in two comments ([3c3997b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/3c3997bf4000bfa0e18122ffcc632ebda51cf5ea))
- Drop the rGFA index script; gfa-to-tabix writes the index ([3d363fb](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/3d363fb5d3445f4ed967a340c7b0ec1ba5103be9))
- Bubble file sources, reflowed ([41db0b0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/41db0b050a28d274bd49aa6a1d46f8b56b1ee7df))
- Bump @jbrowse/bandage-core to 10.0.1, for walkRows read by node index ([cb8d3a0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/cb8d3a0a59af1ff84b02bb1994f1e7ec0924ba07))

## [6.24.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.23.0...v6.24.0) (2026-10-10)

### Other Changes

- A panel's hover counts the bp under the pointer, not a whole merged run ([8dd869b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8dd869bb5baa7014a3dbdcadff677b3d618fc73e))
- Shoot-figures --compare keeps an unchanged figure's file ([146ec23](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/146ec23f7d2c999575b242cd7c3d9559afb0f693))
- TubeMapReads e2e no longer writes the reads figure's frame ([c625e33](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c625e335fa5caab02e67dd58f4d810673d1940bb))
- A reference-axis tube map labels the long boxes it squeezes with their length ([9e6d4bd](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9e6d4bdafb26a35aa538cc86b7543fe0c4243a5c))
- Figure watch: a weekly reshoot of img/ uploading what moved ([87d2f70](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/87d2f7017155dcaecb6af85043864b82e9049acb))
- The squeezed boxes' length labels ([28571c1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/28571c1f6e871b687c152c32a63195c4cd5123dc))
- Bump @jbrowse/bandage-core to 9.10.0, for force-laid nodes that bend as curves ([76dfa6e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/76dfa6ef16cbf141546fa3ded83eb1a5dd88fe8c))
- Reshoot the tube map figures on bandage-core 9.9.2's curves ([9a3ce7a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9a3ce7acf2009ba5a6333a368907dd468bd6547d))

## [6.23.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.22.1...v6.23.0) (2026-10-10)

### Other Changes

- Reshoot on bandage-core 9.8.1: unbroken tubes at the C4 hover and the reads ([873f4ad](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/873f4ad0cc7536cc1cb9ac16402e83c62953d018))
- What a re-cut brings in fades in with its links as it moves ([68e5d72](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/68e5d72b59b9062741edc88811c2f149861b089d))
- Format morph.test.ts ([e1aa17c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e1aa17cebec40cee27d7dde9c46e33536a9ae7cb))
- Bump @jbrowse/bandage-core to 9.9.1, for steep tubes that keep their width ([9a4ff18](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9a4ff1823e26f4eed19307fcb06f1af1f5572e7e))

## [6.22.1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.22.0...v6.22.1) (2026-10-10)

### Other Changes

- Every figure in img/ is a spec in shoot-figures.mjs ([7586116](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/758611650d940cad3e3c265e8d646f77dd91250c))
- Bump @jbrowse/bandage-core to 9.8.1, for unbroken tubes on the reference axis ([d311ed6](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d311ed6dec57b066e822dbb523338c881b890832))
- A text cut crosses from the worker as tables ([68db630](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/68db630a609f694925c066d3406927ce6cdcdd2a))
- A morph cut short finishes its cached layout; new nodes attach as the renderer does ([e3d579d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e3d579d81e4373629bee4eed3b5c4f8d7b83a6ab))
- Host-compat reads a gbz-base track into a synteny view ([bfb0f29](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/bfb0f290e38d4f9e9cd01dc27d679ad2f0035ea6))
- Force_gstm1_walk on a 260 px track, its caption naming the chord over GSTM1 ([56fd207](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/56fd2073215ef8abe9f16fb6dd5d6074b6752bac))
- Shoot-figures --compare: changed pixels per figure, and an old | new | diff strip ([9c751e7](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9c751e7adbfa1b5bb5c4d1b17a9674edfb747f80))
- Panel figures over CFHR3-CFHR1 instead of GSTM1 ([13e59e9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/13e59e9a6e18db0e82f7a09cdcf760f68cdd9155))
- The thin tubes named, and the one-copy route hovered ([ccf8b3a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ccf8b3a02f4e62e0937ad5b50a5ffabdef0b120d))

## [6.22.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.21.0...v6.22.0) (2026-10-10)

### Other Changes

- Tube map routes figures over C4's RCCX module instead of GSTM1 ([a2c2e96](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a2c2e96f37a0fc3349c280dc37624249f83b8a67))
- A bubble's label opens it in place instead of cutting it out ([d0475d2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d0475d213ef90c61180a02f197351754fd2edc4f))
- Bump @jbrowse/bandage-core to 9.8.0, for an open bubble's focus ([65d4d14](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/65d4d14835ef893a16fe8aeb67ff48cb9db8ab5f))
- A node new to a re-cut starts at the mean of where its links attach ([657f37d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/657f37d3ec085fea08288ee8e2f1bae8fcf71d58))
- A re-cut landing mid-morph starts from where the drawing is ([ae04a4b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ae04a4bf15055fa2b64230bcd0f080288e6acf1a))
- Gbz-base windows at fractional bp read the whole bp around them ([fc23912](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/fc239127e34952e27d45bf6eb2617a137fb1b194))
- Reshoot every figure on main; captions follow the track's stress drawing ([b12ed69](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b12ed6917fe57c61e216a8b67ce8ba0e0c706716))

## [6.21.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.20.1...v6.21.0) (2026-10-10)

### Other Changes

- A re-cut or relayout slides the drawing from where it was to where it lands ([66bde2b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/66bde2b5488b287f89e82f62625025b7879df8c9))
- A morph moves deletion routes with their nodes, and a slow frame delays it rather than skipping it ([9363a6e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9363a6e173701f79449c52498dbafac7337fb58e))
- A force drawing follows the linear view at once, stretched as a screen map, until its re-cut lands ([dde1aac](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/dde1aac798962f61d65d9d91b245407df162e425))
- Layout → Routes: a tube per route, as wide as the haplotypes taking it ([a4a6e0f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a4a6e0f219619ec36e8936bbfc0facbadbdd0c85))
- Tube color by a sample table column, and routes grouped without merging ([407bd0d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/407bd0df1e491c99be8193e63064f6e980608393))
- Bump @jbrowse/bandage-core to 9.7.0; docs and figures for routes and tube colour ([27679ea](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/27679ea0af2af28eb73520fce031c40e23ebc496))

## [6.20.1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.20.0...v6.20.1) (2026-10-10)

### Other Changes

- Bump @jbrowse/bandage-core to 9.6.0 ([c2bb2a9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c2bb2a9973a343c345dd83213b6db036b8cf1c05))

## [6.20.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.19.0...v6.20.0) (2026-10-10)

### Other Changes

- Reshoot the popped KIV-2 figure: the array names itself again above its copies ([96df326](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/96df3264fcacff1e2a77b94dce45f6c8eedf12af))
- A graph track lays out with the stress engine, so a zoom re-cut keeps its drawing ([da080a3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/da080a38ffbb5eb10ba3788da81b4e36f133c72c))

## [6.19.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.18.1...v6.19.0) (2026-10-10)

### Other Changes

- Tube map tubes by role where no key names a hue per walk ([a54483a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a54483abc74a4f472a2752a13a9d661a23ef6024))
- The bubble the drawing is keeps its name, without the click to reopen it ([5ced7d3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/5ced7d308db253777b8ff4b10c7434e1fe2533d9))
- Bump @jbrowse/bandage-core to 9.4.0 ([f2a9c89](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f2a9c892eb1a2e6773f5455ef35dede06f899b4c))

## [6.18.1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.18.0...v6.18.1) (2026-10-10)

### Other Changes

- The legend states the fold whenever one applies ([2fe5753](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/2fe575319337368fa950e0e55ad6aeee2aa500bc))
- Tube maps split into a panel per sample or per haplotype ([79b9f3d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/79b9f3df25348de221882247664703deb84a0cff))
- A ruler under the last on the reference axis, titles only where they fit ([0f9c70f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0f9c70f4cf198a4e6e3573ab90f7ac24796ab03a))
- Tube map panels by a sample table column, and a count per panel on hover ([262edaa](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/262edaa3a1a47ff2cd15d77e9b86001254bfa6b8))
- Test against the latest release, 5.0.0-beta.13, not beta.11 ([8500c7c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8500c7c8d1fbe3f8da066bb4d364e830314672bd))

## [6.18.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.17.0...v6.18.0) (2026-10-10)

### Other Changes

- GPU note: the tube map with reads is inside a frame budget ([f99ccbe](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f99ccbeed54dd3fdc403295ea6f7eafc668e0738))
- Reshoot the popped KIV-2 figure, its copies now bubbles of their own ([b457d80](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b457d801a7e6df05c22d02ec022b916921dea069))
- The track folds each cut by its zoom, and the coarse tier is the same fold ([169fcc7](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/169fcc7a30f83c17a877056c84dbf8ab2fa96b86))
- Bump @jbrowse/bandage-core to 9.2.0 ([c5932ab](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c5932ab1bcdfcd505590b2bd9fc4107cda66cfc5))
- A coarse cut hops as a fine one does, and the fold is a whole bp ([4c44e2f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4c44e2f8b586acb29f3de6ec64c9e2311c80b7a1))
- Small variants draw as ticks: a hover names one, a click opens it ([3f4ef32](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/3f4ef32ddfe026f62d5de8382a0cfa815184a136))
- Ticks are rects, so a pointer and a test both find their box ([40b34ab](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/40b34abb89e7812f1bcf182b2b9472131140a0fb))
- Bump @jbrowse/bandage-core to 9.3.0 ([4c4bb27](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4c4bb277ee750878053fadf865b0a3471f31bb20))

## [6.17.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.16.0...v6.17.0) (2026-10-10)

### Other Changes

- Hover paints on a canvas of its own ([36015e9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/36015e9619ec5c7de598c63d9dd973720c3a9c87))
- Tube map legend keys compare by value ([84bd74a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/84bd74a6b1d32ae06a4fb7b5a00e5aa159e187ec))
- Bump @jbrowse/bandage-core to 9.1.0 ([70e52a8](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/70e52a853b94103ae3090640ac9c8ac6c9d0ea44))
- Pops descend: a bubble that is the whole drawing opens into its superbubbles ([bcafa69](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/bcafa6918b6d632b19939952acd09bfd1ccc5a79))

## [6.16.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.15.0...v6.16.0) (2026-10-10)

### Other Changes

- Rejoin parity on the hosted 0.6.0 walk files, amylase's leftovers counted ([da0291d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/da0291dbe808a0003e22a6a8a52cc216cbda49c2))
- A window edge inside the amylase array has no parity yardstick ([8a42c4f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8a42c4f267577792b1c1b45a489cb809c568096b))
- Tube map reads the graph its boxes address ([31eb53b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/31eb53b86633ac192f551feb194af6ec17676cfa))
- Hovering a tube names its haplotype, or its read's MAPQ and strand ([d648a5d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d648a5d3d208fcffed376fa1a7ee22e7a7902f0f))
- Pass the tube map drawing to referenceBoxes and deviationMarks ([206f413](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/206f413b300d1dd5f726e9915edbfbd8cbc319df))
- Bump @jbrowse/bandage-core to 9.0.0 ([9555433](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/95554330864580276b01449de6159c7820a56fcd))
- Walk lanes import gbz-base's alignment subpaths, leaving its database reader out ([b7be33d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b7be33d168a28c8b2e3b724c533e30204512c7f4))

## [6.15.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.14.0...v6.15.0) (2026-10-09)

### Other Changes

- Only a hovered node highlights by default ([ef61501](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ef61501877fb5b83826e794793a6ec92817e44b2))
- Hover setting reads as a Show... item; GRAPH_TRACK notes it ([6367f38](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/6367f38effec1ea1176bda1080ad89d316590a3b))
- Hover highlight is one submenu: Off, Nodes, Everything ([d5ab5e3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d5ab5e3b97fc62c99778d64c7a677aa340149063))
- Hover is one enum slot: off, nodes, everything ([5297c60](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/5297c605ec6c4575c963dbe89d4924561dfc42ce))
- The graph's paper follows the host theme ([f1a0c79](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f1a0c79f1d3543355d7578e38d33db8029395c48))
- A track's layout, color and hover are config slots; color is an object ([58d6cd4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/58d6cd42ee51d38def32306ede451b65e75630e0))
- Drop the old-spelling lifts and the 4.0/5.x display shims ([ec2225f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ec2225f672666c8b026d6660412402f80a8a7a9b))
- Node thickness is one size slot ([cf8838b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/cf8838bc188047aa49b7ae75f50ff57809ee2d00))
- The drawing's extras are one layers list ([19244c1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/19244c177e465f0746c7587c3bd73e28af55f0bf))
- One facet splits panels or walk-row sections; rows names the kept samples ([7d2b621](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7d2b62183260edb074452da3ea601aecf1d6f491))
- Layers state only what differs from the defaults ([281053e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/281053e75b9af50f3589eeecf70403d8bbb4fe2f))
- Fixes from review: layout from any writer redraws; facet clears its own half ([5d85e6f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/5d85e6f3505bb1e57da2b24b172cb9afabc946d1))

## [6.14.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.13.0...v6.14.0) (2026-10-09)

### Other Changes

- A walk leaving the window is followed to where it rejoins the reference ([45f8de7](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/45f8de7e2afbbe5b9cc58d6938f8fa1bc4002da1))
- Walk-file rows say why a partial walk stops, as bandage-core 8.2.0's do ([a0dc4ee](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a0dc4ee699ff79ee799e4781f50655928d78c12d))
- A walk that does not rejoin is kept through the steps off the reference the read holds ([0a3d854](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0a3d854074113be37b8dddc3127c89827d4d46f2))
- A walk rejoining past the context measures whole from walk files ([0c14a01](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0c14a01b6c94a07888acead5813fcb8817cb8ded))
- A walk the read cuts off is read on to the chunk its row says it goes on in ([04cd036](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/04cd0368e04ea0e47f3135bbaaa9904d5eec42a8))
- Walks followed to where they rejoin, and the neighbour-tag follow, measured ([e8b5766](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e8b5766d1de86a9ef76128942a0eaf123fac13c2))
- Bump deps ([af89a7e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/af89a7e3fe9c4755d0f185f74bf2ccafa85c28e8))

## [6.13.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.12.0...v6.13.0) (2026-10-09)

### Other Changes

- Walk rows as spans, runs from the worker ([8355cae](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8355cae8131f75a73d60613e1d9b9727920dd0dd))
- Walk rows take their runs from the worker and skip the step budget ([d7fc010](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d7fc0103bbfee86c3648de07310b963926e4056d))
- Walk rows paint their runs as spans through render-core's spanMark ([ab4f7ac](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ab4f7ac257e6924310f23003565c9d3aede4ef47))
- Walk rows as spans, with the measurements ([84798b3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/84798b38b566b87e1ad3a68834405524176aca0e))
- Name a walk-file cut's reference walk, so walk keys measure against it ([00cb6b5](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/00cb6b583656a0636c05a5e4daef73bf893d7a07))
- A walk reaching one flank measures from it, not from the cut's start ([628f27c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/628f27c56ed8fe2dbfc30b687b73a37316abc9e0))

## [6.12.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.11.0...v6.12.0) (2026-10-09)

### Other Changes

- Walk lanes align to the reference by heaviest common subsequence, as gbz-base does ([b171772](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b17177226520a8bd8cf81318aa74f75c4604e6f4))
- The walk step budget bounds the steps a cut keeps, and rows are read to eight times it ([9dbfd9a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9dbfd9aa10f6f8d74cb922c97bf0743fdbab1b48))
- How lanes align to the reference, the kept-step budget, and both routes at the tutorial figures' loci ([47db26f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/47db26f1c27c81b3c711eed42fec331275781b40))
- Depend on @gmod/gbz-base 7.3.0, which exports weightedLcs ([9ce4a11](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9ce4a11f2f7b00cc9abff404a5a97001e43eccdf))

## [6.11.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.10.0...v6.11.0) (2026-10-09)

### Other Changes

- Move the walk-indexed cut's reads into WalkReader, which can leave the link file unread ([14354ed](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/14354edd2b875704f6f4f5f5819c5090135d9f53))
- Haplotype lanes and lane pairs from a walk-indexed graph's files ([cc120a3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/cc120a352b41200443349ce1f0750b38a2c693d1))
- Test walk lanes against gbz-base on chr22, and tidy lint ([7fb559f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7fb559f10d4600c49373dc5417405357e6abd466))
- Walk lanes come back in the order the fetch names them ([d73bc42](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d73bc42f5d5a3dfe55883e2696bfbbed83d17764))
- Document WalkTabixSyntenyAdapter: config, how lanes are aligned, parity with gbz-base and the browser trace ([2f9a819](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/2f9a819a07cdef8f88bcfdde6f36886e3e8cdc31))
- A target lane outside the lanes asked for reads nothing ([f0c13c6](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f0c13c60ac20c1c33b3231ebbd5f5b2782617199))
- Where the lane trace's clock starts, and its results file ([3452d39](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/3452d398feeb99aeb84814cde7ac4224d7983096))
- Depend on @gmod/gbz-base 7.2.0, which exports pairAlignments ([553ec11](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/553ec115c64cf4e36c84e97176e0fd0c52dc22c5))

## [6.10.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.9.2...v6.10.0) (2026-10-09)

### Other Changes

- Probe the published bundle on hosted JBrowse daily ([a27d2ba](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a27d2ba507db0fac2382bf66901c27e9af6984e5))
- Host imports bind to served names, and a name a host lacks throws naming it ([45745a9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/45745a9eb32e1ef9a7caba0bd2ddedc0d1e25326))
- A walk-indexed cut crosses to the main thread as typed arrays ([8ecc0a2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8ecc0a2080a4b54a6cd5a239a6272d1e6039ed1f))
- The walk cut's tables handoff, measured against GFA text ([04e35e5](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/04e35e5db109fc444cb6cff6c6b5201960324a25))
- What bounds every-haplotype views, measured ([765213e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/765213e1a870eb22f2d3eea6744ec0684ba28fad))
- Depend on @jbrowse/bandage-core 8.1.0, which builds a graph from typed arrays ([c7fbd4d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c7fbd4de2732e4286faee7f7684ded84a66fb4a9))

## [6.9.2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.9.1...v6.9.2) (2026-10-08)

### Other Changes

- RgfaTabixAdapter refuses a query range that is not finite ([00cc369](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/00cc369550bb8b40d3b51b12e78e1d38b41fc88b))
- A walk-indexed cut looks back as far as the header's maxnode reaches ([a758122](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a758122cbc2cd8e3060772dacd682c42c7274766))
- WalksUri docs name the per-reference prefix gfa-to-tabix 0.5.0 writes ([8566f3c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8566f3c097c96b1cc96cfd61ceede79d8e369e83))
- SubgraphHaplotypes [] is every haplotype ([0ad018a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0ad018aac1ce71a24eb82dc6cb0f223d785e30de))
- Say which NaN tabix-js spins on: an end, while a start reads nothing ([4865284](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4865284378b5598e89e9b7fc95e993867e8e9cca))

## [6.9.1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.9.0...v6.9.1) (2026-10-08)

### Other Changes

- The graph track draws its own status chrome, since jbrowse-web main removed DisplayStatusChrome ([b8172c6](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b8172c60dcecb36d29bac06f81054e78acaa2b2e))
- Host-compat draws the graph track in a linear view, on beta.11, beta.13 and main ([7c21a4f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7c21a4ffbf609ce477ab47042a484df3fb8c5fa9))
- A cut for every haplotype past the step budget is offered fewer haplotypes beside the zoom ([5a00ecb](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/5a00ecb2c2653a9d3ac0615b192f6ed14863dab7))
- GRAPH_TRACK.md and developing.md: the plugin's own status chrome, and host-compat drawing the track ([95c86b5](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/95c86b5fb90e690a8c5ffa931014d2129bd56204))

## [6.9.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.8.0...v6.9.0) (2026-10-08)

### Other Changes

- WalksUri names a walk-indexed build's three files from one prefix ([583a763](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/583a763172547cdb6cd53668709e7fdecc5406d6))
- A walk cut over walkByteBudget is refused from the Tabix indexes, before any row is read ([11da8d2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/11da8d2478f312b36e155f03992820e622770fca))
- The haplotype picker lists the haplotypes a walk file's header names ([1a59ea6](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1a59ea65ed56677a0a69a923b65ef6e110549afb))
- DefaultHaplotypes names the set a walk-indexed track is cut for until the user picks others ([ed1e5a9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ed1e5a9a514efd9aee883ac903a3d503497f10cb))
- Test the haplotype header on chr22 as gfa-to-tabix 0.4.0 writes it ([4db5940](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4db594002f0c96c03dd5347dfe310e93fae7aa5a))
- WalksUri, the header's haplotypes, the default set and the byte budget ([aace097](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/aace09758a011b0184ef1f4b1557e3418e4d6422))

## [6.8.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.7.0...v6.8.0) (2026-10-08)

### Other Changes

- Quiet test console logging ([26c3f20](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/26c3f2041e1b4ab735b6f953ae767654185be47c))
- Read walk pieces beside the anchored node and link files, emitting W fragments trimmed to the window ([26dd881](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/26dd8817c734fe01f4a43f8a1e830692785dbb4f))
- Walk cut decodes only the haplotypes asked for, under a step budget, from chunk-start queries ([709e2f7](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/709e2f77d4f63cf05f65ad85da5317f06da83325))
- Walk cut parses node and link rows as they arrive and writes its own S and L lines ([aa20da2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/aa20da2f6e128df2efe9b779a0f01d0d2de5ab88))
- Walk cut sorts its nodes without a map lookup per comparison ([0203cd3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0203cd3626e42c6fe4046f65005a1f15924605a8))
- Tests for the walk cut: haplotype filter, continuation rows, run-on, step budget ([99286e2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/99286e2ed96c7c4a56c3f109905ed682d226809d))
- The haplotype menu and Settings field open on a walk-indexed rGFA track ([a7758c3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a7758c3330c2c1b949757d7631573b5cd0b3d2fd))
- Walk cut writes the reference's walk first, the rest by name ([c5f717b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c5f717bdecf2dd7dd72cd4f2429d5b62c86fe701))
- Test the Rust builder's first-base rows against the spike's whole-chunk rows ([a950b80](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a950b8012a00b99692cf9812d9c5d08f90aeed35))
- Walk-indexed cuts, what they read and what they cost ([da050a4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/da050a48d92f0c079138405a11cde942edd05ed2))
- Walk-indexed getFeatures reads from the chunk before the window ([624dbcc](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/624dbcce0917c1043b5cea36c0c7af802bc1bd0f))
- Take @jbrowse/bandage-core 8.0.2 ([6b81900](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/6b81900cedece7582742954bf76b0b62b8b337bc))

## [6.7.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.6.0...v6.7.0) (2026-10-08)

### Other Changes

- Walk strip toggle returns to the view's menu; Graph context hides on a GBZ track ([4c87d7a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4c87d7a88600558e126a0dcf4da0d0285015c134))
- The view's menu reaches what the track's does; a slow drag is no click ([845df4f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/845df4f2f3bcd61ddd59da29597664a1e1dad889))
- GBZ and rGFA config edge cases, and cuts that say why they failed ([18a80cb](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/18a80cb3c39dfffc89842eb2adf534b85c88df87))
- A pop no longer aborts the cut in flight; a stop mid-layout draws nothing stale ([26c082f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/26c082f0ab0dc345f2e7137a3c4346b3680fd6d5))
- Gestures take captured pointer events; the SVG stacks as the screen does ([c897b37](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c897b379f372669ab075e30c679a6803223e6521))
- One labelled select and one pick dialog; the node limit gets a setting ([95e8133](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/95e813331e276607a40efddecf8277bdafec3173))
- Add pangenome graph track takes a .gbz.db, with its index and reads ([d282dee](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d282dee453799055ba1543914b68712324644480))
- Reflow layouts.md after the picker rename ([1c78b4b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1c78b4b659a43f77c8f55284584866483a932489))
- The add-track workflow drops its GBZ option and names gfa-to-tabix ([92a50d1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/92a50d17064a5eda43124d57e5d5d15a061910d9))
- Restore the add-track workflow's GBZ option, keeping the gfa-to-tabix naming ([61112f8](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/61112f81e98b4787c7671c823929f9b33dce67a9))

## [6.6.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.5.0...v6.6.0) (2026-10-07)

### Other Changes

- The HPRC2 ancestry painting names its row field rows ([1694e56](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1694e569337c5de0d080e0fa0b646a4859ce9421))
- The PCLAI build script's comments name the rows field ([095bce4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/095bce4a6e2556e322a319c828d1c01a4ca82c1c))
- Read gfa-to-tabix's anchored layout in one query per file ([adaf1ce](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/adaf1ce238698ef4bbd6eeff19fb9416321e7786))
- Anchored cut keeps a backbone link that jumps the window ([f5827ec](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f5827ec0cf4345af04925f4f5a3026499686710b))

## [6.5.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.4.0...v6.5.0) (2026-10-07)

### Other Changes

- Bump deps ([841bb1f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/841bb1fcd07238c779c98f276e09c61406154a48))
- Stop a canvas drag from panning the browser sideways ([fb90aab](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/fb90aab75dee361410ebd83b0e2ed173da6cc55b))
- Offer the stress engine beside FMMM under Graph settings ([1482b14](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1482b146c7b1a2abf59dd3bd2ce751fd073ae0b8))
- Test that a track's engine choice reaches the layout request ([77fdc2e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/77fdc2eb530bd3185b32d650912fd41df19e33eb))
- LinearGraphDisplay's config schema is closed, as jbrowse-components ADR-214 now requires of every display ([b43dd8a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b43dd8a6712d47baa0903b60a076a8472b74736e))
- Revert the closed-schema one-liner: sessions from 4.0 and 5.0 carry overviewRowsChoice, overviewRowOrder and pane on LinearGraphDisplay, which a closed schema rejects as unknown keys (2 tests). Closing the schema needs those legacy keys handled first. ([4d07795](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4d077957bc4d51132068a3c63b01e12456919d5e))

## [6.4.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.3.1...v6.4.0) (2026-10-05)

### Other Changes

- Trust a restored view's first layout; forget the view when the graph is cleared ([96a00b3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/96a00b35f4b2f52844a4f7863d02ede057e951b9))
- Keep a view only across layouts that share the reference axis; clamp only a measured pane ([22d1b43](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/22d1b4399b9f32bcc17152fbf817077b43a9dd02))
- Draw the graph track in the linear view's Export SVG ([f7dbbf7](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f7dbbf7c1bdaee66928fe6c80546099a4d9c20a7))

## [6.3.1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.3.0...v6.3.1) (2026-10-05)

### Other Changes

- Group the track menu: toggles under Show..., layout options under Layout, Zoom and Export submenus ([26eb1d9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/26eb1d9f9be6cbca3fbdfdab28d64b2a8eebb1a8))
- Hover highlight is fainter and can be turned off ([a6d595b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a6d595b12543291dc668d4c8cc51612b9d695546))
- Narrow the track menu the way BandageJS narrowed its bar ([f3195ab](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f3195ab2fa92ddaa92a8ca0a1415b79e9d67bc30))
- Move Export SVG and Copy figure spec from the track menu to the graph genome view's menu ([1b044df](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1b044dfea2cca55e2c24a592a1ec5a63d98acd16))
- Take @jbrowse/bandage-core 8.0.1 ([4d6fd7d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4d6fd7d2a715f38167186583ffdf924bb9a6cb3e))
- Keep the drawing on screen across pans, zooms and new layouts ([271c0d8](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/271c0d8c8e3146c54e6f96358bc52271ac9a85ce))

## [6.3.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.2.0...v6.3.0) (2026-10-05)

### Other Changes

- Triage agent-docs into reference, ideas, ADRs and TODO ([f8ae6e7](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f8ae6e780caae2ce4140f47cc3dbb24abd9fab7e))
- Split TODO.md into one file per item under todo/ ([e092bdb](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e092bdb981f43fe762c68bad33cc1c0d0e704e36))
- Point the test README at ~/src/sequenceTubeMapModern ([13031bc](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/13031bccbd278c1d6bfb581ee810c91aee6e6ac1))
- Drop the direct @gmod/tubemap-core dependency ([279ca6a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/279ca6a40b6476aca09c452294d2dba74ccb5707))
- Name @jbrowse/tubemap-core in the docs, and note it lifts the worker blocker ([8faf3cb](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8faf3cb1e4a91388d09bc073a026af731b209129))
- Take @jbrowse/bandage-core 8.0.0 ([7668fa5](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7668fa5593edb12ded68fd27c1ba0b02ec5e059a))
- Format agent-docs with prettier ([c8f7137](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c8f71378d98b688cfc7e3e1c8cf17f7994c8cdf7))

## [6.2.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.1.4...v6.2.0) (2026-10-05)

### Other Changes

- A window's lane pairs come from one cut: lanePairs and the lanePairBatches capability ([1bfbd62](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1bfbd62b55adf867d68099f922aaad2b55e9bb21))
- Depend on @gmod/gbz-base 7.1.0 ([e65bad1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e65bad1d1f9eef4b6957fcac54a6b501179dca0d))
- A pair cut widens its context to take in a detour its lanes share ([0b3b215](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0b3b215f7fc3d7603b9aa8e47f7fa0ef2404d1bd))

## [6.1.4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.1.3...v6.1.4) (2026-10-05)

### Other Changes

- Read the layout's drawing facts from core ([0533dbc](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0533dbc162cbb21e27a75947bfb6861b4c9ea180))
- Depend on @jbrowse/bandage-core 7.4.0 ([be113bb](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/be113bb9b08830f0b45fc8f748c943b386d8d5b8))
- Read the walk-strip rules from core ([43d2776](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/43d2776c2ff7c9a4d3f52cb6874f19f22dc2d58a))
- Depend on @jbrowse/bandage-core 7.5.0 ([a50ce9e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a50ce9eb8606f3738dcfa72218467c7bb4011191))
- The facet picker reads core's list of fields ([2b5bdf3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/2b5bdf3c0afdc368c3e9ebbd38eb0ab85b37a734))
- Depend on @jbrowse/bandage-core 7.5.1 ([b21d227](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b21d2277145ae4a4563cd7d2395435eb244c282f))
- Group by… stacks walk rows into a section per samples TSV column value ([8f23d78](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8f23d782eed8b5fb5e8a4289e4f8e6d08b32bedc))
- Walk-row sections draw at their own place, not stacked on the first ([01dbcb9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/01dbcb9afef6da9d2ce89d6755d03df3dbc0ce37))

## [6.1.3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.1.2...v6.1.3) (2026-10-05)

### Other Changes

- One reading of the settings a figure is drawn from ([346ecf8](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/346ecf86c79c332fd7ad05164c66fe8945d40d9b))
- Depend on @jbrowse/bandage-core 7.3.0, and keep a popped bubble out of a spec ([1a22e33](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1a22e33bc984c7d985279cb84bd839f19a502ac9))
- Packed walk rows key genes as left out, as the walk strip does ([4d9bfb9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4d9bfb976b9ecacb442691f62607a28e40dcea37))
- Prettier formats walkRowGeneKey ([919d83b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/919d83b28009c00f80875705a8124b04f700e8b1))

## [6.1.2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.1.1...v6.1.2) (2026-10-04)

### Other Changes

- Walk rows pack into the pane, names and readouts on hover ([e5f71fc](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e5f71fc4cb47dde46cdf54a47519cc4c3985d790))
- Pick haplotypes and samples from menus ([909f477](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/909f4778eb381acba1d5627cdd798116529bfcc0))
- Walk rows draw a graph past the node cap, and outline the hovered row ([796a387](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/796a387c8123d4591a562e6e735a9440092e9607))
- Depend on @jbrowse/bandage-core 7.1.0 ([1b452d8](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1b452d8ef2e7fd18507de5830b4a00ff8e43271e))
- Samples menu labels are literal, so a doc can name them ([39955b9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/39955b9b1a37aa916ab415ea2b5a64e722f43d6d))
- Bump deps ([d57f085](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d57f085e263b48454ef3a5282c5e1d47a6d176c1))

## [6.1.1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.1.0...v6.1.1) (2026-10-04)

### Other Changes

- Draw deletions by bandage-core's deletionDrawing ([f787f30](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f787f304f23798052603b36416b50036111b9b3a))
- Depend on @jbrowse/bandage-core 7.0.0 ([424fb7c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/424fb7c4a1c2b1c57dd1c7ef6878de01ca01b9cb))
- A gene record named only by gene_id gets its chip again ([d809e53](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d809e53b5ba0bc8354cc85942f8b61a583e29f46))
- MinigraphBubbleAdapter's example reads the v2.1 bubbles file ([9d91c87](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9d91c8775e3141262e7ca2d25d8f62c7a51f7465))

## [6.1.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.0.3...v6.1.0) (2026-10-04)

### Other Changes

- Turning deletion edges off in a force layout lays it out without them ([409e502](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/409e502ff172e8fd31c7c7766a35f882830f4ebf))

## [6.0.3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.0.2...v6.0.3) (2026-10-04)

### Other Changes

- Lock @jbrowse/bandage-core 6.1.0 ([c6e4c0a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c6e4c0a88154979525bd911d94d7c6a8aab6c2b9))

## [6.0.2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.0.1...v6.0.2) (2026-10-04)

### Other Changes

- Install @jbrowse/bandage-core from npm ([aad9513](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/aad9513973e6136aff2171584676a91a4d8748ad))
- Format the files the core split touched ([e32afd0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e32afd08a2ad9b94a27ba0121b7850ff062d8386))
- Lock @jbrowse/bandage-core 6.0.2 ([2fbcc21](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/2fbcc21bc898c6b232d2898cab46ba6e21dcabc6))
- Allow the core's chunk hash in the engine chunk name ([2026b52](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/2026b52625f4fd953572bbec8bb6906e45b92c67))
- Lock @jbrowse/bandage-core 6.0.3, which holds a dragged node's link ends ([212f54a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/212f54a719b596c4ec1d052849fce8da5bab5326))
- Take getDpr from the core and lock bandage-core 6.0.4 ([3593d38](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/3593d386b9c2107717f27a14e88cd0ef29729210))

## [6.0.1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v5.2.0...v6.0.1) (2026-10-04)

## [5.2.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v6.0.0...v5.2.0) (2026-10-04)

## [6.0.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v5.1.0...v6.0.0) (2026-10-04)

### Other Changes

- The overview's rows can be clustered by divergence, as the variant display clusters samples ([7708211](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/77082118ed209abfc3bb35b69d5b93834d720ff8))
- The graph's gene chips name what the gene lane draws ([393ee0b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/393ee0bf73c2caf40135fbcf892084beaf77de6c))
- A gene's chip covers only nodes the gene lies on ([95e23dd](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/95e23dd7a99740db58bd3256806b436c5a91c32e))
- Exons outline the same way in every host, from one core element tree ([ef72f24](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ef72f24df95442ba8b7458c2a538ae4c627efa92))
- A lanes window past nodeLimit reads as a zoom-in notice ([682c4ad](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/682c4ad15c4e381c877ebaa7c13c35907a8f54de))
- Past the cut the graph track asks to zoom in; the haplotype overview is retired ([c71a5db](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c71a5db740086332c46efb478cdd2c17ce4bd8c6))

## [5.1.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v5.0.1...v5.1.0) (2026-10-04)

### Other Changes

- Links join the ends their strands name under the force layout ([c528024](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c528024ba316d8a807c24d2a9f19bb08fbe87230))
- Stranded self links, lane ends and figure reference names follow review ([ba555be](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ba555beeacea54706f64b4370633b64c22cc29d4))
- A gene read only over its intron has no exons there ([7d7e14f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7d7e14f835da2d3ddcf8fc95b3a33f54b626edf7))
- Arrowheads keep a plain link's size and wait for three heads of link ([ac489e5](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ac489e51388e85dfe6509019bb5d61545b895980))
- The Node length colour scheme's label takes sentence case ([0e8bd67](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0e8bd6790f4cc08fc582e8341e03eeb1a5e9bacd))
- README's rGFA force figures reshot: the cut's closing reads add the deletion edges and close the KIV-2 and DRB loops ([8047f2e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8047f2e92ba57f370985cb946cbc5afb7a27ee02))

## [5.0.1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v5.0.0...v5.0.1) (2026-10-04)

### Other Changes

- An rGFA cut reads its last round's links, so an allele reached from both ends draws as a loop ([b62b236](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b62b2364fccc8aa4574b5ba0c53125070add6b9c))
- A gbz-base lanes track reads each haplotype's PanSN name from its assembly's aliases ([7c56c31](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7c56c31c9c9ac098b48eff7f25ac83e789732fd4))
- Document assemblyNameToPanSN as the override of the PanSN aliases ([4d505b3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4d505b3ced1154457bd2a21cd12a8151d6d679b2))

## [5.0.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.8.0...v5.0.0) (2026-10-03)

### Other Changes

- A GBZ track past the cut draws the haplotype index's overview ([6258110](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/62581101e17c8aa60c60e4172eadac01e918264c))
- The HPRC preset names the format 3 index, which gbz-base 7 reads ([471aabc](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/471aabca231fafa268de2b9b70d840f25b27a99e))

## [4.8.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.7.0...v4.8.0) (2026-10-03)

### Other Changes

- The BandageJS job tests core-next when it exists, and why TypeScript is on two versions ([7041363](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7041363282c28c8b3c6f57806050ab5275557651))
- Figures.md documents walkRowSamples, strip genes on the reference row, and checkLayout ([6984fc1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/6984fc1487ce32b1fbb86b0b778bee362a15f0aa))
- IDEAS gains the tube map worker and reads on rGFA; README states the presigned url limit ([6ce9be0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/6ce9be061668c427266e65e4e086a2ef7ab63c3f))
- Walk strip follow-ups and tube map reads, from the retiring handoffs ([8f55109](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8f551090c6e7f9e02efbdc2fa6833e4bb20d2e4b))
- Say why the tabix GAF query asks for hi + 1 ([e333727](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e33372719e371d0ae14aa3a3d85320ab256736b5))
- Why walk rows keep charcoal off the path while unplaced nodes are grey ([f7eddcc](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f7eddcc26f8cd30b3643d5d118a6a310fab66927))
- Retire the handoff docs ([9d5d6b3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9d5d6b332dbd7ddf015ce05e49c1bba069d09137))
- A graph track's menu no longer offers the walk strip it can't show ([eb984f6](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/eb984f693b31fab8945e802165141b5ec05b7818))
- The tube map legend says how many of a sampled read set's reads it draws ([478aaed](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/478aaed0dc9920aca38a4fab312b54824744408f))
- Cancelling a load drops everything the graph derived, and node details count the samples ([55dd418](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/55dd41818ac9344a40668bc799b934fb2b4ad937))
- Past a dozen walks the Walk menu lists the lifted ones and offers Choose walks... ([1ed1f75](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1ed1f7537385bbff0b33e878dd19197d55f71bcc))
- The settings dialog builds its switches and dropdowns from two components ([031fda6](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/031fda6f49c82a94195ab5dceb591bbadfd13acc))
- The pane model is built in stages under pane/, one module each ([595df72](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/595df72367ccda2029307fa1d872e1177febf13e))

### Tests

- E2e from a worktree needs the primary checkout's host dir; where the cactus reads live ([7abc6c0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7abc6c040eebebd54d72d8531a33493f190f30e7))
- Test/README lists every e2e suite, and the flake note gives advice, not stale counts ([9767c30](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9767c30f31a30b1045283c1d44128a1a6d43565c))

## [4.7.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.6.0...v4.7.0) (2026-10-03)

### Other Changes

- Bandage-figure boxes the reference row's genes in the strip ([4009f02](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4009f02d0b674bbada9e7b52057ed5c135094eb4))
- Copy figure spec is off for layouts bandage-figure refuses, and says why ([f31a219](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f31a219c430bea2ce25d67ef80b3684567689bab))

## [4.6.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.5.0...v4.6.0) (2026-10-03)

### Other Changes

- The figure spec keeps the strip's sample filter, and bandage-figure applies it ([ab67f0c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ab67f0cdbf7863231c6d023546e588ebfd86580e))
- An SVG walk-rows key paints its on-path swatch as the reference ramp ([e2648b2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e2648b2eb90ce293d1bbc091a18befc41d48863f))

## [4.5.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.4.1...v4.5.0) (2026-10-03)

### Other Changes

- JBrowse 5.0.0-beta.11, latest deps, stripGeneGaps(frame, rowGenes, gaps) ([0f87136](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0f87136d4078e40b5a07f0059712b30f6d7143f5))

## [4.4.1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.4.0...v4.4.1) (2026-10-02)

### Other Changes

- Strip review fixes: a crowded strip always notes its genes, specs keep the cut ([7ab451c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7ab451cc22243c002b88b3c79b0d03a7214b0057))
- StripGeneGaps takes the row genes as an optional third argument ([102f214](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/102f214a437f94c94269997c2f9be62ff4a83229))

## [4.4.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.3.0...v4.4.0) (2026-10-02)

### Other Changes

- Walk-strip handoff: released in 4.3.0, ported to BandageJS ([3b82cf9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/3b82cf9068095624061d58261108a34c1aaf3a79))
- Walk strip boxes each row's genes; crowded rows leave them out ([195b555](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/195b555af0c4dd257ec0b932041dec691789d38d))
- Export SVG and bandage-figure draw the walk strip under the drawing ([d369feb](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d369feb4e88f4fc3b6a68a4535f91a35471a0c09))

## [4.3.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.2.0...v4.3.0) (2026-10-02)

### Other Changes

- Core for walk rows under a node layout: ticks for a node's visits, the node under a bar point, a strip that fits every row ([0c24bce](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0c24bceedcaf6a70bb880223eb3a8dcef4718e1d))
- Walk rows under a node layout, linked to the drawing ([8afeafe](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8afeafe2e162467ee497ed3535e1b94df252dc4d))
- Walk-strip e2e waits for the force layout before hovering a bar; the page fits the whole strip ([69c2522](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/69c2522508c39615363240c231b4ff0a7887abde))
- Prettier on the walk-strip handoff ([b4dca1e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b4dca1e15f920563c3939ccc5fead19d95435a61))
- Force layouts route each deletion edge through the simulation ([6d0aa5a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/6d0aa5a96622757bdff86834d63694c0af50c98c))

## [4.2.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.1.1...v4.2.0) (2026-10-02)

### Other Changes

- Segments count their samples as sampleCount; the node popup lists samples ([94b6f39](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/94b6f39711d43a5191f7108af770e3205e09d2ba))

## [4.1.1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.1.0...v4.1.1) (2026-10-02)

### Other Changes

- Walk-row colours say on or off the reference's path ([f8eb16a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f8eb16afc892d69d1603acd3ebf2fc2793a1c5f9))

## [4.1.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.30...v4.1.0) (2026-10-02)

### Other Changes

- The MICB tube map figure keeps Auto colour, so its tubes keep their path hues; figures reshot on 4.0.30 ([c7392db](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c7392db28cfa57f0e9c809a254a6e656b54baf01))
- The KIV-2 figure spec states its columns inside the facet, as 4.0.29 reads them; figure regenerated by 4.0.30 ([dbcfba6](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/dbcfba6349dbc736565d82fe7a149a5637e46712))
- Gbz-base 6.0.1: one options object per query, and gbz-base cuts the window by fragment ([eeabbe7](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/eeabbe73bb8b901752ca8530839f7a0e2ffc4e74))
- Walk rows: each row's contig axis, genes placed on bars, shared drawing helpers ([dc61e39](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/dc61e392a250ee092821b3cf0d7610d1d4fdc107))
- Walk rows draw each haplotype's own genes, read from its assembly's gene track ([5cc1fe1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/5cc1fe14d6d94fbbaf47659ee2744f86782e0c0a))
- Walk rows export to SVG, open a bar in a linear view, and say what purple means ([61ccbe9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/61ccbe98771ce2fc9f44db20efa5cf5f6083a68c))
- Walk rows are one element tree that each host renders ([28bbc6d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/28bbc6d541738983d94679b4acaa90ec55365db9))

## [4.0.30](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.29...v4.0.30) (2026-10-01)

### Other Changes

- A haplotype returned in pieces is one walk row, with the contig between the pieces as a gap run ([ac905af](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ac905afdc8557f9bf613ebe1cc27d79b865754e7))
- Gbz-base 5.0.0: the keep route walks stray rows, and the hosted HPRC index carries them ([03b8807](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/03b88074edbff1b5ea4bb2ba3fd6bbbd68cb3357))

## [4.0.29](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.28...v4.0.29) (2026-10-01)

### Other Changes

- README names the store's latest/ url on jbrowse.org, not unpkg ([718b33d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/718b33dbd3aed2e0fbee7ea178690a52efda98fd))
- A haplotype index that could not be checked says so instead of asking for one ([4000f64](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4000f6485ed2b5279c5c4e52f9b3a7b7906035c4))
- The facet is one object, as every JBrowse display writes it ([2f31ab9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/2f31ab9e99a5226684bc673413d899557fd50902))
- A walk bridging a reference gap draws once, and unnamed walks keep apart across the gap ([00fa84b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/00fa84b96efc6df6be1f1ed7b9f86704bfd20ccb))
- A lane pair answers without anchor rows, and whatever route gbz-base took ([47d9b66](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/47d9b66e3aa8f2387d83f711db88fd88644d9791))
- Pieces that meet across a gap join with their link, and a later piece's node limit counts from the window ([9cdf5c9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9cdf5c98942c14ab684696d759be061d23ef0d48))
- Pieces that meet join only across an edge the graph has, and the reference's stray pieces fold into its walks ([7ce547f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7ce547f30970befe7eae83a429847402191b7851))
- Pieces that meet stay apart where one of the haplotype's paths starts, linked or not ([6133b98](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/6133b9840d31a95584af7fddb23f292578dc1183))
- Walk rows lay out row 0 from the backbone over the window, sharing the tube map's overlap test ([ccfe3aa](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ccfe3aa0afa38dcd9659ddadbf983369c22c94eb))
- Drop an assertion eslint now reports as unnecessary ([fa9380b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/fa9380b06134a2187be807df2e1e2ba982c7e8d0))
- Format the walk-rows layout test ([84fa9de](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/84fa9de87a47945b134c151ef410fccdbac1a1d6))
- Failing tests: a haplotype in several pieces loses all but the first ([9665fb2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9665fb2367b4368cd0ce40ae628c6f99b795322b))
- A lifted walk holds every record of its name ([00885db](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/00885dbbece645838eae51bf43e19dcc7a9086bd))
- Walk rows measure against every record of the reference and keep every piece ([40215cc](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/40215cc894efb611214ede0d0d3f663b2066cc06))
- Comments and GBZ.md describe the keep route, not the anchored one ([4e93611](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4e93611ea2c7762e6d5c3cc6c26991947ecf56c4))
- FigureSpec reads a shorthand gene track's index; the view menu no longer throws on the HPRC portal ([37c546d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/37c546d6f369db7a37da4de8eced5ab60c4790e1))
- Index fixtures carry stray rows, so keep queries in the tests take the keep route ([e248627](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e2486272b212c73c898318c3c0e18c71e2e3868f))

## [4.0.28](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.27...v4.0.28) (2026-09-30)

### Other Changes

- A hovered lane row lifts nothing over walk rows; the lift's fade is one colour ([d615114](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d6151142ad8dd1a9ae933f9c330730533000ee6c))
- The row hover figure finds its cell along one row, and shows the lift's fade ([f127b7b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f127b7b72788e9ad213fffc3c4938342de04df11))
- The row hover's docs leave walk rows out, which draw no nodes to lift over ([b7ed82b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b7ed82b67033aa9a1b20dc654f4c850de439b30a))
- A gbz-base cut's defaults are stated once, for the track and for a standalone cut ([cb6b6d6](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/cb6b6d677732490a63e22602e9ddd6e627c853f1))
- Pnpm version refuses unless CI passed on the commit it releases ([da5a874](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/da5a8740c176b39d6a157435061ecb1b07de688d))
- One isRecord for the modules that read host state structurally ([64a6b84](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/64a6b844072c7794edb757a96c2d2a68fa3cffa9))
- Highlight in <assembly> writes the session's highlight, which hosts now draw ([12a538c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/12a538c33eed9716f57f23e64188269d389fc0c8))
- A graph track in a synteny panel bands its hover in that panel ([0bdb1cc](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0bdb1cc4b16efa8c09164e27ed092fc5654a97ee))
- A file picked in the browser asks for a URL where Add track needs its siblings ([977ee67](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/977ee67939e0c71f177d642d63e0971bc39ee2c9))
- A lane row named like an accession finds its walks as a bare sample ([3dd95ba](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/3dd95baece6255cb38968c4f7ebab15eaa49cb08))
- A synteny track naming its assemblies by alias is offered and fills its panels ([70ce360](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/70ce360670917f40331d30be33c391a0dbb1e433))
- A graph track tells the linear view when its x is not genomic, so highlight bands skip it ([61bf916](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/61bf916a26db02db7eaeac170233ab724cbb9c9e))
- Side by side grows a track too short for its panels ([97be388](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/97be388e827cd01fd4096d1af19da83f0a3b8bca))
- A superseded read no longer fails the reads sharing an unindexed GAF's download ([c1c1b13](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c1c1b13c79fdeca7fa6e3ee8434a24eac3c8a9a3))
- A graph cut across a reference gap draws every fragment in the window ([7ef3aea](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7ef3aea3b1ac3ea299bd95a0f4a8657c5ad49754))
- Segments at one position keep one order in an rGFA cut ([d208d9b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d208d9b78fae360b9c16628f18ed02c9b9abf6bd))
- The GAF reads index opens through openTabixSlot like the other tabix slots ([077bd7a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/077bd7ad0cbe07c6a104aaaacee76de2f5bc6b72))

## [4.0.27](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.26...v4.0.27) (2026-09-30)

### Other Changes

- Hovering a callset cell lifts that haplotype's walk in the graph ([b2fa5ff](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b2fa5ffaae58153bb9a0567cd61bc44c2ebf0bc6))
- A row hover takes the graph's hover from the node at its bp; a figure shows it ([7f6aa7f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7f6aa7f12517bea9fb419fb843d79dc262d6bbb2))
- Genes bind to a contig by chr6 or 6, or by the name a spec states for it ([0df9ce9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0df9ce9cad09c7ee13fce00d520c2aa746f69c4a))
- One drawsNodes answers what four features each asked the layout ([0a58a3a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0a58a3a386bf4c3182495fc3dbf6991b49e3c5c0))
- One source per fact across today's changes ([68fa702](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/68fa702c080737e67dd534abd4c9acd5d9469f6a))
- The e2e suites pass again: a right-click aimed on screen, a tooltip read as drawn ([beae79b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/beae79be9340147d40a2e55680a130d119d3ba84))

## [4.0.26](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.25...v4.0.26) (2026-09-30)

### Other Changes

- A GSTM1 figure of three routes: through GRCh38's copy, past it, round an unmerged one ([e111a1f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e111a1fe52a087ccfff37023f64bab27c9ebbeda))
- The MICB and GSTM1 figures read the graph against HPRC's alignment rows ([39107bf](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/39107bf5c436c1486d2fa973fc85aa1b29bd1897))
- A tube map's boxes can take the node colour scheme, its tubes going grey beside them ([72de52e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/72de52e223422aacdc1e0f9795223bb5b8fe00a1))
- The ramp key's ends read in whole bp ([c6c5eb8](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c6c5eb843206eae214c57978d622793de66b42c2))
- The settings dialog says when its colour scheme has no effect ([a519f8b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a519f8b7acbd58e3c873cb92485205247eb55fb5))
- Hovering a node with walks lifted no longer refits the view and drops the hover ([395eeb0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/395eeb0562ff4503fc845ba4070d964b6133ae3d))
- Export SVG draws what the pane shows, and a copied spec names the lanes it cut ([37a777a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/37a777aa60d2bbe8386a48c0ccc9f44eddd80d77))
- Bandage-figure says what went wrong, and reads specs as the plugin does ([8b85e30](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8b85e30e4874fa08426b2088470ef85777aba986))
- A popped bubble's walks start where their first kept step does ([8a535d2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8a535d2d6a5c1cc3196f9ab995498ab81629f715))
- Side by side stays off walk rows, refits on new columns, and keys say what is drawn ([7dbd10f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7dbd10fd82a3bc83b6b2ce435a0ae710c0400871))

## [4.0.25](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.24...v4.0.25) (2026-09-28)

### Other Changes

- The strip staggers only segments wide enough to read one by one ([02d63ee](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/02d63ee8cbbc7f7681a3804f993976a3098b57b2))
- SVG figures write a sub-pixel subpath as a dot, one per quarter pixel ([7748462](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/77484620cecf8d9ddcd8b705f7d6860b5a3c9b3c))
- The figure CLI's example is KIV-2, where each walk takes its own loops ([7c6c37b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7c6c37ba517a0f6d86269ce34f17e4d01fc9e8f2))
- Figures draw genes and name their version; Copy figure spec; hover says where a node sits on each walk ([d22b392](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d22b3927a5e43c7eacfa92652374a91ef4915b0d))
- Handoff names the KIV-2 figure spec ([d1cbcc0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d1cbcc0dae010042f4a3d262528d48064ffbf51d))
- Gbz-base 4.1.0: a walk's alignment joins across a detour out of the cut ([86c81cd](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/86c81cd716279d79aae02f43ab710c7857e51b1f))

## [4.0.24](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.23...v4.0.24) (2026-09-28)

### Other Changes

- Exons outline in the gene track's goldenrod, and the legend gets room of its own ([18180a3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/18180a38e7b57ccd2f189f5b99c006d4fc3a2943))
- Figures reshot: goldenrod exons, the legend clear of the drawing, titled tube maps ([c2efcb4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c2efcb4648c2091a063c446ac919ad43d15009ff))
- The strip's key names its pale shade, and blocks snap to whole pixels ([0f0f4cd](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0f0f4cdc8f9387b7c9da91676f760b0d0d614258))
- Figures as SVG from a spec, and facets by sample ([0d8f6ba](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0d8f6ba8058d399df5e3f6aa0fb6e5d70f729ddb))
- Side by side by sample, Export SVG, and figures made again from a spec ([ea8163e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ea8163e34698ab18ba6357443572f9e301d3cee6))
- The 1q21.1 figure reshot by sample on the current drawing ([593af3f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/593af3fd87e1cb87c23c96745e96480aa7924067))
- Core 0.1.20: the figure CLI and facets by sample reach npm ([53c62e0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/53c62e04b1d07524db00c489e11f059d995bc777))
- The strip takes each lifted walk's lane, a row per walk, and its edge marks read ([60b3bdd](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/60b3bdd08f535820b73f5d19f3b5707295744e3f))
- One release, one version: the core takes the plugin's version ([cf50bb3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/cf50bb36546f028dc7b7155b02729732bddf5f67))
- A gene label too wide for its spot falls back to its short form ([b6911d3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b6911d3690dee95fa0f87bb3a95bf6f7e4f2a441))
- The strip reads as a feature track over the gridlines; walk rows draw the reference as a bar ([624d1d5](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/624d1d5a087db575d1c0008546dd68c793d8c9ca))
- Every figure is a linear view, and each says what it shows ([4b02fb3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4b02fb33df5f62fc2dd016049cc341057f6a1bac))
- A gene label placed in its short form draws that form ([237773e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/237773e67cdc78faacefd3c820dce27b05a93d6a))
- The GSTM1 figure shows HG00133 against GRCh38 in a synteny view under the graph ([affbea7](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/affbea77e9e06153b5fd40f5cf6cbb7b1f9f6e31))

## [4.0.23](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.22...v4.0.23) (2026-09-28)

### Other Changes

- Legends share one box and row style ([c323db9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c323db9df99138a0b2afb170f59a8ed87acf923c))
- Facet panels pan, zoom and hover together, and tile as facet_wrap does ([bdb60bd](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/bdb60bde1f39b4f8b238d536c5bae038bec15c68))
- Zoom buttons centre on a facet panel, not the whole faceted pane ([f235ebd](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f235ebdb39a256b7b10e117a3f3db67b04ac1c12))
- A walk's key is a short gradient with its stretch written under it ([f0787c0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f0787c0c02e5716f22e142672ffdf6c285cddae9))
- Core 0.1.18: the facet grid and a walk's key in words move into the core ([87943b1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/87943b1782983ac93a4b8ec54f3c74d442de298f))

## [4.0.22](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.21...v4.0.22) (2026-09-28)

### Other Changes

- A lane's hue names its walk; a walk running against the reference dashes ([bbfe671](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/bbfe671cf463ba416df0ca5ecdabcf0d8c7b07bd))
- Lanes shade along their walks again: the reference in grey, each haplotype in its own hue ([b255970](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b25597070f372f0269147b84069d2a1be3643f8c))
- Lanes shade across two hues, and each walk's legend row is its own scale ([3be5874](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/3be587489483cfea12a0982153aea0e6605c8952))
- Walks side by side: a facet per walk; lanes flat when lifted together ([e356204](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e35620464e30bb73a393af9e57b6a269e5f15afc))

## [4.0.21](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.20...v4.0.21) (2026-09-28)

### Other Changes

- Walk rows cut every snarl a walk takes past the window, so each walk comes back whole ([ed72bc3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ed72bc33e09de3218f6d3648c8d4c15f378d2ffa))
- The HPRC demo has its curated VNTR track, so KIV-2 reads as a repeat array ([c3ad203](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c3ad2034df040f2d89a0bc7c585799605f1b82ab))

## [4.0.20](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.19...v4.0.20) (2026-09-28)

### Other Changes

- GBZ figures reshot on plugin 4.0.19 and gbz-base 4.0.0 ([e389d9b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e389d9b0e20ed0414b42d3f9788bfdc62893bdc7))
- Lift several walks at once, each lane coloured by an encoding ([f9e7b57](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f9e7b576418ad92758d226a15673d6c33d153291))

## [4.0.19](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.18...v4.0.19) (2026-09-28)

### Other Changes

- A tube map draws its window: the cut's context is for walk rows ([6efb851](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/6efb8514476e5eee01063d0e025a39fd4f6a8c73))
- Walk rows stop colouring copies by unit; jbrowse-plugin-tandem-repeat does that ([0cd2b86](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0cd2b864e3b85d0d884ca9a825c0f831fc5e0541))

## [4.0.18](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.17...v4.0.18) (2026-09-28)

### Other Changes

- Haplotype matrix: a row per walk, a column per site, cells by route ([7dad225](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7dad2259cc42d8779af679782572e0b14ae70468))
- Revert the haplotype matrix ([4511eff](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4511effad340ee644665619a1ea7c9c20095d4e0))
- Gbz-base 4.0.0: a kept cut spans window plus context, so walk rows sees a truncated walk ([61b7aa9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/61b7aa9aa0081141066cbe9f44f41a6004ad1e89))

## [4.0.17](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.16...v4.0.17) (2026-09-28)

### Other Changes

- Remove the variant map; a saved option this build lacks opens on the default ([0126586](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/012658604b63e725cd7e48d9bbfcb3ae9b093632))

## [4.0.16](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.15...v4.0.16) (2026-09-28)

### Other Changes

- Walk rows drop a piece of a walk that meets no reference node when another piece does ([9d1bab0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9d1bab0f6bed8c00264dd9c40f8e28aceaae9e27))

## [4.0.15](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.14...v4.0.15) (2026-09-27)

### Other Changes

- A bubble label or glyph unmounting under the pointer no longer runs a hover action on the closed view ([a7c6590](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a7c6590ef9ec23e62784d94836b6a3fad11441b0))

## [4.0.14](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.13...v4.0.14) (2026-09-27)

### Other Changes

- Typos skips the generated CHANGELOG, whose commit hashes read as typos ([d192bf4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d192bf42aadea21f4d1e5123ba0518d86eb60245))
- The own-axis ruler brackets every box alike, and the legend states the log widths ([f546da3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f546da3d1efe800a95cd247e609b74cb2d7d0082))
- The reference-axis ruler keeps its round positions; figures reshot on the bracket ruler ([9cdf390](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9cdf390c957d89a75792f28f94e86e2049ffcecf))
- A force or ordered graph track draws its reference segments at their bp, in their nodes' colours ([4852d56](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4852d567283b735224ee6dd2d562da375fe14f99))
- The reference strip fades off a lifted walk, has a menu toggle, and a hover figure ([50332e0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/50332e01d0ef1bfdf4412d3be762fa8b7212ae6b))
- A bubble's name lights its span on the strip and the linear view; GSTM1 walk figure ([691ff3c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/691ff3c6248a15e53038da48de528af8fcde3961))
- Bubble halos are off by default and named in the legend; the strip marks overhang and the fade ([a665f58](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a665f58cc390995ce71b16353b788cf25f98901c))
- The tube map legend names reads, their edits and generic paths; tubes go grey beside reads ([84aeec0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/84aeec089050b6cab3abc7b6739cc039689e505f))

## [4.0.13](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.12...v4.0.13) (2026-09-27)

### Other Changes

- The core exports genePins and its GeneModel and GenePin types ([5046d68](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/5046d6845acb9c6198e252be8b014fe9c965faa3))
- @jbrowse/bandage-core 0.1.5 ([b9c3cf4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b9c3cf43de40c4ba0bfe677ec293d9d6d9dbf8c0))
- Walk rows follow the reference-position ramp ([fd92018](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/fd920183e4e522a2c26f4d755389ba005b839d27))
- Tube maps draw the session's genes above the tubes and a reference ruler under them ([c2028eb](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c2028eb1296caa5b65712f1fa2d993a5e77f9c2f))
- README splits figures into track and view; MICB tube map figures; every figure reshot ([873e493](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/873e4934cc4c77c7693a82f51669853d3e99acc4))
- Walk_rows_kiv2 reshot on the reference-position ramp ([e981e20](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e981e2007b40d8a9589940511c3f8f722dbb7311))
- Walk rows merge runs that cross the reference backwards ([562baed](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/562baed8fca416447b2907732c2cb9136a7200cb))
- Handoff for decoding the charcoal in walk rows ([448f5b5](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/448f5b55360b8a31388759e3e1c78e888e673737))
- A long tube map cut opens at 5 px tubes rather than fitted whole ([885c6f1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/885c6f1b2fa06a8b6cf90be8b4435e92b50d6414))
- The fit starts row layouts past their row labels ([f166f84](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f166f840caf4dcafcf0730546d1fbd2d83a29dff))
- The own-axis ruler zigzags over a box its log width squeezes ([e3a30ec](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e3a30eca63a6719cf5f085008446c9c741d593a0))
- Tube_map and tube_map_micb reshot with the squeezed-box ruler ([cc7405f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/cc7405fc5e3e2867c675cda0ddebc3b2a810d13c))
- TubeMapNodeAt declares that it returns a node name ([ae16788](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ae16788dfd1ec719be6f5996480db97dbcfad192))
- A tube map track on its own axis ties each reference node to its bp ([0c27a49](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0c27a497feba8a6f5653aa487da45a1b9d66d276))
- A graph track's Launch menu opens the window on screen in a graph genome view ([439a59e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/439a59e5f5e92c9319db8aa2e9a4fc12e0dc9a61))
- The core binds a backbone to an assembly, and genes match it exactly ([0b32dd1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0b32dd15e376f5ce6a98033b4689b689282b97cd))
- Genes draw only on a backbone of the assembly they were read for ([f2f18bf](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f2f18bfdd87950af5687fd39320f5d3a46808d62))
- Document which backbone takes a gene track's genes ([cdee733](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/cdee7338ad7f6e39cd8f5296368d45d33c2499b3))
- @jbrowse/bandage-core 0.1.6 ([d45302c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d45302c035c39d575032f17f1ecc67d57cff0524))
- A bare-named backbone takes its track's assembly's genes ([4dfc5d7](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4dfc5d7b41b2ba34d04a5ee93a352e7306272822))
- Walk rows paint each copy by the unit a VCF 4.5 <CNV:TR> record states ([9b124a4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9b124a4567f4788415f0543b52227fe9c90e9911))
- Walk_rows_kiv2 reshot on the KIV-2 copies track; the charcoal handoff closes ([8d74888](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8d7488848ea871b3d1973d6dd2aa031a28ba5c0a))
- Charcoal handoff: no scratchpad pointer, the ramp claim restated ([3be3967](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/3be3967edcd31fe576ac3c4e526bd9c6794b5855))
- A tube map's fit leaves a row for each overlapping gene, and refits when they land ([07d6e6c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/07d6e6ca00f397f858184f43a2188a67e7bcd27d))
- The e2e suites run on the latest JBrowse beta by default ([4e4e500](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4e4e5003d6481d3469addb427d4f5b6a53cfda9c))
- Document GAF reads end to end, and the GAF genes plan ([fb1900e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/fb1900e2d995806068fee6508869cb3fb4b4fdca))
- The core coarsens a tube map's graph, folding variants under sigma into the reference ([ed9386a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ed9386aea52da2360956ca9412e3c4d466c362cc))
- Fold variants: a tube map folds variants under a size into the reference, as ticks on the tubes ([b8b4590](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b8b45909f36f9dce55c43e073420865e7fbe1ad5))
- Vamos states KIV-2 once patched and fed one alignment per contig ([4b20630](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4b206308711e87743fc1dafd09691700209914a0))
- Walk rows fit their own bars in a graph track ([45f66d6](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/45f66d6ad780987d53e44280f17c566831ec84d4))
- The tube map legend names the ruler's zigzag and the fold's ticks ([27edc92](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/27edc92f0a57a700b32fb42bf5539ee98587b465))
- Indexed GAF reads work: @gmod/tabix 3.9.0 reads tabix -p gaf indexes ([22d660a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/22d660a1f172d9efa20f6a665b3b6711d7c16d22))
- The core names a backbone's sample only where it can, and genes match exactly ([9821c91](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9821c9184a248270dfe123511eaf174c75d065a3))
- The walk a graph track loads with takes its genes, whatever its name ([59ebb35](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/59ebb354e310f98334c021acd047312457f7f62d))
- Document which walk takes a gene track's genes, and genePins' exact match ([9ae22cd](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9ae22cd4f88315cf731768b60871a03dd535b952))
- @jbrowse/bandage-core 0.1.7 ([24a5953](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/24a59536721eb86a3ea67be9ad0d9bdb2a547d4f))
- Typos accepts thr, for E. coli's thr operon genes in the reference tests ([7e5ab8e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7e5ab8e620e8751e0adf01309a6de1ec7f2900ea))
- Charcoal handoff: vamos reads a clipped alignment as the whole allele ([b254bee](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b254bee7b5971285e513a7ea0e5765548af207c3))

## [4.0.12](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.11...v4.0.12) (2026-09-27)

### Other Changes

- Publish skips a version npm already has, so a failed release run can re-run ([728f799](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/728f7997500302607c26eb556fee0448f69aa1e4))
- Git-cliff reads only v* tags as releases ([4df7ba1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4df7ba16b78f3c31ffca4081ece4e59ea7a7c4aa))
- Gbz-base ^3.0.0, which reads the haplotype index only from a companion ([4a98ecc](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4a98eccf6598ba090973f8aec1c703d5e59d4fa7))
- Bandage-core publishes from publish-core.yml, on the plugin's v* tag ([a4087a1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a4087a1d78f91d9dc76764fdc53563160e9c02c4))
- A gene's name drops a row rather than vanish under a bubble's ([4c54b7f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4c54b7fa1e880a2494896f3c21238b5f20eede6f))
- Figures reshot on the graph track, with walk rows and GAF reads added ([7b5975c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7b5975c4180b08fa9f622e39c3839f3c3b477391))

## [4.0.11](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.10...v4.0.11) (2026-09-27)

### Other Changes

- GAM is vg's alignment format ([d6d9c60](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d6d9c60b9042dd956011cdd1cf2d4eebd7e1195e))
- GeneModel lives with the gene pins that draw it ([2d215cb](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/2d215cbd00b6ee1ad6a67f3c94d09a3d9ef9392f))
- The core moves into packages/core as @jbrowse/bandage-core ([a2901cf](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a2901cf3f77089a375a410a4b73294f591f0c034))
- @jbrowse/bandage-core 0.1.1 ([2116962](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/21169625bbf722b0e4303a7a0271b3886e53fe44))
- Bandage-core publishes: working-directory for pnpm 10, .js specifiers in its declarations ([f828533](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f828533a716ce3a0695ddc4f78173a5e17e70058))
- @jbrowse/bandage-core 0.1.2 ([8d5c5f0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8d5c5f0600cadb8b81e1847476e021e0c95276a5))
- Gbz-base adapter: the haplotype index comes from a companion file ([d4f15fc](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d4f15fc9d929517b90207c93470e2db00c8f8f20))
- Gbz-base adapter opens graph.haplotype-index.db beside graph.gbz.db ([60ce76f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/60ce76fcf123d754994052a42a91a5f13e3be3aa))
- Bandage-core publishes with the plugin, from publish.yml ([9d65fcc](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9d65fcc946a1188b25cadad764bf9ad1ba66ac67))

## [4.0.10](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.9...v4.0.10) (2026-09-27)

### Other Changes

- The tube map draws GAF reads aligned to the graph ([a4c8946](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a4c8946dddd24cd56bcb9cb93d6b491da975c7f6))
- A GBZ graph track reads its GAF alignments into the tube map ([2847939](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/28479395efc4f005b53553de064c7442ec586610))
- The tube map paints its reads' mismatches ([7f51140](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7f51140ee8717ce7467179ec92e799cee7f7ab26))
- GAF reads in the tube map ([0dee69b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0dee69bd2691d27f0e438fe3860560fae5aafa14))
- A GBZ track's GAF reads in a tube map track, on a port of its own ([a19da14](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a19da142e8af199875e4101b06b475162e4c5bfb))
- The GraphTrack config migration, what is done and the deploy order ([c23e335](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c23e3353848dab7d2c9980fc8660b5f5f48dbae7))
- Tube map reads, and what the GAF index still waits on ([01a7a4a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/01a7a4adb8c753287a39f718d1dbd5c0d33ed18b))
- 4.0.9 reads both track shapes, so the configs can move in any order ([a4d6655](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a4d66558b9c5f9c61305387963c27cb0abc3c1ab))
- GraphTrack, Add track for rGFA and gbz-base, and paint readiness ([6cd95c2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/6cd95c22af68142210ca15aa4c169e4837e2df92))
- Fold layout-experiments.md into ADR-042 ([85fe286](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/85fe286e53d0c71b6739c927bb118c72c280e5e5))
- Fix the ordered width formula, tighten prose ([6f45534](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/6f45534193bc7e90c8a63e653417131be67fce0b))
- Pin the tube map exports BandageJS imports; drop clampZoom, which it no longer does ([490e79c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/490e79cf663f1f5325ecda22ca8607d79075a1bf))
- Drop misc.md: the core-published export pin landed in 490e79c ([d72a62a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d72a62a151910550dd0ea9f9f4f7385e0e7347e7))
- Prune agent-docs of shipped handoffs; drop unused images ([5a19563](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/5a195632e57705e1238ad918fdd453e492812288))
- Fold the three GBZ docs into agent-docs/GBZ.md; trim the reads handoff ([eb5490f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/eb5490fddde7ccb6498f2723b080b70240a80655))
- GraphTrack configs landed on jbrowse-components main; the demo deploy waits on a go-ahead ([b017dcd](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b017dcdf2439c272cf55f162c5e8f556ce2a2f3b))
- The GraphTrack demo configs are deployed; figures remain ([b79f470](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b79f470747111792f1fc2fb871130eecc0e6ac82))
- Add track recognises a graph file whose url carries a query string ([e2bc30e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e2bc30e09197a8b33087adc0bad635a91112f999))
- Paint readiness keys on one stamp: the build record on the canvas ([2b70d3f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/2b70d3f58e957be04b4c5c2aba585084be2d8f2b))
- Force layout e2e waits for app-ready, not the stats line ([d444399](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d444399c06883d973717921d699f432a5e37e360))
- Query-string urls, one paint stamp, and the served launch check ([addf58d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/addf58d827b84e1d9f86a0739b159a8b8dbeddf5))
- Arrowheads sized by their edge and stopped at the node outline ([4becf67](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/4becf67a1b4581890e03323fa92aaff38c09294f))
- Self-loops sized in screen px from their node ([5b8c9f6](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/5b8c9f64e411bcef69238c381c1a7d471bbed6e6))
- Arrowheads lie along the curve they end, not its end tangent ([1c03d02](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1c03d022adaa434514612134101dd88440d49087))
- Hairpin links draw as a teardrop off the end they name ([31b759d](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/31b759d3148f43c8afb86a31750ffd0b412f8b1b))
- A joint's arrowhead needs room on the node it leaves ([6f8fa25](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/6f8fa2590e16ec2e5e73a7036bea81a064b672e1))
- The force layout attaches a link at the ends its strands name ([ec10976](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ec109762f5047f8a2a5e22f90907723eeadcf193))
- Arrowhead halo and pointed node ends, and what blocks them ([baa69ca](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/baa69ca2222c725993b670566f4040c49363077e))
- A gbz-base GraphTrack opens in synteny, dotplot and circular views ([482cf17](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/482cf1751446d05a9f65493ba27c1cbdca19c574))

## [4.0.9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.8...v4.0.9) (2026-09-27)

### Other Changes

- Mismatch marks for tube map reads, in tube coordinates ([b5b7b08](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b5b7b08413ff7b31511ebb263400a10961e6b817))
- The graph display registers for FeatureTrack and SyntenyTrack again, beside GraphTrack ([68e9c80](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/68e9c80e0a288200317a1065a8dfab001895fc86))

## [4.0.8](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.7...v4.0.8) (2026-09-27)

### Other Changes

- The gbz-base window cut is a core function the adapter and BandageJS share ([e3e05bc](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e3e05bc2f68bd56c2b7e7b7029a1926d854a2653))
- Tube map layouts: sequenceTubeMap's drawing, on its own axis or the reference's ([14ff594](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/14ff59426742269070e394c75b04e75dfe43fb47))
- Trim the README to bullets, and the tube map docs with it ([1c675d4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1c675d482f8c2eb1c45acd10a3b59894f05ef8cb))
- Vendor @gmod/tubemap-core until it is on npm, and let the core entry draw tube maps ([a224ef2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a224ef2b908111a9c3ac283b8ca40242380c8a4f))
- One track type for rGFA and gbz-base, both openable through Add track ([036f617](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/036f617005f338bc160c9e0f821af66d1b90a13f))
- Restore e3e05bc..a224ef2, which the GraphTrack commit reverted ([511d5b6](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/511d5b68743b8f213698bb6c63b6b20636b45632))
- Graph readiness no longer shadows core's painted, and a tube map reads ready ([968ac66](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/968ac6691283a58917781ec8c86482ed89dc4329))
- Take @gmod/tubemap-core 0.1.0 from npm and drop the vendored build ([13091af](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/13091af1fb3379de747f206ffde20d02c8350475))
- The tube map's transform and box hit test are core functions ([89f13d8](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/89f13d8be8087c2afd7ac105ce413e907041afe4))
- The graph display lives on GraphTrack alone ([82b2ead](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/82b2ead0e4579e20d922652960b2ac0d6ef31d89))
- Viewport and zoom arithmetic are core functions, and core.test pins what BandageJS imports ([131b728](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/131b728cb44f77b7c528e5ff9ddbc7f2d23f990a))
- Depend on @testing-library/dom directly, so import-x resolves screen ([a60791e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a60791ebc2a3e16dc94a540d07b27e1c1ae3b459))
- A 4.0 pane entry is not reported as an unknown key, and the legend measures nothing once its track is closed ([f00ebc9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f00ebc9f279619e660ffefdeafb7c9eb045b9dc4))
- Drop an unused binding the lint gate rejects ([54dad76](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/54dad76a4e27dc160e1ec494e1938db8961fc07d))

## [4.0.7](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.6...v4.0.7) (2026-09-27)

### Other Changes

- Every label over the graph places from one occupancy, above all the ink ([d1ed651](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d1ed6513216a95129e6014b604a40e2e672aa762))
- The legend reserves the box it measures, the variant map's names share the pass, and a scrolled row layout keeps its bubble names ([c68612f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c68612f729d41fb2fb8f7a8092786d0ece3ab410))
- Trim README to core ideas and two screenshots; move layouts, config and development to docs/ ([3be69c8](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/3be69c8acfbd78d34f816b601312b80eed45347f))
- One title per developing doc ([f58c673](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f58c6733fe62f2977338cbdad782d20669144a2d))
- Tighten README and docs; fold configuration into the README's usage ([9f64a28](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9f64a28b0fd48442df7fe8ec28f16c3ebde9a5f2))
- The graph pane is a mixin, the standalone view composes it, and a dead launch path goes ([6d16c3a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/6d16c3a7e64f51eba127df19e13fcfcd995b4613))
- The graph display composes the pane instead of nesting it ([d1e133c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d1e133c9b7eef8bd191f007832df96969d4def33))
- The graph track owns its cut and reports its phase through core's chrome ([154c11f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/154c11f4147cc489941a33bf47234d5a5df90858))
- The graph track refactor's state and next steps ([bc20245](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/bc202452212c8ea6f453969afed28c00506ad909))
- Review fixes to the graph track, and the e2e suite drives the track ([05776b4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/05776b4fa5773cfcc28ad81841def0aea692cd52))
- The graph track design as composed, and what the refactor leaves ([19b27a1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/19b27a1e3b76fece74d713121a089099e41ecd04))
- A bubble is a repeat array only where the repeat track has one ([f5fb3b4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f5fb3b4b98de728af0f4597b26d3c6d27594e367))
- What the repeat classifier asks of the hosted HPRC demo ([b55204a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b55204a613609253313bcfbe9818ed5e34fbb09c))
- Graph files open through Add track, as the graph display by default ([7a3081a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7a3081a3dcf2ee47639390f03d76f5b40953fde1))
- Lint ignores .claude, whose worktrees failed a release's preversion lint ([24d1cb7](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/24d1cb77ff740b7d508537ed6fa0df963e2df2f2))
- The graph's load, layout and fit are a pure pipeline, and src/core.ts is the viewer without JBrowse ([eabd71c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/eabd71cfd6db7501c723279a9a99fad1246aabd5))
- The drawing's bounds, the hit test's ink and the resolved colour scheme are core functions ([e464e7b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e464e7b38bd639919583a7d728be522588a0d006))

## [4.0.6](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.5...v4.0.6) (2026-09-26)

### Other Changes

- Walk rows are cut to the window alone: the margin is the layout's, not the axis's ([65b15db](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/65b15dbf02f1a9ba444e0efd814a1b857692110d))

## [4.0.5](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.4...v4.0.5) (2026-09-26)

### Other Changes

- A cut never exceeds its cap, a held cut tolerates a base of rounding, and a linear view bands the hover of the graph pane in its own tracks ([05c105b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/05c105b834fd22dad04d5960b5d0aa3f855712a8))

## [4.0.4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.3...v4.0.4) (2026-09-26)

### Other Changes

- A layout that draws its own picture is cut to the window alone, the display says when it is loading, and the add-track form writes the graph display ([31df954](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/31df954f7d9bb65c8e475623e3bc8ae752baf5b1))

## [4.0.3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.2...v4.0.3) (2026-09-26)

### Other Changes

- A GBZ track cuts for the lanes it names, the track menu carries the Repeat picker, and only force and ordered draw in their own coordinates ([c3962bf](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/c3962bfb2c31f22c212ad6d293c28a889b55aa6f))

## [4.0.2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.1...v4.0.2) (2026-09-26)

### Other Changes

- A launch keeps the pane props it states and takes the rest from the config ([10766db](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/10766dbbd4b79cf3dd4a04794a59644c8b996da7))

## [4.0.1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v4.0.0...v4.0.1) (2026-09-26)

### Other Changes

- A launch states the pane's props without its type and keeps them, and the display's root says its tier, layout and node count ([4753895](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/475389540ee21506993957b6fd436e68d37edcae))

## [4.0.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v3.1.0...v4.0.0) (2026-09-26)

### Other Changes

- The graph is a track: LinearGraphDisplay hosts the pane in a linear view, and the follow and the launch entries go ([10bebd2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/10bebd2f29f132e288077fb0d8e67ca6c8f76844))
- The display starts the pane's host clocks on attach, and the candidate server serves the store's path ([060c079](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/060c079e7f1721fa553e87bc0f1401873da58d89))

## [3.1.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v3.0.5...v3.1.0) (2026-09-26)

### Other Changes

- Follow the linear view: a frame clock on its window, a settle clock that re-cuts past the margin ([0fb3c0e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0fb3c0e581f5dcdf473d5519ff327fb10fd7b210))
- Pin the follow's alignment at engage and under the fit button, and a y pan across a re-cut ([1d2976c](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1d2976c9bec7e1e5a74adc694f6bf6c553b9eb56))
- Say in the toolbar whether the graph is following and why not, and offer the toggle ([64b621e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/64b621e97e1a2bb854e22b7462f47f5018b338c4))
- Clear the follow's cap note on every settle, not only on a re-cut ([443e37b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/443e37b224db71ef5c105f400f56f07b3059cf9a))
- Keep the follow off a GBZ cut, and say so ([b9e7a79](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b9e7a792f40354d5ad809aff231adfe25a202eec))
- Say where f103 is rather than how far ([a17b55f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/a17b55f53af11beb659e095fedf76a3ed35d2103))
- The coarse tier is the graph track's: RgfaTabixAdapter's `coarse` pair ([efcef9f](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/efcef9f3e61713275f6a932072738f13a210d04f))
- Keep the sample rows where they are across a follow's re-cut ([04b9522](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/04b95223c4aa98da89f4358793dbe34149a25fda))
- A graph launched from a linear view follows it ([8ada4ce](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8ada4ce5d1e760d0ce4b0242f8084785f3a6f85d))
- The toolbar says Following or Pinned, and its one button is Pin or Follow ([e71c143](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e71c1430345af55c35978673d15758404f6819b5))
- Record the follow as shipped, and point the tier idea at the adapter slot ([0ae2564](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/0ae256449fae67e6c61ba2a64207ac00c35c554f))
- Pin the coarse shorthand through the schema, not the bare normalizer ([655b3d8](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/655b3d8a4eca31e355059b7a271e24b5e78f9183))
- A launch that follows opens anchored, with force one click away behind Pin ([b9b36cc](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b9b36cce6d7a720b0ee7c14f868f607058ba8744))
- Revert "Delete the lane-pair route: the adapter answers no pair, and no aligner runs" ([63b9e20](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/63b9e201c4f8507fd841e61f667d9e29e27ac4c9))
- A lane pair is the alignment the graph states: no base is compared ([169ec60](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/169ec600f3597117134083433b77c183707912a6))
- GBZ handoff: a lane pair is the alignment the graph states ([6a66212](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/6a66212d77e07790ccd68b43768f5add8f630429))
- A clipped record keeps its ops when the display asks: keepAlignment ([b45fa44](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b45fa44b861393e01b5c425b8aa74a5ab8bcf33b))
- Bump deps ([f205d20](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f205d2041b2ea085e1f02e0991aef513df57b787))
- Gbz-base ^2.8.0, which pairAlignments' bases: false needs ([9935a26](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9935a264e9cf149a914b83700afde1952a71f65e))
- The host probe draws a force layout on every host, so the Bandage chunk is tested ([9ad7458](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/9ad7458bd73b75650ac11f465dc9fa789b088f54))

## [3.0.5](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v3.0.4...v3.0.5) (2026-09-26)

### Other Changes

- Retire betabuild.sh; README names the unpkg url ([393d7bd](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/393d7bd0811095feebca6775a4f011f2a4ca41c3))
- README names the unpkg url; drop the betabuild script entry ([62ea47b](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/62ea47b7ced0b388556bb3d4b24aefdefb5fab6b))
- Delete the lane-pair route: the adapter answers no pair, and no aligner runs ([f4b0a97](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f4b0a9715829448138032d48433b6e90b914dc5d))
- Remove unused test helpers ([b89cbd9](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/b89cbd946162616f4341bb551c163139e64bfe30))

## [3.0.4](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v3.0.3...v3.0.4) (2026-09-24)

### Other Changes

- GBZ lanes answer two lanes aligned to each other, read inside the anchor window ([1a840f0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1a840f0b9deba1432f3169c2b731b8f1a46613f7))
- GBZ handoff: a lane pair on the anchor window answers directly ([ae7d5eb](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ae7d5ebacd1d6b66b7cb5b1ff669430a1fa3d0b2))
- A lane pair cuts each reference fragment its window overlaps ([63ffc99](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/63ffc99f57925004166195e38f36f8ac08a2d80b))

## [3.0.3](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v3.0.2...v3.0.3) (2026-09-24)

### Other Changes

- Name the repository in package.json, and fetch the e2e host by url ([e3b1934](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/e3b1934d6f366aa5562f45205aba10c4ba47b1ae))

## [3.0.2](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v3.0.1...v3.0.2) (2026-09-24)

### Other Changes

- Switch to published npm versions for jbrowse dependencies ([ad55d4a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/ad55d4afc59a451f439c1f31b7a8565e269ab7b2))
- Fix lint errors after switching to published jbrowse packages ([d0190c1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d0190c136bb0dd32f05e560a1a0b29b2122d2a69))
- Depend on jbrowse 5.0.0-beta.9, the first release whose RPC cancellation is an AbortSignal ([d8b5a40](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/d8b5a4073127c19debc403a1e3e51c9a93c818c6))
- Repair the tests the package switch left behind, and read a channel-shaped lane color back ([1427c05](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1427c059c0bc8715f9e5beb9dcc9de73d6f5af25))
- Fix what the review turned up in the drawing: tiles, label midpoints, chip keys, walk rows, spare rows, bubble routes, links indexes ([f874417](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f8744172cbf3843c2bc0d7997d3960e3ed1142d1))
- Drop what nothing reads and fold the copies into one ([f1f68dd](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f1f68dd9e90e2a44b38e4eb714e698b979404c06))
- Boot the built bundle on hosted releases before a tag, and check against the published packages ([7e23fdd](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/7e23fdd6e4bf35542335a298c9498ac3507fbe04))
- Say what is true now: published deps, a beta.9 floor, six layouts, no host fallback ([1791658](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/1791658d618b3cbca81fcb2adba1e37ac0e84988))

## [3.0.1](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v3.0.0...v3.0.1) (2026-09-22)

### Other Changes

- Configure typos-cli to ignore technical terms and intentional misspellings ([f113f81](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/f113f813561aa9e9d92fd22d0fd8510378ada449))
- Enable e2e tests with stable jbrowse release (v4.3.0) ([8496428](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/8496428b6737fea15904c6a083d015c52c7ec8c9))
- Update e2e tests to use jbrowse v5.0.0-beta.8 ([2603c2a](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/2603c2a672c93d7349d2792051af8168ef5bfb6a))

## [3.0.0](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/compare/v1.0.0...v3.0.0) (2026-09-22)

### Other Changes

- Npm publish workflow: OIDC trusted publishing and git-cliff changelog generation ([de56536](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/de56536144d2a2eec33f3c7c10c7acb36638b1c0))
- Bump ([25c296e](https://github.com/cmdcolin/jbrowse-plugin-graphgenomeviewer/commit/25c296e9c038314d135ec1efb132b930379d521f))

# Changelog

All notable changes to this project are documented in this file.
