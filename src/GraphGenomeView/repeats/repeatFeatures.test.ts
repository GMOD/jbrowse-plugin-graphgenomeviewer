import { pickRepeatTrack, repeatArraysFrom } from './repeatFeatures'

const base = { refName: 'chr6', start: 160616002, end: 160646753 }
const named = (name: string) => [{ name, start: 160616002, end: 160646753 }]

test('UCSC simpleRepeat / TRF: a period makes an array, under its name', () => {
  const f = { ...base, period: 5548, sequence: 'ACGT', name: 'trf' }
  expect(repeatArraysFrom([f])).toEqual(named('trf'))
})

test('TRGT catalogue: an array by its MOTIFS, named by TRID', () => {
  const f = { ...base, TRID: 'HTT', MOTIFS: 'CAG,CCG', STRUC: '(CAG)n(CCG)n' }
  expect(repeatArraysFrom([f])).toEqual(named('HTT'))
})

// The spec's own <CNV:TR> example: RUS=CAG,CAG,CA,CAG. RUL alone, a
// comma-joined list, or an IUPAC motif all state a unit; a missing "."
// states none.
test('VCF 4.5 <CNV:TR>: RUL, else the first RUS', () => {
  const spec = {
    ...base,
    INFO: {
      RUS: ['CAG', 'CAG', 'CA', 'CAG'],
      RN: [1, 3],
      RB: [90, 15, 2, 12],
      SVLEN: [30, 30],
    },
  }
  expect(repeatArraysFrom([spec])).toEqual(named('(CAG)n'))
  expect(
    repeatArraysFrom([{ ...base, INFO: { RUL: '5548,2', RUS: '.' } }]),
  ).toHaveLength(1)
  expect(repeatArraysFrom([{ ...base, INFO: { RUS: 'CAR' } }])).toHaveLength(1)
  expect(repeatArraysFrom([{ ...base, INFO: { RUS: '.', RN: 1 } }])).toEqual([])
})

test('VCF 4.5 <CNV:TR>: the array is SVLEN long from the base after POS', () => {
  const tandem = {
    ...base,
    ALT: ['<CNV:TR>', '<CNV:TR>'],
    INFO: { SVLEN: [30751, 30751], RN: [2, 1], RUS: ['CAG', 'CAG', 'CAG'] },
  }
  expect(repeatArraysFrom([tandem])).toEqual([
    { name: '(CAG)n', start: 160616003, end: 160646754 },
  ])
})

test('ExpansionHunter and HipSTR VCF records read INFO', () => {
  const eh = {
    ...base,
    INFO: { RU: 'GGCCCC', REPID: 'C9ORF72', END: 160646753 },
  }
  expect(repeatArraysFrom([eh])).toEqual(named('C9ORF72'))
  const hipstr = { ...base, INFO: { PERIOD: [4], START: 1 } }
  expect(repeatArraysFrom([hipstr])).toHaveLength(1)
})

test('TRGT catalogue BED: the name column packs ID, MOTIFS and STRUC', () => {
  const f = { ...base, name: 'ID=HTT;MOTIFS=CAG,CCG;STRUC=(CAG)nCAACAG(CCG)n' }
  expect(repeatArraysFrom([f])).toEqual(named('HTT'))
  const noId = { ...base, name: 'MOTIFS=CAG;STRUC=(CAG)n' }
  expect(repeatArraysFrom([noId])).toEqual(named('(CAG)n'))
})

test('vamos motifs and an unnamed array fall back to a motif or locus name', () => {
  const vamos = { ...base, motifs: ['ATCGATCG', 'ATCGATCC'] }
  expect(repeatArraysFrom([vamos])).toEqual(named('(ATCGATCG)n'))
  const period = { ...base, period: 5548 }
  expect(repeatArraysFrom([period])).toEqual(
    named('chr6:160,616,003-160,646,753'),
  )
})

test("an unnamed array's locus name reads the same in every locale", () => {
  const format = Number.prototype.toLocaleString
  const german = vi
    .spyOn(Number.prototype, 'toLocaleString')
    .mockImplementation(function (this: number, locales, options) {
      return format.call(this, locales ?? 'de-DE', options)
    })
  const arrays = repeatArraysFrom([{ ...base, period: 5548 }])
  german.mockRestore()
  expect(arrays).toEqual(named('chr6:160,616,003-160,646,753'))
})

test('a feature stating no unit is left out, and rows sort by start', () => {
  const arrays = repeatArraysFrom([
    { ...base, start: 5000, end: 6000, period: 2 },
    { ...base, name: 'no unit' },
    { ...base, start: 100, end: 200, motif: 'CAG' },
  ])
  expect(arrays.map(a => a.start)).toEqual([100, 5000])
})

test('the repeat track is the named one, else one whose name says repeats', () => {
  const tracks = [
    { trackId: 'genes', name: 'NCBI RefSeq', adapterType: 'Gff3TabixAdapter' },
    { trackId: 'simple', name: 'Simple Repeats', adapterType: 'BigBedAdapter' },
    { trackId: 'bed', name: 'other', adapterType: 'BedAdapter' },
  ]
  expect(pickRepeatTrack(tracks, '')?.trackId).toBe('simple')
  expect(pickRepeatTrack(tracks, 'bed')?.trackId).toBe('bed')
  expect(pickRepeatTrack(tracks, 'removed')?.trackId).toBe('simple')
  expect(pickRepeatTrack([tracks[2]!], '')).toBeUndefined()
})
