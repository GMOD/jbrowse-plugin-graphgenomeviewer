#!/usr/bin/env bash
# Rebuilds the walk-file fixtures from their GFAs with gfa-to-tabix 5.0, in
# walk format 8, at the tile size the tests' windows assume, and the events
# fixture, its walk file and the events file beside it, with gfa-to-tabix
# 6.3.0, the first to write events files, and the one that marks gaps in an
# assembly with 6.7.0, the first to read a list of them, and the ones
# whose events file has lines with 6.9.0, the first to write them. The lists of moved
# copies beside moved.R and wide.R need bgzip.
# Usage: test_data/walks8/build.sh <gfa-to-tabix 5.0 binary> <gfa-to-tabix 6.3.0 binary> <gfa-to-tabix 6.7.0 binary> <gfa-to-tabix 6.9.0 binary>
set -euo pipefail
cd "$(dirname "$0")"
B=${1:?the gfa-to-tabix 5.0 binary}
E=${2:?the gfa-to-tabix 6.3.0 binary}
N=${3:?the gfa-to-tabix 6.7.0 binary}
P=${4:?the gfa-to-tabix 6.9.0 binary}
build() {
  local name=$1 gfa=$2; shift 2
  "${BIN:-$B}" "$gfa" --walks -o "$name.tmp" "$@" > /dev/null 2>&1
  local out
  for out in "$name".tmp.*.walks.gz; do
    local sample=${out#"$name".tmp.}; sample=${sample%.walks.gz}
    mv "$out" "$name.$sample.walks.gz"
    mv "$out.idx" "$name.$sample.walks.gz.idx"
  done
}
build header header.GRCh38.gfa --refs GRCh38 --tile 1000
build twopart twopart.GRCh38.gfa --refs GRCh38 --tile 1000
build maxnode maxnode.GRCh38.gfa --refs GRCh38 --tile 1000
build follow follow.GRCh38.gfa --refs GRCh38 --tile 1000
build rejoin follow.GRCh38.gfa --refs GRCh38 --tile 10000
build skip skip.GRCh38.gfa --refs GRCh38 --tile 10
build skipfollow skipfollow.GRCh38.gfa --refs GRCh38 --tile 1000
build skipinv skipinv.GRCh38.gfa --refs GRCh38 --tile 1000
build inversion inversion.GRCh38.gfa --refs GRCh38 --tile 10000
build lanepairs lanepairs.GRCh38.gfa --refs GRCh38 --tile 1000
build chain chain.GRCh38.gfa --refs GRCh38 --tile 30000
BIN=$E build events events.GRCh38.gfa --refs GRCh38 --tile 10000
"$E" events events.GRCh38.walks.gz > /dev/null 2>&1
# paths named `sample#contig`, with no haplotype field
BIN=$E build twofield twofield.peach.gfa --refs peach --tile 1000
BIN=$N build assemblygap assemblygap.GRCh38.gfa --refs GRCh38 --tile 1000 --gaps assemblygap.gaps.bed
# GONE, FAR and TURN skip 2000-5000. FAR has it at 10000, and TURN in its own
# place, turned round
BIN=$E build moved moved.R.gfa --refs R --tile 1000
{
  echo "# graph:Z:$(grep -o 'graph:Z:[0-9a-f]*' moved.R.walks.gz.idx | cut -d: -f3) reference:Z:R"
  printf '#chrom\tstart\tend\tstretch\tcopies\thaplotypes\n'
  printf 'c\t2000\t10000\t2000-5000\t10000-10000 2000-5000\tFAR#1 TURN#1\n'
} | bgzip > moved.R.moved-copies.v1.bed.gz
# A skips 200 bp, 5 kb and 500 bp, and B the same 5 kb, which it has at 40000
BIN=$P build wide wide.R.gfa --refs R --tile 10000
"$P" events wide.R.walks.gz > /dev/null 2>&1
# HPRC release 2 over TPSAB1, chr16:1,230,705-1,252,554, cut from its GRCh38 walk
# file for five haplotypes: HG00621#1 and HG00408#1 are listed, HG00133#1 skips the
# same stretch and is not, and nor are HG00280#2 and HG02451#1
BIN=$P build tpsab1 tpsab1.GRCh38.gfa --refs GRCh38 --tile 1000
{
  echo "# graph:Z:$(grep -o 'graph:Z:[0-9a-f]*' tpsab1.GRCh38.walks.gz.idx | cut -d: -f3) reference:Z:GRCh38"
  printf '#chrom\tstart\tend\tstretch\tcopies\thaplotypes\n'
  printf 'chr16\t1230978\t1247503\t1232341-1247503\t1230978-1230979\tHG00621#1\n'
  printf 'chr16\t1230978\t1247503\t1232341-1247503\t1230978-1230979 1232341-1247503\tHG00408#1\n'
} | bgzip > tpsab1.GRCh38.moved-copies.v1.bed.gz
# the same over the run of N at chr1:12,954,384-13,004,384, which most haplotypes skip
# with the 517 bp after it, for two of them, one with a contig each way
BIN=$P build chr1n chr1n.GRCh38.gfa --refs GRCh38 --tile 1000
# the paths that lanes are read from when zoomed out
for name in assemblygap chr1n inversion lanepairs tpsab1 twopart; do
  "$P" events "$name.GRCh38.walks.gz" > /dev/null 2>&1
done
# the whole graph as the coarse pair of a track that also names the events file
"$P" wide.R.gfa -o wide.tier --reference 'R#0' > /dev/null 2>&1
{
  echo "# graph:Z:$(grep -o 'graph:Z:[0-9a-f]*' wide.R.walks.gz.idx | cut -d: -f3) reference:Z:R"
  printf '#chrom\tstart\tend\tstretch\tcopies\thaplotypes\n'
  printf 'c\t20000\t25000\t20000-25000\t40000-40000\tB#1\n'
} | bgzip > wide.R.moved-copies.v1.bed.gz
