# Publish the package as @brunosouzas/signwright

## Why

`signwright@0.18.0` was published unscoped, so npm lists it under the owner's user, not under his organisation `brunosouzas`, where his packages belong. On 2026-12-01 the owner chose to move it into the scope and to deprecate, not unpublish, the unscoped package, as `stackledger` did ("Moved to @brunosouzas/stackledger") (SW-273).

## What Changes

- **BREAKING** npm package `signwright` becomes `@brunosouzas/signwright`, with the same subpaths. Versions continue: the next release is 0.19.0, from a pull request titled `feat!:`.
- Every reference to the package follows: `package.json`, lock, release script and workflow (tarball name), font lookup, comments, tests, README, AGENTS.md, docs.
- ADR 0011 supersedes the package name of ADR 0010; `docs/release.md` covers the scoped name's first publication.
- Owner-only steps: first publication (short-lived token), then deprecation of `signwright` and `@brunosouzas/design-system` (not deprecated yet) with a pointer to the new package, then the trusted publisher. Order in `design.md`.

Unchanged: the product name, the repository `brunosouzas/signwright`, the command `signwright-cover`, `SIGNWRIGHT_CHROME`, the release App `brunosouzas-signwright-release`, brand identifiers and every drawn byte. No alias and no shim. History stays: released `CHANGELOG.md` sections, ADR text (only the status of 0010 changes), archived changes, delivered roadmap rows.

## Out of scope

- Consumers, followed on SW-274.
- Renaming the repository or the release App.
- Unpublishing any version.

## Capabilities

### New Capabilities
- none

### Modified Capabilities
- `npm-package`: the name the package is installed, imported, released and found by.
- `cover-cli`: the fonts subpath.
- `illustration-pieces`: the fonts subpath.

## Impact

`package.json`, `package-lock.json`, `.github/workflows/release.yml` (the owner pushes it), `scripts/release-publish.sh`, `src/fonts/embed.ts`, `src/pieces/index.ts` (comment), `test/package/`, docs. No new dependency. A consumer of `signwright` or of the older name changes its dependency and imports to get 0.19.0 or later; pinned versions keep working. The unscoped `signwright` has no dependents.

## Open questions

None. Decided by the owner on 2026-12-01: the scoped name, no alias or shim, version 0.19.0, deprecation of both old packages.

## Implicit requirements

- **Errors and invalid input:** scenarios "Old name does not resolve", "No package of that name above the module", "npm cannot answer"; a failed first publication is in the way back of `design.md`.
- **Limits:** n/a, no input or size changes.
- **Repetition and idempotency:** the existing release behaviour (a re-run finishes a partial release without publishing twice) is unchanged and keeps its tests.
- **Concurrency:** n/a for code, the release concurrency groups do not change; the order of merge and owner steps is in `design.md`.
- **Security:** the first publication needs a short-lived npm token limited to the scope `@brunosouzas` (narrower than 0.18.0's), held only in the `npm` environment and revoked right after; then tokens are disallowed and releases use trusted publishing, with provenance. The package is public (scenarios "Manifest identity", "Scoped package published public").
- **Logs and observability:** n/a, only the package name in existing messages changes.

## Documentation

- Repository: `README.md`, `AGENTS.md`, `docs/architecture.md`, `docs/release.md`, `docs/roadmap.md` (a row for this change), `docs/adr/0011-scoped-package-name.md`, the status of ADR 0010 and the ADR index. `NOTICE`, `SECURITY.md` and `openspec/config.yaml` name the product or the repository and do not change.
- Vault notes and the project catalogue: the owner's vault, after the merge, outside this change.
