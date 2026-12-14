---
name: pan-steady-save-workaround
description:
  scripts/pan-steady-gate.mjs still calls persistConfigurationNow, a workaround
  until the hosted jbrowse-web saves a spec's display settings to the session.
metadata:
  category: ready
  area: gates
  first_move:
    'Check the hosted jbrowse-web holds jbrowse-components `3275d7df94`, then
    delete `persistConfigurationNow` from `scripts/pan-steady-gate.mjs`.'
  order: 5
---

# Drop the pan-steady gate's save workaround

- Left from the 10.28.0 release: `scripts/pan-steady-gate.mjs` calls
  `persistConfigurationNow` because the hosted jbrowse-web did not yet save a
  spec's display settings to the session itself
- jbrowse-components `3275d7df94` does; once the hosted build has it, delete the
  workaround and see the gate still fail on a planted break
