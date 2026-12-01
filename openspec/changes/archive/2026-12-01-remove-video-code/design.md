# Design: remove-video-code

Base `abc40b1`. The video side is `brunosouzas-videos` at `ea4dfe3` (its `main`).

## Where the removed files are

Checked on 2026-12-01:

- All 108 code, test and fixture files to delete exist in `brunosouzas-videos` `main`. Many differ only because it imports the package; it also holds the SW-163 scene.
- Every file to delete here, the two specs included, is identical to `ef30ec7`, a commit on `main`.
- Its two specs hold every requirement name of ours, plus those of SW-163.
- `src/brand/` there is this one with only the import paths changed.
- The 37 evidence files are not there, nor are the archived scene changes; its README links to both here at `ef30ec7` (open question 1).

## Deleted

| Path | Note |
|---|---|
| `src/scenes/`, `src/Root.tsx`, `src/index.ts` | scenes, catalogue, kinds, Remotion root |
| `scripts/cli.ts`, `stills.ts`, `render.ts` | scene commands |
| `test/scenes/` | with its helpers (`*-tree.ts`, `text-measure.ts`); no kept test imports them |
| `test/scripts/`: `cli`, `circuit-breaker-topology`, `idempotent-receiver-book`, `idempotent-receiver-mule`, `pub-sub`, `sdd-request-relay`, `sdd-scene-2-files`, `sdd-scene-3-archive` (`.test.ts`) | scene command tests |
| `test/fixtures/`: `sequence-scene.ts`, `takes-scene.ts`, `publish-subscribe-text.json` | used only by scene tests |
| `docs/spikes/`: `2026-10-22-motion-pilot`, `2026-11-12-circuit-breaker-topology`, `2026-11-12-sdd-request-relay`, `2026-11-13-sdd-scene-2-files`, `2026-11-13-sdd-scene-3-archive`, `2026-11-27-idempotent-receiver-book`, `2026-11-27-idempotent-receiver-storyboard`, `2026-11-28-idempotent-receiver-mule` | evidence of scenes |
| `openspec/specs/scene-catalogue`, `scene-rendering` | removed by the archive (`retire_capabilities: true` in `.openspec.yaml`) |

## Kept

- `src/brand/`, `src/pieces/`, `src/fonts/`, `fonts/`, `tokens/` (the `scene.*` and `cast.*` tokens are published and `src/brand/` reads them).
- `scripts/`: `tokens`, `cover`, `png`, `pieces-sheet`, release scripts and every `freeze-*.ts`, including `freeze-scene-rings.ts`, which records how a kept fixture was made and imports no scene.
- `test/pieces/`, `test/tokens/`, `test/package/`, the cover, sheet and PNG tests, and all other fixtures; the circuit-breaker cover goldens are cover-command fixtures.
- `docs/spikes/` of the library: the three `2026-11-06-*`, `2026-11-11-brand-link-icon`, `2026-11-11-presence-formats`, `2026-11-12-sdd-scene-pieces` (pieces made for a scene; its `evidence.ts` imports only kept code), `2026-11-12-supporting-characters`, `2026-11-27-flat-eip-icons`.
- `openspec/changes/archive/`: all of it, as history, scene changes included. Their paths describe the tree of their time.

## Brand behaviour without scenes

Three brand tests import scenes and one scans them. Tests move before the scenes are deleted.

| Test | Change |
|---|---|
| `test/brand/motion.test.ts` | imports `test/fixtures/state-timeline.ts`, a frozen copy of the circuit-breaker timeline (`StateId`, phases, `timeline`; no words), so every frame and expected value stands. It also takes, from `test/scenes/circuit-breaker.test.ts`, the three "State block contents" tests, the two caption tests (without the text-table assertions; describe "Caption at a frame", which also gains "Caption fades in") and the draw and pill frames, as "Pill after its arrow" plus the new "Transition that fires twice" (describe "Pill pop-in frame"): they are the only tests of `blockContents`, `captionAt` and `pillAt` |
| `test/brand/flow-motion.test.ts` | the null-point case uses a literal path through `positionedTokenAt` and `positionedTokenDrawing` instead of the publish-subscribe layout |
| `test/brand/svg-fonts.test.ts` | describe renamed "Sans family mapping for SVG words"; "Every scene word mapped" and the topology re-export assertion go |
| `test/brand/no-colour-literals.test.ts` | scans `src/brand/` only; describe renamed "Component values come from the tokens"; gains "Component source reads the tokens", which reads each component's source as "No ring constant in the component" does |
| `test/brand/flow-components.test.ts` | gains "Flow shapes drawn from the tokens" on the shape data |
| `test/brand/stage-rings.test.ts` | describe renamed "Rings read the scene tokens"; "Existing scenes keep their rings" renamed "Rings of 0.11.0 kept"; gains "Rings drawn over the panel and faded in", which reads the component source and calls `fadeIn` |
| `test/brand/token-radius.test.ts` | comment only |

