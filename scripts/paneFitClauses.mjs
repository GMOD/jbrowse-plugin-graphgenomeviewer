// The clauses pane-fit-gate.mjs holds a locus to, over what its measureIn()
// reads of the page, so a recorded run can be held to them again with a
// planted break

export const DEFAULT_TRACK_HEIGHT = 600

// The scale is no lower than the locus's floor for the frame drawn, but on the
// ruler, which gives it: frameClauses.mjs holds that one to the ruler. Framed
// by the whole cut, every node the scale counts is inside the track.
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
    ...(m.onRuler || m.scale >= floor
      ? []
      : [`scale under the floor ${floor}`]),
  ]
}
