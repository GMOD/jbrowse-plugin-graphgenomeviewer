import { LINK_PX, NODE_PX } from '@jbrowse/bandage-core/grammar/channels'
import { walkSpecOf } from '@jbrowse/bandage-core/grammar/resolve'
import {
  MISSING_COLOR,
  UNIFORM_COLOR,
} from '@jbrowse/bandage-core/grammar/scale'

import { THREADS, legendFor, thickAt, tubesFor } from './hostSpec'
import { overlaid } from './specPath'
import { isRecord } from '../isRecord'

import type { RetiredSpelling } from '@jbrowse/core/configuration/configurationSchema'

type Lifted = Record<string, unknown>

const num = (value: unknown) =>
  typeof value === 'number' && Number.isFinite(value) ? value : undefined

const str = (value: unknown) =>
  typeof value === 'string' && value !== '' ? value : undefined

const strings = (value: unknown) =>
  Array.isArray(value)
    ? value.flatMap(item => (typeof item === 'string' ? [item] : []))
    : undefined

const unless = (stated: boolean, lifted: Lifted): Lifted =>
  stated ? lifted : {}

// The old node colour, core's channel with GGV's words: `grey` and
// `uniform` constants, `id` for the node's own field
function nodeColor(color: unknown) {
  const { field, value, scale } = isRecord(color) ? color : {}
  const { scheme, domainMin, domainMax } = isRecord(scale) ? scale : {}
  const min = num(domainMin)
  const max = num(domainMax)
  const domain =
    min !== undefined && max !== undefined
      ? { domainMin: min, domainMax: max }
      : undefined
  return value === 'grey'
    ? { value: MISSING_COLOR }
    : value === 'uniform'
      ? { value: UNIFORM_COLOR }
      : field === 'id'
        ? scheme === 'rainbow'
          ? { field: 'order', scale: { scheme: 'wheel' } }
          : { field: 'node', scale: { type: 'ordinal', scheme: 'random' } }
        : field === 'rank'
          ? { field, scale: { scheme: 'rank' } }
          : field === 'depth' || field === 'length'
            ? { field }
            : field === 'position'
              ? { field, ...(domain ? { scale: domain } : {}) }
              : domain && { scale: domain }
}

const liftColor = (color: unknown): Lifted => {
  const channel = nodeColor(color)
  return channel ? { nodes: { encoding: { color: channel } } } : {}
}

function siteEncoding(site: unknown): Lifted {
  const { thickness, lightness, ticks } = isRecord(site) ? site : {}
  const width = isRecord(thickness) ? thickness.field : undefined
  return {
    sites: {
      ...(width === 'reaching' || width === 'haplotypes'
        ? {
            encoding: {
              strokeWidth: { field: width },
              ...(isRecord(lightness) && lightness.field === 'reaching'
                ? { lightness: { field: 'reaching' } }
                : {}),
            },
          }
        : {}),
      ...unless(isRecord(ticks), { ticks: { show: true } }),
    },
  }
}

// The old `size`: a px number for every node and link at one width, or a
// field nodes widen by around `value` px, with links by walks beside it
function size(value: unknown): Lifted {
  const px = num(value)
  const { field, value: around, links } = isRecord(value) ? value : {}
  const thickness = num(around) ?? NODE_PX
  const channel =
    field === 'walks'
      ? { field: 'depth' as const, scale: { type: 'linear' as const } }
      : field === 'depth'
        ? { field: 'depth' as const, scale: { type: 'sqrt' as const } }
        : field === 'frequency'
          ? { field: 'frequency' as const }
          : { value: thickness }
  return {
    nodes: {
      encoding: {
        strokeWidth:
          px === undefined ? thickAt(channel, thickness) : { value: px },
      },
    },
    links: {
      encoding: {
        strokeWidth:
          links === 'walks'
            ? { field: 'depth', scale: { type: 'linear' } }
            : { value: LINK_PX },
      },
    },
  }
}

const LAYER_PARTS: Readonly<Record<string, readonly string[]>> = {
  paths: ['paths'],
  bubbles: ['bubbles'],
  deletions: ['deletions'],
  genes: ['genes'],
  lengths: ['labels', 'lengths'],
  referenceStrip: ['strip'],
  walkStrip: ['rows'],
  walkRibbons: ['rows', 'ribbons'],
  walkBlocks: ['rows', 'blocks'],
  smallSites: ['sites', 'small'],
}

