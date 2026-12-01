## MODIFIED Requirements

### Requirement: Existing outputs unchanged by the supporting cast
Adding the supporting cast SHALL change no existing output: every call and golden that `test/fixtures/` pinned for pieces and covers before it (the cast of 0.11.0 included) draws its pinned tree and bytes; Visor's 0.12.0 scenarios and the pinned ring radii hold unchanged. `stamp`, moved to its own module, draws every call of a new fixture written from 0.12.0 before the move.

#### Scenario: Frozen outputs after the change
- **GIVEN** the branch with the three new pieces
- **WHEN** `test/pieces/frozen.test.ts`, `test/brand/stage-rings.test.ts`, the cover goldens of `test/scripts/cover.test.ts` and the Visor tests of `test/pieces/brand-pieces.test.ts` run
- **THEN** they pass

#### Scenario: Stamp calls of 0.12.0 unchanged
- **GIVEN** `test/fixtures/stamp-0.12.0.json`, written from `655525d` before the move: `stamp` round and `rect`, at the default `r` and at 24, with the default and a set `rotate` (0) and `fill` (`illustration.accent`), word `GO` (8 calls)
- **WHEN** each call is made with `stamp` from its new module
- **THEN** its tree is deep-equal to the pinned tree and its `toSvg` bytes are equal
