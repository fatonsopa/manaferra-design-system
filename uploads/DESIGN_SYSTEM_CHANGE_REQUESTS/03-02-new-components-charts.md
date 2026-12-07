# New components for the design system — charts

**Status:** Open — to send to the design system
**Source:** `packages/shared-design-system/styles/additions.css` at commit `b6145e53b` (CSS below is copied from it verbatim). If the two ever disagree, `additions.css` is right.

### `.hbars`, a labelled horizontal bar list — ADDITION B

A ranked list with label, bar and value — the kit's `.bar` is only a progress track.

**From `additions.css`:** Extends: the dataviz family (`.viz`). The kit's `.bar` is a 6px progress track with no label or value, so a ranked list (label · bar · count) had no object. `.dim` fades the rows that are not hovered.

**HTML**

```html
<div class="viz">
  <ul class="hbars">
    <li class="r own" tabindex="0">
      <span class="l wi"><img src="usc.png" width="18" height="18" alt=""><span>University of Southern California</span></span>
      <span class="t"><span class="b" style="width:100%"></span><span class="v">47</span></span>
    </li>
    <li class="r dim" tabindex="0">
      <span class="l">Stanford University</span>
      <span class="t"><span class="b" style="width:64%"></span><span class="v">30</span></span>
    </li>
  </ul>
</div>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION B */
.hbars{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:fit-content(45%) minmax(0,1fr);row-gap:8px;column-gap:10px}
/* One label column shared by every row (subgrid), as wide as the longest label and capped at 45%:
   the list starts at the card's left edge and the bars take the rest — no empty band beside the labels. */
.hbars .r{grid-column:1 / -1;display:grid;grid-template-columns:subgrid;align-items:center;font-size:12px;line-height:16px;color:var(--ink);outline:none;transition:opacity var(--t-ui)}
.hbars .r.dim{opacity:0.45}
.hbars .r:focus-visible{outline:2px solid var(--mint);outline-offset:2px;border-radius:4px}
.hbars .l{text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hbars .t{display:flex;align-items:center;gap:6px;min-width:0;padding-right:24px}
.hbars .b{display:block;height:14px;min-width:3px;border-radius:3px;background:var(--mf-chart-4)}
.hbars .v{flex:none;margin-right:-24px;font-size:11px;color:var(--grey);font-variant-numeric:tabular-nums}
/* A label with a leading logo tile (a school): `.l.wi` > icon + `span`. First used: prompt details, 2026-09-13. */
.hbars .l.wi{display:flex;align-items:center;gap:7px}
.hbars .l.wi > span{overflow:hidden;text-overflow:ellipsis}
.hbars .l.wi > :first-child{flex:none}
.hbars .r.own .l{font-weight:600}
```

### `.donutwrap.sm` + `.dc` centre label + `.seg2.dim` — ADDITION C

A 170px donut with the total in its hole, hover fade on segments, and a legend that shows each slice's share as a bar, count and %.

**From `additions.css`:** Extends: `.donut` / `.donutwrap` (dataviz slice). The kit donut has no centre label, no hover fade, and one size (max 230px).

**HTML**