const nested = (path: readonly string[], leaf: unknown): unknown => {
  const [head, ...rest] = path
  return head === undefined ? leaf : { [head]: nested(rest, leaf) }
}

function layers(value: unknown): Lifted {
  const parts = Object.entries(isRecord(value) ? value : {}).flatMap(
    ([layer, on]) => {
      const path = LAYER_PARTS[layer]
      return path && typeof on === 'boolean' ? [nested(path, { show: on })] : []
    },
  )
  const lifted = parts.reduce<unknown>((into, part) => overlaid(into, part), {})
  return isRecord(lifted) ? lifted : {}
}

// a walk layer, `{ walk, color: { field, scheme, value } }`, as a walks[]
// entry
function walkEntry(layer: unknown) {
  const { walk, color, passes, passNames } = isRecord(layer) ? layer : {}
  const { field, scheme, value } = isRecord(color) ? color : {}
  const name = str(walk)
  return name
    ? walkSpecOf({
        walk: name,
        color: {
          ...(field === 'progress' ||
          field === 'walk' ||
          field === 'reference' ||
          field === 'pass'
            ? { field }
            : {}),
          ...(scheme === 'grey' ||
          scheme === 'blue' ||
          scheme === 'red' ||
          scheme === 'purple' ||
          scheme === 'green' ||
          scheme === 'orange' ||
          scheme === 'rainbow'
            ? { scheme }
            : {}),
          ...(str(value) ? { value: str(value) } : {}),
        },
        ...(Array.isArray(passes)
          ? {
              passes: passes.flatMap(pass =>
                isRecord(pass) &&
                num(pass.start) !== undefined &&
                num(pass.end) !== undefined
                  ? [{ start: num(pass.start) ?? 0, end: num(pass.end) ?? 0 }]
                  : [],
              ),
            }
          : {}),
        ...(strings(passNames) ? { passNames: strings(passNames) } : {}),
      })
    : undefined
}

// walks[] entries, each old walk layer turned to the grammar's
export const walkEntries = (value: unknown) =>
  Array.isArray(value)
    ? value.flatMap(entry =>
        isRecord(entry) && 'walk' in entry ? (walkEntry(entry) ?? []) : [entry],
      )
    : value

// the old rows, `kept: 'lifted'` and `order`, as the grammar's
export function rowsEntry(value: unknown) {
  const { kept, order, ...rest } = isRecord(value) ? value : {}
  return isRecord(value)
    ? {
        ...rest,
        ...(kept === 'lifted'
          ? { kept: ['lifted'] }
          : strings(kept)
            ? { kept: strings(kept) }
            : {}),
        ...(order === 'shared' ? { sort: 'shared' } : {}),
      }
    : value
}

const fold = (step: Record<string, unknown>) => ({
  transform: [{ ...THREADS, ...step }],
})

const sites = (value: unknown): Lifted =>
  value === 'open' ? fold({ sites: 'open' }) : {}

const openSites = (value: unknown): Lifted => {
  const spans = Array.isArray(value)
    ? value.flatMap(site =>
        isRecord(site) &&
        num(site.leaves) !== undefined &&
        num(site.rejoins) !== undefined
          ? [{ leaves: num(site.leaves), rejoins: num(site.rejoins) }]
          : [],
      )
    : []
  return spans.length > 0 ? fold({ sites: spans }) : {}
}

const at =
  (path: readonly string[], read: (value: unknown) => unknown = v => v) =>
  (value: unknown): Lifted => {
    const read_ = read(value)
    const lifted = read_ === undefined ? {} : nested(path, read_)
    return isRecord(lifted) ? lifted : {}
  }

