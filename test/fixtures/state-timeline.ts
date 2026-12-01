// A state-machine timeline for the tests of the motion components' frame logic
// (spec motion-components): a frozen copy of the circuit-breaker scene's
// timeline, without its words, so every pinned frame and value stands. Do not
// change a frame: the tests write the expected values out.
import type { CallKind, Phase, Timeline } from "../../src/brand/motion";

export type StateId = "closed" | "open" | "half";
export type TransitionId = "toOpen" | "toHalf" | "halfToOpen" | "halfToClosed";

/** Call results every `step` frames from `start`, one per kind. */
const every = (start: number, step: number, kinds: CallKind[]) => kinds.map((kind, i) => ({ at: start + i * step, kind }));

// One full loop through every transition:
// CLOSED -> OPEN -> HALF_OPEN -(failure)-> OPEN -> HALF_OPEN -(success)-> CLOSED.
const phases: Phase<StateId>[] = [
  { state: "closed", from: 40, to: 200, events: every(56, 17, ["ok", "ok", "fail", "ok", "fail", "fail", "fail", "fail"]) },
  { state: "open", from: 245, to: 365, events: every(262, 26, ["blocked", "blocked", "blocked", "blocked"]) },
  { state: "half", from: 410, to: 500, events: every(424, 34, ["ok", "fail"]) },
  { state: "open", from: 545, to: 620, events: every(560, 26, ["blocked", "blocked"]) },
  { state: "half", from: 665, to: 775, events: every(680, 30, ["ok", "ok", "ok"]) },
  { state: "closed", from: 820, to: 990, events: every(834, 9, ["ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok"]) },
];

export const timeline: Timeline<StateId, TransitionId> = {
  duration: 1000,
  introEnd: 40,
  outro: 910,
  startMarkerFade: [4, 14],
  ringsFade: [0, 20],
  popIn: { closed: 6, open: 14, half: 22 },
  phases,
  transitions: {
    toOpen: { from: "closed", to: "open" },
    toHalf: { from: "open", to: "half" },
    halfToOpen: { from: "half", to: "open" },
    halfToClosed: { from: "half", to: "closed" },
  },
  fires: {
    toOpen: [215],
    toHalf: [380, 630],
    halfToOpen: [515],
    halfToClosed: [790],
  },
  arrowLead: 18,
  pillDelay: 8,
  slots: { closed: 8, open: 4, half: 3 },
};
