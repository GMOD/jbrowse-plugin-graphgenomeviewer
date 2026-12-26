# Genes on the graph

The plugin reads genes from a gene track in your JBrowse session and marks them
on the graph. A session that already shows genes in a linear view needs no extra
setup.

The two figures below show one cut of GSTM1, first with genes turned off and
then with the RefSeq track's genes:

![GSTM1 as a force layout with no gene marks](../img/genes_gstm1_off.png)

![The same graph with GSTM2's and GSTM1's exons outlined in gold and each gene named](../img/genes_gstm1.png)

## What a gene track adds

- **Exon outlines.** Each exon is a gold outline around the stretch of node it
  lies on, and the key lists the mark as "exon". A gene track with colours of
  its own gives them to the graph ([Gene colours](#gene-colours))
- **Gene names.** A label under the gene's midpoint gives its name. For a gene
  partly inside the region, hovering the label gives how much of the gene the
  region holds, such as `15 of 15.9 kb`
- **Genes in the hover.** Hovering a node lists the genes over it
- **Gene rows over a tube map.** A tube map in a graph genome view draws the
  genes in up to four rows above the tubes. In a linear view, the gene track
  above the graph track shows the same genes at the same bp
- **Genes on walk rows.** Each haplotype's bar is boxed with the genes annotated
  on that haplotype's assembly ([Haplotype assemblies](#haplotype-assemblies))

[Layouts](layouts.md#genes) has the rules for where a name is placed and which
records get one.

## Add a gene track

A gene track for the plugin is an ordinary JBrowse feature track on the assembly
the graph is drawn against. This one is the RefSeq GFF3 from the plugin's HPRC
test config:

```json
{
  "type": "FeatureTrack",
  "trackId": "ncbi_refseq_109_hg38_latest",
  "name": "NCBI RefSeq (GFF3Tabix)",
  "assemblyNames": ["hg38"],
  "adapter": {
    "type": "Gff3TabixAdapter",
    "uri": "https://s3.amazonaws.com/jbrowse.org/genomes/GRCh38/ncbi_refseq/GRCh38_latest_genomic.sort.gff.gz"
  }
}
```

The [maize example](examples.md#maize-nam-founders)'s config has the same kind
of track for B73:

```json
{
  "type": "FeatureTrack",
  "trackId": "b73_genes",
  "name": "B73 v5 genes (Zm00001eb.1)",
  "assemblyNames": ["B73"],
  "adapter": {
    "type": "Gff3TabixAdapter",
    "uri": "https://jbrowse.org/demos/maize_nam/chr8_450/b73_genes.gff3.gz"
  }
}
```

- **Assembly.** `assemblyNames` must include the assembly of the region the
  graph is cut for. A track added in the session with **Add track** counts as
  much as one in the config
- **Adapter types.** The plugin reads genes from `Gff3TabixAdapter`,
  `Gff3Adapter`, `GtfTabixAdapter`, `GtfAdapter`, `BigBedAdapter`,
  `NCListAdapter`, `BedTabixAdapter` and `BedAdapter` tracks
- **Names.** A gene is named by the first of `gene_name`, `Name`, `gene` and
  `gene_id` its record has. A record with none of them is left out, as is a
  record that spans a whole sequence, such as RefSeq's `region`
- **Exons.** The exons are the `exon`, `CDS` and UTR parts found anywhere under
  the record. A record with no parts is drawn as one exon over its whole span
- **The track need not be open.** The plugin reads the track from the session's
  track list, whether or not a view shows it

## Which track is read

With no track chosen, the plugin picks one from the session's tracks on the
graph's assembly:

- The first track of a type above whose name contains `gene`, `refseq`,
  `gencode`, `ensembl` or `annotation`
- Failing that, the first GFF3, GTF, BigBed or NCList track. A BED track is
  picked only by name, because a BED file is as often peaks or repeats
- A track with `repeat`, `tandem`, `vntr`, `trf` or a similar word in its name
  is passed over, so "RepeatMasker annotation" is not read as genes
- JBrowse lists a session's added tracks before the config's. A gene track added
  in the session, by **Add track** or by a launch link, is therefore picked
  ahead of the config's gene track when both names match. Choose the track by
  name, as below, to keep the config's

To choose a track yourself:

- **Graph settings... → Gene track** lists every candidate track. Its first
  entry, "Automatic", names the track the plugin would pick. Graph settings is
  in the graph view's menu and in the graph track's menu
- In a config or a session spec, `genes.data.track` holds the `trackId`:

  ```json
  { "genes": { "data": { "track": "ncbi_refseq_109_hg38_latest" } } }
  ```

To turn the marks off, untick **Show → Show genes on the backbone** in the same
menu, or set `genes.show` to `false`. The two figures at the top of this page
differ in that setting alone.

## Gene colours

A gene takes the colour its gene track paints it, so it matches the linear view
with no second setting. With no colour set on the track, genes are outlined in
gold.

- **Any `encoding.color`** of the track is followed, as in JBrowse's
  [Customizing feature colors](https://jbrowse.org/jb2/docs/config_guides/customizing_feature_colors/):
  a colour, a `jexl:` callback, or a field and its scale. A pick from the
  track's menu is followed too. A coding gene takes the colour of its CDS, not
  its UTRs
- **A gene stays gold** where the track paints its transcripts in different
  colours, or picks the colour itself: a value missing from `scale.domain` with
  no `scale.unknown`, a field with no `scale.domain`, or a ramp without
  `domainMin` and `domainMax`
- **Not followed:** the gene track's reading-frame colours, its
  `utrs.encoding.color`, and a BED file's `itemRgb` unless the track sets
  `scale.type` to `identity`
- **A haplotype's own genes** take the reference track's colours, not those of
  their own track

`genes.encoding.color` on the graph track wins over the gene track's colour, and
is written the same way, with two differences. The field `gene` is a gene's name
where it has no `gene` attribute, and a field with no scale gives each value a
hue of its own. Use it where another display holds the colours, such as a
`MultiWaySyntenyDisplay`. This graph track colours _E. coli_'s _cyn_, _lac_ and
_mhp_ genes, over a grey reference with charcoal insertions:

```json
{
  "type": "LinearGraphDisplay",
  "nodes": {
    "encoding": {
      "color": {
        "field": "rank",
        "scale": {
          "type": "threshold",
          "domain": [1],
          "range": ["#c9ced6", "#3b3f46"],
          "names": ["K12", "not in K12"],
          "invalid": "#3b3f46"
        },
        "legend": { "invalid": "not in K12" }
      }
    }
  },
  "genes": {
    "encoding": {
      "color": {
        "field": "jexl:substring(feature.name || '', 0, 3)",
        "scale": {
          "domain": ["cyn", "lac", "mhp"],
          "range": ["#ff7f0e", "#d62728", "#1f77b4"],
          "unknown": "#9a9a9a"
        },
        "legend": { "title": "Gene name" }
      }
    }
  }
}
```

Genes are filled over a reference of one colour, as here. Elsewhere a fill would
hide the node's own colour, so only the outline takes the gene's.

## Haplotype assemblies

Genes are drawn on the sequence they are annotated on. The reference's genes
mark the reference's nodes, and a haplotype gets genes when the session has that
haplotype as an assembly with a gene track.

- **Naming the assembly.** Name the assembly `sample.haplotype`, such as
  `HG00097.1`, or give it the alias `HG00097#1`, the name the graph uses for the
  haplotype
- **Walk rows.** Each bar is boxed with the genes of that haplotype's assembly
  over the stretch of contig the bar covers, read for the first 40 rows. The key
  counts the rows with no gene track, as in "no gene track for 25 rows" below.
  Right-click a bar to open that stretch in a linear view on the haplotype's
  assembly, with its genes
- **Nodes off the reference.** On an rGFA graph, a node that came from another
  haplotype gets that haplotype's genes, named with it: `LPA · HG02391#1`
- **Loops off the reference.** On a graph read from a walk file, the loop of an
  insertion gets the genes its haplotypes carry there, outlined and named as the
  reference's are, with how many haplotypes take the loop: a 54 kb loop at GSTT1
  reads **GSTT1, 215 hap.** In layouts that draw nodes, up to 10 loops in view
  are read, the most carried first
  - Five of a loop's haplotypes are read, and a gene is drawn where most of them
    have at least three quarters of it there. The exons are one haplotype's,
    which hovering the loop names
  - Where the reference has the gene too, the label says in how many of them it
    is an extra copy: **GSTM1, extra copy in 2 of 86 hap.** The other 84 skip
    the reference's GSTM1, so the loop holds the only one they have. A label
    with the haplotypes alone is of a gene the reference lacks here. Where the
    graph drawn ends within the loop's own length of it, or no reference genes
    are loaded, it says **may not be extra**: zoom out to have it counted
  - A gene that half of the haplotypes read or fewer have is named with a
    question mark, where the loop has no other: **CYP2D6?**
  - Where the annotations differ on which copy a gene is, its name has each:
    **C4A/B**
  - A gene has no name drawn where those haplotypes' annotations put different
    genes in one place. An annotation projected from GRCh38 names a gene GRCh38
    lacks after one like it: HPRC's own files call KIR2DS3 KIR2DL1 on some
    haplotypes and KIR2DS4 on others
  - Where they all give it the same wrong name, so does the label
  - The human pangenome config on jbrowse.org reads those files with KIR, C4,
    SMN, RHD, RHCE, CYP2D6 and FCGR genes named from each haplotype's sequence,
    so the 28 kb loop at KIR reads **KIR2DL5, 98 hap.**
  - Only protein-coding genes are drawn, unless the annotation states no coding
    sequence
  - A loop with no gene drawn may still carry one. HPRC's annotation misses
    extra copies of some genes, such as C4's third
- **A track of TEs.** Where the chosen track's name contains `TE` or `transpos`,
  the walk rows' key labels the boxes as TEs
- **Which track a walk row reads.** The plugin picks each haplotype's track with
  the rules under [Which track is read](#which-track-is-read), from the tracks
  on that haplotype's assembly, and reads tracks of the same kind as the
  reference's: genes beside genes, TEs beside TEs. The Gene track setting names
  the reference's track, and a haplotype's track is always picked automatically,
  so give it a name with `gene` or `annotation` in it
- **Which track a synteny lane reads.** The haplotype lanes of a graph track's
  `MultiWaySyntenyDisplay` are drawn by JBrowse, which picks each lane's gene
  track by other rules. It reads the track named for that assembly in the
  display's `laneGeneTracks`. With none named, it reads a track that is on that
  assembly alone, a GFF3 track before a GTF track and a GTF track before a
  BigBed or BED track, and the first listed among tracks of one type. Added
  session tracks are listed first, so a GFF3 added in the session is read ahead
  of the config's GFF3 unless `laneGeneTracks` names the config's

GRCh38's chr22 lacks GSTT1, so the gene track above this graph has no GSTT1. The
graph has it on the 54 kb loop that 215 haplotypes take:

![A graph track at GSTT1, a dark loop under the reference with four exons outlined and the label "GSTT1, 215 hap."](../img/genes_gstt1_loop.png)

In the maize example only B73 has a gene track, so B73's row is boxed and the
key reads "no gene track for 25 rows":

![Walk rows of 26 maize founders, B73's row boxed with its genes and the key reading "no gene track for 25 rows"](maize/walk_rows_variants.png)

[Haplotypes](haplotypes.md#walk-rows) covers walk rows, and
[Which assembly](layouts.md#which-assembly) covers how a walk is matched to an
assembly.

### Making a gene track for a haplotype

A haplotype with no annotation can get one by projecting the reference's genes
onto its assembly with [Liftoff](https://github.com/agshumate/Liftoff). The
[C. elegans pangenome tutorial](https://jbrowse.org/jb2/docs/tutorials/pangenome_celegans/#lane-genes)
in the JBrowse docs does this for 39 strains. For the strain DL238 and the ce11
reference:

```sh
liftoff -g ce11.ncbiRefSeq.gff -o DL238.liftoff.gff3 -u DL238.unmapped.txt DL238.fa ce11.fa
jbrowse sort-gff DL238.liftoff.gff3 | bgzip > DL238.liftoff.gff3.gz
tabix -C DL238.liftoff.gff3.gz
```

- Declare the strain as an assembly, from its FASTA or its `chrom.sizes`, and
  add the lifted GFF3 as a `FeatureTrack` on that assembly, as in
  [Add a gene track](#add-a-gene-track). `tabix -C` writes a CSI index, so the
  adapter also takes `"csi": true`
- A lifted gene is the reference's gene model placed on the strain's sequence.
  The strain was not annotated from its own evidence, so a gene the reference
  lacks is absent, and a lifted gene may be broken in the strain
- Liftoff writes how well each gene mapped: `coverage` and `sequence_ID` as
  fractions, `extra_copy_number`, and the flags `partial_mapping=True` and
  `low_identity=True`. JBrowse reads attribute names in lower case, so
  `sequence_ID` is `sequence_id` in a filter or a colour rule. The tutorial
  colours the lane's genes red where `sequence_id` is under 0.95

## The repeat track

Walk rows also read a tandem repeat track from the session. With a tandem repeat
track in the session, the **Repeat** picker lists the arrays in view, measures
each bar between the array's flanks and tiles the bar by the repeat unit.

- **Track types.** `BedAdapter`, `BedTabixAdapter`, `BigBedAdapter`,
  `VcfAdapter` and `VcfTabixAdapter` tracks, such as a TRGT or vamos catalogue
  or a BED of curated VNTRs with a `period` column
- **The pick.** The first of those whose name contains `repeat`, `tandem`,
  `str`, `vntr`, `trf`, `trgt`, `vamos`, `expansion` or `microsat`. **Graph
  settings... → Repeat track** chooses another, as does `repeats.data.track`
- **Repeat families at a site.** `assemblyRepeatsLocation` on the graph track's
  adapter is a separate input. It is a JSON file listing each haplotype's
  RepeatMasker output, and the plugin uses it to name a collapsed site by its
  repeat family ([config](config.md))

The KIV-2 array tiled by its 5.5 kb unit, from the curated VNTR track:

![Walk rows over KIV-2, each bar tiled by the repeat unit](../img/walk_rows_kiv2.png)

## Limitations

- **Node colour.** The nodes' colour schemes take a node's position, depth,
  length or walks, and none of them takes a gene. A gene's colour is drawn over
  the stretch of node under its exons ([Gene colours](#gene-colours))
- **Rows and tube maps.** Walk rows and tube maps draw genes in one colour
- **The reference's genes stay on the reference.** The plugin projects no gene
  from one assembly onto another haplotype's sequence. A haplotype is annotated
  from a gene track on that haplotype's assembly, which
  [Liftoff can make](#making-a-gene-track-for-a-haplotype) from the reference's
  genes
- **Gene files by URL.** The graph grammar the plugin shares with panbandage and
  bandage-figure has `genes.data.url`, `index`, `format.type`, `hubs`,
  `assembly` and `contigs`, which load a gene file directly. Those tools have no
  session to read a track from. The plugin reads `genes.show`,
  `genes.data.track` and `genes.data.names`, and a spec's other `genes.data`
  keys have no effect in it
- **One gene track per assembly.** The marks come from one track. To see two
  annotations together, open both tracks in the linear view above the graph
