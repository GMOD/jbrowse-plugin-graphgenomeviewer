import type { MinigraphBubble } from '@jbrowse/bandage-core/bubbles/bubbleLine'

// Which bubble the leader line and its linear-view band follow.

// A bubble's segments by name, as bubbleHalos matches them against the
// graph's node names: source and sink at the ends
export function insideNodes(bubble: MinigraphBubble) {
  const names = bubble.segments.split(',').filter(Boolean)
  return { inside: names.slice(1, -1), ends: [names[0]!, names.at(-1)!] }
}

// a drawn node's id is its name and its strand (90054679+)
export const unsigned = (id: string) =>
  /[+-]$/.test(id) ? id.slice(0, -1) : id

interface LeaderSource {
  hoveredBubble: MinigraphBubble | null
  hoveredNode: string | null
  // the hovered node while hover lights nodes
  litNode: string | null
  selectedNode: string | null
  chosenHover: string
  bubbles: MinigraphBubble[]
}

// As the reference strip picks its span (referenceStripLit): a hovered node
// before a hovered bubble, and with hover off only the selection. A node
// leads to the innermost bubble holding it, the one with the fewest nodes
// inside, since an enclosing bubble holds all of a nested one's.
export function leaderBubble(model: LeaderSource) {
  if (
    model.hoveredNode === null &&
    model.hoveredBubble &&
    model.chosenHover !== 'off'
  ) {
    return model.hoveredBubble
  }
  const node = model.litNode ?? model.selectedNode
  if (node === null) {
    return null
  }
  const name = unsigned(node)
  let best: MinigraphBubble | null = null
  let bestSize = Infinity
  for (const b of model.bubbles) {
    if (!b.covering) {
      const { inside } = insideNodes(b)
      if (inside.includes(name) && inside.length < bestSize) {
        best = b
        bestSize = inside.length
      }
    }
  }
  return best
}