```html
<div class="viz" style="display:flex;align-items:center;gap:20px">
  <div class="donutwrap sm" style="position:relative">
    <svg class="donut" viewBox="0 0 130 130">
      <circle class="seg2 h6" cx="65" cy="65" r="52" stroke-width="20" stroke-dasharray="120 207" />
      <circle class="seg2 h2 dim" cx="65" cy="65" r="52" stroke-width="20" stroke-dasharray="140 187" stroke-dashoffset="-122" />
    </svg>
    <div class="dc"><b>46</b><span>prompts</span></div>
  </div>
  <ul class="vleg col share">
    <li class="nd"><i class="h6"></i><span class="lb">Discovery</span>
      <span class="tr"><i class="sb h6" style="width:39%"></i></span><b>18</b><small>39%</small></li>
    <li class="nd dim"><i class="h2"></i><span class="lb">Shortlist</span>
      <span class="tr"><i class="sb h2" style="width:46%"></i></span><b>21</b><small>46%</small></li>
  </ul>
</div>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION C */
.donutwrap.sm{width:170px;flex:none}
.donutwrap.sm .donut{max-width:170px}
/* Beside a donut, the legend takes the rest of the card so its values end at the card's right edge. */
.viz > .donutwrap + .vleg.col{flex:1 1 auto;min-width:0;gap:10px;font-size:13px}
/* `.vleg.col.share` — each legend row also draws its slice's share as a bar in the series colour,
   then the count and the percentage: swatch · label · share bar · count · %. One set of columns for
   every row (subgrid), so labels, bars and numbers line up. */
.vleg.col.share{display:grid;grid-template-columns:auto fit-content(40%) minmax(0,1fr) auto auto;column-gap:10px;row-gap:22px;align-items:center}
.vleg.col.share .nd{grid-column:1 / -1;display:grid;grid-template-columns:subgrid;align-items:center}
.vleg.col.share .nd .lb{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vleg.col.share .nd b{margin-left:0;text-align:right}
.vleg.col.share .nd small{min-width:3.5ch;text-align:right;font-size:11.5px;color:var(--grey);font-variant-numeric:tabular-nums}
.vleg.col.share .tr{display:block;height:8px;border-radius:4px;background:var(--m1);overflow:hidden}
.vleg.col.share .tr i.sb{display:block;height:100%;border-radius:4px}
.donutwrap .dc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none}
.donutwrap .dc b{font-family:var(--font-display);font-weight:400;font-size:18px;line-height:1;color:var(--ink)}
.donutwrap .dc span{margin-top:2px;font-size:10px;color:var(--grey)}
.donut .seg2{transition:opacity var(--t-ui)}
.donut .seg2.dim{opacity:0.35}
```

### `.vleg.col`, a stacked legend with counts, and series swatches — ADDITION D

A legend with one row per series, coloured like its mark, value on the right.

**From `additions.css`:** Extends: `.vleg` (dataviz slice). The kit legend is an inline wrap of `.nd` swatches in `--mf-seq-none`; a donut needs one row per series, coloured like its segment, with the value on the right.

**HTML**

```html
<ul class="vleg col">
  <li class="nd"><i class="c5"></i>Discovery<b>18</b></li>
  <li class="nd dim"><i class="c3"></i>Shortlist<b>21</b></li>
</ul>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION D */
.vleg.col{flex-direction:column;align-items:stretch;flex-wrap:nowrap;gap:6px;margin:0;padding:0;list-style:none;font-size:12.5px;color:var(--ink)}
.vleg.col .nd{display:flex;gap:8px;outline:none;transition:opacity var(--t-ui)}
.vleg.col .nd.dim{opacity:0.45}
.vleg.col .nd:focus-visible{outline:2px solid var(--mint);outline-offset:2px;border-radius:4px}
.vleg.col .nd b{margin-left:auto;font-weight:500;font-variant-numeric:tabular-nums}
.vleg .nd i.c1{background:var(--mf-chart-1)}
.vleg .nd i.c2{background:var(--mf-chart-2)}
.vleg .nd i.c3{background:var(--mf-chart-3)}
.vleg .nd i.c4{background:var(--mf-chart-4)}
.vleg .nd i.c5{background:var(--mf-chart-5)}
.vleg .nd i.c6{background:var(--mf-chart-6)}
```

### `.tip.float` + series tones `.tip.c1…c6` — ADDITION E

A tooltip that follows the pointer inside a chart and takes the hovered series' colour.

**From `additions.css`:** Extends: `.tip` (dataviz slice). The kit tooltip is an inline ink box with an arrow; a chart tooltip follows the pointer and takes the hovered series' colour. `.float` = absolutely positioned above the point (set left/top inline).

**HTML**

