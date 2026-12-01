# Tasks

Tests are vitest unit tests (`npx vitest run <file>`).

## 1. Brand tests stop depending on scenes (while the scenes still exist)

- [x] 1.1 Add `test/fixtures/state-timeline.ts` and change `test/brand/motion.test.ts` as in the design. Verify `npx vitest run test/brand/motion.test.ts` for "Focus changes to the next state", "Between two phases", "Intro and outro", "Pop-in during the intro", "OPEN between its two phases", "Results persist, then reset", "Before the state's first phase"; "Caption follows the active state", "Caption fades in", "Caption outside phases", "Pill after its arrow" and "Transition that fires twice"; the arrow, token, countdown and ring-radii tests still pass.
- [x] 1.2 Change `test/brand/flow-motion.test.ts`: "Stationary path and return placement" and "Token path cannot yield a point" pass without a scene import.
- [x] 1.3 Change `test/brand/svg-fonts.test.ts`: describe "Sans family mapping for SVG words": "Sans mapped, mono kept" and "Tree without words" pass without a scene import.
- [x] 1.4 Change `test/brand/no-colour-literals.test.ts` as in the design ("Colour literal in a component", "Real sources are clean", "Component source reads the tokens") and add "Flow shapes drawn from the tokens" to `test/brand/flow-components.test.ts`. Verify both files; "Component source reads the tokens" fails when one `outline.small` of a listed component is replaced by `3` in a scratch edit.
- [x] 1.5 Rename in `test/brand/stage-rings.test.ts` the describe to "Rings read the scene tokens" and its tests ("Rings of 0.11.0 kept", "No ring constant in the component"), add "Rings drawn over the panel and faded in" there, and update the comment of `test/brand/token-radius.test.ts`; "Default unchanged", "Smaller token" and "Bad radius" pass there, and "Source families loaded" and "No Lato left" in `test/brand/fonts.test.ts`.
- [x] 1.6 For `illustration-pieces`, "Frozen outputs after the change": `npx vitest run test/pieces/frozen.test.ts test/brand/stage-rings.test.ts test/scripts/cover.test.ts test/pieces/brand-pieces.test.ts` passes; "Stamp calls of 0.12.0 unchanged" is the stamp test of `test/pieces/frozen.test.ts`.

## 2. Remove the video code

- [x] 2.1 Delete the files of the design's "Deleted" table, except the two specs (the archive removes them). Verify `git diff --name-status origin/main...HEAD` shows exactly them as deleted and nothing under `src/brand/`, `src/pieces/`, `src/fonts/`, `fonts/` or `tokens/` changed.
- [x] 2.2 Remove the three scripts and `@remotion/cli` (`npm uninstall @remotion/cli`). Verify `npm ci`, `npm ls @remotion/cli` shows empty, and `package.json` differs from base only in those four lines.

## 3. Documents

- [x] 3.1 Write ADR 0012; update the ADR index and the status lines of 0001, 0004, 0005 and 0007. Verify with `git diff docs/adr` that no other ADR text changed.
- [x] 3.2 Update `README.md`, `AGENTS.md`, `openspec/config.yaml`, `docs/architecture.md` and `docs/roadmap.md` as in the design. Verify `git grep -nE "src/scenes|src/Root|npm run (stills|render|studio)" -- README.md AGENTS.md openspec/config.yaml docs/architecture.md` finds nothing.

## 4. Archive

- [x] 4.1 With sections 1 to 3 ticked, run `openspec archive remove-video-code -y`. Expected: `motion-components` 5 added, 5 modified, 4 removed; `illustration-pieces` 1 modified; `scene-catalogue` and `scene-rendering` retired; the change is under `openspec/changes/archive/`. The warning that this task and section 5 are incomplete is expected. Do not push between this task and 5.6: tick this task in the archived file, run 5.1 to 5.5 locally, tick them and 5.6, then push.

## 5. Checks on the head to be merged (after the archive; tick them in the archived file)

- [x] 5.1 `npm ci && npm run typecheck && npm run tokens:check && npm run build && npm test` passes.
- [x] 5.2 The package is unchanged: in clean checkouts of base and head, `npm ci && npm run build && npm pack --dry-run --json`, then SHA-256 of each listed file. Expected: the same file list, and only `package.json` and `README.md` differ.
- [x] 5.3 Fetch both repositories. Expected: `git diff --quiet ef30ec7 origin/main -- <deleted paths> src/brand` succeeds here, and every deleted non-evidence file exists in `brunosouzas-videos` `origin/main` (`git cat-file -e`, read only). Put the output in the pull request. If either fails, stop: the difference moves first.
- [x] 5.4 Check that every relative link in `README.md`, `AGENTS.md`, `docs/*.md`, `docs/adr/` and the kept `docs/spikes/` READMEs names a tracked file and that every in-page anchor of `README.md` names a heading (a one-off script; expected output: no broken link or anchor).
- [x] 5.5 The pull request title is `chore: move the video code to brunosouzas-videos`, with no `Release-As:` or `BREAKING CHANGE` footer (the `Title` check).
- [x] 5.6 With every box ticked, `openspec validate --all --strict` and `openspec validate --archived` pass.
