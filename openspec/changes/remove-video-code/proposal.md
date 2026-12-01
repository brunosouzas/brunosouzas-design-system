# Move the video code to brunosouzas-videos

## Why

The video scenes live inside this open-source library, so whoever adopts it receives the owner's EIP videos and the repository grows with every video. On 2026-12-01 the owner chose to separate them now (SW-272). The private repository `brunosouzas/brunosouzas-videos` already holds the video code, imported from this repository at `ef30ec7`.

## What Changes

- **Removed:** the scenes, the Remotion root, the scene catalogue and kinds, the `studio`, `stills` and `render` commands, their tests and fixtures, the scene evidence in `docs/spikes/`, and the `@remotion/cli` devDependency.
- **Kept:** pieces, cast, tokens, fonts, the cover command and the other image commands, and the motion components in `src/brand/`, unchanged (published later as `./motion`).
- **Brand tests** that borrowed scene data move to fixtures of their own.
- `motion-components` gains requirements for `captionAt` and `pillAt`, which only the retired `scene-catalogue` specified.
- ADR 0012 records the move; README, AGENTS.md, architecture, roadmap and the OpenSpec context follow.
- The pull request title releases nothing: `chore: move the video code to brunosouzas-videos`.

## Out of scope

- The `./motion` package entry, and any change to `src/brand/` or `src/pieces/`.
- Rewriting Git history: clones keep their size until the owner decides otherwise.
- Any change to `brunosouzas-videos`, the site or other consumers.
- Archived OpenSpec changes, released `CHANGELOG.md` sections and ADR text (only statuses change): history stays.
- `.github/workflows/`: nothing there calls the removed code.

## Capabilities

### New Capabilities
- none

### Modified Capabilities
- `motion-components`: no longer speaks of scenes held here; scenarios use fixtures or read the source; `captionAt` and `pillAt` are added.
- `illustration-pieces`: "Existing outputs unchanged by the supporting cast" no longer says that `test/fixtures/` never changes, only that what it pinned still draws the same.
- `scene-catalogue`: retired.
- `scene-rendering`: retired.

## Impact

147 tracked files leave (51 under `src/scenes/`, 2 entry files, 3 scripts, 41 under `test/scenes/`, 8 script tests, 3 fixtures, 37 evidence files of about 27 MB, 2 specs). The published package keeps the same file list; in the tarball only `package.json` and `README.md` differ, and they reach npm with the next release.

## Follow-up outside this change

On SW-272, in `brunosouzas-videos`: add to its `scene-catalogue` the two rules that leave `motion-components` and are in no spec there: "Failure and confirmation contrast", and the scene-bound part of "Stage rings from the scene tokens" (`circuit-breaker-states` and `publish-subscribe` draw the rings of 0.11.0; the stills comparison of that change was a one-time check). Until then no spec states them.

## Open questions

1. **Scene evidence and archived scene changes.** The approved plan says both move, but `brunosouzas-videos` copied neither: it links to `docs/spikes/` and `openspec/changes/archive/` here at `ef30ec7`, and refuses files over 300 KB. Recommendation: delete the evidence here and copy nothing (it stays in this public history), and keep the archived scene changes here as history, unmoved. If history is ever rewritten, or the archive pruned, copy what should survive first.
2. **Video plan in the roadmap** ("Videos per article" and rows 11, 12 and 15). `brunosouzas-videos` has no roadmap. Recommendation: replace the table with a link to it at `ef30ec7` and mark the three rows as outside this repository; the cards (on Linear) hold what is next.

Both recommendations are what `design.md` and `tasks.md` assume.

**Answered** at gate 1 by the owner ("Aprovo", 2026-12-01), approving `e11cf26` with both recommendations: 1. the evidence is deleted here, nothing is copied, and the archived scene changes stay here; 2. the video table becomes a link to the roadmap at `ef30ec7`, and rows 11, 12 and 15 are marked outside this repository.

## Implicit requirements

- **Errors and invalid input:** the removed npm scripts fail with npm's own "Missing script"; no replacement message (out of scope). Kept error scenarios stay. The added and modified requirements take no new input: they restate behaviour the code already has. A transition with no fire is out of scope for the pill and arrow frames: the timeline's author guarantees at least one.
- **Limits:** n/a, no input or size limit changes; history size is out of scope.
- **Repetition and idempotency:** n/a, no runtime behaviour is added.
- **Concurrency:** the video paths may change on `main`, or the copy in `brunosouzas-videos` may change, before the merge: task 5.3 compares them again on the head being merged.
- **Security:** nothing private enters this repository and no secret or permission changes; the removed files are already public and stay in history.
- **Logs and observability:** n/a, no log or message changes.

## Documentation

- Repository: `README.md`, `AGENTS.md`, `docs/architecture.md`, `docs/roadmap.md`, `docs/adr/0012-videos-in-their-own-repository.md`, the ADR index and the status lines of ADRs 0001, 0004, 0005 and 0007, `openspec/config.yaml`. `docs/release.md`, `SECURITY.md` and `NOTICE` do not change.
- Outside this change: the owner's vault notes after the merge; the `design:motion` skill (another repository), which still says scenes are made inside the design system.