```html
<div class="viz" style="position:relative">
  <!-- chart … -->
  <div class="tip float c4" data-side="top" role="tooltip" style="left:120px;top:40px">
    <b>Parent</b> 11 prompts<small>24%</small>
  </div>
</div>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION E */
.tip.float{position:absolute;z-index:5;pointer-events:none;white-space:nowrap;transform:translate(-50%,calc(-100% - 10px));padding:4px 8px;border-radius:6px;font-size:11.5px;line-height:16px}
.tip.float::after{border-width:5px}
.tip.float b{font-weight:500}
.tip.float small{margin-left:6px;font-size:11px;opacity:0.75;font-variant-numeric:tabular-nums}
.tip.c1,.tip.c2,.tip.c3,.tip.c4,.tip.c5,.tip.c6{background:var(--tip-bg);color:var(--tip-fg)}
.tip.c1[data-side="top"]::after,.tip.c2[data-side="top"]::after,.tip.c3[data-side="top"]::after,
.tip.c4[data-side="top"]::after,.tip.c5[data-side="top"]::after,.tip.c6[data-side="top"]::after{border-top-color:var(--tip-bg)}
.tip.c1{--tip-bg:var(--mf-chart-1);--tip-fg:var(--mf-cream)}
.tip.c2{--tip-bg:var(--mf-chart-2);--tip-fg:var(--mf-cream)}
.tip.c3{--tip-bg:var(--mf-chart-3);--tip-fg:var(--mf-cream)}
.tip.c4{--tip-bg:var(--mf-chart-4);--tip-fg:var(--mf-ink)}
.tip.c5{--tip-bg:var(--mf-chart-5);--tip-fg:var(--mf-ink)}
.tip.c6{--tip-bg:var(--mf-chart-6);--tip-fg:var(--mf-ink)}
```

### series-toned badges `.badge.c1…c6` — ADDITION F

Badges in the chart series colours, so a category reads the same in a table and a chart.

**From `additions.css`:** Extends: `.badge` (badge slice). The kit badge tones are status tones (up/flat/down/acid). A category that is also a chart series (a funnel stage) needs its badge in the same colour as its slice, so the table and the chart read as one.

**HTML**

```html
<span class="badge xs c5">Discovery</span>
<span class="badge xs c3">Shortlist</span>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION F */
.badge.c1{background:var(--mf-chart-1);color:var(--mf-cream)}
.badge.c2{background:var(--mf-chart-2);color:var(--mf-cream)}
.badge.c3{background:var(--mf-chart-3);color:var(--mf-cream)}
.badge.c4{background:var(--mf-chart-4);color:var(--mf-ink)}
.badge.c5{background:var(--mf-chart-5);color:var(--mf-ink)}
.badge.c6{background:var(--mf-chart-6);color:var(--mf-ink)}
```

### categorical tones `.h1…h10` on chart marks and badges — ADDITION T

Named categories (a funnel stage, a website category) in the categorical palette on donut segments, legend swatches, tooltips and badges. The kit's `c1–c6` is a single-hue ramp for measures.

**From `additions.css`:** Extends: `.donut .seg2`, `.vleg .nd i`, `.tip` (dataviz slice) and `.badge` (badge slice). The kit's series tones `.c1…c6` are the mint chart ramp — shades of one colour, right for a measure, wrong for NAMED categories that must read apart and look the same wherever they appear. A category with a standard colour (a funnel stage; tag pills already use this ramp) takes the kit's categorical token: `-fg` for a chart mark, legend swatch and tooltip ground, `-bg` / `-fg` for a badge — the same pill a tag wears in a picker.

**HTML**

