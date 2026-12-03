# Proposal: seven-eip-icons (SW-280)

## Why

The EIP catalogue of the blog (PUB-29) has seven rows without an icon, because `EIP_ICON_NAMES` lacks them. The brand
notation does not replace them (ICO-1).

## What Changes

- `eipIcon` gains `control-bus`, `file-transfer`, `message-history`, `message-store`, `remote-procedure-invocation`,
  `shared-database` and `wire-tap`: 34 icons. Each is redrawn from the icon enterpriseintegrationpatterns.com
  publishes for the pattern, in the flat style of the others (ADR 0009); `message-history` has no published icon, so
  it is drawn from the pattern's sketch, as `canonical-data-model` was. The card asks for an icon of each pattern and the book has none for this one, so the
  owner confirms this drawing from the renders.

## Capabilities

### New Capabilities

none

### Modified Capabilities

- `illustration-pieces`: "EIP icons as data", "EIP icons without offset shadows" and "Brand notation icons" (the
  count of diagram icons).

## Out of scope

- Any change to an existing icon, piece or token.
- The content that uses the icons (the weekly correction after the release) and the videos (SW-278, SW-279).

## Implicit requirements

- **Errors and invalid input:** an unknown icon name is rejected, as today.
- **Limits:** every icon draws in the 64 x 40 box with token colours.
- **Repetition, concurrency, security, logs:** n/a: static data.
- **Compatibility:** names are only added; existing calls draw the same trees. `EIP_ICON_NAMES` stays alphabetical,
  so indexes from `correlation-identifier` on change; nothing documents an index. The release is a minor one (0.20.0,
  shared with SW-282).

## Documentation

- `README.md`: the EIP icon count, and the two icons drawn from sketches. Vault notes after the merge: the project's `changelog.md`.
