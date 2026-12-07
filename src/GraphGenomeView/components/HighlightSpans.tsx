import { HALO_FACTOR } from '@jbrowse/bandage-core/labelLayout'
import { alpha, useTheme } from '@mui/material'
import { observer } from 'mobx-react'

import { PaneSvgLayer, PaneTransformGroup, paneLayerStyle } from './PaneLayer'

import type { GraphPaneModel } from '../model'

// The linear view's highlight bands, carried onto the nodes they cover: a
// wide stroke in the band's own colour, multiplied over the drawing so the
// nodes' own colours still read through it, and the band's label over it
// unless a gene's own name already says it.

const HIGHLIGHT_ALPHA = 0.2
const WIDTH_FACTOR = 1.6
const MAX_OVERHANG_PX = 24
const LABEL_PX = 11

const HighlightSpans = observer(function HighlightSpans({
  model,
}: {
  model: GraphPaneModel
}) {
  const theme = useTheme()
  const { highlightSpans, scaleX, scaleY, translateX, translateY } = model
  if (highlightSpans.length === 0) {
    return null
  }
  const thickness = model.contigThickness
  const width = Math.min(
    thickness * HALO_FACTOR * WIDTH_FACTOR,
    thickness + MAX_OVERHANG_PX,
  )
  const geneNames = new Set(model.genePins.map(pin => pin.gene.name))
  const fallback = alpha(theme.palette.highlight.main, HIGHLIGHT_ALPHA)
  return (
    <>
      <div style={{ ...paneLayerStyle(2), mixBlendMode: 'multiply' }}>
        <PaneSvgLayer model={model} zIndex={0} testId="graph-highlight-spans">
          <PaneTransformGroup model={model}>
            {highlightSpans.map(({ region, path }) => (
              <path
                key={`${region.refName}:${region.start}-${region.end}`}
                d={path}
                fill="none"
                stroke={region.color ?? fallback}
                strokeWidth={width}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </PaneTransformGroup>
        </PaneSvgLayer>
      </div>
      <PaneSvgLayer model={model} zIndex={2}>
        {highlightSpans.map(({ region, labelAt }) =>
          region.label && !geneNames.has(region.label) ? (
            <text
              key={`${region.refName}:${region.start}-${region.end}:label`}
              x={translateX + scaleX * labelAt.x}
              y={Math.max(
                LABEL_PX,
                translateY + scaleY * labelAt.y - width / 2 - 3,
              )}
              textAnchor="middle"
              fontSize={LABEL_PX}
              fontFamily={theme.typography.fontFamily}
              fill={theme.palette.text.primary}
              stroke={theme.palette.background.paper}
              strokeWidth={3}
              strokeLinejoin="round"
              paintOrder="stroke"
            >
              {region.label}
            </text>
          ) : null,
        )}
      </PaneSvgLayer>
    </>
  )
})

export default HighlightSpans
