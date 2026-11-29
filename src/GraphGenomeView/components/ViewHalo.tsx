import { observer } from 'mobx-react'

import { PaneSvgLayer, PaneTransformGroup } from './PaneLayer'
import {
  VIEW_HALO_COLOR,
  VIEW_HALO_OPACITY,
  VIEW_HALO_STROKES,
} from '../viewHalo'

import type { GraphPaneModel } from '../model'

// A soft band behind the stretch of the drawn reference the linear view
// shows, under the canvas, so a pan that moves the view along a held drawing
// moves the band along it
const ViewHalo = observer(function ViewHalo({
  model,
}: {
  model: GraphPaneModel
}) {
  const pieces = model.viewHalo
  return pieces.length > 0 ? (
    <PaneSvgLayer model={model} zIndex={0} testId="graph-view-halo">
      <PaneTransformGroup model={model}>
        <path
          d={pieces.map(p => `M${p.x0} ${p.y0}L${p.x1} ${p.y1}`).join('')}
          fill="none"
          stroke={VIEW_HALO_COLOR}
          strokeOpacity={VIEW_HALO_OPACITY}
          strokeWidth={model.contigThickness * VIEW_HALO_STROKES}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </PaneTransformGroup>
    </PaneSvgLayer>
  ) : null
})

export default ViewHalo
