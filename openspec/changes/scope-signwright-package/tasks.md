# Tasks

`[owner]` marks a step only the owner does. Every task here is done before the merge, so the change is archived with all of them ticked; the merge and the steps after it are in `design.md`, "Order", and are not tasks (card SW-273 follows them). Test files are under `test/`; "integration" tests pack or run the real scripts.

## 1. Preconditions

- [x] 1.1 Check no release pull request is open and the name is unused. Verify: `gh pr list -R brunosouzas/signwright --state open --json headRefName` has no `release-please--` branch; `npm view @brunosouzas/signwright` answers `E404`.
- [ ] 1.2 [owner] Confirm the 0.18.0 token is revoked, `NPM_TOKEN` is deleted from the environment `npm` and `signwright` disallows tokens (finish whatever is missing). Verify: the owner's confirmation, from npmjs.com and the environment's settings page.

## 2. Package

- [x] 2.1 Rename in `package.json` and `package-lock.json` (`npm install --package-lock-only`; no version or dependency change; `repository`, `homepage`, `bin` and `publishConfig` stay). In `package/package.test.ts`: "Manifest identity" (unit), also asserting `publishConfig.access`. Verify: `npm ci && npm run build && npm test`, and `git diff 523d162 -- package-lock.json` changes only the two `name` lines.
- [x] 2.2 `PACKAGE_NAME` and comments in `src/fonts/embed.ts`; comments in `src/pieces/index.ts`. Verify: 2.3.
- [x] 2.3 Move `package/package.test.ts` (integration) to the new name and install path, proving: "Subpaths of the installed package"; "Old name does not resolve" (both former names); "Fonts of the installed package" (test "Subpath in the installed package"); "No package of that name above the module" (the copy is named `signwright`); illustration-pieces "Subpath in the installed package" (same test); unchanged "The command runs" ("The cover command runs as a bin"), "No old command" and "Not in the package". Verify: `npm run build && npm test`.
- [x] 2.4 Keep the rest of the modified requirements proven, unchanged tests: "Proof cover carries its faces", "Diagram carries its code face", "Text-free output gets no font style", "Character the faces lack", "Embedding is deterministic" (`scripts/cover.test.ts`, integration); "Root entry stays pure" (`brand/no-colour-literals.test.ts`, unit); "Nothing loads at import" (`pieces/fonts.test.ts`, unit). Verify: `npm test`.

## 3. Release

- [x] 3.1 `scripts/release-publish.sh` (`PACKAGE=@brunosouzas/signwright`) and `release.yml` (tarball `brunosouzas-signwright-$version.tgz`, header and step comments). In `package/release.test.ts` (integration): "Tarball handed to the publish script" ("Hands the publish script the packed tarball and the integrity file"), "npm asked under the manifest name", "npm cannot answer" ("Other bytes, no provenance or an npm error", asserting the full scoped name), "Scoped package published public" ("Absent version: publishes with provenance, then creates the release"). Verify: `npm test`.

## 4. Documentation

- [x] 4.1 Write `docs/adr/0011-scoped-package-name.md` (status, context, options, decision, consequences; supersedes only the package name of ADR 0010), set the status of 0010 and add the index row. Verify: review against `proposal.md`.
- [x] 4.2 `docs/release.md`: new name in the intro, trusted publisher and check commands; replace the first-publication section, its token and its way back with the steps, token and way back of `design.md` (anchors still resolve; no repository or App rename step remains). Verify: it agrees with `design.md`.
- [x] 4.3 New name in `README.md` (npm link, install, subpath table, imports, `npx --package`), `AGENTS.md` (Delivery, verify command, release rule) and the npm node of `docs/architecture.md`; add the roadmap row, mark row 13i (`rename-to-signwright`, released as 0.18.0) delivered, and leave the text of delivered rows as it is. Verify: 5.1.

## 5. Checks before the merge

- [x] 5.1 The unscoped name remains only where history or the old package is meant. Verify: `git grep -lP '(?<![\w/-])signwright(?=@|/(react|fonts|tokens|package))|node_modules/signwright|npm (view|install) signwright|["\x27\x60]signwright["\x27\x60/]|npm<br/>signwright|PACKAGE=signwright|release/signwright-' -- . ':!CHANGELOG.md' ':!docs/spikes' ':!openspec/changes'` lists only files of `docs/adr/`, `docs/release.md` (deprecation, way back, repository name), `docs/roadmap.md`, `test/package/package.test.ts` (negative cases) and `openspec/specs/npm-package/spec.md`; before the archive also `openspec/specs/cover-cli/spec.md` and `openspec/specs/illustration-pieces/spec.md`. Read each remaining line.
- [x] 5.2 No drawn output or brand identifier changed. Verify: `git diff --exit-code 523d162 -- tokens src/brand src/scenes test/fixtures 'src/pieces/*.ts' ':!src/pieces/index.ts'` exits 0; `npm test` (goldens) passes.
- [ ] 5.3 [owner] Push the commits that change `.github/workflows/`; the agent pushes the later commits. Done before 5.4. Verify: the pushed branch holds them and its checks pass.
- [ ] 5.4 Full check: `npm ci && npm run typecheck && npm run tokens:check && npm run build && npm test`, then `openspec archive scope-signwright-package -y` and `openspec validate --all --strict`. All exit 0.
