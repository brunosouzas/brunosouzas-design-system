# Design: project-category-and-recipient-list-icons

## 1. Category glyphs

Both draw in the 48 x 48 glyph box at `translate(9 9) scale(0.5)`, `stroke="none"` on the group, in
`brand.light.text` (ink), `brand.light.accent` and `brand.light.bg`. Lines have round caps and joins and no fill. A
**dot** is a circle with only a fill. A **ring** is a circle of radius 5 filled `brand.light.bg`, stroked ink at 3.5.

| Category | Disc track | Glyph, in order |
|---|---|---|
| `mulesoft` | `trackIntegration` | path `M8 12 L24 24 L8 36 M24 24 H40`, ink, width 4; dot (8, 12) r 5 ink; dot (8, 36) r 5 ink; dot (24, 24) r 7 accent; ring (41, 24) r 5, fill bg, stroke ink 3.5 |
| `contributions` | `trackDelivery` | path `M14 14 V34`, ink, width 4; path `M34 18 C34 30 14 24 14 34`, ink, width 3.5; ring (14, 10) r 5; ring (14, 38) r 5; dot (34, 13) r 6 accent |

The two tracks repeat the tones of Integration and Delivery: the four track tones are the site's, and the glyph tells the
categories apart. No new token.

## 2. Recipient List, in the 64 x 40 EIP box

Same face and line weights as `content-based-router`:

1. rect x 6, y 4, 52 x 30, rx 3, `color.state.healthy`, ink 2;
2. rect x 11, y 9, 15 x 20, white, ink 1.5, round joins (the list);
3. polylines `14,14 23,14`, `14,19 23,19`, `14,24 23,24`, ink 1.5;
4. polylines `26,19.5 42,10`, `26,19.5 42,19.5`, `26,19.5 42,29`, ink 1.75;
5. for y in 10, 19.5, 29: an ink diamond of half-diagonal 2.6 at (42, y), then the polyline `42,y 58,y`, ink 1.75.

The diamonds are `polygon` points written as in `content-based-router` (top, right, bottom, left, two decimals):
`42.00,7.40 44.60,10.00 42.00,12.60 39.40,10.00`, `42.00,16.90 44.60,19.50 42.00,22.10 39.40,19.50` and
`42.00,26.40 44.60,29.00 42.00,31.60 39.40,29.00`. The nodes are flat, not wrapped in a group.

`title`: `Recipient List`. `description`: `Icon of the Recipient List pattern: a component whose list sends one message
to several outputs. Redrawn from the Enterprise Integration Patterns icon by Gregor Hohpe and Bobby Woolf,
enterpriseintegrationpatterns.com, CC BY 4.0.` The new name is also a valid `nameTag` icon, as every EIP icon name is. `test/fixtures/eip-icons-0.14.1.json` is not
regenerated: it freezes the 26 icons of 0.14.1.
