// The clauses pan-steady-gate.mjs holds a locus to, each over the states its
// read() takes of the page, so a recorded run can be held to them again with
// a planted break

// core's FOLD_PX (`@jbrowse/bandage-core/foldedCut`), restated here, and the plugin's HOLD_TIMES
export const FOLD_PX = 10
export const HOLD_TIMES = 2

export const same = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a))

export const snapLevel = span =>
  2 ** (Math.ceil(Math.log2(span) * 2 - 1e-9) / 2)

export function wideCut(w) {
  const level = snapLevel(w.span) * HOLD_TIMES
  const centre = Math.round((w.start + w.end) / level) * (level / 2)
  const start = Math.max(w.regionStart, Math.round(centre - 0.75 * level))
  const end = Math.min(w.regionEnd, Math.round(centre + 0.75 * level))
  return `${w.refName}:${start}-${end}`
}

const inside = (cut, w) =>
  cut.cutStart <= w.window.start + 1 && w.window.end <= cut.cutEnd + 1

// Within one cut a drawing framed by the whole cut holds its scale and
// offset; one framed by the view moves them as the view moves, which the
// frame clauses (frameClauses.mjs) hold instead
export function steadyProblems(steps) {
  const problems = []
  const start = steps[0].settled
  steps.forEach(({ atOnce, settled: s, morphed }, i) => {
    if (s.error) {
      problems.push(`step ${i}: ${s.error}`)
    }
    for (const key of ['cut', 'hash', 'graphId', 'layoutId', 'scale']) {
      if (s[key] === undefined) {
        problems.push(`step ${i}: no ${key} once settled`)
      }
    }
    // of a drawing on the ruler, what a base takes on screen, whatever the cut
    const measure =
      atOnce?.pxPerBase !== undefined && s.pxPerBase !== undefined
        ? 'pxPerBase'
        : 'scale'
    if (
      atOnce &&
      (measure === 'pxPerBase' || atOnce.cut === s.cut) &&
      !same(atOnce[measure], s[measure])
    ) {
      problems.push(
        `step ${i}: ${measure} ${atOnce[measure]} then ${s[measure]}`,
      )
    }
    if (atOnce && atOnce.height !== s.height) {
      problems.push(`step ${i}: height ${atOnce.height} then ${s.height}`)
    }
    if (s.height !== start.height) {
      problems.push(`step ${i}: height ${s.height}, began ${start.height}`)
    }
    const before = steps[i - 1]?.settled
    const holdsFrame = !s.framesView
    if (
      before &&
      holdsFrame &&
      before.cut === s.cut &&
      !same(before.scale, s.scale)
    ) {
      problems.push(
        `step ${i}: scale ${before.scale} then ${s.scale} in one cut`,
      )
    }
    if (
      before &&
      before.window.bpPerPx === s.window.bpPerPx &&
      inside(before, s) &&
      before.cut !== s.cut
    ) {
      problems.push(
        `step ${i}: re-cut ${before.cut} to ${s.cut} with the view inside it`,
      )
    }
    if (before && before.cut === s.cut && before.hash !== s.hash) {
      problems.push(
        `step ${i}: positions ${before.hash} then ${s.hash} in one cut`,
      )
    }
    if (before && before.cut === s.cut && before.graphId !== s.graphId) {
      problems.push(`step ${i}: ${s.cut} fetched again inside it`)
    }
    if (before && before.cut === s.cut && before.layoutId !== s.layoutId) {
      problems.push(`step ${i}: ${s.cut} laid out again inside it`)
    }
    if (
      before &&
      holdsFrame &&
      before.cut === s.cut &&
      !same(before.translateY, s.translateY)
    ) {
      problems.push(
        `step ${i}: translateY ${before.translateY} then ${s.translateY} in one cut`,
      )
    }
    if (before && before.cut !== s.cut && !morphed) {
      problems.push(`step ${i}: no morph into ${s.cut}`)
    }
    if (s.morphing) {
      problems.push(`step ${i}: still morphing once settled`)
    }
  })
  return problems
}

export function freshProblems(fresh) {
  const wide = fresh.window && wideCut(fresh.window)
  return fresh.cut !== undefined && wide !== undefined && fresh.cut === wide
    ? []
    : [
        `fresh open at ${fresh.region} cut ${fresh.cut} (${fresh.cutRung}), its wide cut ${wide}`,
      ]
}

