# Proposal: project-category-and-recipient-list-icons (SW-265, PUB-33)

## Why

The open-source projects page of brunosouzas.com lists its categories without icons, while the article categories have
them (`categoryIcon`). The page keeps Tools and MuleSoft and gains Contributions. Separately, the EIP catalogue of the
series has no icon for the Recipient List pattern (PUB-33).

On **2026-11-30** the owner chose, from rendered candidates: MuleSoft **C** (systems joined by an API), Contributions
**B** (a pull request) and Recipient List **B** (a list feeding the outputs). Tools reuses `personalTools`.

## What Changes

- `categoryIcon` gains `mulesoft` and `contributions`, appended to `CATEGORY_ICON_NAMES`.
- `eipIcon` gains `recipient-list`: 27 icons.

## Capabilities

### New Capabilities

none

### Modified Capabilities

- `illustration-pieces`: "Category icon", "EIP icons as data", "EIP icons without offset shadows" and "Brand notation
  icons" (the count of diagram icons).

## Out of scope

- A vendor logo for MuleSoft.
- The site and the content that use the icons (their own changes).
- Any change to an existing icon, piece, token or scene.

## Implicit requirements

- **Errors and invalid input:** an unknown category or icon name is rejected, as today.
- **Limits:** the new icons draw in the existing boxes (42 for a category, 64 x 40 for an EIP icon) with token colours.
- **Repetition, concurrency, security, logs:** n/a: static data.
- **Compatibility:** names are only added; existing calls draw the same trees. The release is a minor one.

## Documentation

- `README.md`: the category names and the EIP icon count.
