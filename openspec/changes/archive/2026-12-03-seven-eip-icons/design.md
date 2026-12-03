# Design: seven-eip-icons

Same box (64 x 40), weights and colours as the other icons. Nodes are listed in paint order. "Face" is the component
rect `x 6 y 4 52 x 30 rx 3`, `color.state.healthy`, ink 2. "App" is a rect `color.state.transitional`, ink 1.75,
round joins. "Cylinder (cx, top, bottom, rx, ry)" is the path `M(cx-rx),top V bottom A rx,ry 0 0 0 (cx+rx),bottom
V top Z` in `illustration.iconLine`, ink 1.75, then the ellipse (cx, top) rx, ry in white, ink 1.75 (as
`guaranteed-delivery`). "Thick arrow (path, head)" is the channel arrow of the other icons: a group with the path
stroked ink 5.6 (butt) and the head polygon ink-filled and ink-stroked 3, then a group with the path stroked
`illustration.iconLine` 2.6 and the head in `iconLine`. Lines are polylines, ink, round caps and joins, no fill.
Every stroked rect and both groups of a thick arrow take round joins. Polygon points are written with two decimals in
the code (`22.50,19.50`), as the other icons are; the rows below give the values.

| Icon | Nodes |
|---|---|
| `control-bus` | rect `14,5 36 x 29 rx 4` iconLine, ink 2; rect `18,9 23 x 21 rx 2` ink; polyline `20,23 23,23 26,13 29,26 32,16 34.5,23 39,23` stroked `color.state.healthy` 1.6, round; circles (45.5, 23) and (45.5, 29) r 1.7, ink |
| `file-transfer` | App `2,6 11 x 28`; App `51,6 11 x 28`; thick arrow `M13,19.5 H17`, head `22.5,19.5 17,22.91 17,16.09`; thick arrow `M40,19.5 H44.5`, head `50,19.5 44.5,22.91 44.5,16.09`; path `M24,9 H40 V30 Q36,27 32,30 Q28,33 24,30 Z` white, ink 1.75; lines `27,14.5 37,14.5`, `27,19.5 37,19.5`, `27,24.5 37,24.5` (1.5) |
| `message-history` | lines (1.5) `19.5,10 19.5,34.5`, `19.5,13.5 30.5,13.5`, `19.5,25 30.5,25`, `19.5,34.5 30.5,34.5`; circle (19.5, 6) r 4, iconLine, ink 1.75; rect `30.5,8 18 x 11` transitional, ink 1.5; line `30.5,8 39.5,14.5 48.5,8` (1.5); rect `30.5,21.5 7 x 7` healthy, ink 1.5; rect `30.5,31 7 x 7` caller, ink 1.5 |
| `message-store` | Face; cylinder (32, 11, 27, 10, 3.6) |
| `remote-procedure-invocation` | App `3,6 12 x 28`; App `49,6 12 x 28`; thick arrow `M15,13 H40`, head `48,13 40,17.8 40,8.2`; thick arrow `M24,27 H49`, head `16,27 24,22.2 24,31.8` |
| `shared-database` | four paths, all without fill, round joins, butt caps, in this order: `M11,13 V18 H53 V13` stroked ink 4.6; `M32,13 V25` ink 4.6; `M11,13 V18 H53 V13` iconLine 2.4; `M32,13 V25` iconLine 2.4. Then App `3,2 16 x 11`, `24,2 16 x 11`, `45,2 16 x 11`; cylinder (32, 26, 35, 8, 2.8) |
| `wire-tap` | Face; line `11,16 53,16` (1.75); circle (32, 16) r 2.6 ink; line `32,16 32,24` (1.75); polygon `32.00,30.00 29.00,23.50 35.00,23.50` ink |

Titles are the pattern names. Each description is the sentence below, then `Redrawn from the Enterprise Integration
Patterns icon by Gregor Hohpe and Bobby Woolf, enterpriseintegrationpatterns.com, CC BY 4.0.` (`message-history`
says `sketch` where the others say `icon`).

| Title | Description's first sentence |
|---|---|
| `Control Bus` | Icon of the Control Bus pattern: a monitor showing a signal, with two buttons. |
| `File Transfer` | Icon of the File Transfer pattern: a file passing from one application to another. |
| `Message History` | Icon of the Message History pattern: a message with the list of the components it passed; the book has no icon for this pattern, so this is drawn from its sketch. |
| `Message Store` | Icon of the Message Store pattern: a component holding a database. |
| `Remote Procedure Invocation` | Icon of the Remote Procedure Invocation pattern: one application calling another, with an arrow there and an arrow back. |
| `Shared Database` | Icon of the Shared Database pattern: three applications joined to one database. |
| `Wire Tap` | Icon of the Wire Tap pattern: a component whose line passes through, with a tap going down. |

`control-bus`'s waveform is `color.state.healthy` because the published notation draws it green; "State colours that
keep a meaning" admits the notation's colours in `eipIcon`, on any paint.

The geometry may be tuned from the owner's renders. A tuned value replaces its row here before the merge, so this
design stays what the spec's geometry scenario cites, and the tests pin the same values.
