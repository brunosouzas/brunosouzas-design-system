# Rename to signwright

## Why

The owner wants the product to have a name of the same family as his tools (mulesmith, hearth, ...), not one tied to his own name. The brand it draws stays his. He confirmed `signwright` (Linear SW-273).

## What Changes

- **BREAKING** npm package `@brunosouzas/design-system` becomes the unscoped `signwright`, with the same subpaths. Versions continue: the next release is 0.18.0.
- **BREAKING** the command `brunosouzas-cover` becomes `signwright-cover`.
- The repository `brunosouzas/brunosouzas-design-system` becomes `brunosouzas/signwright`; every current reference follows (package metadata, release workflows and script, font lookup, NOTICE, SECURITY.md, README, AGENTS.md, docs, `openspec/config.yaml`, tests).
- The repository-only PNG script reads `SIGNWRIGHT_CHROME` (open question 2); its temporary folder prefix becomes `signwright-png-`.
- The release GitHub App becomes `brunosouzas-signwright-release` (open question 3).
- ADR 0010 records the rename; `docs/release.md` covers signwright's first publication.
- The old package stays on npm; the owner deprecates it with a pointer to `signwright`.
- Owner-only steps: rename the repository and the release App, first publication (short-lived token), trusted publisher, deprecation. Order in `design.md`.

Unchanged: brand identifiers (the `brunosouzas` link icon with its title and description, brunosouzas.com where it describes the brand), tokens, the `--ds-` CSS prefix. No drawn output byte changes. History stays: `CHANGELOG.md`, the text of accepted ADRs, archived changes, `docs/spikes/`, and the command in `test/fixtures/covers/README.md` that rebuilds an old baseline from the old package.

## Out of scope

- Consumers, each in its own later pull request: brunosouzas.com (pins 0.17.0, README commands), stackledger (pins 0.11.0), brunosouzas-content (cover commands), brunosouzas-videos (pins 0.17.0), atelier's design skills, the owner's vault.
- Moving video code out of this repository (SW-272) and publishing the motion components.
- Any change to what the pieces or the cover command draw.

## Capabilities

### New Capabilities
- `npm-package`: the names the package is installed, imported, run and released under.

### Modified Capabilities
- `cover-cli`: the fonts subpath, the `bin` name and the PNG script's environment variable.
- `illustration-pieces`: the fonts subpath.

## Impact

`package.json`, `package-lock.json`, `.github/workflows/release.yml` and `release-please.yml` (the owner pushes workflow changes), `scripts/release-publish.sh`, `scripts/png.ts`, `scripts/cover.ts` (comment), `src/fonts/embed.ts`, `src/pieces/index.ts` (comment), `test/package/`, `test/scripts/png.test.ts`. No new dependency. Every consumer must change its dependency, imports and command to get 0.18.0 or later; pinned older versions keep working.

## Open questions (gate 1)

Answered by the owner at gate 1 on 2026-12-01 ("Aprovo", approving commit dc1a1d2 with the three recommendations): no alias; `SIGNWRIGHT_CHROME`; the App becomes `brunosouzas-signwright-release`.

1. **Compatibility alias?** Recommended: none. No `brunosouzas-cover` bin in `signwright` and no shim release of the old package.
2. **`BRUNOSOUZAS_CHROME`?** Recommended: `SIGNWRIGHT_CHROME`, no alias (repository-only script).
3. **Release App name?** Recommended: rename it `brunosouzas-signwright-release` (`RELEASE_APP_BOT` and its test follow), keeping its App ID and key. It follows the `brunosouzas-<repository>-release` convention of the `engineering` skill: the App is the owner's own infrastructure, not part of the product. The alternative, `signwright-release`, drops the owner's name and departs from the convention.

## Implicit requirements

- **Errors and invalid input:** requirements "Old name does not resolve", "No old command", "Fonts found by the package name", "npm cannot answer"; a failed first publication is covered by the way back in `design.md`.
- **Limits:** n/a, no input or size changes. Whether npm accepts the unscoped name is not verified (`design.md`).
- **Repetition and idempotency:** existing release behaviour (a re-run finishes a partial release without publishing twice) is unchanged and keeps its tests.
- **Concurrency:** n/a for code, the release concurrency groups do not change; the order of merge and owner steps is in `design.md`.
- **Security:** the first publication needs a short-lived npm token with write access to all the account's packages (wider than the one used for 0.1.0, which was scoped), held only in the `npm` environment and revoked right after; then tokens are disallowed and releases use trusted publishing, with provenance (`design.md`, `docs/release.md`).
- **Logs and observability:** n/a, no log changes beyond the new names in existing messages.

## Documentation

- Repository: `README.md`, `AGENTS.md`, `NOTICE`, `SECURITY.md`, `docs/architecture.md`, `docs/release.md`, `docs/roadmap.md` (a row for this change), `docs/adr/0010-signwright-name.md` and the ADR index, `openspec/config.yaml`.
- Vault notes and the project catalogue: the owner's vault, after the merge, outside this change.
