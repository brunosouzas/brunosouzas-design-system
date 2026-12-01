## MODIFIED Requirements

### Requirement: Fonts entry point
`embedFonts` SHALL be exported only from the subpath `@brunosouzas/signwright/fonts` (`package.json` `exports["./fonts"]`, module `src/fonts/embed.ts`), never from the package root. The root entry (`src/pieces/index.ts`) imports nothing from `src/fonts/`, reads no file and loads no WebAssembly, so a browser bundle can import it; "Pure pieces" holds unchanged. The wasm module and the font files load only when a call needs them ("Fonts loaded on first need"), never at import.

#### Scenario: Root entry stays pure
- **WHEN** the test scans the imports (static, side-effect, dynamic `import()` and `require()`) of every module under `src/pieces/` and of every module reachable by relative imports from the root entry (the source of `package.json` `exports["."]`), and reads the root entry's exports
- **THEN** no module imports from `src/fonts/` or a `node:` module, and the root exports no `embedFonts`

#### Scenario: Nothing loads at import
- **WHEN** the test imports `src/fonts/embed.ts` with file reads and WebAssembly instantiation observed, then calls `embedFonts` once on a tree with one Source Sans 3 text
- **THEN** no font file is read and no wasm module instantiated before the call, and both have happened after it

#### Scenario: Subpath in the installed package
- **WHEN** the package test imports `embedFonts` from `@brunosouzas/signwright/fonts` in the installed package and passes it the `coverTree` of a valid cover spec with one `pill`, imported from the root
- **THEN** it resolves to a tree whose `style` holds one `@font-face` for `Source Sans 3`, and importing `embedFonts` from the root gives `undefined`
