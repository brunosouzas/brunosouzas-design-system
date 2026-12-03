// The brand symbol: the "b" with a moon (identity studio I5): the haste and
// the ring read as a lowercase b, the moon sits on the accent of the ring.
// Ported from `~/.hermes/cache/scratch/ab267/board4.py`'s `bmoon()`, the
// approved source (reused unchanged by every later script, through `final.py`).
import { drawn, el, g, type Drawn, type SvgNode } from "./node.ts";
import { surfaceParam, type SurfaceName } from "./ink.ts";
import { pos, num, type Problem, type Schema } from "./params.ts";
import { definePiece } from "./piece.ts";
import { colour } from "./params.ts";

/** The marks of the brand family (ADR 0013): the parent's `b`, and each product's initial with the parent's moon. */
export const BRANDS = ["brunosouzas", "tenavu", "stackledger"] as const;
export type Brand = (typeof BRANDS)[number];
export type ProductBrand = Exclude<Brand, "brunosouzas">;
/** The signs of tenavu's products, drawn under the moon (change brand-family-marks, design §2). */
export const SIGNS = ["log", "errors", "audit", "contract"] as const;
export type Sign = (typeof SIGNS)[number];

export type SymbolParams = { x: number; y: number; surface?: SurfaceName; scale?: number; brand?: Brand; sign?: Sign };

const c = (path: string): string => colour(path);

/** The parent's moon: the same place and size in every mark of the family. */
const moonShape = (fill: string): SvgNode => el("circle", { cx: 27.5, cy: 9, r: 2.8, fill });

/** The symbol's three shapes in its 32×32 box: the haste and the ring in `text`, the moon in `moon`. One drawing,
 * shared by `symbol` (favicon, avatar, signature) and the `brunosouzas` link icon (change brand-link-icon). */
export const symbolShapes = (text: string, moon: string): SvgNode[] => [
  el("rect", { x: 5, y: 3, width: 5.5, height: 26, rx: 2.75, fill: text }),
  el("circle", { cx: 17.5, cy: 20.5, r: 7.3, fill: "none", stroke: text, "stroke-width": 4.6 }),
  moonShape(moon),
];

const stroke = (d: string, colour: string, width: number): SvgNode =>
  el("path", { d, fill: "none", stroke: colour, "stroke-width": width, "stroke-linecap": "round", "stroke-linejoin": "round" });

/** Each product's initial, on the `b`'s baseline and x-height (design §1): path and stroke width. */
const LETTERS: Record<ProductBrand, readonly (readonly [string, number])[]> = {
  tenavu: [
    ["M11.5 5.75 V21.5 Q11.5 27.35 17.4 27.35 H18.6", 5.5],
    ["M7.5 13.2 H18", 4.6],
  ],
  stackledger: [["M19.2 15.4 C18 13.9 16.1 13.2 13.9 13.2 C10.8 13.2 8.6 14.7 8.6 16.9 C8.6 19.2 10.8 19.9 14 20.5 C17.4 21.2 19.6 21.9 19.6 24.2 C19.6 26.4 17.3 27.8 14.1 27.8 C11.6 27.8 9.5 27 8.2 25.4", 4.6]],
};

const SIGN_PATHS: Record<Sign, readonly [string, number]> = {
  log: ["M24.9 22.8 H30.1 M24.9 28.6 H28.3", 2.6],
  errors: ["M27.5 21.8 L30.4 28.8 H24.6 Z", 2.2],
  audit: ["M24.9 25.6 L27 27.7 L30.1 23", 2.6],
  contract: ["M24.9 21.4 H28 L30.1 23.5 V28.9 H24.9 Z", 2],
};

/** A product's shapes in the 32×32 box: its initial, the moon, then the sign. One drawing, shared by `symbol` and the product link icons. */
export const productShapes = (brand: ProductBrand, surface: SurfaceName, sign?: Sign): SvgNode[] => {
  const theme = surface === "light" ? "light" : "dark";
  const own = c(`brand.${theme}.${brand}Accent`);
  const moon = c(`brand.${theme}.accent`);
  return [
    ...LETTERS[brand].map(([d, width]) => stroke(d, own, width)),
    moonShape(moon),
    ...(sign ? [stroke(SIGN_PATHS[sign][0], moon, SIGN_PATHS[sign][1])] : []),
  ];
};

const drawSymbol = (p: SymbolParams): Drawn => {
  const light = (p.surface ?? "light") === "light";
  const color = light ? c("brand.light.text") : c("brand.dark.text");
  const moon = light ? c("brand.light.accent") : c("brand.dark.accent");
  const scale = p.scale ?? 1; // size is in the 32×32 glyph box, scaled like any other piece
  const transform = `translate(${p.x} ${p.y}) scale(${scale})`;
  // A product mark takes no outline from a frame; the parent's group stays as 0.19.0 drew it (design §1).
  const brand = p.brand ?? "brunosouzas";
  const body = brand === "brunosouzas" ? g({ transform }, ...symbolShapes(color, moon)) : g({ transform, stroke: "none" }, ...productShapes(brand, light ? "light" : "dark", p.sign));
  return drawn([body]);
};

const onlyTenavuSigns = (p: SymbolParams): Problem[] =>
  p.sign !== undefined && p.brand !== "tenavu" ? [{ path: "sign", message: "only the tenavu mark takes a sign" }] : [];

/** The brand symbol ("b" with a moon, I5) or a product's mark, in a 32×32 box before `scale`. Favicon and avatar are built from this. */
export const symbol = definePiece<SymbolParams>(
  "symbol",
  { x: pos(), y: pos(), surface: surfaceParam, scale: num({ min: 0.1, max: 20 }), brand: { kind: "enum", values: BRANDS }, sign: { kind: "enum", values: SIGNS } } satisfies Schema,
  drawSymbol,
  onlyTenavuSigns,
);
