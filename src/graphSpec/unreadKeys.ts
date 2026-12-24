import { resolveGraphSpec } from '@jbrowse/bandage-core/grammar/resolve'

import { withGeneColor } from './specPath'

import type { Graph } from '@jbrowse/bandage-core'
import type { GraphSpec } from '@jbrowse/bandage-core/grammar/spec'

type Fallback = ReturnType<typeof resolveGraphSpec>['fallbacks'][number]

// The fallbacks a config's own keys cause, whatever the window. Core names
// more: a walk or haplotype this cut lacks, which the next window may hold, and
// a key of a part or layout that is off, which a menu leaves behind and picks
// up again
const OF_THE_CONFIG: ReadonlySet<Fallback['code']> = new Set([
  'color-shared',
  'key-shared',
  'log-from-zero',
  'needs-domain',
  'needs-field',
  'needs-ordinal-scale',
  'needs-plain-band',
  'scale-unread',
  'walk-repeated',
])

// What a menu can leave without the field it needs: the panels' columns as they
// go from walks to samples, and the loop names' colour as the nodes change theirs
const LEFT_BY_A_MENU = new Set([
  'facet.columns',
  'labels.loops.encoding.color.field',
])

// The keys `stated` holds that change nothing drawn, each in core's words. The
// genes' colour is left out, as geneColorSource reads it and not core
export const unreadKeys = (stated: GraphSpec, graph: Graph) => [
  ...new Set(
    resolveGraphSpec(withGeneColor(stated, undefined), graph)
      .fallbacks.filter(
        ({ code, level, path }) =>
          level !== 'default' &&
          OF_THE_CONFIG.has(code) &&
          !LEFT_BY_A_MENU.has(path),
      )
      .map(({ path, reason }) => `${path} ${reason}`),
  ),
]
