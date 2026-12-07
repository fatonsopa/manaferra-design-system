# Review of the dashboard change requests (`additions.css` @ b6145e53b)

Read against `components.css` and `colors_and_type.css` on 14 September 2026.

## Landed in the kit

| # | Item | Where it went |
|---|---|---|
| 1 | Bug: focus ring stays after a mouse click | bare `:focus` removed from `.pg .chip .seg .switch .acc .q .crumbs a .stars .tc tbody tr`; `:focus-visible` only. Text inputs keep `:focus`. |
| 3 | Bug: small textarea has no top padding | `textarea.field.xs` now `padding:10px;line-height:1.5` |
| 4 | Bug: date picker header stacks label over chevron | the 18px square is scoped to `.tcdate .mhead>button`; picker styles added under ADDITION Q |
| 5 | Bug: upload icon at the left edge | `.drop>svg{display:block;margin-inline:auto}` |
| 6 | Bug: sidebar active row has a background | **already fixed** — see Note A |
| 7 | Rule: no underline on hover | removed from `.link:hover` and `.toast .act:hover`; both now change colour only |
| 9 | Rule: ranked-list bars on mint-100 | in `.rbars` (§12) |
| A G H I J K L M N P Q S U V Z AE AF AG AH | layout, controls, lists, tables | new §12 DASHBOARD LAYER in `components.css` |
| B C D E W X | charts | same §12 |

Specificity hacks (`textarea.field.xs[class]`, `.menu.olp[class]`) were dropped: they exist to survive
an app-side import order, and in the kit the order is ours.

## Decided and landed (operator, 14 September 2026)

**1. `h1–h10` means two shades — both kept, and a legend variant added.**
Decision: donut segments, tooltips and badges keep the `-fg` shade; lines, line labels, tooltip rows
and chips take `-strong`; and a new `.vleg.strong` swatches a legend in `-strong` so a legend placed
under a line chart matches its own lines.
ADDITION T puts the categorical `-fg` shade on donut segments, legend swatches (`.vleg .nd i.h*`) and
tooltip grounds. Rule change 8 / ADDITION AD puts the `-strong` shade on lines, end labels, tooltip
*row* swatches (`.tip.float .tln i.h*`) and chips (`.schips .sw.h*`). So `h2` is `#1D5570` in a donut
legend and `#3B7F9E` in a line chart's chip, and a `.vleg` legend placed under a line chart would not
match its own lines.

**2. Series-toned tips and badges get per-theme text colours.**
Decision: no new tokens. `.mf-dark` overrides flip steps 1–3 to ink and 5–6 to cream, because the mint
chart ramp reverses between themes.
`--mf-chart-1` is mint-700 in light and mint-100 in dark, so `.tip.c1{color:var(--mf-cream)}` is cream
on near-white in dark mode. Needs either per-theme overrides or an on-colour token per series step.

**3. Section spacing is 20px, not 18.** `--sp-5`, the scale step nearest what was asked for. A section
that starts with a heading takes 12px more, so the total is still 32px (`--sp-7`).

**4. The option list reuses `.check`.** `.obox` is gone; `.olist .check` is the kit checkbox at the
list's 15px rung. One checkbox look in the system.

**5. Tile-map labels fold into `.cho .rlbl`.** The existing class gained the text anchoring, the sans
stack and a `.nd` no-data grey; `.rl` was not added.

**6. A named stacking order replaces the loose numbers.** `--z-panel` 30, `--z-dropdown` 40,
`--z-scrim` 70, `--z-modal` 71, `--z-popover` 72, `--z-toast` 80, `--z-progress` 90 — the values
already in use, named, plus the one new layer a portalled menu needs to clear a dialog. Apply it with
`.menu.over` on a panel rendered outside its trigger. Table internals keep their local 0–6 ladder.

## Charts moved into the library page

The three charts in the UI kit page's Charts section and every form on the standalone Data
visualisation page now live in `components-dataviz-library.html` as a "Kit chart primitives" section,
59–67: the line-and-area card, the column card, the ring gauge, the donut, the treemap, the bubble
pack, the heat strip, the sparkline row and the empty state. Each gained a number and a when-to-use
rule to match the rest of the library. The choropleth, the ranked bars and the donut chart already had
generated counterparts in the library (`ai-usmap`, `seo-hbar`, `pie-donut`); only the donut was kept
as a primitive, because it is the one the kit's own CSS draws. `components-dataviz.html` is deleted
and the Charts section is gone from the UI kit page.

## Notes, no action

**A. Bug 6 was already fixed.** `.side a.on` has carried no background since the August decision.
The proposed fix also set the active icon to `--mf-icon`; the kit sets `--d2` so the glyph follows the
bolded label rather than dropping back to the resting icon colour. Kept as `--d2`.

**B. `.drawer .dcol.side` collides with `.side`,** the sidebar object, which would bring a border, a
radius and `align-self:start`. `.dcol.aside` is the kit spelling; `.dcol.side` is accepted and has the
sidebar's box properties reset on it, so nothing in the apps breaks.

**B2. ADDITION M's `.note` collided with the kit's callout block.** `.note` is already a padded
callout (`--m1` ground, 12px radius, 14/16 padding); the scoped rule only changed typography, so the
status line rendered as a 45px mint banner and set the dialog's actions-row height. Renamed to
`.macts .snote`. Same class of finding as note B — two objects were given one name.

**C. Redundant dark overrides removed.** `.mf-dark .badge.no`, `.mf-dark .kstrip .dl.dn` and
`.mf-dark .rbars .dt.dn` all restate `--mf-clay-200`, which the dark theme already remaps `--mf-clay`
to at the token layer.

**D. Two ranked-bar colours is intentional.** `.hbars .b` is `--mf-chart-4` (label outside the bar);
`.rbars .rb>i` is `--m2` (label on the bar, so it must stay light). Both documented in place.

**E. `.chip .x` and `.chip.xs .cx`** are the static remove glyph and the remove *button* respectively.
`.cx` ships with ADDITION AD once question 1 is settled.