export function handoverProblems(step, fresh) {
  return [step.cut, fresh.cut, step.hash, fresh.hash].includes(undefined)
    ? [
        `hand-over at ${step.region}: cut ${step.cut} positions ${step.hash}, a fresh open's cut ${fresh.cut} positions ${fresh.hash}`,
      ]
    : fresh.cut !== step.cut
      ? [
          `hand-over to ${step.cut} at ${step.region}: a fresh open there cuts ${fresh.cut}`,
        ]
      : fresh.hash !== step.hash
        ? [
            `hand-over to ${step.cut}: positions ${step.hash}, a fresh open's ${fresh.hash}`,
          ]
        : []
}

// Whether a reopened session drawing the saved cut tells a restore from a
// fresh cut: not where the cut held at the last view is that view's own wide
// cut, which a fresh open there makes too
export const sessionBites = last => last.cut !== wideCut(last.window)

export function sessionProblems(panned, reopened) {
  const differs = ['cut', 'cutFoldBp', 'height', 'hash', 'frame'].filter(
    key =>
      panned[key] === undefined ||
      reopened[key] === undefined ||
      panned[key] !== reopened[key],
  )
  return [
    ...differs.map(
      key => `reopened session ${key} ${reopened[key]}, saved ${panned[key]}`,
    ),
    ...['scale', 'translateX', 'translateY'].flatMap(key =>
      panned[key] !== undefined &&
      reopened[key] !== undefined &&
      same(panned[key], reopened[key])
        ? []
        : [`reopened session ${key} ${reopened[key]}, saved ${panned[key]}`],
    ),
  ]
}

const UNIT_BP = { bp: 1, kb: 1000, Mb: 1_000_000 }

// The key states a fold in one line, "{n} variants under {bp} hidden, ...", and
// its threshold is the fold the cut holds, as rounded for print
export function keyFoldProblems(lines, cutFoldBp) {
  const stated = lines.map(line => {
    const m = /^[\d,]+ variants? under ([\d.,]+) (bp|kb|Mb) hidden\b/.exec(line)
    return m ? Number(m[1].replaceAll(',', '')) * UNIT_BP[m[2]] : undefined
  })
  return lines.length > 1
    ? [`key lines about what is folded: ${lines.join('; ')}`]
    : lines.flatMap((line, i) =>
        stated[i] === undefined
          ? [
              `key line about what is folded not in the fold's one form: ${line}`,
            ]
          : cutFoldBp !== undefined &&
              Math.abs(stated[i] - cutFoldBp) <= Math.max(1, 0.05 * cutFoldBp)
            ? []
            : [
                `key line states a fold under ${stated[i]} bp where the cut holds ${cutFoldBp}`,
              ],
      )
}

// Each zoom's held fold within twice the fold its view wants, drawn as held
// and stated, if at all, by the fold's one key line, and, each way, a fold
// held over at least one step: one that folds anew at every step holds nothing
export function zoomProblems(zooms, way) {
  const folds = zooms.map(z => z.cutFoldBp)
  const refolds = folds.filter((fold, i) => i > 0 && fold !== folds[i - 1])
  return [
    ...zooms.flatMap((z, i) => {
      const want = (FOLD_PX * snapLevel(z.window.span)) / z.window.width
      const ratio = z.cutFoldBp / want
      return [
        ...(ratio > 0.5 && ratio < 2
          ? []
          : [
              `zoom ${way} ${i}: fold ${z.cutFoldBp} held where the view wants ${want.toFixed(1)}`,
            ]),
        ...(z.cutFoldBp !== undefined && z.graphFoldBp === z.cutFoldBp
          ? []
          : [
              `zoom ${way} ${i}: the graph folds ${z.graphFoldBp} bp, the cut holds ${z.cutFoldBp}`,
            ]),
        ...keyFoldProblems(z.keyFoldLines ?? [], z.cutFoldBp).map(
          problem => `zoom ${way} ${i}: ${problem}`,
        ),
      ]
    }),
    ...(zooms.length > 2 && refolds.length === zooms.length - 1
      ? [`zoom ${way}: folded anew at every step, ${folds.join('/')}`]
      : []),
  ]
}