```html
<svg class="donut"><circle class="seg2 h6" …/><circle class="seg2 h2" …/></svg>
<ul class="vleg"><li class="nd"><i class="h6"></i>Discovery</li></ul>
<div class="tip float h6" data-side="top">Discovery 18</div>
<span class="badge xs h6">Discovery</span>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION T */
.tip.h1,.tip.h2,.tip.h3,.tip.h4,.tip.h5,.tip.h6,.tip.h7,.tip.h8,.tip.h9,.tip.h10{background:var(--tip-bg);color:var(--tip-fg)}
.tip.h1[data-side="top"]::after,.tip.h2[data-side="top"]::after,.tip.h3[data-side="top"]::after,.tip.h4[data-side="top"]::after,.tip.h5[data-side="top"]::after,.tip.h6[data-side="top"]::after,.tip.h7[data-side="top"]::after,.tip.h8[data-side="top"]::after,.tip.h9[data-side="top"]::after,.tip.h10[data-side="top"]::after{border-top-color:var(--tip-bg)}
.donut .seg2.h1{stroke:var(--mf-categorical-1-fg)}
.donut .seg2.h2{stroke:var(--mf-categorical-2-fg)}
.donut .seg2.h3{stroke:var(--mf-categorical-3-fg)}
.donut .seg2.h4{stroke:var(--mf-categorical-4-fg)}
.donut .seg2.h5{stroke:var(--mf-categorical-5-fg)}
.donut .seg2.h6{stroke:var(--mf-categorical-6-fg)}
.donut .seg2.h7{stroke:var(--mf-categorical-7-fg)}
.donut .seg2.h8{stroke:var(--mf-categorical-8-fg)}
.donut .seg2.h9{stroke:var(--mf-categorical-9-fg)}
.donut .seg2.h10{stroke:var(--mf-categorical-10-fg)}
.vleg .nd i.h1{background:var(--mf-categorical-1-fg)}
.vleg .nd i.h2{background:var(--mf-categorical-2-fg)}
.vleg .nd i.h3{background:var(--mf-categorical-3-fg)}
.vleg .nd i.h4{background:var(--mf-categorical-4-fg)}
.vleg .nd i.h5{background:var(--mf-categorical-5-fg)}
.vleg .nd i.h6{background:var(--mf-categorical-6-fg)}
.vleg .nd i.h7{background:var(--mf-categorical-7-fg)}
.vleg .nd i.h8{background:var(--mf-categorical-8-fg)}
.vleg .nd i.h9{background:var(--mf-categorical-9-fg)}
.vleg .nd i.h10{background:var(--mf-categorical-10-fg)}
.tip.h1{--tip-bg:var(--mf-categorical-1-fg);--tip-fg:var(--mf-categorical-1-bg)}
.tip.h2{--tip-bg:var(--mf-categorical-2-fg);--tip-fg:var(--mf-categorical-2-bg)}
.tip.h3{--tip-bg:var(--mf-categorical-3-fg);--tip-fg:var(--mf-categorical-3-bg)}
.tip.h4{--tip-bg:var(--mf-categorical-4-fg);--tip-fg:var(--mf-categorical-4-bg)}
.tip.h5{--tip-bg:var(--mf-categorical-5-fg);--tip-fg:var(--mf-categorical-5-bg)}
.tip.h6{--tip-bg:var(--mf-categorical-6-fg);--tip-fg:var(--mf-categorical-6-bg)}
.tip.h7{--tip-bg:var(--mf-categorical-7-fg);--tip-fg:var(--mf-categorical-7-bg)}
.tip.h8{--tip-bg:var(--mf-categorical-8-fg);--tip-fg:var(--mf-categorical-8-bg)}
.tip.h9{--tip-bg:var(--mf-categorical-9-fg);--tip-fg:var(--mf-categorical-9-bg)}
.tip.h10{--tip-bg:var(--mf-categorical-10-fg);--tip-fg:var(--mf-categorical-10-bg)}
.badge.h1{background:var(--mf-categorical-1-bg);color:var(--mf-categorical-1-fg)}
.badge.h2{background:var(--mf-categorical-2-bg);color:var(--mf-categorical-2-fg)}
.badge.h3{background:var(--mf-categorical-3-bg);color:var(--mf-categorical-3-fg)}
.badge.h4{background:var(--mf-categorical-4-bg);color:var(--mf-categorical-4-fg)}
.badge.h5{background:var(--mf-categorical-5-bg);color:var(--mf-categorical-5-fg)}
.badge.h6{background:var(--mf-categorical-6-bg);color:var(--mf-categorical-6-fg)}
.badge.h7{background:var(--mf-categorical-7-bg);color:var(--mf-categorical-7-fg)}
.badge.h8{background:var(--mf-categorical-8-bg);color:var(--mf-categorical-8-fg)}
.badge.h9{background:var(--mf-categorical-9-bg);color:var(--mf-categorical-9-fg)}
.badge.h10{background:var(--mf-categorical-10-bg);color:var(--mf-categorical-10-fg)}
```

### `.rbars`, a ranked list with the label inside its bar — ADDITION W

A ranked list whose label sits inside a bar sized to the value, with an optional change column, a logo or category dot, a share value with the count in a tooltip, and a whole-row link with hover.

**From `additions.css`:** Extends: `.hbars` (ADDITION B) for lists whose labels are long (domains, page URLs): the label sits inside a tinted bar sized to the value, then an optional change column (`.dt` up / `.dt.dn` down) and the value. `.ch` adds the change column. A leading `.fav` holds a logo tile; `.dot.h1…h10` a category colour.

