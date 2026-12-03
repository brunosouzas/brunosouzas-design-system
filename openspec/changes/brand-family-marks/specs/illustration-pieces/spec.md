## ADDED Requirements

### Requirement: Brand family marks
`symbol` SHALL take `brand`: `brunosouzas` (default), `tenavu` or `stackledger`. `tenavu` and `stackledger` draw, in one group with `stroke="none"` in the 32 × 32 box, the letter of `brand-family-marks` design §1 (`t`, `s`) stroked `brand.<surface>.tenavuAccent` or `stackledgerAccent`, then the moon circle (27.5, 9) r 2.8 filled `brand.<surface>.accent`. A `brunosouzas` call draws the tree of 0.19.0.

#### Scenario: The parent mark unchanged
- **WHEN** `symbol` is called with and without `brand: "brunosouzas"`, on light, dark and scaled
- **THEN** each tree equals the one 0.19.0 draws for the same call without `brand`

#### Scenario: The tenavu mark
- **WHEN** `symbol({ x: 0, y: 0, brand: "tenavu" })` is called
- **THEN** its group has `stroke="none"` and holds the stem-and-foot path at width 5.5 and the bar path at 4.6, both stroked `#0B6E75` with round caps and no fill, then the moon filled `#E04E17`, and nothing else

#### Scenario: The stackledger mark on dark
- **WHEN** `symbol({ x: 0, y: 0, brand: "stackledger", surface: "dark" })` is called
- **THEN** its group holds the `s` path at width 4.6 stroked `#7D8CFF`, then the moon filled `#FF7A45`

#### Scenario: Unknown brand
- **WHEN** `symbol` is called with `brand: "acme"`
- **THEN** it throws a `RangeError` naming `brand` and listing the three brands

### Requirement: Product signs
`symbol` with `brand: "tenavu"` SHALL take an optional `sign` (`log`, `errors`, `audit`, `contract`), drawn after the moon: the path of `brand-family-marks` design §2, stroked `brand.<surface>.accent` with round caps and joins and no fill, inside x 23.5 to 31.5 and y 20 to 30.1. The moon stays. `sign` with any other brand is refused.

#### Scenario: A sign keeps the moon
- **WHEN** `symbol` is called with `brand: "tenavu"` and each of the four signs
- **THEN** each group holds the `t`, the moon, then that sign's path in `#E04E17`, and each sign's box, widened by half its stroke width, lies within x 23.5 to 31.5 and y 20 to 30.1, bounds included

#### Scenario: A sign without tenavu
- **WHEN** `symbol` is called with `sign: "log"` and no `brand`, or with `brand: "stackledger"`
- **THEN** it throws a `RangeError` naming `sign`

## MODIFIED Requirements

### Requirement: The stackledger link icon
`linkIcon` with `icon: "stackledger"` SHALL draw, after the face, one group `translate(5.16 5.12) scale(0.875)` holding the stackledger mark's `s` and moon exactly as `symbol` draws them on the light surface, on both surfaces, every shape inside the face. Its title is `stackledger` and its description `stackledger icon: the product's mark, an s with the family's moon.`

#### Scenario: stackledger on light
- **WHEN** `linkIcon({ icon: "stackledger", x: 0, y: 0 })` is called
- **THEN** its group holds, in order, the face rect (2, 2) 38 × 38 radius 9 fill `#FFFFFF` stroke `#121212` at 2.5 and the group, whose children equal those of `symbol({ x: 0, y: 0, brand: "stackledger" })`'s group, and nothing else

#### Scenario: stackledger on dark
- **WHEN** `linkIcon({ icon: "stackledger", x: 0, y: 0, surface: "dark" })` is called
- **THEN** only the face rect's stroke differs from the light call, `#ADA79D`; the `s` stays `#3B5BDB` and the moon `#E04E17`

#### Scenario: Glyph inside the face
- **WHEN** the test computes the box of each glyph shape through the group's transform, widened by half its stroke width
- **THEN** every box lies within 2 to 40 on both axes, and the glyph's centre is within 0.01 of (21, 21)

#### Scenario: Same size as the other link icons
- **WHEN** `linkIcon({ icon: "stackledger", x: 10, y: 20, size: 28 })` is called
- **THEN** its group has the same transform as `linkIcon({ icon: "github", x: 10, y: 20, size: 28 })`, `translate(10 20) scale(28 / 46)`

#### Scenario: stackledger in an icon spec
- **WHEN** an icon spec holds `{ "piece": "linkIcon", "icon": "stackledger" }` with a title and a description
- **THEN** the command writes a 46 x 46 SVG holding the icon, and the palette check, admitting `brand.light.stackledgerAccent` for this icon, passes it on both surfaces

### Requirement: V2 palette of every piece
Each of the 67 pieces drawn with its defaults, on `light` and on `dark` when it takes `surface` and once otherwise, SHALL use as `fill` and `stroke` only `none` or the value of a `brand.*` token but the product accents (`stackledgerAccent`, `tenavuAccent`), a `surface.*` token, a default track ring, `color.white`, `color.ink`, `color.ring`, `color.panel`, an `illustration.*` token or `cast.eyes`; a `color.state.*` value only where "State colours that keep a meaning" names it.

#### Scenario: Every piece in the v2 palette
- **WHEN** the test walks every node of each piece's required-only call of the catalogue test (`REQUIRED_ONLY`), with every required colour parameter (`rail.nodes`, `lineBadge.fill`, `pipe.fill`, `zone.fill`, `phaseBand.fill`) set to `illustration.accent`, `emote` drawn once per kind, `categoryIcon` drawn once per category, plus a `sheet` with a `tail` check, a `serverStack` with `failing: 1`, a `visor` holding a sheet with a `question` row and a `tail` check, facing right and facing left, and, on both surfaces and facing both ways, a `balao` speaking, a `balao` holding a stamp, a `chaves` typing, pointing, and holding a sheet with a `question` row and a `tail` check
- **THEN** each `fill` and `stroke` is `none` or one of those values, a `color.state.*` value appears only on a piece's part listed in "State colours that keep a meaning" (the node of that part, not another node of the same piece), and each listed part the call draws holds its state value

#### Scenario: Dark card on a piece without a surface
- **WHEN** the check walks `codePanel`, which takes no `surface`, with one line of each `color` and a `tall` line
- **THEN** it passes: the panel `#1D1C1A` and the lines `#ADA79D`, `#F1EEE8` and `#FF7A45` are values of `brand.dark.*`

#### Scenario: A decorative state colour is caught
- **WHEN** the palette check is given a `gear` tree whose body is filled `#FFD25A` (its 0.6.1 default, `color.transitional`), then a `checkBadge` tree whose tick is also stroked `#3DDC84`
- **THEN** it reports `gear` and `#FFD25A`, then `checkBadge`, `#3DDC84` and the tick's node, though the badge's disc may be `#3DDC84`

#### Scenario: Only the default track rings
- **WHEN** the palette check is given a `pill` tree filled `#E0ABC0` (`coverBackground.personalRose.ring`)
- **THEN** it reports `pill` and `#E0ABC0`, while every `categoryIcon` call passes

#### Scenario: The product accent is caught
- **WHEN** the palette check is given a `pill` tree filled `#3B5BDB` (`brand.light.stackledgerAccent`), then one filled `#0B6E75` (`brand.light.tenavuAccent`)
- **THEN** it reports each: a product's accent is drawn only where a call or a spec names its product
