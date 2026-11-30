## MODIFIED Requirements

### Requirement: EIP icons as data
The library SHALL hold 27 EIP icons as data, the 26 published ones and `recipient-list` (name, title, description, nodes in a 64x40 box) with token colours, and `eipIcon({ name, x, y, scale })` SHALL place one inside a group with `stroke="none"`. Each icon keeps its CC BY 4.0 credit in its description; an unknown name is rejected.

#### Scenario: The 26 names
- **WHEN** the test lists the icon names
- **THEN** they are the 26 published names and `recipient-list`, in alphabetical order from `aggregator` to `transactional-client` (`recipient-list` between `publish-subscribe-channel` and `request-reply`), each with a non-empty title and a description that names Gregor Hohpe and Bobby Woolf and CC BY 4.0

#### Scenario: Icon colours
- **WHEN** the test collects every colour in the icon data
- **THEN** each is the value of `color.ink`, `color.white`, `color.state.healthy`, `color.state.transitional`, `color.state.caller`, `color.state.backend` or `illustration.iconLine`

#### Scenario: Unknown icon
- **WHEN** `eipIcon` is called with `name: "message-bus"`
- **THEN** it throws a `RangeError` naming `name` and listing that the name is not one of the 27

#### Scenario: Recipient List geometry
- **WHEN** `eipIcon({ name: "recipient-list", x: 0, y: 0 })` is called
- **THEN** the nodes of its group are, in order, the face and the list and outputs of `project-category-and-recipient-list-icons` design §2: the component rect, the list rect, its three lines, the three lines from (26, 19.5) to the outputs at y 10, 19.5 and 29, and for each output its diamond and its line to x 58, and no node has a `translate` transform

### Requirement: EIP icons without offset shadows
No EIP icon SHALL draw an offset shadow (ADR 0009). An offset shadow is a node or group with a `translate(…)` transform, or an ink-filled node without a stroke that repeats the shape of a later node of the same icon moved right and down by the same amount, more than 0 and at most 3, compared at 2 decimals. Every other node of each 0.14.1 icon stays, in its order and unchanged, with the icon's name, title and description.

#### Scenario: No offset shadow
- **WHEN** the shadow rule of `flat-eip-icons-and-empty-queue` design §1 is applied to each of the 27 icons
- **THEN** it finds no node

#### Scenario: Every face kept
- **GIVEN** `test/fixtures/eip-icons-0.14.1.json`, written by `scripts/freeze-eip-book-pieces.ts` from `d26f254` before any code
- **WHEN** each icon that has a frozen entry (the 26 of 0.14.1; `recipient-list` is newer) is compared with it
- **THEN** the frozen names appear in the frozen order, each icon's name, title and description equal the frozen ones, and its nodes deep-equal the frozen nodes without the 46 nodes listed in `flat-eip-icons-and-empty-queue` design §1

#### Scenario: A shadow is caught
- **WHEN** the shadow rule is applied to the frozen 0.14.1 icons, and then to the frozen `splitter` without its node 0 and with a copy of its face rect, filled `#121212`, without a stroke and moved by (2.5, 2.5), put before the face
- **THEN** it finds exactly the 46 nodes of `flat-eip-icons-and-empty-queue` design §1 in the first, and only that copy in the second

### Requirement: Brand notation icons
The package SHALL export the brand notation, a family separate from the 27 diagram icons (`EIP_ICONS`, `EIP_ICON_NAMES`, `eipIcon`): `BRAND_NOTATION_ICON_NAMES` (19 camelCase names: 13 EIP, 3 delivery, 3 AI) and the piece `brandNotationIcon({ name, x, y, surface, scale })`. The two families share no export and no piece; the same pattern may carry the same word in both name lists (`splitter`, `aggregator`), each drawn only by its own piece.

#### Scenario: Two families, no shared export
- **WHEN** the package's exports are read
- **THEN** `brandNotationIcon` and `eipIcon` are different pieces, and `BRAND_NOTATION_ICON_NAMES` and `EIP_ICON_NAMES` are different lists

#### Scenario: Notation icon count
- **WHEN** `BRAND_NOTATION_ICON_NAMES` is read
- **THEN** it has exactly 19 entries