No kept test renders a component; that was already so. The old "Token change reaches the components" asked for a still: reading the source proves here that outlines, shadows and widths come from the tokens, and render proof is now where videos are rendered. Where a scenario had to be dropped, the requirement is removed and added under a new name, because a `MODIFIED` block cannot drop one.

A dry run on a scratch copy (deletions, `@remotion/cli` removed, a rough version of the first four rows) passed type-check, build and all remaining tests; before the test edits only those four brand tests failed.

## Manifest and configuration

- `package.json`: drop the scripts `stills`, `render`, `studio` and the devDependency `@remotion/cli` (only they used it); update the lock with `npm uninstall @remotion/cli`.
- `remotion`, `@remotion/google-fonts`, `@remotion/paths` (`src/brand/`), `react`, `react-dom` (pieces and tests) and `tsx` stay. `exports`, `files` and `version` do not change.
- `tsconfig.json`, `tsconfig.build.json`, `vitest.config.ts`, `.gitignore`: unchanged. The build includes `src/pieces`, `src/fonts`, the tokens and `scripts/cover.ts`, none of which import removed code.
- Comments in `src/brand/` that name removed commands or scenes stay, so the copy in `brunosouzas-videos` keeps matching. A comment in `ci.yml` about rendering stays too (workflow pushes are the owner's).

## Documents

- `README.md`: no video lead, banner, status, catalogue, scene commands or per-scene sections. The banner becomes `test/fixtures/covers/spec-driven-development.svg`, which a test keeps current. "How a scene is built" becomes "Motion components" (components, `scene.*` tokens, `stageRingRadii`, `MotionPath`). Install, How it works, Decisions, Contributing and Licence (Remotion still applies to `src/brand/`) say where videos are. The emote-spot sentences stay (`illustration-pieces` requires one).
- `AGENTS.md`: intro, layout and commands lose scenes. Rules: the source rule keeps its piece part (ADR 0004) without catalogue scenes and ADR 0005; the render and owner-approves-scene rules become "no scene, Remotion root or video file in this repository (ADR 0012); the owner approves visual changes from renders, no model scores them". Colour meaning stays. New: a change to `src/brand/` must be copied to `brunosouzas-videos` until the package publishes it.
- `openspec/config.yaml` `context`: the same facts.
- `docs/architecture.md`: context and dependency diagrams, no "Rendering a scene", module map, decisions.
- `docs/roadmap.md`: a row for this change; row 2 no longer points to a list below; rows 11 (video on the site), 12 (designer skill for videos) and 15 (published catalogue) marked outside this repository; "Videos per article" replaced (open question 2).

## ADR 0012: videos in their own repository

Options: keep them here; move them to a private repository that depends on the published package (chosen, 2026-12-01); also rewrite history (not now). Decision: the library keeps pieces, cast, tokens, fonts, the cover command and the motion components, to be published as `./motion`; scenes live in `brunosouzas-videos`. Consequences: that repository copies `src/brand/` from `ef30ec7` until then; a new piece needs a release before a video uses it; scene history stays here. ADRs 0001, 0004, 0005 and 0007 are amended, not superseded: Remotion still draws `src/brand/`, the approved-source rule still governs pieces, ADR 0007 still defines the cast, and their scene clauses now apply in the other repository. In ADR 0007 those are "Unchanged from ADR 0005" (neutral videos, caption, gesture vocabulary, 16:9, storyboard gate) and the consequence that EIP video cards start with a storyboard.

## Release and way back

`chore:` releases nothing, and `version` is untouched. The change is archived in the same pull request, after sections 1 to 3 of the tasks, and the final checks run on the archived tree; their boxes are ticked in the archived `tasks.md`. Way back: revert the merge commit.
