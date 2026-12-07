import { alpha, useTheme } from '@mui/material'
import { observer } from 'mobx-react'

import { highlightStrokePx } from '../highlightLabels'
import { PaneSvgLayer, PaneTransformGroup } from './PaneLayer'

import type { GraphPaneModel } from '../model'
import type { Theme } from '@mui/material'

// The linear view's highlight bands, carried onto the nodes they cover: a
// wide stroke in the band's own colour, multiplied over the drawing so the
// nodes' own colours still read through it. Their names are LabelLayer's.

const HIGHLIGHT_ALPHA = 0.2
// JBrowse's own highlight colour, for a pane drawn with no app theme
const FALLBACK_HIGHLIGHT = '#FFB11D'

export function highlightInk(
  color: string | undefined,
  palette: Theme['palette'],
) {
  return (
    color ??
    alpha(
      'highlight' in palette ? palette.highlight.main : FALLBACK_HIGHLIGHT,
      HIGHLIGHT_ALPHA,
    )
  )
}

const HighlightSpans = observer(function HighlightSpans({
  model,
}: {
  model: GraphPaneModel
}) {
  const { palette } = useTheme()
  const { highlightSpans, contigThickness } = model
  return highlightSpans.length > 0 ? (
    <PaneSvgLayer
      model={model}
      zIndex={2}
      blend="multiply"
      testId="graph-highlight-spans"
    >
      <PaneTransformGroup model={model}>
        {highlightSpans.map(({ key, color, path }) => (
          <path
            key={key}
            d={path}
            fill="none"
            stroke={highlightInk(color, palette)}
            strokeWidth={highlightStrokePx(contigThickness)}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </PaneTransformGroup>
    </PaneSvgLayer>
  ) : null
})

export default HighlightSpans
