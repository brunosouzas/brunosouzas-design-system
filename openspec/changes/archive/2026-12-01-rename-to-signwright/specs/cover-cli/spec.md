## MODIFIED Requirements

### Requirement: Fonts embedded in every written image
Before writing, the command SHALL pass every format's tree through `embedFonts` of `signwright/fonts` ("Fonts embedded in an SVG tree"), so the written SVG carries the subset Source faces its text uses and a reader sees Source inside an `<img>` without the fonts installed. A spec whose text needs a character the faces lack is still written; the browser draws that character from the next family of the stack.

#### Scenario: Proof cover carries its faces
- **WHEN** the `spec-driven-development` fixture is built
- **THEN** the written SVG has exactly one `<style>`, right after `<desc>`, holding two `@font-face` rules in this order: `Source Sans 3` with `font-weight:550 799` and `font-style:normal` (the labels, at `cover.labelWeight` 700), then `Source Sans 3` with `font-weight:800 900` and `font-style:normal` (the `?` marks and the `GO` stamp, at 900); each `src` is a `data:font/ttf;base64,` URL with `format('truetype')`, and the file equals its golden

#### Scenario: Diagram carries its code face
- **WHEN** the `circuit-breaker-states` fixture is built with `--lang en`
- **THEN** its `<style>` holds two `@font-face` rules in this order: `Source Code Pro` at `550 900` (the `resetTimeout` run, which inherits weight 700), then `Source Sans 3` at `550 799` (every other word, at 700)

#### Scenario: Text-free output gets no font style
- **WHEN** the `eip-splitter` icon fixture and a `favicon` spec are built
- **THEN** the icon holds no `<style>`, and the favicon holds only its theme `<style>` of "New icon formats", with no `@font-face`

#### Scenario: Character the faces lack
- **WHEN** a cover spec holds a `pill` with `text: "漢 ok"`
- **THEN** the command writes the cover and exits 0, and the embedded subset holds the glyphs of `o`, `k` and the space but none for `漢`

#### Scenario: Embedding is deterministic
- **WHEN** the same diagram spec is built twice with `--lang pt`
- **THEN** both files are byte-identical, embedded fonts included

### Requirement: PNG script outside the package
The repository SHALL hold a development script, `scripts/png.ts`, run as `npm run png -- <file.svg> --out <file.png> [--width <px>] [--ground <#rrggbb>] [--zones]`. It is not compiled into the package, not a `bin`, and not part of the cover command.

#### Scenario: Not in the package
- **WHEN** the package test packs the build
- **THEN** no packed file is a `png` script and `bin` names only `signwright-cover`

### Requirement: Browser for the PNG script
The PNG script SHALL use `SIGNWRIGHT_CHROME` when set, else the macOS Chrome and Chromium application paths, else `google-chrome` or `chromium` on `PATH`; start it without a shell, with a fresh profile in a temporary folder it removes, `--host-resolver-rules="MAP * ~NOTFOUND"` so every host name resolves nowhere, and stop it after 60 s.

#### Scenario: Browser arguments
- **WHEN** the script builds the browser's argument list for a page
- **THEN** it holds `--headless`, `--user-data-dir=<a temporary folder>`, `--force-device-scale-factor=1`, `--window-size=<page width>,<page height>` and `--host-resolver-rules=MAP * ~NOTFOUND`, and never `--no-sandbox`

#### Scenario: Lookup order
- **WHEN** `SIGNWRIGHT_CHROME` is unset and both the macOS Chrome path and `chromium` on `PATH` exist
- **THEN** the macOS Chrome path is used

#### Scenario: No browser
- **WHEN** `SIGNWRIGHT_CHROME` names a file that does not exist
- **THEN** the script prints `npm run png needs Google Chrome or Chromium: set SIGNWRIGHT_CHROME to its executable`, exits 1 and writes nothing

#### Scenario: Old variable ignored
- **WHEN** only `BRUNOSOUZAS_CHROME` is set, naming an existing file, and the macOS Chrome path exists
- **THEN** the macOS Chrome path is used
