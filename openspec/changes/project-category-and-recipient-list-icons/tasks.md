# Tasks

Every test is a unit test (vitest).

- [ ] 1.1 `test/pieces/brand-pieces.test.ts`, tests first: "Category icon" scenarios "One track tone per category", "MuleSoft category icon" and "Contributions category icon" (one test each, named as the scenario); the existing tests of "Integration badge", "Personal tools category icon", "Placed and scaled", "Unknown category rejected" and "Surface no longer a parameter" stay; the "Brand notation icons" tests stay green (its text changes only the count).
- [ ] 1.2 `test/pieces/eip-icons.test.ts`, tests first: "The 26 names" (27 names), "Recipient List geometry" (new test), "Icon colours" and "Unknown icon" (existing), "No offset shadow" (27 icons), "Every face kept" (the 26 frozen icons) and "A shadow is caught" (existing). See the new ones fail.
- [ ] 2.1 `src/pieces/category-icon.ts`: `mulesoft` and `contributions` (design §1); update the comment that says four badges.
- [ ] 2.2 `src/pieces/eip-icons.ts`: `recipient-list` (design §2); update the icon counts in comments of `eip-icons.ts`, `library.ts` and `brand-notation-icons.ts`.
- [ ] 3.1 `README.md`: category names and EIP icon count.
- [ ] 4.1 `npm run typecheck && npm run tokens:check && npm run build && npm test`.
