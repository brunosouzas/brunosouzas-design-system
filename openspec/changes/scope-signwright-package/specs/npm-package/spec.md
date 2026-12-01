## MODIFIED Requirements

### Requirement: Package identity
The package SHALL be named `@brunosouzas/signwright`, with `publishConfig.access` `public`, `repository.url` `git+https://github.com/brunosouzas/signwright.git` and `homepage` `https://github.com/brunosouzas/signwright#readme`. It SHALL export the subpaths `.`, `./react`, `./fonts`, `./tokens`, `./tokens.css`, `./tokens.json` and `./package.json`, as before.

#### Scenario: Manifest identity
- **WHEN** `package.json` and `package-lock.json` are read
- **THEN** the name is `@brunosouzas/signwright` in both (the lock's root and its `packages[""]` entry), `repository.url` and `homepage` are the values above, `publishConfig.access` is `public`, and the keys of `exports` are exactly those seven

#### Scenario: Subpaths of the installed package
- **WHEN** the packed build is installed into an empty project and each of the seven subpaths of `@brunosouzas/signwright` is resolved
- **THEN** every one resolves to a file inside `node_modules/@brunosouzas/signwright/`

#### Scenario: Old name does not resolve
- **WHEN** that project, holding only `@brunosouzas/signwright` and its dependency, imports `signwright` or `@brunosouzas/design-system`
- **THEN** each import fails with `ERR_MODULE_NOT_FOUND`

### Requirement: Fonts found by the package name
`embedFonts` SHALL read the font files from the `fonts/` beside the nearest `package.json` above its module whose `name` is `@brunosouzas/signwright`. When there is none, a call that needs a face SHALL reject with an error that starts `cannot find the fonts/ folder of @brunosouzas/signwright above`.

#### Scenario: Fonts of the installed package
- **WHEN** `embedFonts` of `@brunosouzas/signwright/fonts`, in the installed package, gets a tree with one Source Sans 3 text
- **THEN** it resolves to a tree whose `style` holds one `@font-face`

#### Scenario: No package of that name above the module
- **WHEN** a copy of the installed package, placed beside it in the same `node_modules` (so `harfbuzzjs` resolves) and whose manifest name is `signwright`, gets the same call
- **THEN** the call rejects with an error that starts `cannot find the fonts/ folder of @brunosouzas/signwright above`

### Requirement: Release publishes signwright
The release SHALL pack the tarball `brunosouzas-signwright-<version>.tgz` and hand it to `scripts/release-publish.sh`, which SHALL ask npm about `@brunosouzas/signwright@<version>` before it publishes, with public access. The script holds the name as a constant, which SHALL equal the `name` in `package.json`. An answer other than found or `E404` stops the release.

#### Scenario: Tarball handed to the publish script
- **WHEN** the publish step of `release.yml` runs with tag `v0.1.0`
- **THEN** the script gets `release/brunosouzas-signwright-0.1.0.tgz` and the integrity file

#### Scenario: npm asked under the manifest name
- **WHEN** the publish script runs for `v0.1.0` and npm answers `E404`
- **THEN** it called `npm view @brunosouzas/signwright@0.1.0 dist --json`, `@brunosouzas/signwright` being the name in `package.json`, before `npm publish`

#### Scenario: npm cannot answer
- **WHEN** npm answers `E401`
- **THEN** the script exits 1, its message names `@brunosouzas/signwright@0.1.0`, and nothing is published

#### Scenario: Scoped package published public
- **WHEN** npm answers `E404` and the publish script publishes
- **THEN** `npm publish` gets `--provenance --access public --ignore-scripts`
