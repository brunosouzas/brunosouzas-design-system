# Design: brand-family-marks

## 1. One construction, in the symbol's 32 × 32 box

Each mark is the letter, then the moon. The moon is the parent's own circle, `cx 27.5 cy 9 r 2.8`, filled
`brand.<surface>.accent`: same place, same size, same colour in every mark. Letters sit on the `b`'s baseline (30.1,
the bottom of its bowl) with its x-height (10.9, the bowl's top) and its weights: stems 5.5, curves 4.6, round ends.

| Brand | Letter | Colour (`<surface>` = light or dark) |
|---|---|---|
| `brunosouzas` | the existing rect and ring, unchanged | `brand.<surface>.text` |
| `tenavu` | stem and foot: `M11.5 5.75 V21.5 Q11.5 27.35 17.4 27.35 H18.6`, width 5.5; bar: `M7.5 13.2 H18`, width 4.6 | `brand.<surface>.tenavuAccent` |
| `stackledger` | `M19.2 15.4 C18 13.9 16.1 13.2 13.9 13.2 C10.8 13.2 8.6 14.7 8.6 16.9 C8.6 19.2 10.8 19.9 14 20.5 C17.4 21.2 19.6 21.9 19.6 24.2 C19.6 26.4 17.3 27.8 14.1 27.8 C11.6 27.8 9.5 27 8.2 25.4`, width 4.6 | `brand.<surface>.stackledgerAccent` |

Letter paths have `fill="none"`, round caps and joins. The geometry may be tuned from the owner's renders; §1 and §2 then
take the tuned values before the archive.

A `tenavu` or `stackledger` group carries `stroke="none"`, so a cover's ink outline never reaches the mark. The
`brunosouzas` group stays attribute for attribute as it is. So in a framed image's signature the parent's moon keeps
the ink outline it has today while a product mark's moon has none: accepted, because the parent cannot change, and
recorded in the ADR.

## 2. Product signs

The rule that only `tenavu` takes a sign is a `relations` limit of the piece's definition, so a cover spec reports it
with the piece's path. Below the moon, in the moon's colour, inside x 23.5 to 31.5 and y 20 to 30.1. Round caps and joins, no fill.

| Sign | Path | Width |
|---|---|---|
| `log` (two lines of text) | `M24.9 22.8 H30.1 M24.9 28.6 H28.3` | 2.6 |
| `errors` (a warning triangle) | `M27.5 21.8 L30.4 28.8 H24.6 Z` | 2.2 |
| `audit` (a check) | `M24.9 25.6 L27 27.7 L30.1 23` | 2.6 |
| `contract` (a page with a folded corner) | `M24.9 21.4 H28 L30.1 23.5 V28.9 H24.9 Z` | 2 |

## 3. Product favicon and avatar

A product's tile is the mark with air around it: a 38-unit square holding the symbol's box at (3, 3), filled
`brand.light.bg` (`#F6F3EC`), the mark drawn on the light surface.

- `favicon`: 32 × 32, `viewBox="0 0 38 38"`, the tile with corner radius 7, no `<style>` (the same tile in both
  themes). It takes no sign: at 16 px only the letter and the moon read.
- `avatar`: 500 × 500, `viewBox="0 0 500 500"`, a full square tile (platforms round it themselves) and the mark in a
  group `scale(13.157894736842104)` (500 / 38) holding `symbol({ x: 3, y: 3, brand })`. No `background`: the family tile is cream, and any `background` value gets that one message.
The favicon holds the same `symbol({ x: 3, y: 3, brand })` call.

`brand: "brunosouzas"` and no `brand` keep today's trees.

## 4. What SW-297 needs

- `social`: 1280 × 640, the `og` frame at another size (cover conventions, default ring count). GitHub's social
  preview is 2:1; the 1200 × 630 `og` image would be cropped or bordered.
- `coverBackground.neutralDark`: fill `brand.dark.bg` `#121110`, ring `brand.dark.cardBg` `#1D1C1A`. A dark README
  banner is a `banner` with it, a `symbol` and a `headline` on `surface: "dark"`. Pieces whose words are ink do not
  read on it; the spec author uses the dark surface. A `surface` key on the frame was rejected: it would touch every
  format for one image.
- `neutralDark` is for a `banner` only, without `signature`: an avatar and the signature draw the light `symbol`
  (black on black), and no other format has a dark use yet. The frame's ink outline does not show on it; a dark banner
  holds the product mark (no outline) and a `headline` (outside the outlined group). The ADR records the limit.

## 5. The product link icons

The face as before, then one group `translate(5.16 5.12) scale(0.875)` holding the family `s` and the moon on the
light surface (the face is white on both), centred as the `brunosouzas` glyph is.

`tenavu` is the same face and a group `translate(5.47 6.52) scale(0.875)` with the family `t` and moon, no sign; it
goes last in `LINK_ICON_NAMES`, so no index changes.
