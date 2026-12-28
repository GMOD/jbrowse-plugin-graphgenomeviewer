# Developing

The plugin needs [pnpm](https://pnpm.io/installation) and builds against
`@jbrowse/*` 5.0.0-rc.2, which is also the oldest host it supports, the first
entry in `scripts/hostReleases.mjs`.

```console
pnpm install
pnpm start        # esbuild watch, serves dist/out.js on :9000 with CORS
pnpm build        # code-split ESM bundle
pnpm typecheck    # esbuild strips types without checking them
pnpm lint
```

Serve a JBrowse Web pointed at `config.json`, whose `plugins` entry targets
`http://localhost:9000/dist/out.js`.

`pnpm install` points git at `.githooks`, whose pre-push hook runs
`format:check`, both typechecks and `lint`. Skip it with `git push --no-verify`.

`pnpm typecheck` checks `src` without the test files (`tsconfig.src.json`), and
`pnpm typecheck:tests` the whole of `tsconfig.json`, both with tsrs, TypeScript
7.1's checker. `pnpm lint` is oxlint with type information from oxlint-tsgolint,
configured in `oxlint.config.ts`; `oxlint.plugin.mjs` gives it ESLint's
`no-restricted-syntax` as `local/no-restricted-syntax`, which runs
@jbrowse/display-kit's conformance selectors. A line one of them should pass
says why: `// eslint-disable-next-line local/no-restricted-syntax -- <reason>`.

## Generated docs

[config.md](docs/config.md)'s tables are generated from the config schemas'
`#config`, `#slot` and `#property` docstrings and the live schemas' types and
defaults. `pnpm autogen` rewrites them, and `pnpm autogen --check` names a stale
page without writing; `src/configDoc.test.ts` fails on one. Write a slot's
description in its `#slot` docstring or its `description`, not in the page.

Two more tests hold the hand-written pages to the code:
`src/docExamples.test.ts` fails when a graph spec in a page's `json` example is
one core's reader refuses, and `src/developingDoc.test.ts` when an end-to-end
suite has no row under [Suites](#suites).

## Build output

A host has to serve the whole `dist/` directory, because the entry loads chunks
relative to `import.meta.url`:

- `jbrowse-plugin-graphgenomeviewer.esm.js`: the entry
- `chunks/bandage-layout-<hash>.js`: the Bandage engine (~425 kB), fetched when
  someone first picks the force-directed layout
- `chunks/*.js`: other lazy code

A dynamic `import()` takes no subresource-integrity hash. For pinned bytes,
serve the plugin from an immutable, versioned url you control.

## The core

[@jbrowse/bandage-core](https://github.com/GMOD/bandage-core) holds the layout
engine, renderers and graph logic. To develop both, link a checkout:

```console
pnpm add -D @jbrowse/bandage-core@link:../bandage-core
```

Run `pnpm build` in the core after each change, since the plugin reads its
`dist/`. Before committing, restore `package.json` and the lockfile, then
`pnpm install`.

## Testing

Three tiers, from the cheapest:

```console
pnpm check        # both typechecks and the unit tests importing what differs from origin/main
pnpm check:push   # format, both typechecks, lint and every unit test
pnpm check:gates  # build, the pan-steady, pane-fit and main-thread gates, figures against img/
```

GitHub's Push workflow runs `check:push`'s checks, the build, `host-names`,
`host-compat` and e2e on every push and pull request. `check:gates` opens the
hosted HPRC files in Chrome. It runs on a release tag or by hand in the Gates
workflow, and locally before a change that moves what the track draws. It
rewrites any figure in `img/` that moved and puts an old | new | diff strip for
each in `figure-diffs/`.

```console
pnpm test         # vitest unit tests
pnpm test:e2e     # puppeteer, needs RUN_E2E=1 and a jbrowse-web build
pnpm host-compat  # boots dist/ on hosted JBrowse releases, cuts a graph, draws the track
pnpm host-names   # builds against each supported host's export names
```

- `host-compat` serves `dist/` to a shipped config on each hosted release. It
  catches an RPC argument a released core cannot post, or a re-export the host
  dropped. `pnpm version` runs it, and a publish has to pass. It answers the
  hosted HPRC config with every `walksUri` set to `HPRC_WALKS`
  (`scripts/hostedBrowser.mjs`), the walk file this bundle reads, so a release
  that changes the walk format ships first and the hosted config moves to the
  new file after, together with the store's `latest/`. `--published` reads the
  hosted config as it stands
- `esbuild.mjs` resolves each host import through
  `@jbrowse/core/ReExports/hostShim`, using the installed `@jbrowse/core`'s
  names. `pnpm host-names` builds against every release in
  `scripts/hostReleases.mjs` and jbrowse-components `main`. The oldest release
  there is the support floor, so a dependency bump does not raise it
- On a host that lacks a name at runtime, the bundle holds a stub that throws
  naming the export

## End-to-end tests

Puppeteer boots a real JBrowse Web and loads the built plugin. The host is the
newest release in `scripts/hostReleases.mjs`, here and in CI, fetched once:

```console
host=v5.0.0-rc.2
npx @jbrowse/cli create .test-jbrowse-$host --url \
  https://s3.amazonaws.com/jbrowse.org/code/jb2/$host/jbrowse-web-$host.zip
RUN_E2E=1 pnpm test:e2e
```

- The suite is opt-in because it needs a jbrowse-web static build to serve.
  Without `RUN_E2E=1` it skips and exits clean, so it never blocks a run
- The host has to be at least 5.0.0-rc.2, the support floor in
  `scripts/hostReleases.mjs`. On an older host the plugin throws while
  installing, so every suite dies in setup with a minified
  `e.<something> is not a function`, which looks like a plugin bug
- `setup.ts` greps the served bundles for the API names in `HOST_REQUIRES` and
  throws with the `cp -r` line if one is missing, because a host dir is a copy
  that nothing refreshes (`.test-jbrowse-demos` once sat at 2026-07-24 for two
  weeks). Add to `HOST_REQUIRES` when the plugin picks up another new API
- The suites share one server and one machine, and a full run has flaked under
  load, a different test each time. Treat a single failure as load until a
  second run agrees, and re-run the file alone before believing it

### Env vars

- `RUN_E2E=1`: required to un-skip the suite
- `JBROWSE_TEST_DIR`: a jbrowse-web static dir to serve (default
  `.test-jbrowse-<version>`), such as a build newer than the release. The
  harness writes `config.json`, `test.gfa` and `plugin/` into it, so point it at
  a copy
- `TEST_JBROWSE_VERSION`: names the default dir (the newest release in
  `scripts/hostReleases.mjs` if unset, as `v5.0.0-rc.2`)
- `JBROWSE_PORT` (9876): moves the server, so two sessions can run at once
- `SKIP_BUILD=1`: skips the plugin build and tests whatever `dist/` holds, which
  once made a fixed import look broken

### Host builds

A copy of a local jbrowse-web build, verified on 2026-08-06:

```console
cp -r ~/src/jbrowse-components/products/jbrowse-web/build .test-jbrowse-local
JBROWSE_TEST_DIR=$PWD/.test-jbrowse-local RUN_E2E=1 pnpm test:e2e
```

- Copying a build while something rebuilds it yields a tree with no
  `index.html`, so `serve` shows a directory listing and React never mounts.
  Check that `index.html` and `static/js` exist in the copy
- From a git worktree, set `JBROWSE_TEST_DIR` to a copy of the primary
  checkout's `.test-jbrowse-v5.0.0-rc.2`
- `walkRows` and `walkStrip` skip without a word on a host with no
  `test_data/graphgenomeview/kiv2_eight.gfa`, as CI's has none

### Suites

| suite                        | what only it can prove                                                                                                           |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `forceLayout.test.ts`        | the Bandage WASM engine is fetched at runtime as the hashed sibling chunk, and draws                                             |
| `interaction.test.ts`        | the mouse is wired to hit detection, and a node drag repaints                                                                    |
| `addTrack.test.ts`           | a `.segs.bed.gz` url through File → Open track opens as a drawn `GraphTrack`                                                     |
| `addGbzTrack.test.ts`        | a `.gbz.db` url does the same, finding GRCh38 from `hg38` with no PanSN map                                                      |
| `addWalksTrack.test.ts`      | a `.walks.gz` url does the same, reading `hg38` as the GRCh38 its file name gives                                                |
| `launchAndHover.test.ts`     | the graph track cuts the window, re-cuts past it, and the graph/linear hover sync paints                                         |
| `tubeMap.test.ts`            | both tube map layouts paint, and a GBZ cut draws as a tube map track of a linear view                                            |
| `tubeMapReads.test.ts`       | a GBZ track's GAF reads load through the worker and lay out under its tube map                                                   |
| `walkHover.test.ts`          | hovering a node with walks lifted keeps the view still, since only a browser sizes a key                                         |
| `frontDoor.test.ts`          | Add → Graph genome view's form shows a session graph track in a linear view that draws it, and the empty view closes             |
| `launchOut.test.ts`          | the view menu and a node's context menu open the linear view beside the graph, not on top                                        |
| `pathAnchoredLayout.test.ts` | a graph with no SN/SO/SR tags draws path-anchored, rows by strain, and paints both canvases                                      |
| `walkRows.test.ts`           | the KIV-2 cut draws a bar per haplotype, tiles by a repeat annotation's unit, and reads `<CNV:TR>`                               |
| `walkRowsGap.test.ts`        | a haplotype the cut returns in two pieces draws as one row whose readout names the gap                                           |
| `walkStrip.test.ts`          | walk rows under a force layout, with bars and nodes linked both ways                                                             |
| `hostedGestures.test.ts`     | a force-layout track's drag and ctrl+wheel drive the linear view and the graph follows; a node drag stays the graph's            |
| `facetPanels.test.ts`        | a force track split by walk draws its panels, since only a browser sizes the key before the pane is fitted                       |
| `launchOnScreen.test.ts`     | a graph view launched from a track opens on screen below it and draws                                                            |
| `wideWindow.test.ts`         | a window over the bp cap is drawn from an events file's lines, read in the worker, and a file it can't use is said in the notice |
| `eventHover.test.ts`         | a fold's kept replacement and deletion skip hover with their labels under the default hover, and their flanks with none          |

`tubeMapReads.test.ts` serves `test_data/cactus/`, sequenceTubeMap's cactus
graph with NA12879's reads over nodes 240–280. The whole read set, 51k reads, is
at `~/src/sequenceTubeMapModern/exampleData/cactus-NA12879.gaf.gz`.

### Waiting for a drawn frame

Use `waitForAppReady(page, condition)` from `setup.ts` before a screenshot or an
assertion on what is drawn. It waits for the condition, then for core's
`AppReadyMarker` to read `ready`, which covers every view's `showLoading` and
every display's `displayPhase`, including `LinearGraphDisplay`'s. A wait on
`nodeCount` or a canvas selector passes while the pane still shows "Fetching
subgraph".

### launchAndHover

`launchAndHover.test.ts` serves the `test_data/rgfa_ecoli` tabix fixture behind
a `GfaTabixAdapter` track on a `K12` assembly, opened as its graph display
(`LinearGraphDisplay`), plus a plain BED track derived from the same index. Each
screenshot it writes to `test-screenshots/` is a real browser frame:

| screenshot                                   | shows                                                          |
| -------------------------------------------- | -------------------------------------------------------------- |
| `demo-00-graph-track-in-linear-view`         | the graph cut for the window and drawn under the view's x      |
| `demo-01-graph-hover-highlights-linear-view` | hovering a node paints a band over exactly its reference span  |
| `demo-02-linear-hover-selects-graph-node`    | with the setting on, hovering the plain track selects its node |
| `demo-03-graph-track-recut`                  | navigating past the cut re-cuts the new window                 |
| `demo-04-reference-strip-hover`              | an ordered track's strip block lights the node it draws        |
| `demo-05-bubble-label-hover`                 | a bubble's name lights its span on the strip and the view      |

The test takes hover targets from the model: it projects a node's own mid-point
through the view's scale/translate, which is exact, and checks that the
highlight equals that node's declared span. Sweeping painted pixels flakes,
because the first painted rows are the top edge of the drawn tube, about 4.6
screen px above the centreline, against a 5 px hover threshold.

## Releasing

- `preversion` starts with `pnpm own-deps`, which stops a release while an
  `@gmod` or `@jbrowse` package is behind npm. It holds
  `@jbrowse/mobx-state-tree`: a plugin has to have its host's major version
- `pnpm version` refuses unless the Push workflow passed on the commit
  (`scripts/ci-green.mjs`), so push and let CI finish first
- The core's CI packs the core and runs this plugin's tests on it, on the branch
  here that the core commit names in its `.github/workflows/push.yml`, `main`
  unless it says otherwise
- If the version commit fails with `cannot lock ref 'HEAD'`, another session
  landed mid-run. Rerun after
  `git restore --staged --worktree CHANGELOG.md package.json src/version.ts`
- Tutorials and demos load the plugin from the store's `latest/` url, so an npm
  release reaches them once jbrowse-plugin-list promotes it:

```console
cd ~/src/jbrowse-plugin-list
pnpm dep && pnpm invalidate
```

## Figures

```console
pnpm build
node scripts/shoot-figures.mjs            # every figure in img/
node scripts/shoot-figures.mjs force_mhc  # one
node scripts/shoot-figures.mjs --compare /tmp/diffs  # old | new | diff
```

Every figure in `img/` is a spec in `FIGURES` in `scripts/shoot-figures.mjs`: a
session, an optional action before the shot, and an optional config. The script
refuses to run while `img/` holds an image without one. It serves `dist/` to
jbrowse.org's hosted JBrowse on the HPRC demo's config, unless a figure names
another (`tube_map_reads` uses `test_data/cactus/`). A figure with no host to
read against names a `bandage-figure` spec instead, which core's CLI draws
(`syng_c4` from `test_data/syng/c4.json`).

### Figures shared with ggbandage

[ggbandage](https://github.com/GMOD/ggbandage) draws the same graphs from the
same bandage-core, and its gallery reads the same files. These pairs show one
locus and the same walks, so a change in either reads against the other:

| Here                 | ggbandage gallery | What both show                                |
| -------------------- | ----------------- | --------------------------------------------- |
| `syng_c4`            | `syng_overlay`    | C4 copies as a thread per pass round the ring |
| `force_kiv2_overlay` | `kiv2_overlay`    | KIV-2 expansions as extra loops, 30 kb flanks |
| `force_kiv2_facet`   | `kiv2_walks`      | KIV-2 a panel per walk                        |
| `walk_rows_kiv2`     | `kiv2_rows`       | KIV-2 copy number as walk rows                |

When one of them changes, redraw its partner, or note in the commit why they now
differ. Both read `hprc-v2.1-mc-grch38-f8.GRCh38` from jbrowse.org/demos/hprc.

`node scripts/preview-candidate.mjs '?config=…&session=…' out.png` screenshots
that hosted session with `dist/` served in place of the published bundle, to
check a change before release.
