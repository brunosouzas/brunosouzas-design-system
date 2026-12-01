# ADR 0011: The package is published as `@brunosouzas/signwright`

- Status: accepted
- Date: 2026-12-01
- Supersedes: the package name of [ADR 0010](0010-signwright-name.md) only; every other decision there stands

## Context

`signwright@0.18.0` was published unscoped, so npm lists it under the owner's user, not under his organisation `brunosouzas`, where his packages belong (SW-273). The unscoped package has no dependents. A trusted publisher can be set only on a package that exists ([release.md](../release.md)).

## Options considered

1. **Keep the unscoped name.** Nothing changes for a consumer, but the package stays under the owner's user.
2. **Move into the scope, with no alias, and deprecate the unscoped package.** One name and nothing extra to publish or keep. A consumer edits its dependency and imports when it upgrades. `stackledger` moved the same way.
3. **A shim release of the unscoped package that re-exports the scoped one.** Upgrading needs no import edits, but it is a second package and publishing path to maintain.

Unpublishing the old package was not chosen: it is deprecated, so its published versions stay installable.

## Decision

Option 2, chosen by the owner on 2026-12-01.

- The npm package is `@brunosouzas/signwright`, public, with the same subpaths. Versions continue: its first release is 0.19.0.
- The product name, the repository `brunosouzas/signwright`, the command `signwright-cover`, `SIGNWRIGHT_CHROME`, the release GitHub App `brunosouzas-signwright-release` and the brand identifiers do not change.
- History keeps the old names: released `CHANGELOG.md` sections, the text of accepted ADRs, archived OpenSpec changes and delivered roadmap rows.

## Consequences

- A breaking change: a consumer of `signwright` or of the older name must change its dependency and imports to get 0.19.0 or later. Pinned versions keep working.
- The owner deprecates `signwright` and `@brunosouzas/design-system`, each with a pointer to `@brunosouzas/signwright`.
- The first publication of the scoped name needs a short-lived npm token, limited to the scope `@brunosouzas`, then trusted publishing ([release.md](../release.md)).
- No drawn output byte changes.