**HTML**

```html
<section class="card sm rpanel">
  <div class="rph"><b>Domains</b><div class="segs xs">…Top · New · Trending · Losing…</div></div>
  <ul class="rbars ch">
    <li class="rhd" aria-hidden="true"><span>Domain</span><span>Change</span><span>Share</span></li>
    <li class="r">
      <a class="ra" href="/domains/usnews.com">
        <span class="rb"><i style="width:100%"></i>
          <span class="lb"><img src="usnews.png" width="16" height="16" alt=""><span class="tx">usnews.com</span></span></span>
        <span class="dt">+12</span>
        <span class="v">13%<span class="tip float" data-side="top" role="tooltip">471 retrievals</span></span>
      </a>
    </li>
    <li class="r">
      <a class="ra" href="/domain-types/editorial">
        <span class="rb"><i style="width:62%"></i><span class="lb"><span class="dot h6"></span><span class="tx">Editorial</span></span></span>
        <span class="dt dn">−4</span>
        <span class="v">8%<span class="tip float" data-side="top">290 retrievals</span></span>
      </a>
    </li>
  </ul>
</section>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION W */
.rbars{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:minmax(0,1fr) auto;row-gap:6px;column-gap:14px}
.rbars.ch{grid-template-columns:minmax(0,1fr) auto auto}
.rbars .r{grid-column:1 / -1;display:grid;grid-template-columns:subgrid;align-items:center;font-size:12.5px;color:var(--ink)}
/* `.ra` — the row's link (or plain box): spans the columns and highlights on hover; the value keeps
   its share and shows the count in a tooltip (`.tip.float`, ADDITION E) above it while hovered. */
.rbars .ra{grid-column:1 / -1;display:grid;grid-template-columns:subgrid;align-items:center;border-radius:6px;color:inherit;text-decoration:none;transition:background-color var(--t-ui)}
.rbars .ra:hover,.rbars .ra:focus-visible{background:rgb(var(--mf-mint-rgb) / 0.06)}
.rbars .ra:hover .rb > i,.rbars .ra:focus-visible .rb > i{background:var(--m3)}
.rbars .ra:focus-visible{outline:2px solid var(--mint);outline-offset:1px}
.rbars .v{position:relative}
.rbars .v .tip.float{display:none;left:50%;top:0}
.rbars .ra:hover .v .tip.float,.rbars .ra:focus-visible .v .tip.float{display:block}
.rbars .ra > :last-child{padding-right:8px}
.rbars .rb{position:relative;display:block;height:26px;min-width:0}
/* The bar is mint-100 (`--m2`), not mint-50: mint-50 is too close to the white card to tell apart,
   and harder still for colour-blind readers (operator, 13 September 2026). Hover deepens it one step. */
.rbars .rb > i{position:absolute;inset:0 auto 0 0;min-width:4px;border-radius:6px;background:var(--m2)}
.rbars .lb{position:relative;display:flex;align-items:center;gap:7px;height:100%;padding:0 8px;min-width:0}
.rbars .lb .tx{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rbars .lb > :first-child:not(.tx){flex:none}
.rbars .dot{width:8px;height:8px;border-radius:999px;background:var(--grey)}
.rbars .v{text-align:right;font-variant-numeric:tabular-nums;min-width:3ch}
.rbars .dt{text-align:right;font-size:12px;color:var(--mf-success);font-variant-numeric:tabular-nums}
.rbars .dt.dn{color:var(--mf-clay)}
.rbars .dt.flat{color:var(--grey)}
.mf-dark .rbars .dt.dn,.dark .rbars .dt.dn{color:var(--mf-clay-200)}
.rbars .rhd{grid-column:1 / -1;display:grid;grid-template-columns:subgrid;font-size:11px;color:var(--grey);padding:0 0 2px}
.rbars .rhd > :not(:first-child){text-align:right}
.rbars .rhd > :last-child{padding-right:8px}
.rbars .rhd > :first-child{padding-left:8px}
.rbars .dot.h1{background:var(--mf-categorical-1-fg)}
.rbars .dot.h2{background:var(--mf-categorical-2-fg)}
.rbars .dot.h3{background:var(--mf-categorical-3-fg)}
.rbars .dot.h4{background:var(--mf-categorical-4-fg)}
.rbars .dot.h5{background:var(--mf-categorical-5-fg)}
.rbars .dot.h6{background:var(--mf-categorical-6-fg)}
.rbars .dot.h7{background:var(--mf-categorical-7-fg)}
.rbars .dot.h8{background:var(--mf-categorical-8-fg)}
.rbars .dot.h9{background:var(--mf-categorical-9-fg)}
.rbars .dot.h10{background:var(--mf-categorical-10-fg)}
/* The panel a ranked list sits in: a compact card with a title and the view switch on one row. */
.card.sm.rpanel{display:flex;flex-direction:column;gap:10px;min-width:0}
.rpanel .rph{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.rpanel .rph b{font-size:13px;font-weight:500;color:var(--ink)}
.rpanel .vempty{min-height:120px}
```

