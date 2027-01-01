import {
  loadAllInFullText,
  loadInFullText,
} from '@jbrowse/bandage-core/abridgedKey'
import { placeholderWalk } from '@jbrowse/bandage-core/hoverText'
import { ContextMenu } from '@jbrowse/core/ui'
import InfoIcon from '@mui/icons-material/Info'
import { observer } from 'mobx-react'

import { cannotLoad, loadsHere } from '../../hollowWalks'
import { nodeLaunchMenuItems } from '../../launchFromGraph/graphMenuItems'

import type { GraphPaneModel } from '../model'
import type { ContextMenuAnchor, MenuItem } from '@jbrowse/core/ui'

// the node a right-click landed on
export type PaneContextAt = ContextMenuAnchor & { nodeId: string }

const AT_POINTER = { x: 0, y: 0 }

const inert = () => {}

// What a hollow walk's menu leads with: Load for its haplotype, or in its
// place why that cannot be read here, then Load for every hollow haplotype
// where a Load can read more than one
function hollowItems(
  model: GraphPaneModel,
  walk: string | undefined,
): MenuItem[] {
  const held = walk === undefined ? undefined : model.hollowHaplotype(walk)
  const hollow = model.hollowHaplotypes
  const refused =
    walk !== undefined && held && !loadsHere(held)
      ? cannotLoad(held, model.walkApp, model.unreadError(walk))
      : undefined
  return held === undefined
    ? []
    : [
        refused
          ? {
              label: refused.label,
              subLabel: refused.under,
              disabled: true,
              onClick: inert,
            }
          : {
              label: loadInFullText(held.haplotype),
              onClick: () => {
                model.loadInFull(held.haplotype)
              },
            },
        ...(hollow.length > 1 &&
        hollow.some(other => other.status === 'loadable')
          ? [
              {
                label: loadAllInFullText(hollow.length),
                onClick: () => {
                  model.loadAllInFull()
                },
              },
            ]
          : []),
      ]
}

// Flat rather than under a "Launch view" submenu, since its two or three items
// are all about the node just clicked
function nodeMenuItems(model: GraphPaneModel, nodeId: string): MenuItem[] {
  const { own, reference, highlight } = model.nodeLaunchTargets(nodeId)
  const node = model.nodeById?.get(nodeId)
  return [
    ...hollowItems(model, node && placeholderWalk(node)),
    {
      label: 'Node details',
      icon: InfoIcon,
      onClick: () => {
        model.showNodeDetails(nodeId)
      },
    },
    ...nodeLaunchMenuItems({
      own,
      reference,
      highlight,
      onShowLinear: target => {
        model.showInLinearView(target)
      },
      onHighlight: model.canHighlightInLinearView
        ? target => {
            model.highlightInLinearView(target)
          }
        : undefined,
    }),
  ]
}

// core's context menu, opened at the pointer itself rather than beside it
export default observer(function PaneContextMenu({
  model,
  at,
  onClose,
}: {
  model: GraphPaneModel
  at: PaneContextAt | undefined
  onClose: () => void
}) {
  return (
    <ContextMenu
      anchor={at}
      offset={AT_POINTER}
      onClose={onClose}
      menuItems={() =>
        at === undefined ? [] : nodeMenuItems(model, at.nodeId)
      }
    />
  )
})
