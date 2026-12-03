import {
  DEPTH_SPREAD,
  LINK_PX,
  NODE_PX,
  depthSqrtScale,
  isDepthLinear,
  nodeThickness,
} from '@jbrowse/bandage-core/grammar/channels'
import { UNIFORM_COLOR } from '@jbrowse/bandage-core/grammar/scale'
import { BOX_MODES } from '@jbrowse/bandage-core/grammar/spec'
import {
  MIN_WALKS_PX,
  THREAD_CONTIG_THICKNESS,
} from '@jbrowse/bandage-core/nodeWidths'

import type { KeyPlacement } from '../GraphGenomeView/keyPlacement'
import type {
  ColorChannel,
  FoldStep,
  GraphSpec,
  NodeField,
  NodeNumberField,
  NumberChannel,
  SiteSpan,
  TransformStep,
} from '@jbrowse/bandage-core/grammar/spec'
import type { Sites } from '@jbrowse/bandage-core/types'

// The fold to threads every layout drawing nodes takes unless the spec says
// otherwise: GGV draws a walk file's haplotypes as threads, where core's own
// default draws the graph as Bandage does
export const THREADS: FoldStep = { type: 'fold', threshold: 'auto' }

// The transform a spec takes where it states none: threads under a layout
// drawing nodes, and nothing under a tube map, whose fold has no zoom to
// set an `auto` threshold by
export const defaultTransform = (mode: string | undefined) =>
  isBoxMode(mode) ? [] : [THREADS]

// The spec a host states, with GGV's own defaults where it states none: the
// fold to threads, and a track's drawing framed by the view, where a figure
// frames the cut
export const hostStated = (stated: GraphSpec): GraphSpec => ({
  transform: defaultTransform(stated.layout?.mode),
  frame: 'view',
  ...stated,
})

export const foldOf = (spec: GraphSpec) =>
  spec.transform?.find((step): step is FoldStep => step.type === 'fold')

// The transform with its fold step replaced, or dropped where `fold` is
// undefined, the other steps kept in their order
export function transformWith(
  transform: readonly TransformStep[] | undefined,
  fold: FoldStep | undefined,
) {
  const rest = (transform ?? []).filter(step => step.type !== 'fold')
  return fold ? [fold, ...rest] : rest
}

export const sitesOf = (spec: GraphSpec): Sites =>
  foldOf(spec)?.sites === 'open' ? 'open' : 'collapsed'

export function openSitesOf(spec: GraphSpec): readonly SiteSpan[] {
  const sites = foldOf(spec)?.sites
  return typeof sites === 'object' ? sites : []
}

// the bp a tube map folds variants under, the fold step's threshold where it
// states one
export function tubeFoldOf(spec: GraphSpec) {
  const threshold = foldOf(spec)?.threshold
  return typeof threshold === 'number' ? threshold : 0
}

export type TubeMapRoutes = 'each' | 'grouped' | 'bundled'

export const tubeRoutesOf = (spec: GraphSpec): TubeMapRoutes =>
  spec.tubes?.stat === 'route'
    ? 'bundled'
    : spec.tubes?.sort === 'route'
      ? 'grouped'
      : 'each'

export const tubesFor = (routes: TubeMapRoutes) =>
  routes === 'bundled'
    ? { stat: 'route' as const }
    : routes === 'grouped'
      ? { sort: 'route' as const }
      : {}

export const keyPlacementOf = (spec: GraphSpec): KeyPlacement =>
  spec.legend?.show === false ? 'hidden' : (spec.legend?.placement ?? 'column')

export const legendFor = (placement: KeyPlacement) =>
  placement === 'hidden'
    ? { show: false }
    : placement === 'overlay'
      ? { placement }
      : undefined

export const isBoxMode = (mode: string | undefined) =>
  BOX_MODES.some(box => box === mode)

const LEAST_FREQUENCY = 0.05

// A width channel drawn `px` thick, as core reads a thickness back off its
// range's top (nodeThickness): a constant at `px`, or the field over the
// range core gives it at that thickness
export function thickAt(
  channel: NumberChannel<NodeNumberField>,
  px: number,
): NumberChannel<NodeNumberField> {
  const scale = channel.scale ?? {}
  const range =
    channel.field === 'frequency'
      ? [px * LEAST_FREQUENCY, px * DEPTH_SPREAD]
      : channel.field === 'depth' && scale.type === 'sqrt'
        ? depthSqrtScale(1, px).range
        : [MIN_WALKS_PX, px]
  return channel.field === undefined
    ? { value: px }
    : px === NODE_PX
      ? channel
      : { ...channel, scale: { ...scale, range } }
}

// the thickness the spec states for nodes, never a drawing's own default
export const statedThickness = (spec: GraphSpec) =>
  nodeThickness(spec.nodes?.encoding?.strokeWidth)

// Bandage's thick nodes, every one as wide, and its thin links
const BANDAGE_NODES: NumberChannel<NodeNumberField> = { value: 12 }
const BANDAGE_LINKS = { value: LINK_PX }

// Haplotype threads drawn thick, as Bandage draws a node: the most walks in
// the graph this wide
const THREAD_NODES = thickAt(
  { field: 'depth', scale: { type: 'linear' } },
  THREAD_CONTIG_THICKNESS,
)

// What a colour naming neither a field nor a constant paints: by position on
// an anchored graph, its scale's domain kept, and one colour on any other
function autoColor(
  color: ColorChannel<NodeField> | undefined,
  anchored: boolean,
): ColorChannel<NodeField> | undefined {
  return color?.field !== undefined || color?.value !== undefined
    ? color
    : color && anchored
      ? { ...color, field: 'position' }
      : undefined
}

export const isAutoColor = (color: ColorChannel | undefined) =>
  color?.field === undefined && color?.value === undefined

// The spec as GGV draws it on a graph, before core fills its defaults: the
// widths a drawing takes where the spec states none, Bandage's under no fold
// and thick threads under one, the boxes of a tube map clear where no colour
// is stated, and only the width channel the layout's marks take
export function drawnSpec(
  stated: GraphSpec,
  {
    threads,
    anchored,
    clearBoxes,
    region,
  }: {
    threads: boolean
    anchored: boolean
    clearBoxes: boolean
    region?: string
  },
): GraphSpec {
  const spec = hostStated(stated)
  const mode = spec.layout?.mode
  const boxes = isBoxMode(mode)
  const encoding = spec.nodes?.encoding
  const linkEncoding = spec.links?.encoding
  const bandage = !foldOf(spec)
  const nodeWidth =
    encoding?.strokeWidth ??
    (bandage ? BANDAGE_NODES : threads ? THREAD_NODES : undefined)
  const color = autoColor(encoding?.color, anchored)
  const linkWidth =
    linkEncoding?.strokeWidth ?? (bandage ? BANDAGE_LINKS : undefined)
  return {
    ...spec,
    ...(region && !spec.data?.region ? { data: { ...spec.data, region } } : {}),
    nodes: {
      ...spec.nodes,
      encoding: {
        ...encoding,
        color: clearBoxes ? { value: UNIFORM_COLOR } : color,
        strokeWidth: boxes ? undefined : nodeWidth,
        width: boxes ? encoding?.width : undefined,
      },
    },
    links: {
      ...spec.links,
      encoding: { ...linkEncoding, strokeWidth: linkWidth },
    },
  }
}

// whether node widths, as drawn, count the haplotypes through each node
export const widthsCountHaplotypes = (spec: GraphSpec) =>
  isDepthLinear(spec.nodes?.encoding?.strokeWidth)