### `.ch-c` line chart: y labels, hover guide and points — ADDITION X

The pieces a line chart needs to be read on hover: axis label alignment, a vertical guide, a point on each line, and tooltip rows with series swatches.

**From `additions.css`:** Extends: `.ch-c` (card slice). The kit line chart is a static picture; a dashboard trend reads a value per day on hover. `.guide` is the vertical rule at the hovered day, `.pt.l1` / `.pt.l2` the point on each line.

**HTML**

```html
<div class="viz" style="position:relative">
  <svg class="ch-c fill" viewBox="0 0 600 200">
    <g class="grid"><path d="M34 8H592M34 100H592"/></g>
    <text class="axis end" x="28" y="11">40%</text>
    <text class="axis mid" x="300" y="194">Aug 29</text>
    <path class="l1" d="M34 120 L300 80 L592 60"/>
    <path class="l2" d="M34 150 L300 130 L592 110"/>
    <path class="guide" d="M300 8V176"/>
    <circle class="pt l1" cx="300" cy="80" r="4"/>
    <circle class="pt l2" cx="300" cy="130" r="4"/>
  </svg>
  <div class="tip float" data-side="top" style="left:300px;top:80px">
    <b>Aug 29</b>
    <span class="tln"><i class="c1"></i>ChatGPT<b>31%</b></span>
    <span class="tln"><i class="c3"></i>Gemini<b>22%</b></span>
  </div>
</div>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION X */
.ch-c.fill{margin-top:0}
.ch-c .guide{stroke:var(--line);stroke-width:1}
.ch-c .pt{fill:var(--surf);stroke-width:2}
.ch-c .pt.l1{stroke:var(--mf-chart-1)}
.ch-c .pt.l2{stroke:var(--mf-chart-3)}
.ch-c .axis.end{text-anchor:end}
.ch-c .axis.mid{text-anchor:middle}
.tip.float .tln{display:flex;align-items:center;gap:6px;margin-top:2px}
.tip.float .tln i{width:8px;height:8px;border-radius:2px}
.tip.float .tln i.c1{background:var(--mf-chart-1)}
.tip.float .tln i.c3{background:var(--mf-chart-3)}
.tip.float .tln b{margin-left:auto;padding-left:10px;font-variant-numeric:tabular-nums}
```

### `.cho` as a state tile map, with labels — ADDITION Y

A US state tile map on the sequential ramp: equal squares so small states read, labels on the tiles.

**From `additions.css`:** Extends: `.cho .region` (dataviz slice, sliced 2026-09-13), which colours SVG regions on the sequential ramp. A tile map draws each state as an equal square `rect.region`, so small states read; `.rl` is the label on the tile, light from step 5 up as the kit's own choropleth preview does.

**HTML**

