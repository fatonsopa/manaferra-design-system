# Design system change requests

**Status:** Open — to send to the design system
**Source:** `packages/shared-design-system/styles/additions.css` at commit `b6145e53b` (CSS below is copied from it verbatim). If the two ever disagree, `additions.css` is right.

## What this is

The dashboard needed things the Manaferra design system does not have, and hit bugs in what it does have. Each one was solved in the app, in one file — `additions.css` — so it can be moved into the design system later. This folder is that list, written for the design system: what to fix, what to change, and what to add, each with the HTML it applies to and the exact CSS.

## How to use it

1. **Bugs** (`01-bugs.md`): fix in the design system's own rules. Each shows the current kit CSS, what goes wrong, and the fix.
2. **Rule changes** (`02-rule-changes.md`): decisions that change how existing objects look.
3. **New components** (`03-01`, `03-02`): add as new objects or modifiers. The class names are the ones the apps already use, so moving them into the kit changes nothing in the apps.

When an item lands in the design system, delete its block from `additions.css` and regenerate the slices.

**Rules every addition follows:** kit tokens only (no raw hex, no new tokens); a modifier or child of an existing kit object (`.card.sm`, `.tip.float`), never a restyle of the kit's own selectors; light and dark via tokens.

## Index

| Group | ADDITION | What | File |
|---|---|---|---|
| Bug | AI | 1. Focus ring stays after a mouse click | [01-bugs.md](01-bugs.md) |
| Bug | R | 2. Dropdowns open behind a dialog | [01-bugs.md](01-bugs.md) |
| Bug | I | 3. Small textarea has no top padding | [01-bugs.md](01-bugs.md) |
| Bug | Q | 4. Date picker header stacks label over chevron | [01-bugs.md](01-bugs.md) |
| Bug | G | 5. Upload area icon sits at the left edge | [01-bugs.md](01-bugs.md) |
| Bug | — | 6. Sidebar active row has a background | [01-bugs.md](01-bugs.md) |
| Rule change | AB | 7. No underline on hover | [02-rule-changes.md](02-rule-changes.md) |
| Rule change | AD | 8. Named chart lines use the -strong shades | [02-rule-changes.md](02-rule-changes.md) |
| Rule change | W | 9. Ranked-list bars on mint-100 | [02-rule-changes.md](02-rule-changes.md) |
| Rule change | AC | 10. Standard space between sections | [02-rule-changes.md](02-rule-changes.md) |
| New component | A | Compact card | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | G | Compact upload area | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | H | Compact stepper | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | I | Compact dialog, form grid, field | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | J | Compact token field | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | K | Headline metrics strip | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | L | In-row spinner | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | M | Status note in dialog actions | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | N | Card title row with actions | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | P | Search at the top of a menu | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | Q | Date-range panel, controlled | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | S | Searchable option list | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | U | Compact data table | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | V | Always-underlined text action | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | Z | Wide two-column drawer, record lists, yes/no badges | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | AE | Page cell and name cell | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | AF | Website / page header | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | AG | More columns to the right | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | AH | Logo group in a cell | [03-01-new-components-layout-and-lists.md](03-01-new-components-layout-and-lists.md) |
| New component | B | Horizontal bar list | [03-02-new-components-charts.md](03-02-new-components-charts.md) |
| New component | C | Small donut with centre label, share legend | [03-02-new-components-charts.md](03-02-new-components-charts.md) |
| New component | D | Stacked legend with counts | [03-02-new-components-charts.md](03-02-new-components-charts.md) |
| New component | E | Floating tooltip in series tones | [03-02-new-components-charts.md](03-02-new-components-charts.md) |
| New component | F | Series-tone badges | [03-02-new-components-charts.md](03-02-new-components-charts.md) |
| New component | T | Categorical tones h1–h10 | [03-02-new-components-charts.md](03-02-new-components-charts.md) |
| New component | W | Ranked list with label inside the bar | [03-02-new-components-charts.md](03-02-new-components-charts.md) |
| New component | X | Line chart hover guide and points | [03-02-new-components-charts.md](03-02-new-components-charts.md) |
| New component | Y | State tile map | [03-02-new-components-charts.md](03-02-new-components-charts.md) |
| New component | AD | Named lines and line chips | [03-02-new-components-charts.md](03-02-new-components-charts.md) |
