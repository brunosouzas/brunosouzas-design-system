# Design: scope-signwright-package

## Context

Observed:

- The code reads the name in `PACKAGE_NAME` (`src/fonts/embed.ts`), `PACKAGE` (`scripts/release-publish.sh`) and the tarball name in `release.yml`: `npm pack` writes `@brunosouzas/signwright` as `brunosouzas-signwright-<version>.tgz`.
- `publishConfig.access` is already `public`, and the script passes `--access public`.
- 0.18.0 was published on 2026-12-01 by `release.yml`, with provenance. A trusted publisher can be set only on a package that exists (`docs/release.md`).
- 0.1.0 of the first name was published with a token limited to the scope `@brunosouzas` (`git show 1200f2c:docs/release.md`).

## Decisions

Names and the clean break were decided by the owner (`proposal.md`); ADR 0011 records them. The first publication takes the path of 0.18.0 (release pull request, `release.yml`, environment `npm`, temporary `NPM_TOKEN`), for the same reasons: tested bytes and provenance.

## Order: merge and owner steps

"Owner" steps are never the agent's. Do not skip ahead.

1. **Before.** No release pull request open; `npm view @brunosouzas/signwright` answers `E404`; the token of 0.18.0 is revoked, the environment `npm` holds no `NPM_TOKEN`, and `signwright` disallows tokens; `@brunosouzas/stackledger` and `@brunosouzas/design-system` disallow tokens too (or the owner accepts that the token of step 5 can publish them while it lives). Merge no other releasable change until step 6 is verified.
2. **Branch.** Build the change; the owner pushes the commits that touch `.github/workflows/`; archive; checks green.
3. **Merge** with the title `feat!: publish the package as @brunosouzas/signwright`. `release.yml` must stop in `detect` (version unchanged) and the `Release PR` run must succeed. Nothing is published.
4. **Check the release pull request** `chore(main): release 0.19.0` (row 2). Do not merge it yet.
5. **Owner, immediately before step 6:** create a granular npm token: shortest expiry the page allows, permission "Read and write (publish and stage)" for the scope `@brunosouzas` only, bypass 2FA, no organisation access. Add it as the secret `NPM_TOKEN` of the environment `npm`. While it lives it can publish every package of the scope that does not disallow tokens.
6. **Owner:** merge the release pull request and approve the `publish` job. Verify: `npm view @brunosouzas/signwright version` is `0.19.0` with provenance; the package is listed under the organisation `brunosouzas` on npmjs.com; the tag and GitHub release `v0.19.0` exist; the App's tag run stopped in `detect`.
7. **Owner, right after:** on `@brunosouzas/signwright`, set "Require two-factor authentication and disallow tokens", revoke the token and delete `NPM_TOKEN`. Do **not** add the trusted publisher yet: a new one expires if unused for 2 days.
8. **Owner, only after step 6 is verified:**
   - `npm deprecate "signwright@*" "Moved to @brunosouzas/signwright: https://www.npmjs.com/package/@brunosouzas/signwright"`
   - `npm deprecate "@brunosouzas/design-system@*" "Moved to @brunosouzas/signwright: https://www.npmjs.com/package/@brunosouzas/signwright"`

   Verify: `npm view signwright@0.18.0 deprecated` and `npm view @brunosouzas/design-system@0.17.0 deprecated` print it.
9. **Owner, at the next release** (0.19.1 or later), after merging its release pull request and right before approving `publish`: on `@brunosouzas/signwright`, add the trusted publisher (GitHub Actions: user `brunosouzas`, repository `signwright`, workflow `release.yml`, environment `npm`), then approve. That publication validates it.

Between steps 3 and 6 the README names a package that is not on npm yet.

## The way back

| Failure | Way back |
|---|---|
| Change dropped before step 3 | Close the pull request; nothing outside the repository changed |
| `publish` fails, nothing on npm, cause outside the code (token, scope rights, secret, approval; an `E403` or `E402` naming the account's or organisation's permissions) | Fix it, "Re-run failed jobs". The script reuses its tag |
| The `check` job fails (tests, audit, network) | Cause outside the code: "Re-run failed jobs". Cause in the repository: fix with a non-releasing title, keep version 0.19.0, and the owner pushes the tag `v0.19.0` on the fix commit (`check` runs before the tag exists) |
| `publish` fails and the run's artifact expired (7 days) or the cause is in the repository | Merge the fix, if any, with a non-releasing title (`ci:`, `chore:`), keeping version 0.19.0. Owner deletes the tag `v0.19.0` and pushes it on the commit to release |
| npm refuses the package name itself (the error names the package, not the permissions) | Owner revokes the token and deletes `NPM_TOKEN` at once; then a new change picks another name, or the next row. Deprecate nothing. With the tag `v0.19.0` made, the next version is 0.19.1 |
| Change dropped after step 3, nothing on the scoped name | A `revert:` pull request (the owner pushes its workflow commit); revoke the token and delete `NPM_TOKEN`. Check the proposed version: 0.19.1 if the tag `v0.19.0` exists; with no tag, 0.19.0 is accepted. Force another with `Release-As:` if wrong. `signwright` disallows tokens, so the owner adds a trusted publisher on it right before approving that release |
| 0.19.0 on npm but wrong or without provenance | npm never takes a version twice: finish step 7, deprecate 0.19.0, fix and release 0.19.1 as in step 9; step 8 waits for a good version |
| npm published, the GitHub release failed | "Re-run failed jobs" |
| Step 7 not finished | The token still publishes: finish step 7 before any other release |
| A later `publish` refused by OIDC (trusted publisher missing, wrong or expired) | Delete and re-create it, then "Re-run failed jobs" within the run's 7 days |
| A deprecation is wrong | Run `npm deprecate` again with the right text; an empty message removes it |

## Not verified

| # | Assumption | Check that proves it |
|---|---|---|
| 1 | `@brunosouzas/signwright` is free and the owner's account may publish it in the organisation | `E404` at step 1; only the publication proves the rest |
| 2 | release-please starts from `v0.18.0` and proposes 0.19.0 under the new name | The pull request is titled `release 0.19.0`, lists only commits after `v0.18.0`, changes `package.json`, `package-lock.json`, the manifest and `CHANGELOG.md`, and keeps the new name. Otherwise do not merge it; investigate, or force with `Release-As: 0.19.0` |
| 3 | A token limited to the scope can still create a package | Step 6 publishes |
| 4 | npm lists the new package under the organisation | Step 6, the organisation's package page |
| 5 | The state of the 0.18.0 token, secret and publishing access | Step 1: npmjs.com token list and package settings; the environment's secrets page |
| 6 | A re-run reads a secret added or fixed after the first attempt | The re-run publishes |
| 7 | Trusted publishing works for the new package | Step 9: that release publishes with provenance and no `NPM_TOKEN` |
