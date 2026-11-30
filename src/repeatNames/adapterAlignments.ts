import type { RepeatAlignment } from '@jbrowse/bandage-core/repeatName'

const integerOf = (value: unknown) => {
  const number =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && /^\d+$/.test(value)
        ? Number(value)
        : Number.NaN
  return Number.isInteger(number) ? number : undefined
}

const textOf = (value: unknown) =>
  typeof value === 'string' && value !== '' ? value : undefined

// The alignment JBrowse's BigBedAdapter keeps of a RepeatMasker feature, the
// first .out line of its description: query_begin and query_end its 1-based
// inclusive span on the contig, which lies inside the feature
export function adapterAlignment(
  feature: Record<string, unknown>,
): RepeatAlignment | undefined {
  const begin = integerOf(feature.query_begin)
  const end = integerOf(feature.query_end)
  const featureStart = integerOf(feature.start)
  const featureEnd = integerOf(feature.end)
  const family = textOf(feature.matching_repeat_name)
  const className = textOf(feature.matching_repeat_class)
  return begin !== undefined &&
    end !== undefined &&
    featureStart !== undefined &&
    featureEnd !== undefined &&
    family !== undefined &&
    className !== undefined &&
    begin >= 1 &&
    begin <= end &&
    begin - 1 >= featureStart &&
    end <= featureEnd
    ? { family, className, start: begin - 1, end }
    : undefined
}

/**
 * The alignments of the RepeatMasker features BigBedAdapter read, or none
 * where any feature lacks one
 */
export function adapterAlignments(
  features: readonly Record<string, unknown>[],
) {
  const alignments = features.map(adapterAlignment)
  return alignments.every(alignment => alignment !== undefined)
    ? alignments
    : undefined
}
