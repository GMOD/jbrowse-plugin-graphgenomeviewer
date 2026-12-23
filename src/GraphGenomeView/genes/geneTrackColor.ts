import { featureDefaultColor } from '@jbrowse/core/ui/palette'
import { MISCONFIGURED_COLOR } from '@jbrowse/core/util/color'
import { abgrToCssRgba, cssColorToABGR } from '@jbrowse/core/util/colorBits'
import { fieldReader } from '@jbrowse/core/util/fieldReader'
import { isJexl } from '@jbrowse/core/util/jexlStrings'
import {
  FEATURE_FIELD_PRESETS,
  colorFieldOf,
  featureColorEncoding,
  withPreset,
} from '@jbrowse/display-kit/colorConfigSchema'

import { EXON_PARTS } from './geneFeatures'

import type { TrackGene } from './geneFeatures'
import type {
  GeneColumn,
  MarkColorChannel,
} from '@jbrowse/bandage-core/grammar/spec'
import type { Feature } from '@jbrowse/core/util'
import type { JexlInstance } from '@jbrowse/core/util/jexlStrings'
import type { ColorSetting } from '@jbrowse/display-kit/colorConfigSchema'

type GeneChannel = MarkColorChannel<GeneColumn>

export interface GeneColorSource {
  channel: GeneChannel
  // the text the channel's field has for a gene, or null where the feature
  // track gives the gene's transcripts or parts several
  textOf?: (gene: Pick<TrackGene, 'features' | 'name'>) => string | null
  problem?: string
}

const coreColor = (css: string) => abgrToCssRgba(cssColorToABGR(css))

const childrenOf = (feature: Feature) => feature.get('subfeatures') ?? []
const isCoding = (feature: Feature) => feature.get('type') === 'CDS'
// a CDS of CDS rows is one of a gene's several proteins, drawn as a transcript is
const isPart = (feature: Feature) =>
  EXON_PARTS.has(feature.get('type') ?? '') && childrenOf(feature).length === 0

const only = (values: Iterable<string>) => {
  const [first = '', ...others] = new Set(values)
  return others.length > 0 ? null : first
}

type Read = (feature: Feature) => string

function inherited(feature: Feature, read: Read) {
  let text = ''
  for (
    let cur: Feature | undefined = feature;
    cur && text === '';
    cur = cur.parent?.()
  ) {
    text = read(cur)
  }
  return text
}

// A gene's values for a colour field as the feature track reads them: each
// transcript's own, else its gene's, else each part's
function* trackTexts(feature: Feature, read: Read): Generator<string> {
  const children = childrenOf(feature)
  const parts = children.filter(isPart)
  const text = inherited(feature, read)
  if (children.length === 0 || (parts.length > 0 && text !== '')) {
    yield text
  } else {
    yield* parts.map(read)
  }
  for (const child of children) {
    if (!isPart(child)) {
      yield* trackTexts(child, read)
    }
  }
}

function partsUnder(feature: Feature): Feature[] {
  return childrenOf(feature).flatMap(child =>
    isPart(child) ? [child] : partsUnder(child),
  )
}

// The boxes a feature track calls a colour callback on, the coding ones alone
// where a gene has any
function drawnBoxes(gene: Feature) {
  const parts = partsUnder(gene)
  const coding = parts.filter(isCoding)
  return coding.length > 0 ? coding : parts.length > 0 ? parts : [gene]
}

const textReader = (field: string, jexl: JexlInstance): Read => {
  const read = fieldReader(field, jexl)
  return feature => {
    try {
      return String(read(feature) ?? '')
    } catch {
      return ''
    }
  }
}

// a key names what an expression reads only as its title says
const titled = (channel: GeneChannel): GeneChannel =>
  channel.field && isJexl(channel.field)
    ? {
        ...channel,
        legend: {
          title: 'gene colors',
          invalid: 'no value',
          ...channel.legend,
        },
      }
    : channel

/** A colour the graph's own spec states, its field read as a track reads one */
export function statedGeneColor(
  channel: GeneChannel,
  jexl: JexlInstance,
): GeneColorSource {
  const { field } = channel
  if (field === undefined) {
    return { channel }
  }
  try {
    const read = textReader(field, jexl)
    return {
      channel: titled(channel),
      textOf: ({ features, name }) => {
        const text = only(features.flatMap(f => [...trackTexts(f, read)]))
        return text === '' && field === 'gene' ? name : text
      },
    }
  } catch (e) {
    return {
      channel: {},
      problem: `genes.encoding.color.field does not compile, so the genes are outlined in gold: ${String(e)}`,
    }
  }
}

/**
 * A gene track's `encoding.color` as core paints it: its constant, what its
 * callback returns, or the colours it lists for a field's values. Undefined
 * where it states none, or where its colours follow the values it has loaded,
 * a ramp's or an unlisted domain's.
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
  const itself = (
    colorsOf: (feature: Feature) => string[],
  ): GeneColorSource => ({
    channel: {
      field: 'color',
      scale: { type: 'identity' },
      legend: { title: `colored as in ${trackName}` },
    },
    textOf: ({ features }) => only(features.flatMap(colorsOf).map(coreColor)),
  })
  const reader = (text: string): Read => {
    try {
      return textReader(text, jexl)
    } catch {
      return () => ''
    }
  }
  if (!field || (scale.type === 'identity' && value !== undefined)) {
    if (value === undefined) {
      return undefined
    }
    if (!isJexl(value)) {
      return { channel: { value: coreColor(value) } }
    }
    const read = reader(value)
    return itself(gene =>
      drawnBoxes(gene).map(box => read(box) || MISCONFIGURED_COLOR),
    )
  }
  const read = reader(field)
  if (scale.type === 'identity') {
    return itself(gene =>
      Array.from(trackTexts(gene, read), css => css || featureDefaultColor),
    )
  }
  const classes =
    scale.domain.length > 0
      ? colorFieldOf(featureColorEncoding(setting))
      : undefined
  if (!classes) {
    return undefined
  }
  const { domain, unknown } = classes
  return {
    channel: titled({
      field,
      scale: {
        type: 'ordinal',
        domain,
        range: domain.map(key => coreColor(classes.color(key))),
        names: domain.map(key => classes.label(key)),
        ...(unknown ? { unknown: coreColor(unknown.color) } : {}),
        invalid: coreColor(classes.color(classes.key(undefined))),
      },
      ...(legend.title ? { legend: { title: legend.title } } : {}),
    }),
    textOf: ({ features }) =>
      only(
        features.flatMap(f =>
          Array.from(trackTexts(f, read), text => classes.key(text)),
        ),
      ),
  }
}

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
        fields: { [field]: textOf(gene) },
      }))
}