```html
<div class="viz cho">
  <svg viewBox="0 0 404 293">
    <rect class="region s6" x="0" y="148" width="34" height="34" rx="5" tabindex="0" aria-label="CA: 84%"/>
    <text class="rl inv" x="17" y="165">CA</text>
    <rect class="region s2" x="37" y="148" width="34" height="34" rx="5" tabindex="0"/>
    <text class="rl" x="54" y="165">UT</text>
    <rect class="region nd" x="74" y="148" width="34" height="34" rx="5"/>
    <text class="rl nd" x="91" y="165">CO</text>
  </svg>
</div>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION Y */
.cho .rl{font-family:var(--font-sans);font-size:10px;font-weight:500;fill:var(--mf-seq-on-light);text-anchor:middle;dominant-baseline:central;pointer-events:none}
.cho .rl.inv{fill:var(--mf-seq-on-dark)}
.cho .rl.nd{fill:var(--grey)}
.viz.cho > svg{max-height:272px}
.cho .region{outline:none}
.cho .region:focus-visible{stroke:var(--fg);stroke-width:2}
```

### named lines on `.ch-c`, and `.schips`, the chips that pick them — ADDITION AD

A trend of named items: up to ten lines in `-strong` categorical hues, each line's name at its right end, hover fade on the others, and chips under the chart to add or remove lines.

**From `additions.css`:** Extends: `.ch-c .l1/.l2` (card slice) and `.chip` (badge slice). The kit line chart draws two lines in its mint ramp; a trend of named items (domains, pages) draws up to ten, each in a categorical hue's `-strong` shade (the `-fg` text shades were too dark and too alike to tell apart, operator 14 September 2026). `.lnl` is a line's name at its right end; `.dim` fades the lines not in focus. Under the graph each line is a `.chip.xs` in its colour: the label opens the picker, `.cx` removes the line (shown on hover or focus), `.chip.xs.add` adds one.

**HTML**

```html
<section class="card chart sm">
  <svg class="ch-c fill" viewBox="0 0 900 240">
    <path class="ln h2" d="M34 120 L400 90 L782 70"/>
    <path class="ln h5 dim" d="M34 150 L400 140 L782 120"/>
    <text class="lnl h2" x="790" y="73">usnews.com</text>
    <text class="lnl h5 dim" x="790" y="123">research.com</text>
    <circle class="pt h2" cx="400" cy="90" r="4"/>
  </svg>
  <div class="schips">
    <span class="chip xs light">
      <button class="cl"><i class="sw h2"></i>usnews.com</button>
      <button class="cx" aria-label="Remove usnews.com"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    </span>
    <button class="chip xs out add"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>Add</button>
  </div>
</section>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION AD */
.ch-c .ln{fill:none;stroke-width:2;stroke:var(--grey);transition:opacity var(--t-ui),stroke-width var(--t-ui)}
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
/* A named line out of focus fades; its name at the line's end fades with it. */
.ch-c .ln.dim{opacity:0.18}
.ch-c .lnl{font-family:var(--font-sans);font-size:11px;font-weight:500;transition:opacity var(--t-ui)}
.ch-c .lnl.dim{opacity:0.3}
.schips{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:12px;padding-top:12px;border-top:1px solid var(--hair)}
.chip.xs{height:26px;padding:0 4px 0 10px;gap:2px;font-size:12px;font-weight:400;border:1px solid transparent}
.chip.xs .cl{display:inline-flex;align-items:center;gap:6px;max-width:260px;height:100%;padding:0 4px 0 0;border:0;background:none;font:inherit;color:inherit;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.chip.xs .sw{flex:none;width:8px;height:8px;border-radius:999px}
.chip.xs .cx{flex:none;display:grid;place-items:center;width:18px;height:18px;padding:0;border:0;border-radius:999px;background:none;color:var(--icon);cursor:pointer;opacity:0;transition:opacity var(--t-ui),background-color var(--t-ui)}
.chip.xs .cx svg{width:12px;height:12px;stroke:currentColor;fill:none;stroke-width:2.2}
.chip.xs:hover .cx,.chip.xs:focus-within .cx{opacity:1}
.chip.xs .cx:hover,.chip.xs .cx:focus-visible{background:var(--m2);color:var(--ink)}
.chip.xs .cl:focus-visible,.chip.xs .cx:focus-visible{outline:2px solid var(--mint);outline-offset:1px;border-radius:999px}
.chip.xs:hover{border-color:var(--line)}
.chip.xs.add{padding:0 10px;gap:4px;color:var(--grey);cursor:pointer;border-color:var(--line)}
.chip.xs.add svg{width:12px;height:12px;stroke:currentColor;fill:none;stroke-width:2.2}
.chip.xs.add:hover{color:var(--ink)}
```

