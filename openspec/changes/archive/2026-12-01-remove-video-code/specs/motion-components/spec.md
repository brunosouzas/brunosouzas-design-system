## ADDED Requirements

### Requirement: Component values come from the tokens
Every colour, and every value a token group defines (outlines, shadows, radii, fonts, motion timings), SHALL come from the generated TypeScript tokens. Files under `src/brand/` SHALL contain no colour literal (`#` with three or six hex digits, `rgb(`, `hsl(`); `transparent` and `none` are allowed. The component constants stay in code; choreography frames belong to the timeline the caller supplies.

#### Scenario: Colour literal in a component
- **WHEN** a component file contains `#FF8A3D`, or another contains `rgb(255, 138, 61)`
- **THEN** the component test fails and names each file and line

#### Scenario: Real sources are clean
- **WHEN** the test scans the repository's `src/brand/`
- **THEN** it reports no colour literal, and no file reads a top-level state colour (`color.healthy` … `color.failFast`) instead of `color.state.*`

#### Scenario: Flow shapes drawn from the tokens
- **WHEN** the drawing data of the exchange, queue and tagged container shapes is read
- **THEN** each outline is the built `color.ink` and each shadow the built `shadow.block`, which is 0

#### Scenario: Component source reads the tokens
- **WHEN** the test reads `src/brand/components.tsx` and `src/brand/flow-components.tsx`
- **THEN** `InkBlock` reads `outline.block`, `radius.block` and `shadow.block`; `Pill` and `ContainerTab` read `outline.small`, `radius.pill` and `shadow.pill`; `CallSquare` reads `outline.small`, `radius.small` and `shadow.small`; `Tokens` reads `outline.small` and `shadow.small`; `Arrow` reads `outline.arrow`; `Countdown` reads `outline.small`; and no `strokeWidth`, `border`, `borderRadius` or `boxShadow` starts with a number

### Requirement: Rings read the scene tokens
The `Rings` component SHALL draw, over a `color.panel` rect, one circle per `stageRingRadii(width, height)` radius, centred on `cx`, `cy`, with no fill, stroked `color.ring` at `scene.ringWidth`. The circles' opacity SHALL be `fadeIn(frame, fade)`: 0 up to the range's first frame, then linear to 1 at its second; the rect does not fade. The component SHALL keep no ring constant of its own. For 16:9 and 4:5 frames it SHALL draw the rings of 0.11.0.

#### Scenario: Rings of 0.11.0 kept
- **GIVEN** `test/fixtures/scene-rings-0.11.0.json`, written before any change from the 0.11.0 constants (first radius 100, step 34, reach 1.2) for the 16:9 and 4:5 frames of two 0.11.0 scenes
- **WHEN** `stageRingRadii` is called with each entry's width and height
- **THEN** it returns the pinned radii, and `scene.ringWidth` equals the pinned stroke width 2.5

#### Scenario: No ring constant in the component
- **GIVEN** `src/brand/components.tsx` after the change
- **WHEN** the test reads it
- **THEN** it declares none of `RING_FIRST_RADIUS`, `RING_STEP`, `RING_STROKE`, `RING_REACH`, and the `Rings` component calls `stageRingRadii` and reads `scene.ringWidth`

#### Scenario: Rings drawn over the panel and faded in
- **WHEN** the test reads the `Rings` component in `src/brand/components.tsx`, and `fadeIn` over the range 0 to 20 at frames -1, 0, 10, 20 and 25
- **THEN** a rect of the frame's size filled `color.panel` comes before a group with no fill, stroked `color.ring` at `scene.ringWidth`, with the opacity `fadeIn(frame, fade)` of the current frame, holding one circle per radius at `cx`, `cy`; and `fadeIn` gives 0, 0, 0.5, 1 and 1

### Requirement: Sans family mapping for SVG words
`src/brand/` SHALL export `withSansFamily(node, family)`, a pure function returning a copy of a piece tree in which every `font-family` equal to the `font.sans` token stack becomes `family`, leaving every other attribute, node and family unchanged, so SVG words draw in the face Remotion loads.

#### Scenario: Sans mapped, mono kept
- **GIVEN** a tree holding a `diagramBox` word in the sans stack and an `edgeLabel` code span in the mono stack
- **WHEN** `withSansFamily(tree, "Loaded Sans, sans-serif")` runs
- **THEN** no `font-family` equals `font.sans`, the sans nodes read the loaded family, the mono nodes keep `font.mono`, the number of `font-family` attributes is unchanged, and the input tree is not modified

