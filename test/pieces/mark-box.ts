import type { SvgNode } from "../../src/pieces/node";

export type Box = [number, number, number, number];

/** The points of a path of absolute M, L, H, V, Q, C and Z commands: end and control points (their hull holds the curve). */
const pathPoints = (d: string): [number, number][] => {
  const points: [number, number][] = [];
  let x = 0;
  let y = 0;
  for (const [, command, args] of d.matchAll(/([MLHVQCZ])([^MLHVQCZ]*)/g)) {
    const values = (args.match(/-?[\d.]+/g) ?? []).map(Number);
    if (command === "H") for (const next of values) points.push([(x = next), y]);
    else if (command === "V") for (const next of values) points.push([x, (y = next)]);
    else for (let i = 0; i < values.length; i += 2) points.push([(x = values[i]), (y = values[i + 1])]);
  }
  return points;
};

/** A rect's, circle's or path's box, widened by half its stroke width. */
export const boxOf = (node: SvgNode): Box => {
  const a = node.attrs;
  const half = a.stroke === undefined || a.stroke === "none" ? 0 : Number(a["stroke-width"]) / 2;
  if (node.tag === "rect") return [Number(a.x) - half, Number(a.y) - half, Number(a.x) + Number(a.width) + half, Number(a.y) + Number(a.height) + half];
  if (node.tag === "circle") {
    const [cx, cy, r] = [a.cx, a.cy, a.r].map(Number);
    return [cx - r - half, cy - r - half, cx + r + half, cy + r + half];
  }
  const points = pathPoints(String(a.d));
  const xs = points.map(([px]) => px);
  const ys = points.map(([, py]) => py);
  return [Math.min(...xs) - half, Math.min(...ys) - half, Math.max(...xs) + half, Math.max(...ys) + half];
};