// GGV's spellings before the graph grammar, each as the members of the spec
// it became (bandage-core agent-docs/graph-grammar.md, "From each old
// spelling"). The track display's config declares them retired (ADR-171), and
// a session's view or display state is lifted through the same table.
export const RETIRED_SPELLINGS = {
  layoutMode: at(['layout', 'mode'], str),
  layoutEngine: at(['layout', 'engine'], str),
  layoutQuality: at(['layout', 'quality'], num),
  linearLayout: at(['layout', 'linear'], v =>
    typeof v === 'boolean' ? v : undefined,
  ),
  bubbleSpread: at(['layout', 'spread'], str),
  encoding: (value: unknown): Lifted => {
    const { color, site } = isRecord(value) ? value : {}
    return {
      ...liftColor(color),
      ...(site === undefined ? {} : siteEncoding(site)),
    }
  },
  color: liftColor,
  size,
  connectorThickness: (value: unknown): Lifted =>
    num(value) === undefined || num(value) === LINK_PX
      ? {}
      : { links: { encoding: { strokeWidth: { value: num(value) } } } },
  layers,
  lineEnds: (value: unknown): Lifted =>
    value === 'stop' ? { ends: { show: false } } : {},
  drawing: (value: unknown): Lifted =>
    value === 'bandage' ? { transform: [] } : {},
  sites,
  openSites,
  tubeMapFold: (value: unknown): Lifted => {
    const bp = num(value)
    return bp ? fold({ threshold: bp }) : {}
  },
  tubeMapRoutes: (value: unknown): Lifted => {
    const tubes =
      value === 'bundled' || value === 'grouped' ? tubesFor(value) : {}
    return Object.keys(tubes).length > 0 ? { tubes } : {}
  },
  tubeMapColorBy: at(['tubes', 'encoding', 'color', 'field'], str),
  key: (value: unknown): Lifted => {
    const legend =
      value === 'overlay' || value === 'hidden' ? legendFor(value) : undefined
    return legend ? { legend } : {}
  },
  walkLayers: at(['walks'], walkEntries),
  geneTrackId: at(['genes', 'data', 'track'], str),
  repeatTrackId: at(['repeats', 'data', 'track'], str),
  repeatKey: at(['repeats', 'key'], str),
  referencePath: at(['data', 'reference'], str),
  subgraphHaplotypes: at(['data', 'haplotypes'], strings),
  expandedWalks: at(['data', 'expand'], v => {
    const list = strings(v)
    return list?.length ? list : undefined
  }),
  subgraphContext: at(['data', 'context'], num),
  maxGraphNodes: at(['data', 'limits', 'nodes'], num),
  maxRegionBp: at(['data', 'limits', 'bp'], num),
  paneHeight: at(['height'], num),
  hover: at(['hover'], str),
  links: (value: unknown): Lifted =>
    value === 'walked' || value === 'between' ? { data: { links: value } } : {},
  facet: at(['facet'], v => (typeof v === 'string' ? { field: v } : v)),
  rows: at(['rows'], rowsEntry),
  walks: at(['walks'], walkEntries),
} satisfies Record<string, RetiredSpelling>

export type RetiredName = keyof typeof RETIRED_SPELLINGS

const isRetiredName = (key: string): key is RetiredName =>
  key in RETIRED_SPELLINGS

// What a track display kept as its own state before the grammar, which is
// its config's now
const DISPLAY_STATE: readonly RetiredName[] = [
  'layoutQuality',
  'linearLayout',
  'bubbleSpread',
  'tubeMapFold',
  'tubeMapRoutes',
  'tubeMapColorBy',
  'geneTrackId',
  'repeatTrackId',
  'repeatKey',
  'referencePath',
  'connectorThickness',
  'maxGraphNodes',
  'maxRegionBp',
  'subgraphContext',
  'subgraphHaplotypes',
  'expandedWalks',
  'openSites',
]

// The spec a display's saved state held before the grammar, or undefined
// where it held none
export function retiredDisplayState(snapshot: object) {
  const held = Object.fromEntries(
    Object.entries(snapshot).filter(([key]) =>
      DISPLAY_STATE.some(name => name === key),
    ),
  )
  const { spec } = liftRetired(held, {})
  return isRecord(spec) && Object.keys(spec).length > 0 ? spec : undefined
}

// Each retired spelling `snapshot` holds as the spec it became, laid under
// what `spec` states, which wins
export function liftRetired(snapshot: object, spec: unknown) {
  const lifted = Object.entries(snapshot).reduce<unknown>(
    (into, [key, value]) =>
      isRetiredName(key) && value !== undefined
        ? overlaid(RETIRED_SPELLINGS[key](value), into)
        : into,
    {},
  )
  return { spec: overlaid(lifted, spec) }
}
