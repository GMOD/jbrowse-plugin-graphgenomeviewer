// Writes the assembly repeats map that "Repeat names" reads, and each named
// haplotype's RepeatMasker alignments as a bgzipped BED4 with a .csi index,
// from HPRC's own RepeatMasker .out files; a haplotype that does not pass
// gets a line in the skipped list saying why.
//
//   node scripts/build-assembly-repeats.ts \
//     --repeats-index repeat_masker_out_hprc_r2_v1.0.index.csv \
//     --assemblies assemblies_release2_v1.0.index.csv --paths wlines.tsv \
//     --walks <chr6 sequences walk file, URL or path> \
//     --at chr6:160000000-161000000 --haplotypes HG00642#2,HG01109#1 \
//     --out-dir <dir> --base-url <url the dir is served at> \
//     --out assembly-repeats.json --skipped skipped.tsv
//
// A haplotype gets an entry only when all of these hold:
// - its first departure over --at of 500 to 65,536 own bp whose own bases
//   the cut states equals its assembly's FASTA from hapStart, read by range
//   through the FASTA's .fai and .gzi, and differs from it planted at +1,
//   -1, +37 and +ownBp;
// - every contig its W lines (--paths, `W sample haplotype contig start end`)
//   name that its assembly's .fai names is in its .out by name, of the length
//   the .fai gives, and its walks stay inside it; a walk contig the .fai does
//   not name by that name (four mitochondria the walk file has as version .2
//   beside the assembly's .1) is listed, since a read on it finds no rows.
// The .out's header lines, which recur through the file, are skipped wherever
// they are. Each row is `contig start end family#class`, 0-based half-open.
import { execFileSync } from 'node:child_process'
import { createWriteStream, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { BgzfFilehandle } from '@gmod/bgzf-filehandle'
import { WalkFile, departureBases } from '@gmod/gfa-tabix'

import {
  basesVerdict,
  contigsCheck,
  faiLengths,
  outRow,
  walkContigs,
} from '../src/assemblyRepeats/repeatsFile.ts'

import type { AssemblyRepeats } from '../src/assemblyRepeats/assemblyRepeats.ts'

const flag = (name: string) => {
  const at = process.argv.indexOf(`--${name}`)
  return at < 0 ? undefined : process.argv[at + 1]
}
const required = (name: string) => {
  const value = flag(name)
  if (value === undefined) {
    throw new Error(`--${name} is required`)
  }
  return value
}

const outDir = required('out-dir')
const baseUrl = required('base-url').replace(/\/$/, '')
const haplotypes = required('haplotypes').split(',').filter(Boolean)
const walks = required('walks')
const [, sequence = '', regionStart = '', regionEnd = ''] =
  /^(.*):(\d+)-(\d+)$/.exec(required('at').replaceAll(/[_,]/g, '')) ?? []
const ATTACH_BP = 65_536
const MIN_BP = 500
const WINDOW_BP = 20_000

const https = (s3: string) =>
  s3.replace(/^s3:\/\/([^/]+)\//, 'https://$1.s3.amazonaws.com/')

const csvRows = (path: string) => {
  const [head = '', ...rows] = readFileSync(path, 'utf8').trim().split('\n')
  const columns = head.split(',')
  return rows.map(row => {
    const fields = row.split(',')
    return (name: string) => fields[columns.indexOf(name)] ?? ''
  })
}

let requests = 0
let bytes = 0
async function fetched(url: string, range?: { start: number; length: number }) {
  requests++
  const response = await fetch(url, {
    headers: range
      ? { Range: `bytes=${range.start}-${range.start + range.length - 1}` }
      : {},
    signal: AbortSignal.timeout(600_000),
  })
  if (response.status !== (range ? 206 : 200)) {
    throw new Error(`HTTP ${response.status} for ${url}`)
  }
  return response
}
async function fetchBytes(
  url: string,
  range?: { start: number; length: number },
) {
  const body = new Uint8Array(await (await fetched(url, range)).arrayBuffer())
  bytes += body.length
  return body
}

// a file read by range over HTTP, as a generic filehandle
class RemoteBytes {
  private readonly url: string

  constructor(url: string) {
    this.url = url
  }

  read(length: number, position: number) {
    return fetchBytes(this.url, { start: position, length })
  }

  readFile(options?: object): Promise<Uint8Array<ArrayBuffer>>
  readFile(options: string | { encoding: string }): Promise<string>
  async readFile(options?: object | string) {
    const body = await fetchBytes(this.url)
    return typeof options === 'string' ||
      (typeof options === 'object' && 'encoding' in options)
      ? new TextDecoder().decode(body)
      : body
  }

  stat() {
    return Promise.resolve({ size: Number.NaN })
  }

  close() {
    return Promise.resolve()
  }
}

async function firstOwnBases(reader: WalkFile, haplotype: string) {
  const start = Number(regionStart)
  const end = Number(regionEnd)
  let found: { path: string; hapStart: number; bases: string } | undefined
  for (let at = start; at < end && !found; at += WINDOW_BP) {
    const window = { start: at, end: Math.min(end, at + WINDOW_BP) }
    const { tables, sequences } = await reader.getGraphForRange(
      sequence,
      window.start,
      window.end,
      { haplotypes: [haplotype], sequences: true },
    )
    const d = tables.departures
    found = d.names
      .map((path, k) => ({ path, k }))
      .filter(
        ({ path, k }) =>
          path.startsWith(`${haplotype}#`) &&
          (d.ownBp[k] ?? 0) >= MIN_BP &&
          (d.ownBp[k] ?? 0) <= ATTACH_BP &&
          [d.leavePos[k] ?? -1, d.rejoinPos[k] ?? -1].every(
            pos => pos > window.start && pos < window.end,
          ),
      )
      .flatMap(({ path, k }) => {
        const bases = departureBases(tables, sequences, k)
        return bases === undefined
          ? []
          : [{ path, hapStart: d.hapStarts[k] ?? 0, bases }]
      })[0]
  }
  return found
}

// [start, end) of a FASTA sequence, read through its .fai and .gzi
async function fastaBases(
  fasta: BgzfFilehandle,
  fai: string,
  name: string,
  start: number,
  end: number,
) {
  const [, length, offset, lineBases, lineWidth] =
    fai
      .split('\n')
      .map(line => line.split('\t'))
      .find(([n]) => n === name)
      ?.map(Number) ?? []
  const stop = Math.min(end, length ?? 0)
  const at = (p: number) =>
    (offset ?? 0) +
    Math.floor(p / (lineBases ?? 1)) * (lineWidth ?? 1) +
    (p % (lineBases ?? 1))
  const raw =
    length === undefined || stop <= start
      ? new Uint8Array()
      : await fasta.read(at(stop) - at(start), at(start))
  return new TextDecoder().decode(raw).replaceAll(/\s/g, '')
}

// The .out's rows as a sorted, bgzipped BED4 with a .csi index, and each
// contig's length as the .out states it
async function reducedOut(url: string, tag: string) {
  const unsorted = join(outDir, `${tag}.unsorted.bed`)
  const sink = createWriteStream(unsorted)
  const lengths = new Map<string, number>()
  const response = await fetched(url)
  const reader = response.body?.getReader()
  const decoder = new TextDecoder()
  let header = 0
  let rest = ''
  const take = (line: string) => {
    const row = outRow(line)
    if (row) {
      lengths.set(row.contig, lengths.get(row.contig) ?? row.length)
      sink.write(`${row.bed}\n`)
    } else {
      header++
    }
  }
  let chunk = await reader?.read()
  while (chunk && !chunk.done) {
    bytes += chunk.value.length
    const lines = (rest + decoder.decode(chunk.value, { stream: true })).split(
      '\n',
    )
    rest = lines.pop() ?? ''
    for (const line of lines) {
      take(line)
    }
    chunk = await reader?.read()
  }
  take(rest + decoder.decode())
  await new Promise(resolve => sink.end(resolve))
  const bed = join(outDir, `${tag}.rmsk.bed.gz`)
  execFileSync('bash', [
    '-c',
    'LC_ALL=C sort -t "$(printf \'\\t\')" -k1,1 -k2,2n -k3,3n -S 1G "$1" | bgzip -c > "$2" && tabix -f --csi -p bed "$2"',
    'reduce',
    unsorted,
    bed,
  ])
  rmSync(unsorted)
  return { lengths, header, bed }
}

const repeatsIndex = csvRows(required('repeats-index'))
const assemblies = csvRows(required('assemblies'))
const walked = walkContigs(readFileSync(required('paths'), 'utf8'))
const reader = new WalkFile(
  /^https?:/.test(walks) ? { walksUrl: walks } : { walksPath: walks },
)

interface Outcome {
  haplotype: string
  entry?: AssemblyRepeats
  refusal?: string
  note?: string
}

async function repeatsFor(haplotype: string): Promise<Outcome> {
  const [sample, hap] = haplotype.split('#')
  const listed = repeatsIndex.find(
    row => row('sample_id') === sample && row('haplotype') === hap,
  )
  const assembly =
    listed &&
    assemblies.find(row => row('assembly_name') === listed('assembly_name'))
  const tag = `${sample}_${hap}`
  if (!listed || !assembly) {
    return {
      haplotype,
      refusal: listed
        ? `no assembly ${listed('assembly_name')} in the assemblies index`
        : 'no RepeatMasker file is listed for it',
    }
  } else {
    const fai = new TextDecoder().decode(
      await fetchBytes(https(assembly('assembly_fai'))),
    )
    const own = await firstOwnBases(reader, haplotype)
    const fasta = new BgzfFilehandle({
      filehandle: new RemoteBytes(https(assembly('assembly'))),
      gziFilehandle: new RemoteBytes(https(assembly('assembly_gzi'))),
    })
    const from = own ? Math.max(0, own.hapStart - 1) : 0
    const reach = own
      ? await fastaBases(
          fasta,
          fai,
          own.path,
          from,
          own.hapStart + 2 * own.bases.length,
        )
      : ''
    const verdict = own
      ? basesVerdict(own.bases, shift => {
          const at = own.hapStart + shift - from
          return at < 0 || at + own.bases.length > reach.length
            ? undefined
            : reach.slice(at, at + own.bases.length)
        })
      : {
          refusal: `no departure over ${sequence}:${regionStart}-${regionEnd} has own bases the cut states`,
        }
    const checked = own ? `${own.path}:${own.hapStart}+${own.bases.length}` : ''
    const out =
      'refusal' in verdict
        ? undefined
        : await reducedOut(https(listed('location')), tag)
    const contigs =
      out &&
      contigsCheck(
        walked.get(haplotype) ?? new Map(),
        out.lengths,
        faiLengths(fai),
      )
    const problem = contigs?.problem
    if ('refusal' in verdict || !out || problem) {
      rmSync(join(outDir, `${tag}.rmsk.bed.gz`), { force: true })
      rmSync(join(outDir, `${tag}.rmsk.bed.gz.csi`), { force: true })
    }
    return 'refusal' in verdict
      ? {
          haplotype,
          refusal: checked ? `${checked}: ${verdict.refusal}` : verdict.refusal,
        }
      : !out || problem
        ? { haplotype, refusal: `its RepeatMasker file: ${problem}` }
        : {
            haplotype,
            entry: {
              assembly: assembly('genbank_accession'),
              repeats: `${baseUrl}/${tag}.rmsk.bed.gz`,
              index: `${baseUrl}/${tag}.rmsk.bed.gz.csi`,
            },
            note: `bases the same at ${checked} and different at the planted shifts; ${(walked.get(haplotype)?.size ?? 0) - (contigs?.unannotated.length ?? 0)} walk contigs in its .out at their .fai lengths${contigs?.unannotated.length ? `, not in its assembly by that name: ${contigs.unannotated.join(', ')}` : ''}; ${out.header} header or blank lines skipped`,
          }
  }
}

const outcomes: Outcome[] = []
let failure: unknown
for (const haplotype of haplotypes) {
  if (failure === undefined) {
    try {
      outcomes.push(await repeatsFor(haplotype))
    } catch (error) {
      failure = error
    }
  }
}
const named = outcomes.flatMap((o): [string, AssemblyRepeats][] =>
  o.entry ? [[o.haplotype, o.entry]] : [],
)
writeFileSync(
  required('out'),
  `${JSON.stringify({ source: 'HPRC release 2 RepeatMasker', haplotypes: Object.fromEntries(named) }, null, 1)}\n`,
)
writeFileSync(
  required('skipped'),
  ['haplotype\treason']
    .concat(
      outcomes.flatMap(o =>
        o.refusal ? [`${o.haplotype}\t${o.refusal}`] : [],
      ),
    )
    .join('\n') + '\n',
)
for (const o of outcomes) {
  console.log(
    `${o.haplotype}\t${o.entry ? 'entry' : `skipped: ${o.refusal}`}\t${o.note ?? ''}`,
  )
}
console.log(
  `${named.length} entries, ${outcomes.length - named.length} skipped, ${requests} requests, ${(bytes / 1e6).toFixed(0)} MB${failure === undefined ? '' : `; STOPPED: ${String(failure)}`}`,
)
process.exitCode = failure === undefined ? 0 : 1
