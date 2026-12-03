# Tasks

Every test is a unit test (vitest). Tests first; see the new ones fail.

- [ ] 1.1 `test/pieces/eip-icons.test.ts`: "The 26 names", "Icon colours", "Unknown icon", "Recipient List geometry", "Geometry of the seven new icons", "A new icon on a name tag", "No offset shadow", "Every face kept", "A shadow is caught". `test/pieces/brand-pieces.test.ts`: "Two families, no shared export", "Notation icon count", "Drawing a notation icon" stay green. `test/pieces/palette.test.ts`: the `eipIcon` and `nameTag` state allowances admit `stroke` as well as `fill` (healthy, for `control-bus`).
- [ ] 2.1 `src/pieces/eip-icons.ts`: the seven icons of the design; the counts in the comments of `eip-icons.ts` (its header too) `brand-notation-icons.ts` and the `eipIcon` JSDoc in `library.ts`.
- [ ] 3.1 `README.md`: the EIP icon count, in both places, and that `canonical-data-model` and `message-history` are drawn from sketches.
- [ ] 4.1 `npm run typecheck && npm run tokens:check && npm run build && npm test`.
- [ ] 4.2 A render sheet for the owner under `docs/spikes/2026-12-03-seven-eip-icons/`; a tuned value goes back into the design.
