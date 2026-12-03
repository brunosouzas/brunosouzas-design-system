## ADDED Requirements

### Requirement: Brand on favicon and avatar
A `favicon` or `avatar` spec SHALL accept `brand` (`brunosouzas`, `tenavu`, `stackledger`); no `brand`, or `brunosouzas`, writes what 0.19.0 writes. A product brand writes the tile of `brand-family-marks` design §3: `brand.light.bg` behind the `symbol` of that brand on the light surface; the favicon 32 × 32 (`viewBox` 0 0 38 38, corner radius 7, no `<style>`), the avatar 500 × 500, square. Other formats refuse `brand`.

#### Scenario: Product favicon
- **WHEN** a `favicon` spec has `brand: "tenavu"`, then `brand: "stackledger"`
- **THEN** each SVG is 32 × 32 with a rect filled `#F6F3EC` and `rx="7"`, that brand's symbol at (3, 3), and no `<style>`

#### Scenario: Product avatar
- **WHEN** an `avatar` spec has `brand: "tenavu"`
- **THEN** the SVG is 500 × 500, its full square is filled `#F6F3EC`, and its group holds `symbol` `tenavu` at (3, 3) of the 38-unit tile

#### Scenario: Parent output unchanged
- **WHEN** the `av` avatar spec and a favicon spec are built with `brand: "brunosouzas"` and without `brand`
- **THEN** both avatars equal `test/fixtures/covers/avatar-0.9.1.svg` byte for byte, and both favicons equal the favicon 0.19.0 writes

#### Scenario: Brand refused
- **WHEN** an `og` spec has `brand: "tenavu"`, or an avatar spec `brand: "acme"`, or a product avatar (any value, `pink` or `neutralDark` included) or favicon a `background`
- **THEN** it reports `brand: not used by the og format`, or `brand: expected one of brunosouzas, tenavu, stackledger, found "acme"`, or `background: a product's tile is always cream`, or, on a favicon, `background: not used by the favicon format`; nothing is written

### Requirement: Product sign on an avatar
An `avatar` spec with `brand: "tenavu"` SHALL accept `sign` (`log`, `errors`, `audit`, `contract`), passed to `symbol`. A `sign` without tenavu is reported as `sign: only the tenavu mark takes a sign`; any other format, `favicon` included, reports `sign: not used by the <format> format`, because at 16 px only the letter and the moon read. Where a format refuses `brand` or `sign`, that message is the only one for the key.

#### Scenario: Connector icon
- **WHEN** an `avatar` spec has `brand: "tenavu"` and `sign: "log"`
- **THEN** the written SVG holds the `t`, the moon and the log sign

#### Scenario: Sign refused
- **WHEN** a favicon spec has `brand: "tenavu"` and `sign: "log"`, then an avatar spec has `sign: "log"` and no brand, then `sign: "x"` with tenavu
- **THEN** each run reports, in turn, `sign: not used by the favicon format`, `sign: only the tenavu mark takes a sign`, `sign: expected one of log, errors, audit, contract, found "x"`, and writes nothing

#### Scenario: Format refusal wins
- **WHEN** an `og` spec has `brand: "acme"` and `sign: "log"`, then a cover spec holds a `symbol` piece with `brand: "stackledger"` and `sign: "log"`
- **THEN** only `brand: not used by the og format` and `sign: not used by the og format` are reported for those keys, then `pieces[0].sign: only the tenavu mark takes a sign`, with nothing written

### Requirement: Social preview format
`format: "social"` SHALL write a 1280 × 640 image (`viewBox="0 0 1280 640"`), a repository's social preview, with the keys, layers and rules of an `og` image: `background`, `rings`, `pieces`, `custom`, `customAt`, `text` and `signature`, without rounded corners; `height` is refused.

#### Scenario: Social size
- **WHEN** a `social` spec with `background: "neutral"` holds a tenavu `symbol` and a `headline`
- **THEN** the SVG has `width="1280" height="640" viewBox="0 0 1280 640"`, the symbol's group has no ink outline, and the headline is outside the outlined group

#### Scenario: Social without a background
- **WHEN** a `social` spec has no `background`, and `height: 100`
- **THEN** `background` and `height` are reported, and nothing is written

## MODIFIED Requirements