#### Scenario: Drawing a notation icon
- **WHEN** `brandNotationIcon({ name: "contentBasedRouter", x: 100, y: 100 })` is called
- **THEN** it returns a valid `{ body, text }` tree, and calling it with a name outside `BRAND_NOTATION_ICON_NAMES` throws a `RangeError` naming `name`

### Requirement: Category icon
The package SHALL export `CATEGORY_ICON_NAMES` and `categoryIcon({ category, x, y, scale })`: one group `translate(x y) scale(scale)` with a disc (centre 21, 21, radius 19.5, ring 1) then a glyph on the light surface at 9, 9, scale 0.5. Per category, the `coverBackground` pair and glyph: `integration` trackIntegration, pointToPointChannel; `delivery` trackDelivery, gateToProduction; `aiEngineering` trackAi, contextWindow; `personalTools` trackPersonal, its own glyph; `mulesoft` trackIntegration and `contributions` trackDelivery, each its own glyph of `project-category-and-recipient-list-icons` design §1. `mulesoft` and `contributions` are the categories of the site's open-source projects page.

#### Scenario: Integration badge
- **WHEN** `categoryIcon({ category: "integration", x: 0, y: 0 })` is called
- **THEN** its body is one group with `transform` `translate(0 0) scale(1)` whose first child is a circle `cx` 21, `cy` 21, `r` 19.5, `fill` `#F7C6A1`, `stroke` `#E3AB84`, `stroke-width` 1, and whose second child is the group of `brandNotationIcon({ name: "pointToPointChannel", x: 9, y: 9, scale: 0.5, surface: "light" })`

#### Scenario: Personal tools category icon
- **WHEN** `categoryIcon({ category: "personalTools", x: 0, y: 0 })` is called
- **THEN** its disc is filled `#F4DD8E` and ringed `#DDC46C`, and the group's second child is a group `translate(9 9) scale(0.5)` holding its own glyph (the wrench-and-screwdriver path in `brand.light.text` and the bolt ring in `brand.light.accent`)

#### Scenario: One track tone per category
- **WHEN** each name of `CATEGORY_ICON_NAMES` is drawn
- **THEN** the names are `integration`, `delivery`, `aiEngineering`, `personalTools`, `mulesoft` and `contributions` in that order; the disc fills are `#F7C6A1`, `#B9DEC3`, `#C5CDF2`, `#F4DD8E`, `#F7C6A1` and `#B9DEC3` and the rings `#E3AB84`, `#98C6A5`, `#A5AEDA`, `#DDC46C`, `#E3AB84` and `#98C6A5`; and `delivery` and `aiEngineering` carry the `gateToProduction` and `contextWindow` glyphs

#### Scenario: MuleSoft category icon
- **WHEN** `categoryIcon({ category: "mulesoft", x: 0, y: 0 })` is called
- **THEN** its group's `data-piece` is `category-icon-mulesoft` and its second child is a group `translate(9 9) scale(0.5)` holding the joined path `M8 12 L24 24 L8 36 M24 24 H40` in `brand.light.text`, two ink dots at (8, 12) and (8, 36), an accent dot of radius 7 at (24, 24) and a ring at (41, 24)

#### Scenario: Contributions category icon
- **WHEN** `categoryIcon({ category: "contributions", x: 0, y: 0 })` is called
- **THEN** its group's `data-piece` is `category-icon-contributions` and its second child is a group `translate(9 9) scale(0.5)` holding the trunk `M14 14 V34` and the branch `M34 18 C34 30 14 24 14 34` in `brand.light.text`, two rings at (14, 10) and (14, 38) and an accent dot of radius 6 at (34, 13)

#### Scenario: Placed and scaled
- **WHEN** `categoryIcon({ category: "delivery", x: 10, y: 20, scale: 4 })` is called
- **THEN** its group's `transform` is `translate(10 20) scale(4)` and its children are those of the same call at 0, 0 and scale 1

#### Scenario: Unknown category rejected
- **WHEN** `categoryIcon` is called with `category: "news"`
- **THEN** it throws a `RangeError` naming `category`

#### Scenario: Surface no longer a parameter
- **WHEN** `categoryIcon` is called with `category: "delivery"` and `surface: "dark"`
- **THEN** it throws a `RangeError` naming `surface` as an unknown parameter
