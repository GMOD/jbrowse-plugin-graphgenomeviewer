import { abgrToCssRgba, cssColorToABGR } from '@jbrowse/core/util/colorBits'
import { fieldReader } from '@jbrowse/core/util/fieldReader'
import { isJexl } from '@jbrowse/core/util/jexlStrings'
import {
  FEATURE_FIELD_PRESETS,
  colorFieldOf,
  featureColorEncoding,
  withPreset,
} from '@jbrowse/display-kit/colorConfigSchema'

import { paintedPart } from './geneFeatures'

import type { TrackGene } from './geneFeatures'
import type {
  ColorChannel,
  GeneColumn,
} from '@jbrowse/bandage-core/grammar/spec'
import type { Feature } from '@jbrowse/core/util'
import type { JexlInstance } from '@jbrowse/core/util/jexlStrings'
import type { ColorSetting } from '@jbrowse/display-kit/colorConfigSchema'

type GeneChannel = ColorChannel<GeneColumn>

/** A gene colour, and the text its field has for a gene's feature */
export interface GeneColorSource {
  channel: GeneChannel
  textOf?: (gene: Feature) => string
}

// A value the track's colours leave out, which the track deals a colour as it
// meets it, where the graph has no way to know which
const UNLISTED = '#a0a0a0'

// a CSS colour as core reads one, which takes no colour by name
const coreColor = (css: string) => abgrToCssRgba(cssColorToABGR(css))

// A field's text for a feature, blank where it has none or the expression fails
function textReader(field: string, jexl: JexlInstance) {
  try {
    const read = fieldReader(field, jexl)
    return (feature: Feature) => {
      try {
        return String(read(feature) ?? '')
      } catch {
        return ''
      }
    }
  } catch {
    return () => ''
  }
}

/** A colour the graph's own spec states, its field read off each gene */
export function statedGeneColor(
  channel: GeneChannel,
  jexl: JexlInstance,
): GeneColorSource {
  const { field } = channel
  return field === undefined || field === 'gene'
    ? { channel }
    : {
        channel:
          isJexl(field) && channel.legend?.title === undefined
            ? {
                ...channel,
                field,
                legend: { ...channel.legend, title: 'Gene' },
              }
            : channel,
        textOf: textReader(field, jexl),
      }
}

/**
 * A gene track's `encoding.color` as core paints it: its constant, what its
 * callback returns for the part the track draws, or the colours it lists for a
 * field's values. Undefined where it states none, or where the colours follow
 * the values the track has loaded, a ramp's or an unlisted domain's, which the
 * graph would paint otherwise.
 */
export function trackGeneColor(
  setting: ColorSetting,
  trackName: string,
  jexl: JexlInstance,
): GeneColorSource | undefined {
  const { value, field, scale, legend } = withPreset(
    setting,
    FEATURE_FIELD_PRESETS,
  )
  const itself = (textOf: (gene: Feature) => string): GeneColorSource => ({
    channel: {
      field: 'color',
      scale: { type: 'identity' },
      legend: { title: `colored as in ${trackName}` },
    },
    textOf: gene => {
      const css = textOf(gene)
      return css && coreColor(css)
    },
  })
  if (!field || (scale.type === 'identity' && value !== undefined)) {
    if (value === undefined) {
      return undefined
    }
    if (!isJexl(value)) {
      return { channel: { value: coreColor(value) } }
    }
    const read = textReader(value, jexl)
    return itself(gene => read(paintedPart(gene)))
  }
  const read = textReader(field, jexl)
  if (scale.type === 'identity') {
    return itself(read)
  }
  const classes =
    scale.domain.length > 0
      ? colorFieldOf(featureColorEncoding(setting))
      : undefined
  const domain = classes?.domain
  return classes && domain
    ? {
        channel: {
          field,
          scale: {
            type: 'ordinal',
            domain,
            range: domain.map(key => coreColor(classes.color(key))),
            names: domain.map(key => classes.label(key)),
            unknown: classes.unknown
              ? coreColor(classes.unknown.color)
              : UNLISTED,
            invalid: coreColor(classes.color(classes.key(undefined))),
          },
          ...(legend.title ? { legend: { title: legend.title } } : {}),
        },
        textOf: gene => classes.key(read(gene)),
      }
    : undefined
}

/** `genes` with the value the colour's field has for each */
export function withColorValue(
  genes: TrackGene[],
  source: GeneColorSource | undefined,
): TrackGene[] {
  const field = source?.channel.field
  const textOf = source?.textOf
  return field === undefined || !textOf
    ? genes
    : genes.map(gene => ({
        ...gene,
        fields: { [field]: textOf(gene.feature as Feature) },
      }))
}