### Requirement: Cover spec format
A spec SHALL be a JSON object with `id` (safe slug), `title` and `description` (non-empty strings), optional `format` (`cover`, `banner`, `diagram`, `icon`, `favicon`, `linkedin-card`, `og`, `avatar`, `linkedin-banner`, `social`; default `cover`) and the keys its format allows: `background`, `rings` (`cx`, `cy`, optional `radius`), `pieces`, `custom`, `customAt`, `height`, `text`, `signature`, `brand`, `sign`. Each format says which it refuses or needs. Another top-level key is an error.

#### Scenario: Unknown background and piece
- **WHEN** a spec has `background: "pink"` and a piece `{ "piece": "rocket" }`
- **THEN** both are reported, `background` before `pieces[0].piece`, the second listing the 67 piece names, the last `keyboard`

#### Scenario: Unsafe id
- **WHEN** `id` is `../sdd` or `SDD`
- **THEN** `id` is reported as not a safe slug

#### Scenario: Invalid JSON
- **WHEN** the spec has a trailing comma
- **THEN** the command prints the parser's line and column, exits 1 and writes nothing

#### Scenario: Unknown format
- **WHEN** a spec has `format: "poster"`, or `format: 1`
- **THEN** exactly one problem is printed for `format`: "expected one of cover, banner, diagram, icon, favicon, linkedin-card, og, avatar, linkedin-banner, social", the command exits 1 and writes nothing

#### Scenario: Ring count in a spec
- **WHEN** a cover, banner or diagram spec has `rings.count: 30`
- **THEN** `rings.count` is reported as "unknown parameter: the ring count comes from the format"

