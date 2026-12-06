import {
  HOLLOW_DETAILS_BODY_TEXT,
  loadedInFullText,
  loadingText,
} from '@jbrowse/bandage-core/abridgedKey'
import { Button, Paper, Typography } from '@mui/material'
import { observer } from 'mobx-react'
import { makeStyles } from 'tss-react/mui'

import { canLoad, cannotLoad, hollowLabel, hollowTitle } from '../hollowWalks'
import { hollowPanes } from './hollowPanes'

import type { HollowWalkWidgetModel } from './index'

const useStyles = makeStyles()({
  paper: {
    padding: 16,
    margin: 8,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 8,
  },
})

// What a click on a hollow stretch opens: for a haplotype a Load can read,
// that only its length was read to keep the region quick, where the stretch
// sits and Load; for any other, where it sits and why it cannot be read
// here, with no claim that it was left out for speed. Once the haplotype is
// read in full it says so, once the drawing that reads it has landed.
const HollowWalkWidget = observer(function HollowWalkWidget({
  model,
}: {
  model: HollowWalkWidgetModel
}) {
  const { classes } = useStyles()
  const { walk, bp, place } = model
  const pane = hollowPanes.get(model.pane)
  const haplotype = hollowLabel(walk)
  const held = pane?.hollowHaplotype(walk)
  const loading = pane?.loadingInFull === haplotype
  const reason =
    pane && held && held.status !== 'loadable'
      ? cannotLoad(held, pane.walkApp, pane.unreadError(walk))
      : undefined
  return (
    <Paper className={classes.paper} data-testid="graph-hollow-details">
      {pane?.hollowKnown && !held ? (
        <Typography>
          {loading ? loadingText(haplotype) : loadedInFullText(haplotype)}
        </Typography>
      ) : (
        <>
          {held ? (
            <Typography variant="subtitle1" component="h2">
              {hollowTitle(held, bp)}
            </Typography>
          ) : null}
          {held?.status === 'loadable' ? (
            <Typography variant="body2">{HOLLOW_DETAILS_BODY_TEXT}</Typography>
          ) : null}
          {place ? <Typography variant="body2">{place}</Typography> : null}
          {reason ? (
            <div data-testid="graph-hollow-reason">
              <Typography variant="body2">{reason.label}</Typography>
              <Typography variant="caption">{reason.under}</Typography>
            </div>
          ) : pane && held ? (
            <Button
              variant="contained"
              size="small"
              disabled={loading}
              data-testid="graph-hollow-load"
              onClick={() => {
                pane.loadInFull(haplotype)
              }}
            >
              {loading ? loadingText(haplotype) : canLoad(held).label}
            </Button>
          ) : null}
        </>
      )}
    </Paper>
  )
})

export default HollowWalkWidget
