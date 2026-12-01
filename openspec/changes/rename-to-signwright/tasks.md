# Tasks

`[owner]` marks a step only the owner does. Order across merge and owner steps: `design.md`. Test files are under `test/`; "integration" tests pack or run the real scripts.

## 1. Gate and preconditions

- [ ] 1.1 [owner] Answer the three open questions at gate 1; adjust specs and tasks to any other answer. Verify: answers recorded in `proposal.md`.
- [ ] 1.2 Check no release pull request is open and the name is unused. Verify: `gh pr list -R brunosouzas/brunosouzas-design-system --state open --json headRefName` has no `release-please--` branch; `npm view signwright` answers `E404`.

## 2. Package and command

- [ ] 2.1 Rename in `package.json` (name, repository, homepage, bin) and `package-lock.json` (`npm install --package-lock-only`, no version or dependency change); add test "Manifest identity" (`package/package.test.ts`, unit). Proves npm-package "Manifest identity". Verify: `npm ci && npm test`.
- [ ] 2.2 Update `package/package.test.ts` (integration) to the new names and prove: "Subpaths of the installed package" (new test), "Old name does not resolve" (new test), "The command runs" ("The cover command runs as a bin"), "No old command" and cover-cli "Not in the package" (test "Not in the package"), illustration-pieces "Subpath in the installed package". Verify: `npm run build && npm test`.
- [ ] 2.3 Set `PACKAGE_NAME` in `src/fonts/embed.ts`; update the comments there and in `src/pieces/index.ts` and `scripts/cover.ts`. Tests in `package/package.test.ts` (integration): "Fonts of the installed package" ("Subpath in the installed package") and new "No package of that name above the module". Verify: `npm run build && npm test`.
- [ ] 2.4 Keep the rest of the moved requirements proven, unchanged tests: "Proof cover carries its faces", "Diagram carries its code face", "Text-free output gets no font style", "Character the faces lack", "Embedding is deterministic" (`scripts/cover.test.ts`, integration); "Root entry stays pure" (`brand/no-colour-literals.test.ts`, unit); "Nothing loads at import" (`pieces/fonts.test.ts`, unit). Verify: `npm test`.

## 3. PNG script

- [ ] 3.1 `scripts/png.ts`: `SIGNWRIGHT_CHROME` and the prefix `signwright-png-`. In `scripts/png.test.ts` (unit): "Browser arguments", "Lookup order", "No browser", new "Old variable ignored". Verify: `npm test`.

## 4. Release

- [ ] 4.1 `scripts/release-publish.sh` (the constant `PACKAGE=signwright`, comment) and `release.yml` (header, tarball name and comment). In `package/release.test.ts` (integration): "Tarball handed to the publish script" ("Hands the publish script the packed tarball and the integrity file"), new "npm asked under the manifest name" (the test takes the expected name from `package.json`), "npm cannot answer" (extend "Other bytes, no provenance or an npm error" to check the name). Verify: `npm test`.
- [ ] 4.2 `RELEASE_APP_BOT` in `release.yml`, comment in `release-please.yml`. In `package/release.test.ts`: "Tag pushed by the app" and "Tag pushed under the former bot name" (integration, the release-app test), "Workflow names the app" (unit, "The workflow hands detect the actor and the release app's bot name"). Verify: `npm test`.

## 5. Documentation

- [ ] 5.1 Write `docs/adr/0010-signwright-name.md` (status, context, options, decision, consequences; brand identifiers and history keep the old names) and its index row. Verify: review against `proposal.md`.
- [ ] 5.2 `docs/release.md`: new names; rewrite the first-version section for signwright's first publication (token permission "All Packages" and its reach, release pull request instead of a hand tag, the trusted publisher added only before the next release because it expires after 2 days unused, deprecation, way back), App and 1Password item names, check commands. Verify: it agrees with `design.md` steps and way back.
- [ ] 5.3 New names in `README.md`, `AGENTS.md` (org mention removed: the package is unscoped), `NOTICE`, `SECURITY.md`, `docs/architecture.md`, `openspec/config.yaml`; add the roadmap row, leaving delivered rows as they are. Verify: 6.1.

## 6. Checks before the merge

- [ ] 6.1 Old names remain only in history, the ADRs, the rename's own documents and the negative tests. Verify: `git grep -lIE '@brunosouzas/design-system|brunosouzas-design-system|brunosouzas-cover|BRUNOSOUZAS_' -- . ':!CHANGELOG.md' ':!docs/spikes' ':!openspec/changes'` lists only `docs/adr/0005-*`, `0006-*`, `0008-*`, `0010-*`, `docs/adr/README.md` (if row 0010 names it), `docs/release.md` (deprecation and way back), `docs/roadmap.md` (delivered row), `test/fixtures/covers/README.md`, `test/package/package.test.ts`, `test/package/release.test.ts`, `test/scripts/png.test.ts`, and, after the archive, `openspec/specs/npm-package/spec.md` and `openspec/specs/cover-cli/spec.md`.
- [ ] 6.2 No drawn output or brand identifier changed. Verify: `git diff --exit-code ef30ec7 -- tokens src/brand src/scenes 'test/fixtures' 'src/pieces/*.ts' ':!src/pieces/index.ts'` prints nothing and exits 0; `npm test` (goldens) passes.
- [ ] 6.3 Full check: `npm ci && npm run typecheck && npm run tokens:check && npm run build && npm test`, then `openspec archive rename-to-signwright -y` and `openspec validate --all --strict`. All exit 0.
- [ ] 6.4 [owner] Push the commits that change `.github/workflows/`. Verify: the pull request's checks pass.

## 7. Merge and publication (after the merge, `design.md` order)

- [ ] 7.1 [owner] Rename the repository, the App and the 1Password item. Verify: `design.md` "Not verified" rows 1 and 2.
- [ ] 7.2 Merge with title `feat!: rename the package to signwright`; update the local remote URL. Verify: `release.yml` stops in `detect`; the release pull request passes row 3.
- [ ] 7.3 [owner] Create the token and `NPM_TOKEN`, merge the release pull request, approve `publish`. Verify: `npm view signwright version` is `0.18.0`; `npm audit signatures` in a scratch folder counts it as attested; tag and release exist.
- [ ] 7.4 [owner] Disallow tokens, revoke the token, delete `NPM_TOKEN`. Verify: the npm settings page and the environment's secret list.
- [ ] 7.5 [owner] Deprecate the old package. Verify: `npm view @brunosouzas/design-system deprecated` shows the pointer.
- [ ] 7.6 [owner] At the next release, add the trusted publisher before approving `publish` (`design.md`, step 10). Verify: that version publishes with provenance. Not needed to archive the change.
