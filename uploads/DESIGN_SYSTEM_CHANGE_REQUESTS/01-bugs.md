# Bugs to fix in the design system

**Status:** Open — to send to the design system
**Source:** `packages/shared-design-system/styles/additions.css` at commit `b6145e53b` (CSS below is copied from it verbatim). If the two ever disagree, `additions.css` is right.

## 1. Focus ring stays after a mouse click — ADDITION AI

**Where:** `.seg`, `.chip`, `.pg`, `.switch`, `.acc .q`, `.crumbs a`, `.stars`, and `.tc tbody tr`.

**What goes wrong:** the focus ring is written as `:focus-visible, :focus` in one selector list. `:focus` also matches a mouse click, so clicking a segment (All · Sources · Citations), a chip, a pager button or a table row leaves a mint ring on it until the user clicks somewhere else. Keyboard users should see the ring; mouse users should not.

**Current kit CSS**

```css
.seg:focus-visible,
.seg:focus{outline:2px solid var(--mint);outline-offset:2px}
/* same shape on .chip, .pg, .switch, .acc .q, .crumbs a, .stars; and */
.tc tbody tr:focus{…}
```

**HTML to reproduce**

```html
<div class="segs xs">
  <button class="seg on">All</button>
  <button class="seg">Sources</button>   <!-- click it: the ring stays -->
  <button class="seg">Citations</button>
</div>
```

**Fix in the kit:** remove the bare `:focus` from those lists, keep `:focus-visible`:

```css
.seg:focus-visible{outline:2px solid var(--mint);outline-offset:2px}
```

The kit already does this correctly on the sidebar: `.side a:focus:not(:focus-visible){outline:none}`. Text inputs (`input:focus`, `.field:focus`) should keep `:focus` — typing is always keyboard focus.

**What the apps do until then**

```css
/* additions.css — ADDITION AI */
.seg:focus:not(:focus-visible),.chip:focus:not(:focus-visible),.pg:focus:not(:focus-visible),.switch:focus:not(:focus-visible),.acc .q:focus:not(:focus-visible),.crumbs a:focus:not(:focus-visible),.stars:focus:not(:focus-visible),.tc tbody tr:focus:not(:focus-visible){outline:none}
```

## 2. Dropdowns open behind a dialog — ADDITION R

**Where:** `.modal` (z-index 71, scrim 70) together with any dropdown or popover rendered outside the dialog (portalled to `<body>`), whose wrapper is `z-index:50`.

**What goes wrong:** a select opened inside a dialog paints behind the dialog, so the options can't be seen or clicked.

**HTML to reproduce**

```html
<body>
  <div class="modal">…<button>Program ▾</button>…</div>
  <!-- the dropdown is portalled to <body>, outside the dialog -->
  <div class="z-50"><!-- positioner -->
    <div data-slot="popover-content" class="menu xs olp">…</div>
  </div>
</body>
```

**Fix in the kit:** put the menu panel's layer above the dialog's — for example `.menu` panels that are portalled get `z-index:72`, or define a z-index scale token (`--z-modal: 71`, `--z-popover: 72`) and use it in both.

**What the apps do until then**

```css
/* additions.css — ADDITION R */
:has(> :is([data-slot="dropdown-menu-content"],[data-slot="dropdown-menu-sub-content"],[data-slot="popover-content"]).menu){z-index:72}
```

## 3. Small textarea has no top padding — ADDITION I

**Where:** `input.field.xs, textarea.field.xs { padding: 0 10px }`.

**What goes wrong:** the rule is written for a 30px single-line input. On a multi-line textarea the first line of text touches the top border.

**HTML to reproduce**

```html
<textarea class="field xs" rows="4">First line touches the border</textarea>
```

**Fix in the kit:** give the textarea its own padding:

```css
textarea.field.xs{padding:10px;line-height:1.5}
```

**What the apps do until then**

```css
/* KIT BUG: `input.field.xs,textarea.field.xs{padding:0 10px}` gives a multi-line textarea
textarea.field.xs[class]{padding:10px;line-height:1.5}
```

## 4. Date picker header stacks the label over its chevron — ADDITION Q

**Where:** `.tcdate .mhead button { display:grid; width:18px; height:18px }`.

**What goes wrong:** the rule sizes every button in the month header as an 18px square (meant for ‹ ›). A month or year picker placed in the header (so any month is one click away) is also a button, so its label and chevron stack vertically in an 18px box.

**HTML to reproduce**

```html
<div class="tcdate open">
  <div class="months"><div class="mhead">
    <button>‹</button>
    <span class="m"><div class="sel xs"><button class="selv">Aug <svg class="cv"/></button></div></span>
    <button>›</button>
  </div></div>
</div>
```

**Fix in the kit:** scope the square to the arrow buttons only (for example `.tcdate .mhead > button`), and add the month/year picker styles below.

**What the apps do until then**

```css
.tcdate .mhead .m{display:flex;align-items:center;gap:3px}
/* KIT BUG: `.tcdate .mhead button` is `display:grid`, which stacks the trigger's label over its chevron. */
.tcdate .mhead .sel.xs > .selv{display:inline-flex;align-items:center;width:auto;height:20px;padding:0 5px 0 6px;gap:3px;font-size:11px;font-weight:500;border-radius:5px;border-color:transparent;background:transparent}
.tcdate .mhead .sel.xs > .selv:hover{border-color:var(--line)}
.tcdate .mhead .sel.xs > .selv .cv{width:10px;height:10px}
.tcdate .mhead .sel.xs > .menu{max-height:200px;z-index:40}
/* `.tcdate .mhead button` sizes EVERY button in the header to an 18px square; the picker's rows are buttons too. */
.tcdate .mhead .sel .it{width:100%;height:auto;padding:5px 8px;border:0;border-radius:5px;display:flex;background:none}
.tcdate .mhead .sel .it:hover,.tcdate .mhead .sel .it.on{background:var(--m1)}
```

## 5. Upload area icon sits at the left edge — ADDITION G

**Where:** `.drop > svg`.

**What goes wrong:** the kit centres the upload glyph by leaving the `<svg>` inline inside a centred block. Any app that uses a CSS reset where `svg { display:block }` (Tailwind's preflight does) gets the icon stuck at the left edge.

**HTML to reproduce**

```html
<label class="drop">
  <svg viewBox="0 0 24 24">…</svg>   <!-- left-aligned under a CSS reset -->
  <div class="t">Drop a CSV here</div>
</label>
```

**Fix in the kit:** centre it explicitly:

```css
.drop > svg{display:block;margin-inline:auto}
```

## 6. Sidebar active row still has a background

**Where:** `.side a.on, .side button.on`.

**What goes wrong:** the approved look for the sidebar (operator, 11 August 2026) is colour and bold only on hover and active, no background. The kit's sub-item rule already does that (`.side .subm a.on { background:transparent; color:var(--d2); font-weight:500 }`), but the top-level `.side a.on` still sets `background:var(--m1)`, so the two levels disagree.

**HTML**

```html
<nav class="side">
  <div class="grp2">Sources & Citations</div>
  <a class="on" href="/domains"><svg/>Domains</a>   <!-- should have no background -->
  <a href="/pages"><svg/>Pages</a>
</nav>
```

**Fix in the kit**

```css
.side a.on,.side button.on{background:transparent;color:var(--d2);font-weight:500}
.side a.on>svg,.side button.on>svg{stroke:var(--mf-icon)}
```
