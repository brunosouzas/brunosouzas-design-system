## MODIFIED Requirements

### Requirement: Brand colour roles
The source SHALL define a `brand` group with exactly the entries `light` and `dark`, each with exactly `bg`, `cardBg`, `text`, `textMuted`, `border`, `borderStrong`, `accent`, `accentText`, `onAccent`, `success`, `failure`, `warning`, `trackIntegration`, `trackDelivery`, `trackAi`, `trackPersonal`, `stackledgerAccent`, `tenavuAccent` (`color`). A missing or extra entry, a wrong type, or another theme than `light` and `dark` is an error naming the path.

#### Scenario: Missing brand role
- **WHEN** the source has `brand.light` without `accent`, or `brand.dark` without `trackPersonal`, or `brand.dark` without `stackledgerAccent`, or `brand.light` without `tenavuAccent`
- **THEN** the build fails, naming that path as missing (type color), and writes no file

#### Scenario: Product accent with the wrong type
- **WHEN** the source declares `brand.light.stackledgerAccent` with type `dimension`
- **THEN** the build fails, naming `brand.light.stackledgerAccent` with the expected type `color`, and writes no file

#### Scenario: Extra brand theme
- **WHEN** the source also has `brand.sepia` with the eighteen tokens
- **THEN** the build fails, naming `brand.sepia` and "expected light and dark", and writes no file

#### Scenario: Measured brand roles, light theme
- **WHEN** the build runs on the repository's source
- **THEN** `tokens.json`'s `brand.light` has `bg` `#F6F3EC`, `cardBg` `#FFFFFF`, `text` `#121212`, `textMuted` `#5C5852`, `border` `#D7D1C5`, `borderStrong` `#5C5852`, `accent` `#E04E17`, `accentText` `#B83A0C`, `onAccent` `#FFFFFF`, `success` `#2B7A4B`, `failure` `#A1124B`, `warning` `#8F5F00`, `trackIntegration` `#F7C6A1`, `trackDelivery` `#B9DEC3`, `trackAi` `#C5CDF2`, `trackPersonal` `#F4DD8E`, `stackledgerAccent` `#3B5BDB`, `tenavuAccent` `#0B6E75`

#### Scenario: Measured brand roles, dark theme
- **WHEN** the build runs on the repository's source
- **THEN** `tokens.json`'s `brand.dark` has `bg` `#121110`, `cardBg` `#1D1C1A`, `text` `#F1EEE8`, `textMuted` `#ADA79D`, `border` `#3B3834`, `borderStrong` `#ADA79D`, `accent` `#FF7A45`, `accentText` `#FF7A45`, `onAccent` `#121110`, `success` `#5BBF86`, `failure` `#FF6696`, `warning` `#EBB34B`, `trackIntegration` `#2A1C15`, `trackDelivery` `#18231D`, `trackAi` `#1B1F28`, `trackPersonal` `#29240F`, `stackledgerAccent` `#7D8CFF`, `tenavuAccent` `#55C2C9`

#### Scenario: Product accent in the CSS
- **WHEN** the build runs on the repository's source
- **THEN** `tokens.css` declares `--ds-brand-light-stackledger-accent: #3B5BDB`, `--ds-brand-dark-stackledger-accent: #7D8CFF`, `--ds-brand-light-tenavu-accent: #0B6E75` and `--ds-brand-dark-tenavu-accent: #55C2C9`

#### Scenario: Product accent in a spec
- **WHEN** a banner spec gives a `pipe` the fill `brand.light.stackledgerAccent`
- **THEN** the cover command accepts it, and the pipe's coloured path is stroked `#3B5BDB`

### Requirement: Product accent contrast
In each theme, `brand.<theme>.stackledgerAccent` and `brand.<theme>.tenavuAccent` SHALL each reach a WCAG 2.x contrast of at least 4.5:1 on `site.<theme>.body` and `site.<theme>.light`. The token test's check, `productAccentContrastBelow(source, 4.5)`, returns every pair under the floor as `<accent path> on <site path> at <ratio>`, comparing the unrounded ratio and writing two decimals; a missing or non-`#RRGGBB` value throws naming the path.

#### Scenario: Accent above the floor
- **WHEN** the check runs on the repository's source
- **THEN** it returns no pair

#### Scenario: An accent below the floor
- **WHEN** the check runs on a copy of the source whose `brand.light.stackledgerAccent` is `#8FB2FF`
- **THEN** it returns exactly `brand.light.stackledgerAccent on site.light.body at 1.90` and `brand.light.stackledgerAccent on site.light.light at 2.10`

#### Scenario: A missing accent value
- **WHEN** the check runs on a copy of the source without `brand.dark.tenavuAccent`
- **THEN** it throws naming `brand.dark.tenavuAccent`

### Requirement: Measured cover backgrounds
The repository's source SHALL hold exactly thirteen `coverBackground` pairs, pinned in `test/fixtures/cover-backgrounds.json`: the track defaults `track<Name>` (Integration, Delivery, Ai, Personal), their tones `<track><Tone>` (`integrationClay`, `integrationSand`, `deliveryMint`, `deliveryOlive`, `aiSky`, `aiLilac`, `personalRose`), and `neutral` and `neutralDark` for an image with no track. `neutralDark` is `brand.dark.bg` ringed in `brand.dark.cardBg`.

#### Scenario: Source matches the measured table
- **WHEN** the token test reads `tokens/source.json` and the fixture
- **THEN** both list the same 13 names with the same `fill` and `ring` values, for example `trackIntegration` `#F7C6A1` and `#E3AB84`, `neutral` `#F6F3EC` and `#D8D6D0`, and `neutralDark` `#121110` and `#1D1C1A`

#### Scenario: Every tone belongs to a family
- **WHEN** the token test reads the fixture's names
- **THEN** each is `neutral`, `neutralDark`, one of the four defaults `track<Name>`, or a tone `<name><Tone>` whose default `track<Name>` is in the table, and each default's `fill` equals `brand.light.track<Name>`

#### Scenario: A tone without its family
- **WHEN** a test copy of the source adds `coverBackground.opsTeal` with `#B5E0E0` and `#94C8C8`
- **THEN** the family check fails naming `opsTeal`, and the comparison with the fixture fails naming `opsTeal`

#### Scenario: A pair drifts
- **WHEN** a test copy of the source changes `coverBackground.trackIntegration.ring` to `#E3AB85`
- **THEN** the comparison fails naming `trackIntegration`

#### Scenario: A removed pair comes back
- **WHEN** a test copy of the source adds `coverBackground.blush` with `#F6CFE0` and `#ECBAD0`
- **THEN** the comparison fails naming `blush`