#### Scenario: Tree without words
- **GIVEN** a tree with no `font-family` attribute
- **WHEN** `withSansFamily` runs
- **THEN** it returns a tree deep-equal to the input

### Requirement: Caption at a frame
`captionAt(frame, phases)` SHALL return no caption before the first phase starts, and from then on the state of the latest phase that has started. Its opacity SHALL rise linearly from 0 at that phase's start to 1 `motion.fade` frames after it, and stay 1.

#### Scenario: Caption follows the active state
- **WHEN** it is read at the middle frame and the `to` frame of each phase of the test fixture timeline (`test/fixtures/state-timeline.ts`)
- **THEN** it gives that phase's state at opacity 1

#### Scenario: Caption fades in
- **WHEN** it is read at the start of the first two phases of that timeline (frames 40 and 245), and a quarter, half and all of `motion.fade` after each
- **THEN** it gives that phase's state at opacity 0, 0.25, 0.5 and 1

#### Scenario: Caption outside phases
- **WHEN** it is read at frames 0, 39, 220, 380 and 950 of that timeline, whose first phase starts at 40
- **THEN** 0 and 39 give no caption, and 220, 380 and 950 give `closed`, `open` and `closed` at opacity 1

### Requirement: Pill pop-in frame
`pillAt(timeline, transition)` SHALL give the frame `pillDelay` frames after the transition's arrow starts drawing, which is `arrowLead` frames before the transition first fires.

#### Scenario: Pill after its arrow
- **WHEN** `arrowDrawAt` and `pillAt` are read for `toOpen`, `toHalf`, `halfToOpen` and `halfToClosed` of the test fixture timeline (`arrowLead` 18, `pillDelay` 8)
- **THEN** the arrows start at 197, 362, 497 and 772, and the pills at 205, 370, 505 and 780

#### Scenario: Transition that fires twice
- **GIVEN** that timeline, where `toHalf` fires at 380 and 630
- **WHEN** `pillAt` is read for `toHalf`
- **THEN** it gives 370, from the first fire only

## MODIFIED Requirements

### Requirement: Focus on the active state
Focus SHALL give each state block an opacity factor and a scale factor, multiplied with its pop-in animation. From the first phase's start, the latest started phase's state is in focus (opacity 1, scale `motion.focusScale`); until the outro frame the others get `motion.dimOpacity`. Focus moves with a `motion.focus` spring. Before the first phase both factors are 1 for every block; from the outro on every opacity factor is 1 and the state in focus keeps its scale.

#### Scenario: Focus changes to the next state
- **WHEN** a new phase starts on another state
- **THEN** within 30 frames the new state is within 0.01 of full opacity and of `motion.focusScale`, and the previous one is within 0.01 of `motion.dimOpacity`

#### Scenario: Between two phases
- **WHEN** the frame falls after one phase's end and before the next phase's start
- **THEN** the state of the phase that ended stays in focus

#### Scenario: Intro and outro
- **WHEN** the frame is before the first phase's start, or at or after the outro frame
- **THEN** every block's opacity factor is 1; in the intro every scale factor is 1, and in the outro the last state in focus keeps `motion.focusScale` and the others are at 1

#### Scenario: Pop-in during the intro
- **WHEN** the test fixture timeline (`test/fixtures/state-timeline.ts`) is at frame 10
- **THEN** the CLOSED block is mid pop-in (opacity and scale come from its pop-in, since both focus factors are 1) and the HALF_OPEN block, whose pop-in starts at 22, is not visible

### Requirement: State block contents at a frame
A state block SHALL show one slot per call its scene allows. While a phase of its state runs, and after it until the state's next phase starts, the slots hold that phase's results that have happened, in order, and the rest are `empty`. When the state's next phase starts, the slots restart empty. Before the state's first phase, every slot is `empty` and a countdown is empty.

#### Scenario: OPEN between its two phases
- **WHEN** the test fixture timeline (`test/fixtures/state-timeline.ts`) is at frame 620 (end of the second OPEN phase)
- **THEN** the OPEN block shows 2 `blocked` and 2 `empty` slots, and its countdown is empty

#### Scenario: Results persist, then reset
- **WHEN** the test fixture timeline (`test/fixtures/state-timeline.ts`) is at frame 400 and then at frame 840
- **THEN** at 400 the CLOSED block still shows the 8 results of its first phase; at 840 it shows 1 `ok` and 7 `empty`

