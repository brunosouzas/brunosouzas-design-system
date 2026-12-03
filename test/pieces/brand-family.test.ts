// The brand family marks and the tenavu product signs (spec illustration-pieces,
// change brand-family-marks). Each test title is the spec scenario it proves.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import type { Drawn, SvgNode } from "../../src/pieces/node";
import { symbol } from "../../src/pieces/symbol";
import { boxOf } from "./mark-box";

const baseline = readFileSync(new URL("../fixtures/symbol-0.19.0.json", import.meta.url));
const frozen = JSON.parse(baseline.toString()) as { call: Parameters<typeof symbol>[0]; drawn: Drawn }[];
const plain = (value: unknown) => JSON.parse(JSON.stringify(value)) as unknown;
const group = (params: Record<string, unknown>) => symbol({ x: 0, y: 0, ...params } as never).body[0];
const shapes = (params: Record<string, unknown>) => group(params).children as SvgNode[];
const stroked = (d: string, stroke: string, width: number) => ({
  tag: "path",
  attrs: { d, fill: "none", stroke, "stroke-width": width, "stroke-linecap": "round", "stroke-linejoin": "round" },
  children: [],
});
const moon = (fill: string) => ({ tag: "circle", attrs: { cx: 27.5, cy: 9, r: 2.8, fill }, children: [] });
const T = [
  ["M11.5 5.75 V21.5 Q11.5 27.35 17.4 27.35 H18.6", 5.5],
  ["M7.5 13.2 H18", 4.6],
] as const;
const S = "M19.2 15.4 C18 13.9 16.1 13.2 13.9 13.2 C10.8 13.2 8.6 14.7 8.6 16.9 C8.6 19.2 10.8 19.9 14 20.5 C17.4 21.2 19.6 21.9 19.6 24.2 C19.6 26.4 17.3 27.8 14.1 27.8 C11.6 27.8 9.5 27 8.2 25.4";
const SIGNS = {
  log: ["M24.9 22.8 H30.1 M24.9 28.6 H28.3", 2.6],
  errors: ["M27.5 21.8 L30.4 28.8 H24.6 Z", 2.2],
  audit: ["M24.9 25.6 L27 27.7 L30.1 23", 2.6],
  contract: ["M24.9 21.4 H28 L30.1 23.5 V28.9 H24.9 Z", 2],
} as const;
const t = (colour: string) => T.map(([d, width]) => stroked(d, colour, width));

describe("Brand family marks", () => {
  test("The parent mark unchanged", () => {
    expect(frozen).toHaveLength(3);
    for (const { call, drawn } of frozen) {
      expect(plain(symbol(call))).toEqual(drawn);
      expect(plain(symbol({ ...call, brand: "brunosouzas" }))).toEqual(drawn);
    }
    const sha = createHash("sha256").update(baseline).digest("hex");
    expect(readFileSync(new URL("../fixtures/covers/README.md", import.meta.url), "utf8")).toContain(sha);
  });

  test("The tenavu mark", () => {
    expect(group({ brand: "tenavu" }).attrs).toEqual({ transform: "translate(0 0) scale(1)", stroke: "none" });
    expect(shapes({ brand: "tenavu" })).toEqual([...t("#0B6E75"), moon("#E04E17")]);
  });

  test("The stackledger mark on dark", () => {
    expect(shapes({ brand: "stackledger", surface: "dark" })).toEqual([stroked(S, "#7D8CFF", 4.6), moon("#FF7A45")]);
  });

  test("Unknown brand", () => {
    expect(() => group({ brand: "acme" })).toThrow(RangeError);
    expect(() => group({ brand: "acme" })).toThrow(/^symbol: brand: expected one of brunosouzas, tenavu, stackledger/);
  });
});

describe("Product signs", () => {
  test("A sign keeps the moon", () => {
    for (const [sign, [d, width]] of Object.entries(SIGNS)) {
      const drawn = shapes({ brand: "tenavu", sign });
      expect(drawn).toEqual([...t("#0B6E75"), moon("#E04E17"), stroked(d, "#E04E17", width)]);
      const [x0, y0, x1, y1] = boxOf(drawn.at(-1)!).map((n) => Math.round(n * 1000) / 1000);
      expect(x0 >= 23.5 && y0 >= 20 && x1 <= 31.5 && y1 <= 30.1, sign).toBe(true);
    }
  });

  test("A sign without tenavu", () => {
    for (const params of [{ sign: "log" }, { sign: "log", brand: "stackledger" }]) {
      expect(() => group(params)).toThrow(RangeError);
      expect(() => group(params)).toThrow(/^symbol: sign: only the tenavu mark takes a sign$/);
    }
  });
});
