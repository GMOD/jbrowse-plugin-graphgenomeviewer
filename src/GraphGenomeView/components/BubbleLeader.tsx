import { REFERENCE_STRIP_PX } from '@jbrowse/bandage-core/referenceStrip'
import { observer } from 'mobx-react'

import { insideNodes, unsigned } from '../bubbleLeader'
import { PaneSvgLayer } from './PaneLayer'

import type { GraphPaneModel } from '../model'

// A leader line from a bubble's span on the reference strip to the
// bubble in the drawing, so a bubble in a force layout can be found on the
// reference. Its span is banded in linear views by graphViewHighlights,
// through the pane's leaderHighlight; which bubble it is, see bubbleLeader.

const LEADER_COLOR = '#c2185b'

export function leaderLine(model: GraphPaneModel) {
  const bubble = model.leaderBubble
  const frame = model.hostBpFrame
  const positions = model.layoutResult?.nodePositions
  if (!bubble || !frame || !positions) {
    return undefined
  }
  const { inside, ends } = insideNodes(bubble)
  // the drawn nodes by unsigned id, a node drawn once per strand under both
  const byId = new Map<string, string[]>()
  for (const key of Object.keys(positions)) {
    if (!model.folded.has(key)) {
      byId.set(unsigned(key), [...(byId.get(unsigned(key)) ?? []), key])
    }
  }
  const drawn = (ids: string[]) => ids.flatMap(id => byId.get(id) ?? [])
  // a deletion has no node of its own: its flanks, where its edge runs
  const keys = drawn(inside).length > 0 ? drawn(inside) : drawn(ends)
  const points = keys.flatMap(key => positions[key]!)
  if (points.length === 0) {
    return undefined
  }
  const { scaleX, scaleY, translateX, translateY } = model
  const cx = points.reduce((s, p) => s + p.x, 0) / points.length
  const cy = points.reduce((s, p) => s + p.y, 0) / points.length
  return {
    bubble,
    x1: frame.translateX + (frame.scale * (bubble.start + bubble.end)) / 2,
    y1: REFERENCE_STRIP_PX,
    x2: translateX + scaleX * cx,
    y2: translateY + scaleY * cy,
  }
}

const BubbleLeader = observer(function BubbleLeader({
  model,
}: {
  model: GraphPaneModel
}) {
  const line = leaderLine(model)
  if (!line) {
    return null
  }
  const { x1, y1, x2, y2 } = line
  return (
    <PaneSvgLayer
      model={model}
      zIndex={6}
      overflow="visible"
      testId="graph-bubble-leader"
    >
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={LEADER_COLOR}
        strokeWidth={2}
        strokeDasharray="5 3"
      />
      <circle cx={x1} cy={y1} r={4} fill={LEADER_COLOR} />
      <circle
        cx={x2}
        cy={y2}
        r={5}
        fill="none"
        stroke={LEADER_COLOR}
        strokeWidth={2}
      />
    </PaneSvgLayer>
  )
})

export default BubbleLeader
