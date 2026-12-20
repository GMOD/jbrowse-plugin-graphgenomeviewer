import { getSession } from '@jbrowse/core/util'
import { alpha } from '@mui/material'
import { observer } from 'mobx-react'
import { makeStyles } from 'tss-react/mui'

import { graphViewHighlights } from './graphViewHighlights'

import type { HighlightRegion } from './graphViewHighlights'
import type { LinearGenomeViewModel } from '@jbrowse/plugin-linear-genome-view'

const LEADER_COLOR = '#c2185b'
const LEADER_GAP = 4

const useStyles = makeStyles()(theme => ({
  highlight: {
    height: '100%',
    position: 'absolute',
    background: alpha(theme.palette.primary.main, 0.08),
    borderLeft: `1px solid ${alpha(theme.palette.primary.main, 0.4)}`,
    borderRight: `1px solid ${alpha(theme.palette.primary.main, 0.4)}`,
    pointerEvents: 'none',
    zIndex: 10,
  },
  // A graph's leader bubble, an outline with no fill so the cells
  // inside keep their color
  leader: {
    height: '100%',
    position: 'absolute',
    boxSizing: 'border-box',
    border: `2px solid ${LEADER_COLOR}`,
    pointerEvents: 'none',
    zIndex: 10,
  },
}))

// One band over the linear view for a hovered graph node. `getHighlightCoords`
// is the LGV's own projection — it canonicalizes the refName and floors the
// width to 3 px, so a pure insertion (a zero-length reference span) still shows
// as a mark rather than vanishing.
const Highlight = observer(function Highlight({
  model,
  region,
  leader,
}: {
  model: LinearGenomeViewModel
  region: HighlightRegion
  leader: boolean
}) {
  const { classes } = useStyles()
  const coords = model.getHighlightCoords(region)
  return coords ? (
    <div
      data-testid={leader ? 'graph-leader-highlight' : 'graph-node-highlight'}
      className={leader ? classes.leader : classes.highlight}
      // the leader's outline stands LEADER_GAP px outside the span, so even
      // a 3 px insertion keeps its cells in view inside it
      style={
        leader
          ? {
              left: coords.left - LEADER_GAP,
              width: coords.width + 2 * LEADER_GAP,
            }
          : { left: coords.left, width: coords.width }
      }
    />
  ) : null
})

const GraphNodeHighlight = observer(function GraphNodeHighlight({
  model,
}: {
  model: LinearGenomeViewModel
}) {
  const { views } = getSession(model)
  return (
    <>
      {graphViewHighlights([...views], model.id, model.assemblyNames).map(
        ({ key, region, kind }) => (
          <Highlight
            key={`graph-hover-${key}`}
            model={model}
            region={region}
            leader={kind === 'leader'}
          />
        ),
      )}
    </>
  )
})

export default GraphNodeHighlight
