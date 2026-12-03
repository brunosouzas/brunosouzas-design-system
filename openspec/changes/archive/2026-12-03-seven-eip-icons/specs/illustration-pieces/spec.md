## MODIFIED Requirements

### Requirement: EIP icons as data
The library SHALL hold 34 EIP icons as data, in alphabetical order (name, title, description, nodes in a 64x40 box) with token colours, and `eipIcon({ name, x, y, scale })` SHALL place one inside a group with `stroke="none"`. Each icon keeps its CC BY 4.0 credit in its description; an unknown name is rejected.

#### Scenario: The 26 names
- **WHEN** the test lists the icon names
- **THEN** they are, in this order, `aggregator`, `canonical-data-model`, `channel-adapter`, `claim-check`, `competing-consumers`, `content-based-router`, `content-enricher`, `content-filter`, `control-bus`, `correlation-identifier`, `dead-letter-channel`, `event-driven-consumer`, `file-transfer`, `guaranteed-delivery`, `idempotent-receiver`, `invalid-message-channel`, `message-expiration`, `message-filter`, `message-history`, `message-store`, `message-translator`, `point-to-point-channel`, `polling-consumer`, `process-manager`, `publish-subscribe-channel`, `recipient-list`, `remote-procedure-invocation`, `request-reply`, `return-address`, `scatter-gather`, `shared-database`, `splitter`, `transactional-client`, `wire-tap`, each with a non-empty title and a description that names Gregor Hohpe and Bobby Woolf and CC BY 4.0

#### Scenario: Icon colours
- **WHEN** the test collects every colour in the icon data
- **THEN** each is the value of `color.ink`, `color.white`, `color.state.healthy`, `color.state.transitional`, `color.state.caller`, `color.state.backend` or `illustration.iconLine`

#### Scenario: Unknown icon
- **WHEN** `eipIcon` is called with `name: "message-bus"`
- **THEN** it throws a `RangeError` naming `name` and its message listing the 34 names, from `aggregator` to `wire-tap`

#### Scenario: Recipient List geometry
- **WHEN** `eipIcon({ name: "recipient-list", x: 0, y: 0 })` is called
- **THEN** the nodes of its group are, in order, the face and the list and outputs of `project-category-and-recipient-list-icons` design §2: the component rect, the list rect, its three lines, the three lines from (26, 19.5) to the outputs at y 10, 19.5 and 29, and for each output its diamond and its line to x 58, and no node has a `translate` transform

#### Scenario: Geometry of the seven new icons
- **WHEN** each of the seven new names is drawn with `eipIcon`
- **THEN** its nodes are those of its row of `seven-eip-icons` design, in order, equal in tag, geometry (points, path data, position and size) and in the `fill`, `stroke`, `stroke-width` and line join and cap the design gives, and every shape, widened by half its stroke width, lies within x 0 to 64 and y 0 to 40

#### Scenario: A new icon on a name tag
- **WHEN** `nameTag` takes `icon: "wire-tap"`
- **THEN** it draws that icon, as with any EIP icon name

### Requirement: EIP icons without offset shadows
No EIP icon SHALL draw an offset shadow (ADR 0009). An offset shadow is a node or group with a `translate(…)` transform, or an ink-filled node without a stroke that repeats the shape of a later node of the same icon moved right and down by the same amount, more than 0 and at most 3, compared at 2 decimals. Every other node of each 0.14.1 icon stays, in its order and unchanged, with the icon's name, title and description.

#### Scenario: No offset shadow
- **WHEN** the shadow rule of `flat-eip-icons-and-empty-queue` design §1 is applied to each of the 34 icons
- **THEN** it finds no node

#### Scenario: Every face kept
- **GIVEN** `test/fixtures/eip-icons-0.14.1.json`, written by `scripts/freeze-eip-book-pieces.ts` from `d26f254` before any code
- **WHEN** each icon that has a frozen entry (the 26 of 0.14.1) is compared with it
- **THEN** the frozen names appear in the frozen order, each icon's name, title and description equal the frozen ones, and its nodes deep-equal the frozen nodes without the 46 nodes listed in `flat-eip-icons-and-empty-queue` design §1

#### Scenario: A shadow is caught
- **WHEN** the shadow rule is applied to the frozen 0.14.1 icons, and then to the frozen `splitter` without its node 0 and with a copy of its face rect, filled `#121212`, without a stroke and moved by (2.5, 2.5), put before the face
- **THEN** it finds exactly the 46 nodes of `flat-eip-icons-and-empty-queue` design §1 in the first, and only that copy in the second

### Requirement: Brand notation icons
The package SHALL export the brand notation, a family separate from the 34 diagram icons (`EIP_ICONS`, `EIP_ICON_NAMES`, `eipIcon`): `BRAND_NOTATION_ICON_NAMES` (19 camelCase names: 13 EIP, 3 delivery, 3 AI) and the piece `brandNotationIcon({ name, x, y, surface, scale })`. The two families share no export and no piece; the same pattern may carry the same word in both name lists (`splitter`, `aggregator`), each drawn only by its own piece.

#### Scenario: Two families, no shared export
- **WHEN** the package's exports are read
- **THEN** `brandNotationIcon` and `eipIcon` are different pieces, and `BRAND_NOTATION_ICON_NAMES` and `EIP_ICON_NAMES` are different lists

#### Scenario: Notation icon count
- **WHEN** `BRAND_NOTATION_ICON_NAMES` is read
- **THEN** it has exactly 19 entries

#### Scenario: Drawing a notation icon
- **WHEN** `brandNotationIcon({ name: "contentBasedRouter", x: 100, y: 100 })` is called
- **THEN** it returns a valid `{ body, text }` tree, and calling it with a name outside `BRAND_NOTATION_ICON_NAMES` throws a `RangeError` naming `name`
