# ADR 0010: The product is named signwright

- Status: accepted, the package name superseded by [ADR 0011](0011-scoped-package-name.md)
- Date: 2026-12-01

## Context

The package, its command and this repository were named after the owner (`@brunosouzas/design-system`, `brunosouzas-cover`, `brunosouzas-design-system`). The owner wants a product name of the same family as his other tools, not one tied to his own name, and confirmed `signwright` (SW-273). The brand the package draws stays his. The known consumers are his own, and each pins a published version.

## Options considered

1. **Rename with no alias.** One name and nothing extra to publish or keep. Each consumer edits its dependency, imports and command when it upgrades.
2. **A second bin with the old command name in `signwright`.** Consumer scripts keep the command, but it keeps the name the change removes, and consumers edit the dependency anyway.
3. **A shim release of the old package that re-exports `signwright`.** Upgrading needs no import edits, but it is a second package and publishing path to maintain.

## Decision

Option 1.

- The npm package is `signwright`, unscoped, with the same subpaths. Versions continue: its first release is 0.18.0.
- The command is `signwright-cover`; the repository is `brunosouzas/signwright`; the PNG script reads `SIGNWRIGHT_CHROME`.
- The release GitHub App is `brunosouzas-signwright-release`: it is the owner's infrastructure, so it keeps the `brunosouzas-<repository>-release` convention.
- Brand identifiers do not change: the `brunosouzas` link icon with its title and description, brunosouzas.com where it describes the brand, the tokens and the `--ds-` CSS prefix.
- History keeps the old names: `CHANGELOG.md`, the text of accepted ADRs, archived OpenSpec changes, `docs/spikes/` and the command that rebuilds an old test baseline from the old package.

## Consequences

- A breaking change: a consumer must change its dependency, imports and command to get 0.18.0 or later. Pinned older versions keep working.
- The owner deprecates the old package with a pointer to `signwright`.
- The first publication of `signwright` needs a short-lived npm token again, then trusted publishing ([release.md](../release.md)).
- No drawn output byte changes.