#### Scenario: Before the state's first phase
- **WHEN** the test fixture timeline (`test/fixtures/state-timeline.ts`) is at frame 100
- **THEN** the OPEN block shows 4 `empty` slots and an empty countdown, and the HALF_OPEN block 3 `empty` slots

### Requirement: Persistent and routed tokens
A reusable token SHALL support scene-supplied stationary points and path travel over `motion.travel` frames, with the existing token's appearance and an optional scene-supplied fill. Travel SHALL be by path length, with no token drawn before departure or after handoff to its destination. Multiple copies and return paths SHALL use the same primitive; the scene SHALL own their identities, counts, split, ACK and NACK rules.

#### Scenario: Stationary path and return placement
- **GIVEN** a stationary token and a routed token departing at F along either a forward or return path
- **WHEN** F−1, F, F+11 and F+22 are evaluated with current `motion.travel` 22
- **THEN** the stationary token stays at its supplied point, the routed one is absent before F, at the path start at F, halfway by length at F+11, and absent at F+22 for an atomic scene-owned destination handoff

#### Scenario: Token path cannot yield a point
- **GIVEN** path evaluation returns no point
- **WHEN** a routed token is placed
- **THEN** no token is drawn and the renderer does not dereference a null point

### Requirement: Scene fonts
The motion components' font module, `src/brand/fonts.ts`, SHALL load Source Sans 3 (400, 700, 900) and Source Code Pro (400, 700) through `@remotion/google-fonts` and compose each loaded family with its token stack (`font.sans`, `font.mono`). No file under `src/` loads Lato. Tests and scripts never import the font module, so they need no network.

#### Scenario: Source families loaded
- **WHEN** the test reads `src/brand/fonts.ts`
- **THEN** it imports `@remotion/google-fonts/SourceSans3` with weights 400, 700 and 900 and `@remotion/google-fonts/SourceCodePro` with weights 400 and 700, and exports a sans and a mono family that end with `font.sans` and `font.mono`

#### Scenario: No Lato left
- **WHEN** the test scans `src/` for `google-fonts/Lato` or the word `Lato`
- **THEN** it finds nothing

### Requirement: Token radius
`PositionedToken` and its style helper SHALL accept an optional `radius`, a finite number above 0, defaulting to 17; the drawn token's radius SHALL equal it. Every existing caller that passes no `radius` SHALL draw exactly as before. A `radius` that is not finite or not above 0 SHALL throw a `RangeError` naming `radius`.

#### Scenario: Default unchanged
- **GIVEN** a token style computed without `radius`
- **WHEN** it is read
- **THEN** its radius is 17 and every other field equals the 0.12.0 style written out in the test

#### Scenario: Smaller token
- **GIVEN** `radius` 10
- **WHEN** the style is computed
- **THEN** its radius is 10, with the same fill, stroke and stroke width as the default

#### Scenario: Bad radius
- **GIVEN** `radius` 0, −1 or NaN
- **WHEN** the style is computed
- **THEN** each throws a `RangeError` naming `radius`

## REMOVED Requirements

### Requirement: Components take values only from the tokens
**Reason**: It scanned `src/scenes/` and had a scenario that needed a rendered still; both left this repository (ADR 0012).
**Migration**: "Component values come from the tokens" keeps the rest and reads the component source instead of a still.

### Requirement: Stage rings from the scene tokens
**Reason**: It also bound two scenes and a local stills comparison, which left this repository (ADR 0012).
**Migration**: "Rings read the scene tokens" keeps the component's part; the scenes' part is a follow-up on SW-272 for `scene-catalogue` of `brunosouzas/brunosouzas-videos`.

### Requirement: Sans family for SVG words in a frame
**Reason**: It bound scenes held elsewhere, and its scenario "Every scene word mapped" fed their stage layers; on fixtures it would only repeat "Sans mapped, mono kept".
**Migration**: "Sans family mapping for SVG words" keeps the function and its two other scenarios.

### Requirement: Failure and confirmation contrast
**Reason**: It is a rule of the publish-subscribe scene, which left this repository (ADR 0012).
**Migration**: A follow-up on SW-272 adds it to `scene-catalogue` of `brunosouzas/brunosouzas-videos`, whose `test/scenes/publish-subscribe.test.ts` already tests it.
