# Tasks

Tests are vitest unit tests (`npx vitest run <file>`).

## 1. Brand tests stop depending on scenes (while the scenes still exist)

- [ ] 1.1 Add `test/fixtures/state-timeline.ts` and change `test/brand/motion.test.ts` as in the design. Verify `npx vitest run test/brand/motion.test.ts` for "Focus changes to the next state", "Between two phases", "Intro and outro", "Pop-in during the intro", "OPEN between its two phases", "Results persist, then reset", "Before the state's first phase"; the arrow, token, countdown and ring tests and the moved caption and `pillAt` tests still pass.
- [ ] 1.2 Change `test/brand/flow-motion.test.ts`: "Stationary path and return placement" and "Token path cannot yield a point" pass without a scene import.
- [ ] 1.3 Change `test/brand/svg-fonts.test.ts`: "Sans mapped, mono kept", "Tree without words" and "Every scene word mapped" pass without a scene import.
- [ ] 1.4 Change `test/brand/no-colour-literals.test.ts` ("Colour literal in a component", "Real sources are clean") and add "Token change reaches the components" to `test/brand/flow-components.test.ts`. Verify both files.
- [ ] 1.5 Update the comment of `test/brand/token-radius.test.ts`; "Default unchanged", "Smaller token" and "Bad radius" pass there, "Source families loaded" and "No Lato left" in `test/brand/fonts.test.ts`, and "Existing scenes keep their rings" and "No ring constant in the component" in `test/brand/stage-rings.test.ts`.

## 2. Remove the video code

- [ ] 2.1 Delete the files of the design's "Deleted" table, except the two specs (the archive removes them). Verify `git diff --name-status origin/main` shows exactly them as deleted and nothing under `src/brand/`, `src/pieces/`, `src/fonts/`, `fonts/` or `tokens/` changed.
- [ ] 2.2 Remove the three scripts and `@remotion/cli` (`npm uninstall @remotion/cli`). Verify `npm ci`, `npm ls @remotion/cli` shows empty, and `package.json` differs from base only in those four lines.

## 3. Documents

- [ ] 3.1 Write ADR 0012; update the ADR index and the status lines of 0001, 0004 and 0005. Verify with `git diff docs/adr` that no other ADR text changed.
- [ ] 3.2 Update `README.md`, `AGENTS.md`, `openspec/config.yaml`, `docs/architecture.md` and `docs/roadmap.md` as in the design. Verify `git grep -nE "src/scenes|src/Root|npm run (stills|render|studio)" -- README.md AGENTS.md openspec/config.yaml docs/architecture.md` finds nothing.
- [ ] 3.3 Check that every relative link in `README.md`, `AGENTS.md`, `docs/*.md`, `docs/adr/` and the kept `docs/spikes/` READMEs names a tracked file (a one-off script; expected output: no broken link).

## 4. Checks on the head to be merged

- [ ] 4.1 `npm ci && npm run typecheck && npm run tokens:check && npm run build && npm test` passes; `openspec validate --all --strict` and `openspec validate --archived` pass.
- [ ] 4.2 The package is unchanged: in clean checkouts of base and head, `npm ci && npm run build && npm pack --dry-run --json`, then SHA-256 of each listed file. Expected: the same file list, and only `package.json` and `README.md` differ.
- [ ] 4.3 Fetch both repositories. Expected: `git diff --quiet ef30ec7 origin/main -- <deleted paths> src/brand` succeeds here, and every deleted non-evidence file exists in `brunosouzas-videos` `origin/main` (`git cat-file -e`, read only). Put the output in the pull request. If either fails, stop: the difference moves first.
- [ ] 4.4 The pull request title is `chore: move the video code to brunosouzas-videos`, with no `Release-As:` or `BREAKING CHANGE` footer (the `Title` check).
