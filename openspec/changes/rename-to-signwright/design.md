# Design: rename-to-signwright

## Context

Observed:

- The name is read by code in three places: `PACKAGE_NAME` in `src/fonts/embed.ts` (finds `fonts/`), `PACKAGE` in `scripts/release-publish.sh` (asks npm; `npm publish` itself takes the name inside the tarball), and `release.yml` (tarball filename, `RELEASE_APP_BOT`).
- Provenance needs `package.json` `repository.url` to name the publishing repository.
- npm lets a package trust a workflow only once it exists (`docs/release.md`, first version).
- The publish job reserves the tag `v<version>` before it calls npm (`scripts/release-publish.sh`).
- `release-please-config.json` has `include-component-in-tag: false` and no `package-name`.
- No release pull request is open.

## Decisions

### Clean break (open question 1)

| Option | For | Against |
|---|---|---|
| **No alias** (recommended) | One name; nothing new to publish or keep; old pins keep working | Each consumer edits dependency, imports and command when it upgrades |
| Second bin `brunosouzas-cover` in `signwright` | Consumer scripts keep the command | Keeps the name the change removes; consumers edit the dependency anyway |
| Shim release of the old package re-exporting `signwright` | Upgrading needs no import edits | A second package and publishing path to maintain, for consumers that are all the owner's |

Compatibility: the contract (package name, bin, repository) breaks. Known consumers are those in the proposal's out-of-scope list; each pins a version of the old package, which stays on npm. Deprecation only prints a warning. The same reasoning applies to `SIGNWRIGHT_CHROME` (question 2), used only in this repository.

### First publication

Chosen: the normal release path (release pull request, `release.yml`, `npm` environment) with a temporary `NPM_TOKEN`, as for 0.1.0. It keeps the tested bytes and provenance. Rejected: publishing from the owner's machine (no provenance, forbidden by `AGENTS.md` for agents, untested bytes); a placeholder version published only to set up trust (an extra public version, still needs a credential).

## Order: merge and owner steps

"Owner" steps are never the agent's. Do not skip ahead.

1. **Before.** No release pull request open; `npm view signwright` answers `E404`. Merge no other releasable change until step 7 is done.
2. **Branch.** Build the change, archive it, checks green. The owner pushes the commits that touch `.github/workflows/`. The pull request waits, approved, not merged.
3. **Owner, then merge at once:** (a) rename the repository to `signwright`; (b) rename the App to `brunosouzas-signwright-release` and its 1Password item to `GitHub App - brunosouzas-signwright-release`. Run the read checks of "Not verified" rows 1 and 2.
4. **Merge** with the title `feat!: rename the package to signwright`. `release.yml` must stop in `detect` (version unchanged). Nothing is published.
5. **Check the release pull request** `chore(main): release 0.18.0` (row 3). Do not merge it yet.
6. **Owner:** create a granular npm token (7 days, read and write, bypass 2FA; row 4) and add it as the secret `NPM_TOKEN` of the environment `npm`.
7. **Owner:** merge the release pull request and approve the `publish` job. Verify: `npm view signwright version` is `0.18.0` with provenance, tag and GitHub release `v0.18.0` exist, and the app's tag run stopped in `detect`.
8. **Owner, right after:** on `signwright`, add the trusted publisher (user `brunosouzas`, repository `signwright`, workflow `release.yml`, environment `npm`), set "Require two-factor authentication and disallow tokens", revoke the token, delete `NPM_TOKEN`.
9. **Owner, only after step 7 verified:** `npm deprecate "@brunosouzas/design-system@*" "Renamed to signwright: https://www.npmjs.com/package/signwright"`.

Why this order: until step 4, `main` keeps the old name and nothing releasable is pending; after it, every commit of `main` that can release says `signwright` and the repository already matches `repository.url`; the App is renamed before any tag it could push. Between steps 4 and 7 the README names a package that is not on npm yet.

## The way back

| Failure | Way back |
|---|---|
| Change dropped after step 3, before 4 | Owner renames repository, App and item back |
| `publish` fails, nothing on npm, cause outside the code (token, secret, approval settings) | Fix it, "Re-run failed jobs". The script reuses its tag |
| Same, but the run's artifact expired (7 days) or the cause is in the repository | Merge the fix, if any, with a non-releasing title (`ci:`, `chore:`), keeping version 0.18.0. Owner deletes the tag `v0.18.0` and pushes it on the commit to release |
| npm refuses the name | Nothing is published. Stop: the owner picks another name (new change), or drops the rename (next row). Leave the old package undeprecated |
| Rename dropped after step 4, nothing on `signwright` | Owner renames repository and App back; revert pull request (`revert:`); delete `NPM_TOKEN` and revoke the token. The next release publishes the old package through its old trusted publisher: 0.18.1 if step 7 ran (the tag `v0.18.0` stays without an npm version), else the version release-please then proposes (not verified: read it before merging) |
| `signwright@0.18.0` on npm but wrong or without provenance | npm never takes the same version twice: owner deprecates it, fix and release 0.18.1 |
| npm publish done, GitHub release failed | "Re-run failed jobs" |
| Step 8 not finished | The token still publishes: finish step 8 before any other release |

## Not verified

| # | Assumption | Check that proves it |
|---|---|---|
| 1 | A renamed repository keeps its environments, variables, secrets, rulesets and collaborators, and old URLs redirect | Settings pages; `gh api repos/brunosouzas/signwright --jq .permissions.push` as the agent is `true`; `gh api repos/brunosouzas/signwright/environments` and `/rulesets` list them; `git ls-remote` on the old URL answers |
| 2 | `brunosouzas-signwright-release` is free; renaming keeps App ID, Client ID, key, installation and ruleset bypass, and makes the bot `brunosouzas-signwright-release[bot]` | The rename succeeds; App settings and ruleset page show the same App and ID; `gh api 'users/brunosouzas-signwright-release%5Bbot%5D'` answers; the `Release PR` run of step 4 succeeds; step 7's tag run shows that actor and stops in `detect` |
| 3 | With the package name changed, release-please still starts from `v0.17.0` and proposes 0.18.0. Its branch name may change | The pull request is titled `release 0.18.0`, its changelog holds only commits after `v0.17.0`, and it changes `package.json`, `package-lock.json`, the manifest and `CHANGELOG.md`, keeping the name `signwright`. Otherwise do not merge it; investigate, or force with `Release-As: 0.18.0` |
| 4 | npm accepts the unscoped name (an `E404` does not rule out a similarity refusal), and a token for a package that does not exist needs permission on all packages (the 0.1.0 scope `@brunosouzas` does not cover it) | The token page's choices; only the publication proves the name |
| 5 | A re-run reads a secret added or fixed after the first attempt | The re-run publishes |
| 6 | Trusted publishing works for `signwright` | The first release after 0.18.0 publishes with provenance and no `NPM_TOKEN` |
