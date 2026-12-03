# Proposal: brand-family-marks (SW-282, SW-304 signwright part)

## Why

tenavu and stackledger have no mark of their own in the package. On 2026-12-02 the owner decided that marks under
brunosouzas are one family: a cream tile (`#F6F3EC`), the product's lowercase initial in its own colour built like the
parent `symbol` piece, and the parent moon dot in the parent accent at top right, always kept. tenavu's initial is a
petrol `t`, its product icons add a sign below the dot in the dot's colour, and at 16 px only the `t` and the dot show.
stackledger's is a `s` in `stackledgerAccent`. SW-297 then exports tenavu's assets from a released package, so this
release must hold every format that export needs.

## What Changes

- An ADR records the family rule; it amends ADR 0007 (stackledger has no parent reference), for marks only, and ADR 0009 (one accent): a product
  mark draws its own colour and the parent's moon.
- A token `brand.<theme>.tenavuAccent`: light `#0B6E75`, dark `#55C2C9` (**the dark value is not approved yet**; the
  owner approves it from renders).
- `symbol` takes `brand` (`brunosouzas`, the default, `tenavu`, `stackledger`) and, for tenavu, `sign` (`log`,
  `errors`, `audit`, `contract`). A call without them draws the same tree as 0.19.0.
- `favicon` and `avatar` specs take `brand`; `avatar` also takes `sign` (tenavu-log's `icon/icon.svg` comes from it).
  Without `brand`, their output is byte-identical to 0.19.0's.
- `linkIcon` `stackledger` becomes the family `s` (its drawing, description and published appearance change).
  `ledgerMark` stays, for maps and diagrams.
- `linkIcon` gains `tenavu`, the same family mark (asked by the owner when approving the proposal, 2026-12-03).
- Two things SW-297 needs and the package lacks: a `social` format (1280×640, a repository's social preview) and a
  `neutralDark` cover background (the dark README banner).

SW-297's other assets already have a format: organization avatar and App icon (`avatar`, PNG at 500 or 512),
connector icon (`avatar` SVG), favicon (`favicon` SVG; PNG 32 from it, PNG 180 from `avatar`), og image (`og`), light
README banner (`banner`).

## Capabilities

### New Capabilities

none

### Modified Capabilities

- `design-tokens`: "Brand colour roles", "Product accent contrast", "Measured cover backgrounds".
- `illustration-pieces`: brand family marks and product signs (new), "The stackledger link icon", "V2 palette of every
  piece".
- `cover-cli`: "Cover spec format", "New icon formats", "Avatar ground", "Signature lockup", "Headline in a written
  image", "Only track and neutral cover backgrounds", and the brand keys (new).

## Out of scope

- The characters, one per tenavu product (SW-303), and any change to Sinal.
- Versioning the exported files (SW-297; the owner's PNGs for GitHub are delivered with the renders), the stackledger favicon swap (SW-304) and the consumers (atelier, SW-274).
- A product mark in `signature`, `linkedin-banner` or `brandNotationIcon`.
- A PNG command in the package: PNGs still come from `npm run png` in this repository.
- A trademark notice.

## Implicit requirements

- **Errors and invalid input:** an unknown brand or sign, a sign without tenavu, and `brand` or `sign` on a format
  that does not take it are reported with their JSON path; nothing is written.
- **Limits:** the marks draw in the symbol's 32 × 32 box; the new format has one fixed size.
- **Repetition, idempotency, concurrency:** n/a: pure functions and static data.
- **Security:** n/a: no input is read beyond the spec already validated; no dependency is added.
- **Logs and observability:** n/a: the command's messages are the existing ones.
- **Compatibility:** the parent `b` is byte-identical everywhere. Only `linkIcon` `stackledger` changes an existing
  drawing. The release is a minor one (0.20.0).

## Open questions for the owner (the specs hold the proposed answer; task 4.4)

- A product favicon is one cream tile in both themes (proposed: the family rule names the cream tile), not a dark tile
  on a dark theme as the parent favicon switches.
- The dark `tenavuAccent` `#55C2C9`.
- On a dark surface the moon and the signs take `brand.dark.accent` `#FF7A45`, as the parent's dark symbol does
  (proposed); the request names the light `#E04E17`.

## Documentation

- ADR 0013 and `docs/adr/README.md`; a note on the headers of ADR 0006, 0007 and 0009.
- `README.md`: the brands and signs, the new format and background, an "Upgrading to 0.20.0" note.
- `docs/architecture.md`: only if its module map names what changes.
- `docs/roadmap.md`: row 13l, this change (0.20.0).
- Vault notes after the merge: the project's `_index.md` and `changelog.md`.
