// The clauses pane-fit-gate.mjs holds a locus to, over what its measureIn()
// reads of the page, so a recorded run can be held to them again with a
// planted break

export const DEFAULT_TRACK_HEIGHT = 600
const LEAST_SHARE = 0.9

// The scale is no lower than the locus's floor for the frame drawn. On the
// ruler, which gives the scale across, the scale down is no lower than
// LEAST_SHARE of that, as the layout is made for the height and leaves the frame
// little to flatten, and no loop of more bases than it is wide lies along the
// bar. Framed by the whole cut, every node the scale counts is inside the track.
export function paneFitProblems(m, floors) {
  const floor = m.framesView ? floors.view : floors.cut
  return [
    ...(m.error ? [`error: ${m.error}`] : []),
    ...(m.nodes > 0 ? [] : ['nothing drawn']),
    ...(m.trackFit === 'fit' ? [] : [`sized ${m.trackFit}, not fit`]),
    ...(m.height === DEFAULT_TRACK_HEIGHT
      ? []
      : [`${m.height} px tall, not ${DEFAULT_TRACK_HEIGHT}`]),
    ...(m.counted > 0 ? [] : ['no nodes counted by the scale']),
    // Framed by the view, counted nodes of the cut far from the view run off
    // the track by design, the frame easing them out; what touches the view
    // is held whole by frameClauses.mjs's whole clause instead
    ...(m.framesView
      ? []
      : [
          ...(m.countedTop > 0 ? ['counted nodes run past the top'] : []),
          ...(m.countedBottom > 0 ? ['counted nodes run past the bottom'] : []),
        ]),
    ...(m.scale >= (m.onRuler ? LEAST_SHARE * m.across : floor)
      ? []
      : [
          m.onRuler
            ? `flattened to ${(m.scale / m.across).toFixed(2)} of the scale across`
            : `scale under the floor ${floor}`,
        ]),
    ...(m.flat?.length > 0
      ? [`loops along the bar: ${m.flat.slice(0, 3).join('; ')}`]
      : []),
  ]
}