### Requirement: New icon formats
`format` SHALL accept `favicon` (a `symbol` mark, no `pieces`; without a product brand, the parent symbol in both themes), `linkedin-card` (1080×1080, cover frame conventions), `og` (1200×630, cover frame conventions, a site's social-preview image) and `avatar` (500×500, a mark on a square ground; `pieces`, `rings`, `custom`, `customAt`, `height` and `signature` are refused). This command writes SVG only (PNG: "PNG script outside the package").

#### Scenario: Favicon is the symbol, both themes, no pieces
- **WHEN** a spec with `format: "favicon"` and no `brand` is built
- **THEN** the written SVG is 32×32, holds a light-theme symbol group and a dark-theme symbol group with a `<style>` block switching them by `prefers-color-scheme`, and a `pieces` array in the spec is rejected (`"not used by the favicon format"`)

#### Scenario: LinkedIn card and og image are fixed sizes
- **WHEN** a spec with `format: "linkedin-card"` is built
- **THEN** the written SVG has `width="1080" height="1080" viewBox="0 0 1080 1080"`
- **WHEN** a spec with `format: "og"` is built
- **THEN** the written SVG has `width="1200" height="630" viewBox="0 0 1200 630"`

#### Scenario: Avatar refuses a background and pieces
- **WHEN** a spec with `format: "avatar"` has a non-empty `pieces`, then `rings` `{ "cx": 0, "cy": 0 }`, then `background: "pink"`
- **THEN** the first two are reported as "not used by the avatar format", the third as `background: expected one of <the cover background names>, found "pink"`; each run exits 1 and writes nothing

### Requirement: Avatar ground
An `avatar` spec without a product brand SHALL accept an optional `background`, a `coverBackground` name but `neutralDark`; the square behind the symbol takes that pair's `fill`, and its ring colour is unused. Without `background` the square stays `brand.light.accentText` and the output is byte-identical to 0.9.1's.

#### Scenario: Avatar on the neutral ground
- **WHEN** an avatar spec has `background: "neutral"`
- **THEN** the written SVG is 500x500 and its square is filled `#F6F3EC`, with the same symbol group as without `background`

#### Scenario: Default avatar unchanged
- **WHEN** the `av` avatar spec of `test/scripts/cover.test.ts` (no `background`) is built
- **THEN** the output equals, byte for byte, `test/fixtures/covers/avatar-0.9.1.svg`, captured from the published 0.9.1 before any change, whose SHA-256 is recorded in `test/fixtures/covers/README.md`

### Requirement: Signature lockup
A `cover`, `banner`, `linkedin-card`, `og` or `social` spec SHALL accept an optional boolean `signature`; `true` adds the Mira-and-symbol lockup after every piece and before the labels, `cover.signatureMargin` from the frame's right and bottom edges, with `mira` at `scale: 0.25`. A `diagram`, `favicon`, `avatar`, `icon` or `linkedin-banner` spec refuses the key (for the icon: "Icon keys").

#### Scenario: Signature drawn
- **WHEN** a cover spec has `signature: true`
- **THEN** the written SVG's outlined group ends with a group holding both the `mira` piece at `scale: 0.25` and the symbol, its bounding box's right and bottom edges `cover.signatureMargin` from the frame's right and bottom edges

#### Scenario: No signature by default
- **WHEN** a cover spec omits `signature`
- **THEN** the written SVG has no signature group

#### Scenario: Signature refused by an icon
- **WHEN** an icon spec has `signature: true`
- **THEN** `signature` is reported as "not used by the icon format" and nothing is written, where 0.6.x accepted it and drew nothing

#### Scenario: Signature refused by a LinkedIn banner
- **WHEN** a `linkedin-banner` spec has `signature: true`, then `signature: false`
- **THEN** each run reports `signature` as "not used by the linkedin-banner format", exits 1 and writes nothing

### Requirement: Only track and neutral cover backgrounds
`coverBackground` SHALL hold the pairs of design-tokens "Measured cover backgrounds": the four track defaults, their seven tones, `neutral` and `neutralDark`. All but `neutralDark` are usable by a cover, banner, LinkedIn card, LinkedIn banner, og or social spec (and an avatar); `neutralDark` only by a banner without `signature`. The 21 entries measured before 0.6.0 stay removed.

#### Scenario: Track background accepted
- **WHEN** a cover spec has `background: "trackIntegration"`, then `background: "deliveryMint"`
- **THEN** the command writes each cover with the background fill and ring colours of `coverBackground.trackIntegration` (`#F7C6A1`, `#E3AB84`), then of `coverBackground.deliveryMint` (`#A9DCD6`, `#88C4BD`)

#### Scenario: Dark banner
- **WHEN** a `banner` spec with `background: "neutralDark"` holds a tenavu `symbol` and a `headline`, both with `surface: "dark"`
- **THEN** the background is `#121110`, the rings `#1D1C1A`, the `t` is `#55C2C9` and the headline `#F1EEE8`

#### Scenario: Dark ground refused
- **WHEN** an `og` spec, then an avatar spec, has `background: "neutralDark"`, then a banner spec has it with `signature: true`
- **THEN** the runs report `background: neutralDark is only for a banner` twice, then `signature: not drawn on neutralDark`, and write nothing

#### Scenario: Removed background refused
- **WHEN** a cover spec has `background: "peach"`, or a banner spec `background: "navy"`
- **THEN** the command prints `background: expected one of aiLilac, aiSky, deliveryMint, deliveryOlive, integrationClay, integrationSand, neutral, neutralDark, personalRose, trackAi, trackDelivery, trackIntegration, trackPersonal, found "peach"` (or `"navy"`), exits 1 and writes nothing

### Requirement: Headline in a written image
Every format that takes `pieces` but `icon` (cover, banner, linkedin-card, og, social, diagram) SHALL accept `headline` like any piece, checked against its parameters. Its group is written in the labels group, outside the outlined group, so its letters are never stroked, and the written SVG embeds the Source Serif 4 face its lines use ("Fonts embedded in every written image").

#### Scenario: Title on the og image
- **WHEN** an `og` spec with `background: "neutral"`, `signature: true` and one `headline` with `lines: ["Code that runs", "for the problem", "you have."]` and `size: 96` is built
- **THEN** the written SVG is 1200×630, its `<style>` holds exactly one `@font-face`, `Source Serif 4` with `font-weight:100 900` and `font-style:normal`, and the `headline` group has no ancestor carrying a `stroke` attribute

#### Scenario: Title on a diagram
- **WHEN** a `diagram` spec holds one `headline` with `lines: ["States"]`
- **THEN** the command writes the diagram, its `headline` group has no ancestor carrying a `stroke` attribute, and its `<style>` holds a `Source Serif 4` face at `100 900`

#### Scenario: Headline from text tables
- **WHEN** an `og` spec has `text` tables `en` and `pt`, each with `slogan` as an array of three lines, and one `headline` with `lines: "@slogan"`, built with `--lang pt`
- **THEN** the `headline` group's three `text` nodes hold the `pt` lines in order, and the output's ids use `-pt`

#### Scenario: Headline out of range in a spec
- **WHEN** an `og` spec has a `headline` with `size: 200` and `lines: []`
- **THEN** `pieces[0].lines` and `pieces[0].size` are reported, the command exits 1 and writes nothing
