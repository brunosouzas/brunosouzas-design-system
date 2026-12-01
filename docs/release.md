# Releasing signwright

A version reaches npm when a commit on `main` changes the `version` in `package.json` (release-please's release pull request is merged) and the owner approves the publishing job; the workflow then creates the tag `v<major>.<minor>.<patch>` and the GitHub release. The owner can also push the tag by hand, as before (to retry, or to release a version whose run he rejected). The workflow is [`.github/workflows/release.yml`](../.github/workflows/release.yml). This page says how to release, how signwright's first publication is set up, and how to check what was published. Until [ADR 0010](adr/0010-signwright-name.md) the package had another name; its versions continue here, from 0.18.0.

## What the workflow does

The workflow runs on every push to `main` and on every pushed tag `v*`, in three jobs, so the identity that can publish never exists while dependencies install or run their scripts.

0. **`detect`** has only read access. [`scripts/release-detect.mjs`](../scripts/release-detect.mjs) decides whether the push releases anything:
   - a push to `main` releases only when it moves `main` forward (a merge; never a forced push), changes the `version` in `package.json` compared with the commit before the push, and the tag `v<version>` does not exist yet. A README fix merged later, while the version still waits for approval, releases nothing;
   - a pushed tag always goes on to `check`;
   - anything else stops here, in seconds, and the run is green.
1. **`check`** has only read access to the repository. It runs [`scripts/check-release-tag.mjs`](../scripts/check-release-tag.mjs) first: the tag must be `v` plus the `version` in `package.json`, digits only (no `-beta`), on a commit that is on `origin/main` (from `main`: the pushed commit, and if the tag already exists it must name that commit). Then `npm ci`, the type-check, the token freshness check, the build, the full test suite (which packs the built package, installs it into an empty project with no network and uses every entry point) and `npm audit --omit=dev` (over the one runtime dependency, `harfbuzzjs`; any finding stops the release). Then `npm pack --ignore-scripts` packs the files just built. The tarball and its integrity go to the next job as an artifact.
2. **`publish`** runs in the GitHub environment `npm`, which waits for the owner's approval. It installs nothing and builds nothing. It checks out the released commit only to run [`scripts/release-publish.sh`](../scripts/release-publish.sh) on the downloaded files. The script asks npm whether the version exists:
   - absent: it publishes the tarball with `npm publish --provenance --access public --ignore-scripts`;
   - present with the same integrity and a provenance attestation: it skips publishing;
   - present with other bytes, or without provenance, or npm cannot answer: it stops with exit 1 and changes nothing.

   From `main`, before asking npm, the script reserves the tag: it creates `v<version>` on the released commit through the GitHub API, which either creates it or answers that it exists. The owner may push the same tag by hand meanwhile; an existing tag must name the released commit, or the script stops and nothing is published. Then it creates the GitHub release on that tag (`--verify-tag`), or leaves an existing one. The script acts on GitHub as the release app `brunosouzas-signwright-release` (see [The release app](#the-release-app)). A tag the app creates starts the workflow again, as any tag pushed by an app does; `detect` stops that run at once, because the run that made the tag is already releasing it.

There is no SBOM: nothing ships but this package's own files.

If a run fails part way (npm down after the tag was reserved, or the GitHub release failed after npm), use "Re-run failed jobs". The script finds its own tag on the same commit and the same bytes on npm, and only finishes what is missing.

## Releasing a version

Since card 243 the version is never set by hand. Every pull request title is a [Conventional Commit](https://www.conventionalcommits.org/) (the `Title` check), and the squash merge makes it the commit on `main`. On every push to `main`, the `Release PR` workflow ([`.github/workflows/release-please.yml`](../.github/workflows/release-please.yml), the reusable release-please workflow of `brunosouzas/github-reusable-workflows`, run as the release app in the environment `release-please`) keeps one release pull request open, `chore(main): release <version>`: it bumps `version` in `package.json` and `package-lock.json` and adds the section of `CHANGELOG.md`. `feat` raises the minor version, `fix`, `perf` and `revert` the patch; a breaking change (`feat!:`, or `BREAKING CHANGE:` in the body) raises the minor version while the package is below 1.0.0. `docs`, `ci`, `chore`, `test`, `refactor`, `build` and `style` release nothing. A line `Release-As: x.y.z`, as the last paragraph of a pull request's description (the squash merge's body), forces that version.

1. When the release pull request holds what you want to release, merge it. Nobody edits it by hand: release-please rewrites it on every push.
2. The run of that merge in the Actions tab of `Release` goes through `detect` and `check`, then the `publish` job waits for you: review it and approve. To not release it, reject the run; nothing is published and no tag is created. After every merge of a release pull request, release-please opens no new one until the tag `v<version>` exists: a rejected run means pushing the tag by hand later to release that version.
3. Check the result (see [Checking a release](#checking-a-release)): the version on npm with provenance, and the tag and GitHub release `v0.2.0`.

**By hand, or to retry.** Tag the commit on `main` and push the tag:

```sh
git switch main && git pull --ff-only
git tag v0.2.0
git push origin v0.2.0
```

A tag that does not match the version, or a tag on a commit that is not on `main`, fails in the first step of `check`. Delete the tag (`git push origin :refs/tags/v0.2.0`), fix, and tag again. If a run fails after npm publishing, "Re-run failed jobs" finishes it.

## Who can release

Three controls, so neither a merge nor a pushed tag alone publishes:

- **The tag check.** Only a commit on `main`, so only merged and reviewed code, is released, and only when its version is the tag's.
- **The environment `npm`.** Its required reviewer is the owner, so every publishing run waits for his approval.
- **The trusted publisher on npm** (from the second release of `signwright`, see [Signwright's first publication](#signwrights-first-publication)). npm accepts a publication only from the workflow `release.yml` of `brunosouzas/signwright`, running in the environment `npm`.

A tag ruleset stops a `v*` tag from being created, moved or deleted by anyone but its two bypasses, the release app and the owner.

## The release app

Since card 251 the `publish` job writes to GitHub (the tag and the GitHub release) as its own GitHub App, `brunosouzas-signwright-release`, not with the workflow's token. The pattern is the one of `brunosouzas-release` (card 199): the app has only the permissions the release uses (Contents read and write; Pull requests and Issues read and write for release-please, card 243; Metadata read), no webhook, and is installed on this repository alone. The job makes a token that lasts one hour, for this repository only and for Contents only, right before the step that uses it.

- The App ID and the private key are in 1Password, vault `Automation`, item `GitHub App - brunosouzas-signwright-release` (one item per credential, the key as an attachment).
- The environment `npm` holds the variable `RELEASE_APP_CLIENT_ID` (the app's Client ID, not a secret) and the secret `RELEASE_APP_PRIVATE_KEY` (the PEM). Only the `publish` job, after the owner's approval, can read them.
- The tag ruleset `release tags` restricts creations, updates and deletions of `v*`, with two bypasses: the app (it creates the tag) and the repository admin (the owner, to tag by hand or retry). A bypass skips every rule of the ruleset, so the app could also move a tag; its token exists only in the approved `publish` job.
- Why an app: only an installed app can be named in a ruleset's bypass list, so only with one can "restrict creations" stay on and a stray `v*` tag be refused even when a second person can write here. The cost is a long-lived key in the environment `npm`; it reaches one repository and Contents only, and is rotated from the 1Password item (its `usado em` field says where it is pasted).
- Rotate the key: generate a new one on the app's page, attach it to the 1Password item, set the secret again (`op read "op://automation/GitHub App - brunosouzas-signwright-release/privatekey" | gh secret set RELEASE_APP_PRIVATE_KEY -R brunosouzas/signwright -e npm`), then delete the old key on the app's page.

## Signwright's first publication

npm lets a package trust a GitHub workflow only once the package exists. So the first version of `signwright`, 0.18.0, is published with a short-lived token through the normal release path, and the token is removed right after. The owner does every step marked "Owner"; the agent does none of them. Do not skip ahead.

### Order

1. **Before.** No release pull request is open, and `npm view` answers `E404` for `signwright`, `sign-wright`, `sign_wright`, `sign.wright` and `signwrite`. Merge no other releasable change until step 7 is done.
2. **Branch.** The rename is built and archived with checks green. The owner pushes the commits that touch `.github/workflows/`. The pull request waits, approved, not merged.
3. **Owner, then merge at once:** (a) rename the repository to `signwright`; (b) rename the release App to `brunosouzas-signwright-release` and its 1Password item to `GitHub App - brunosouzas-signwright-release`. Then check:
   - the settings pages, `gh api repos/brunosouzas/signwright/environments` and `/rulesets` still list the environments, variables, secrets, rulesets and collaborators; the agent's `gh api repos/brunosouzas/signwright --jq .permissions.push` is `true`; `git ls-remote` on the old URL answers;
   - the App keeps its App ID, Client ID, key, installation and ruleset bypass, and `gh api 'users/brunosouzas-signwright-release%5Bbot%5D'` answers.
4. **Merge** with the title `feat!: rename the package to signwright`. `release.yml` must stop in `detect` (the version is unchanged), and the `Release PR` run must succeed. Nothing is published.
5. **Check the release pull request** `chore(main): release 0.18.0`: its changelog holds only commits after `v0.17.0`, and it changes `package.json`, `package-lock.json`, the manifest and `CHANGELOG.md`, keeping the name `signwright`. Otherwise do not merge it: investigate, or force the version with `Release-As: 0.18.0`. Do not merge it yet.
6. **Owner, immediately before step 7:** create the npm token ([The first publication's token](#the-first-publications-token)) and add it as the secret `NPM_TOKEN` of the environment `npm`.
7. **Owner:** merge the release pull request and approve the `publish` job. Verify: `npm view signwright version` is `0.18.0` with provenance, the tag and the GitHub release `v0.18.0` exist, and the App's tag run (actor `brunosouzas-signwright-release[bot]`) stopped in `detect`.
8. **Owner, right after:** on npmjs.com, `signwright` → Settings → Publishing access: choose "Require two-factor authentication and disallow tokens"; revoke the token (Access Tokens → `signwright first release` → Delete) and delete the secret `NPM_TOKEN`. Do **not** add the trusted publisher yet: a new configuration that does not publish within 2 days expires ([npm, trusted publishers](https://docs.npmjs.com/trusted-publishers)).
9. **Owner, only after step 7 is verified:** deprecate the old package: `npm deprecate "@brunosouzas/design-system@*" "Renamed to signwright: https://www.npmjs.com/package/signwright"`. Its published versions stay on npm.
10. **Owner, at the next release** (0.18.1 or later), after merging its release pull request and before approving `publish`: on `signwright` → Settings → Trusted Publisher → GitHub Actions, add user `brunosouzas`, repository `signwright`, workflow filename `release.yml`, environment `npm`; save, then approve. That publication validates it.

The workflow always passes `NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}`. With the secret gone it is empty, and npm publishes through OpenID Connect: the job proves who it is with a short-lived token from GitHub, and no long-lived npm token exists anywhere.

### The first publication's token

Turn on two-factor authentication for the npm account ([npm docs](https://docs.npmjs.com/configuring-two-factor-authentication)) if it is not on. Then Access Tokens → Generate New Token → Granular Access Token ([npm docs](https://docs.npmjs.com/creating-and-viewing-access-tokens)):

- Name: `signwright first release`.
- Expiration: the shortest the page allows.
- Packages and scopes: **All Packages**, permission **Read and write (publish and stage)**. A package that does not exist cannot be selected, and an unscoped name has no scope to limit the token to.
- Tick **Bypass two-factor authentication**: the job cannot answer a two-factor prompt.
- Organisations: no access.

While it lives, this token can publish every package of the account that does not disallow tokens. Copy it once; never paste it anywhere but the secret, which only the approved `publish` job can read.

### The way back

| Failure | Way back |
|---|---|
| The rename is dropped after step 3, before step 4 | Owner renames the repository, the App and the 1Password item back |
| `publish` fails, nothing on npm, cause outside the code (token, secret, approval settings) | Fix it, "Re-run failed jobs". The script reuses its tag |
| Same, but the run's artifact expired (7 days) or the cause is in the repository | Merge the fix, if any, with a non-releasing title (`ci:`, `chore:`), keeping version 0.18.0. Owner deletes the tag `v0.18.0` and pushes it on the commit to release |
| npm refuses the name | Nothing is published. Owner revokes the token and deletes `NPM_TOKEN` at once, then picks another name (a new change) or drops the rename. The tag `v0.18.0` stays without an npm version or GitHub release, so the next version is 0.18.1. Leave the old package undeprecated |
| The rename is dropped after step 4, nothing on `signwright` | Owner renames the repository and the App back; a `revert:` pull request, whose workflow changes the owner pushes; delete `NPM_TOKEN` and revoke the token. The next release publishes `@brunosouzas/design-system` through its old trusted publisher: 0.18.1 if step 7 ran (the tag `v0.18.0` stays without an npm version). Otherwise read the version release-please proposes and force another with `Release-As:` if wrong; its changelog may list the rename and its revert, which stays |
| `signwright@0.18.0` is on npm but wrong or without provenance | npm never takes the same version twice: owner deprecates it, fix and release 0.18.1 |
| npm published, the GitHub release failed | "Re-run failed jobs" |
| Step 8 is not finished | The token still publishes: finish step 8 before any other release |
| A later `publish` is refused by OpenID Connect (trusted publisher missing, wrong or expired) | Delete and re-create the trusted publisher, then "Re-run failed jobs" within the run's 7 days; the script reuses its tag |
| The App name is refused at step 3, or its bot user does not answer | Keep the old App name: set `RELEASE_APP_BOT` and its test back on the pull request (the owner pushes the workflow commit and approves again), or pick another name the same way |

## The GitHub environment and the tag ruleset

Both were set up for the first release of the package and stay through the repository's rename (checked at step 3).

**Environment `npm`** (Settings → Environments, [GitHub docs](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)):

- **Required reviewers:** the owner. "Prevent self-review" is off: the owner pushes the tag and approves his own run.
- **Deployment branches and tags:** "Selected branches and tags", with the branch rule `main` and the tag rule `v*`.
- **Environment secrets:** `NPM_TOKEN` exists only between steps 6 and 8 above. It is an environment secret, not a repository secret, so only the approved `publish` job can read it.

**Tag ruleset** (Settings → Rules → Rulesets, [GitHub docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository)):

- Name: `release tags`; enforcement: Active.
- Target tags: include by pattern `v*`.
- Rules: restrict creations, restrict updates, restrict deletions, block force pushes.
- Bypass list: the release app `brunosouzas-signwright-release` and Repository admin (the owner), always allowed. Without the app, a release from `main` stops at the tag reservation, before npm, and nothing is published; fix the bypass, then "Re-run failed jobs". A tag pushed by hand already exists, so it is not affected.

## Checking a release

**On npm.** The package page on npmjs.com shows a provenance badge naming the repository, the workflow and the commit. From the command line:

```sh
npm view signwright@0.18.0 dist --json   # integrity and attestations.provenance
```

**Signatures and provenance of an install.** In a scratch folder, not in a project:

```sh
mkdir signwright-check && cd signwright-check
npm init -y
npm install signwright@0.18.0
npm audit signatures
```

`npm audit signatures` checks the registry signature of every installed package and the provenance attestation of those that have one; `signwright` must be counted under "verified attestation". Then delete the folder.

**What this proves.** Provenance says the tarball on npm was built by `release.yml` in `brunosouzas/signwright` from the tagged commit; it does not say the code is safe. The tarball on npm is the one the `check` job tested and audited: `publish` uploads those bytes and builds nothing.

## Moving an existing repository to release on merge

Before the first version that should release on merge (card 171), the owner changes two settings once:

1. Settings → Environments → `npm` → Deployment branches and tags: add the branch rule `main` (keep `v*`). Without it the `publish` job of a push to `main` cannot enter the environment.
2. Settings → Rules → Rulesets → `release tags`: since card 251 the release app is in the bypass list and creations stay restricted (see [The release app](#the-release-app)).

A trusted publisher on npm names the workflow file `release.yml` and the environment `npm`, not the trigger, so this did not change it.

Before card 251 the tag was made with the workflow's own token, which a ruleset cannot list, so creations were left unrestricted; [The release app](#the-release-app) replaced that.
