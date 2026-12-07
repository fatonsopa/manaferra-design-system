# Rule changes for the design system

**Status:** Open — to send to the design system
**Source:** `packages/shared-design-system/styles/additions.css` at commit `b6145e53b` (CSS below is copied from it verbatim). If the two ever disagree, `additions.css` is right.

## 7. No underline on hover — ADDITION AB

**Decision (operator, 13 September 2026):** "absolutely no underlines on hover". Hover changes colour only. A link that is underlined at rest (`.link.ul`) keeps its underline.

**Where in the kit:** `.link:hover` and `.toast .act:hover` add `text-decoration: underline`.

**HTML**

```html
<a class="link" href="#">Hover me — colour changes, no underline</a>
<button class="link ul">Always underlined (unchanged)</button>
```

**Change in the kit:** remove `text-decoration:underline` from those hover rules.

```css
/* additions.css — ADDITION AB */
.link:not(.ul):hover,.toast .act:hover{text-decoration:none}
```

## 8. Named chart lines use the `-strong` shades — ADDITION AD

**Decision (operator, 14 September 2026):** when a chart draws several named lines (one per domain or page), each line takes a categorical hue's `-strong` shade (`--mf-categorical-N-strong`). The `-fg` shades are text colours for badges on a pale background; as lines they are too dark and too alike to tell apart.

Assign hues in this order so neighbouring lines stay far apart: **2, 5, 8, 4, 6, 3, 10, 9, 7, 1** (blue, rust, green, purple, ochre, indigo, plum, cyan, olive, teal).

**The rules involved**

```css
.ch-c .ln.h1,.ch-c .pt.h1{stroke:var(--mf-categorical-1-strong)}
.ch-c .ln.h2,.ch-c .pt.h2{stroke:var(--mf-categorical-2-strong)}
.ch-c .ln.h3,.ch-c .pt.h3{stroke:var(--mf-categorical-3-strong)}
.ch-c .ln.h4,.ch-c .pt.h4{stroke:var(--mf-categorical-4-strong)}
.ch-c .ln.h5,.ch-c .pt.h5{stroke:var(--mf-categorical-5-strong)}
.ch-c .ln.h6,.ch-c .pt.h6{stroke:var(--mf-categorical-6-strong)}
.ch-c .ln.h7,.ch-c .pt.h7{stroke:var(--mf-categorical-7-strong)}
.ch-c .ln.h8,.ch-c .pt.h8{stroke:var(--mf-categorical-8-strong)}
.ch-c .ln.h9,.ch-c .pt.h9{stroke:var(--mf-categorical-9-strong)}
.ch-c .ln.h10,.ch-c .pt.h10{stroke:var(--mf-categorical-10-strong)}
.tip.float .tln i.h1,.schips .sw.h1{background:var(--mf-categorical-1-strong)}
.tip.float .tln i.h2,.schips .sw.h2{background:var(--mf-categorical-2-strong)}
.tip.float .tln i.h3,.schips .sw.h3{background:var(--mf-categorical-3-strong)}
.tip.float .tln i.h4,.schips .sw.h4{background:var(--mf-categorical-4-strong)}
.tip.float .tln i.h5,.schips .sw.h5{background:var(--mf-categorical-5-strong)}
.tip.float .tln i.h6,.schips .sw.h6{background:var(--mf-categorical-6-strong)}
.tip.float .tln i.h7,.schips .sw.h7{background:var(--mf-categorical-7-strong)}
.tip.float .tln i.h8,.schips .sw.h8{background:var(--mf-categorical-8-strong)}
.tip.float .tln i.h9,.schips .sw.h9{background:var(--mf-categorical-9-strong)}
.tip.float .tln i.h10,.schips .sw.h10{background:var(--mf-categorical-10-strong)}
.ch-c .lnl.h1{fill:var(--mf-categorical-1-strong)}
.ch-c .lnl.h2{fill:var(--mf-categorical-2-strong)}
.ch-c .lnl.h3{fill:var(--mf-categorical-3-strong)}
.ch-c .lnl.h4{fill:var(--mf-categorical-4-strong)}
.ch-c .lnl.h5{fill:var(--mf-categorical-5-strong)}
.ch-c .lnl.h6{fill:var(--mf-categorical-6-strong)}
.ch-c .lnl.h7{fill:var(--mf-categorical-7-strong)}
.ch-c .lnl.h8{fill:var(--mf-categorical-8-strong)}
.ch-c .lnl.h9{fill:var(--mf-categorical-9-strong)}
.ch-c .lnl.h10{fill:var(--mf-categorical-10-strong)}
```

The full component (lines, end labels, hover fade, chips) is in `03-02-new-components-charts.md` under ADDITION AD.

## 9. Ranked-list bars on mint-100 — ADDITION W

**Decision (operator, 13 September 2026):** the bar behind a ranked row is `--m2` (mint-100), deepening to `--m3` on hover. Mint-50 is too close to the white card to see, and harder still for colour-blind readers. Text sits on the bar, so it must stay light enough for contrast — the chart series colour was tried and rejected for that reason.

```css
.rbars .ra:hover .rb > i,.rbars .ra:focus-visible .rb > i{background:var(--m3)}
.rbars .rb > i{position:absolute;inset:0 auto 0 0;min-width:4px;border-radius:6px;background:var(--m2)}
.rbars .ra:hover .rb > i,.rbars .ra:focus-visible .rb > i{background:var(--m3)}
```

## 10. Standard space between a page's sections — ADDITION AC

**Decision (operator, 13 September 2026):** cards and rows of cards sit **18px** apart (the old 12px read as stitched together). A section that starts with a heading instead of a card (a table under its title) gets **14px more** above it, 32px in all, so the heading belongs to what is under it.

**HTML**

```html
<div class="pstack">
  <div class="kstrip">…</div>
  <div class="pgrid" style="grid-template-columns:repeat(3,minmax(0,1fr))">
    <section class="card">…</section><section class="card">…</section><section class="card">…</section>
  </div>
  <section class="psec">
    <div class="psh"><h2 class="ch-t">Responses</h2><p class="ch-s">Every response to this prompt.</p></div>
    <div class="tc">…</div>
  </section>
</div>
```

**CSS**

```css
/* additions.css — ADDITION AC */
.pstack{display:flex;flex-direction:column;gap:18px}
.pgrid{display:grid;gap:18px}
.pstack > .psec{margin-top:14px}
.psec > .psh{margin-bottom:10px}
```
