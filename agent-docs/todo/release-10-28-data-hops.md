# Releasing 10.28.0: `data.hops`, bp `data.context`, core 21.0.1

Handoff written 2026-12-04. This branch, `refused-key-only`, is finished and
reviewed but not landed, released or deployed.

## What the branch holds

Six commits on local `main`:

- A config value core's reader refuses is dropped alone (`readKept` in
  `src/graphSpec/configSpec.ts`), where its whole top-level slot went.
- Slots take what core's reader takes (`BOUNDS`, `withoutRefused`, `boundedSlot`
  in `src/graphSpec/partSchemas.ts`): refused on a write, named in the console
  and left unset on a load.
- `@jbrowse/bandage-core` 21.0.1.
- The Graph context select's hop count is `data.hops`. `data.context` is bp past
  the region and, stated, overrides the adapter's `context` for GBZ and
  walk-file cuts.

## Checked

- `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm autogen --check` and
  the unit suite (1391 passed) on the last code commit.
- Two Opus reviews: the first three commits were sent back once (a bad value
  must not fail a load), and the whole branch got "ship" after the fractional
  `data.context` fix that became core 21.0.1.
- Not run: `pnpm test:e2e`, and the gates the release tag starts.

## To do, in order

- Rebase onto `main` if it moved, `git merge --ff-only refused-key-only` from
  the primary checkout, push, and wait for the Push workflow to pass:
  `preversion` refuses a commit CI has not passed.
- `pnpm version minor` (10.28.0). The tag publishes to npm and starts
  `gates.yml` (pan-steady, pane-fit, `shoot-figures --compare`).
- Remove the `persistConfigurationNow` workaround in
  `scripts/pan-steady-gate.mjs` once the hosted jbrowse-web has
  jbrowse-components `3275d7df94`, which saves a spec's display settings to the
  session itself.
- Do NOT run `pnpm dep` in `~/src/jbrowse-plugin-list` yet. Hosted `latest` is
  10.26.0, which still takes the pre-10.27 flat keys (`subgraphContext`,
  `layoutMode`, `maxRegionBp` and the rest). About 140 sites in
  jbrowse-components' `website/scripts/specs/graph-*.ts` and jb2hubs' pangenome
  configs use them. Promote only when jbrowse-components branch
  `graph-grammar-respell` and jb2hubs branch `graph-grammar-1027` have landed,
  then deploy the hub configs in the same window and reshoot the graph figures.
  The sequence is in jbrowse-components
  `agent-docs/handoffs/graph-figures-after-plugin-10-8.md` (branch
  `worktree-agent-af292b7035cc479fb` until it lands).

## Release note

The hop count an rGFA segment-row cut follows past the region is `data.hops` (0,
1 or 2 from the select; unset is 1). `data.context` is the bp a cut keeps past
the region's ends, as in bandage-core, and sets that for GBZ and walk-file cuts
over the track's own `context`. No migration: a config or view spec saved on
10.27.0 with a hop count under `data.context` reads it as bp.

## Settled after 10.28.0

- `data.limits.nodes` stays the cut's read limit in core and a drawing limit
  here and in panbandage, so the plugin keeps its adjustable drawing limit.
- The select that writes `data.hops` is labelled **Hops**. jbrowse-components'
  user guide (`graph_genome_view.md`) and the `graph_context_*` figure captions
  in `website/scripts/specs/graph-ecoli.ts` take the new label when the hosted
  bundle does.
- Slots that expose sub-keys core does not take (`tubes.encoding.color`'s
  `names` and `legend`, threads' extra scale keys, links' and deletions'
  `scale.invalid`) are left; `readKept` drops them with a named problem.
- panbandage keeps `data.context` and reads nothing from it; passing it to its
  cut is about one line (`gbzOfData` in `src/query.ts`).

## Already out

- bandage-core 21.0.0 and 21.0.1 on npm.
- panbandage on core 21.0.0 with a 0-based `data.region`, deployed.
- ggbandage's bundle on core 21.0.0, pushed. Neither has taken 21.0.1; both
  state `^21.0.0`, so the next install does.
