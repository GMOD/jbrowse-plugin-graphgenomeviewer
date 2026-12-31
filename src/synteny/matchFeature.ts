import SyntenyFeature from './SyntenyFeature.ts'

export interface MatchSide {
  name: string
  assemblyName: string
  refName: string
  start: number
  end: number
}

/** Each side's walk name and extent */
export const matchId = ({
  target,
  query,
}: {
  target: MatchSide
  query: MatchSide
}) =>
  `${target.name}:${target.start}-${target.end}|${query.name}:${query.start}-${query.end}`

/**
 * One record of a walk aligned to another, on the target walk's contig with
 * the query walk as its mate and the CIGAR read along the target, a `D` being
 * target bases the query lacks. `id` is `matchId`'s of the two sides unless given. One
 * with a coarse CIGAR alone, whose small changes are folded away, states no
 * identity.
 */
export function matchFeature({
  target,
  query,
  id = matchId({ target, query }),
  strand,
  alignment,
  attributes = {},
}: {
  target: MatchSide
  query: MatchSide
  id?: string
  strand: string
  alignment:
    | { cigar: string; matches: number; columns: number }
    | { coarseCigar: string }
  attributes?: Record<string, number | boolean>
}) {
  return new SyntenyFeature({
    uniqueId: id,
    assemblyName: target.assemblyName,
    refName: target.refName,
    start: target.start,
    end: target.end,
    type: 'match',
    strand: strand === '-' ? -1 : 1,
    ...('cigar' in alignment
      ? {
          CIGAR: alignment.cigar,
          syntenyId: id,
          identity: alignment.matches / Math.max(alignment.columns, 1),
          numMatches: alignment.matches,
          blockLen: alignment.columns,
        }
      : { ...alignment, syntenyId: id }),
    ...attributes,
    mate: {
      refName: query.refName,
      start: query.start,
      end: query.end,
      assemblyName: query.assemblyName,
    },
  })
}
