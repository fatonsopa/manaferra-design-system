# New components for the design system — layout, controls, lists and tables

**Status:** Open — to send to the design system
**Source:** `packages/shared-design-system/styles/additions.css` at commit `b6145e53b` (CSS below is copied from it verbatim). If the two ever disagree, `additions.css` is right.

### `.card.sm`, the compact card — ADDITION A

A dense card for dashboard rows (four KPI cards, three charts across). The kit card is sized for marketing panels.

**From `additions.css`:** Extends: `.card` (card slice). Kit `.card` is padding 22px / radius 16px, sized for a marketing panel; a dashboard row of four KPI cards or three charts needs the dense rung the table already uses.

**HTML**

```html
<section class="card sm">
  <div class="kpi-lbl">Total prompts</div>
  <div class="stat">46<small>+4 this week</small></div>
</section>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION A */
.card.sm{padding:12px 14px;border-radius:12px}
.card.sm .kpi-lbl{font-size:10px;letter-spacing:0.14em;margin-bottom:8px}
.card.sm .stat{font-size:24px;line-height:1.15;letter-spacing:-0.01em}
.card.sm .stat small{font-family:var(--font-sans);font-size:12px;color:var(--grey);margin-left:6px;letter-spacing:0}
/* The chart card's footer and mark tile at the compact rung. The title and subtitle stay at the
   kit's `.ch-t` 23px / `.ch-s` 12.5px — a chart card reads the same at every size (operator, 13 Sep). */
.card.sm .ch-f{padding-top:8px;margin-top:auto;font-size:11px}
.card.sm .ch-m{width:16px;height:16px}
.card.sm .ch-m svg{width:9px}
.card.sm .viz{margin-top:4px;margin-bottom:10px}
```

### `.drop.sm`, the compact upload area — ADDITION G

The upload area at the size a dialog needs, plus a × to remove a loaded file.

**From `additions.css`:** Extends: `.drop` (field slice), which is padding 28px with a 26px glyph.

**HTML**

```html
<label class="drop sm">
  <svg viewBox="0 0 24 24"><path d="M12 16V4m0 0-4 4m4-4 4 4M4 20h16"/></svg>
  <div class="t">prompts.csv <button type="button" class="dx" aria-label="Remove file"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
  <div class="s">CSV, up to 500 rows</div>
  <input type="file" hidden>
</label>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION G */
.drop.sm{padding:16px;border-radius:9px;cursor:pointer}
.drop.sm svg{width:20px;height:20px}
.drop.sm .t{font-size:12.5px;margin-top:6px}
.drop.sm .s{font-size:11.5px;margin-top:3px}
/* KIT BUG (kit × Tailwind preflight): preflight makes every <svg> display:block, so the kit's
   centred `.drop` glyph sat at the left edge. */
.drop > svg{display:block;margin-inline:auto}
/* `.drop .t .dx` — the × after a loaded file's name that removes it. */
.drop .t .dx{display:inline-grid;place-items:center;width:18px;height:18px;margin-left:6px;vertical-align:-4px;padding:0;border:0;border-radius:4px;background:none;color:var(--grey);cursor:pointer}
.drop .t .dx:hover{background:var(--m2);color:var(--ink)}
.drop .t .dx:focus-visible{outline:2px solid var(--mint);outline-offset:1px}
.drop .t .dx svg{width:12px;height:12px;stroke:currentColor;stroke-width:2.2}
```

### `.steps.sm` + `.steps .ln` connector — ADDITION H

A stepper that fits under a dialog title, with a line between steps.

**From `additions.css`:** Extends: `.steps` / `.step` (modal slice). The kit stepper has 24px numerals and no line between steps.

**HTML**

```html
<ol class="steps sm">
  <li class="step done"><span class="n">1</span>Upload</li>
  <li class="ln"></li>
  <li class="step now"><span class="n">2</span>Map columns</li>
  <li class="ln"></li>
  <li class="step"><span class="n">3</span>Confirm</li>
</ol>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION H */
.steps.sm{list-style:none;margin:0;padding:0;flex-wrap:nowrap;gap:8px}
.steps.sm .step{font-size:12px;gap:7px;white-space:nowrap}
.steps.sm .step .n{width:20px;height:20px;font-size:10.5px}
.steps .ln{flex:0 0 32px;height:1px;background:var(--line)}
/* In a dialog the stepper sits under the title as its own row, sized to its content (not
   stretched across the dialog), with the form starting a clear gap below it. */
.modal .steps.sm{width:fit-content;margin:20px 0 24px}
.modal .steps.sm + .fgrid{margin-top:0}
```

### `.modal.compact`, `.fgrid` form grid and `.fld` field wrapper — ADDITION I

A tighter dialog, a two-column form grid, and a field wrapper with label, required marker and hint.

**From `additions.css`:** Extends: `.modal` (modal slice), which is padding 24px with a 22px title, and the kit's bare `label` rule, which cannot be sliced (it would restyle every

**HTML**

```html
<div class="modal ml compact">
  <h4>Add prompts</h4>
  <p>One prompt per line.</p>
  <div class="fgrid">
    <div class="fld full">
      <label class="req" for="p">Prompts</label>
      <p class="hint">Up to 50 at a time.</p>
      <textarea id="p" class="field xs" rows="4"></textarea>
    </div>
    <div class="fld"><label>Program</label><div class="sel xs">…</div></div>
    <div class="fld"><label>Stage</label><div class="sel xs">…</div></div>
  </div>
  <div class="macts"><span class="note">3 of 5 mapped</span><button class="btn out xs">Cancel</button><button class="btn xs">Add</button></div>
</div>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION I */
/* KIT BUG: `input.field.xs,textarea.field.xs{padding:0 10px}` gives a multi-line textarea
   no top padding, so its first line touches the border. Equal padding on every side.
   `[class]` lifts it one step: this file can reach the bundle BEFORE the field slice (it is
   imported by the dialog and date-range components, which load first), and an equal-specificity
   rule would then lose on source order. */
textarea.field.xs[class]{padding:10px;line-height:1.5}
/* `.modal.ml` — a width between the kit's default (560px) and `.lg` (760px): 608px, `.lg` less 20%. */
.modal.ml{--modal-max:608px}
.modal.compact{padding:18px 18px 16px}
.modal.compact h4{margin-bottom:4px}
.modal.compact p{font-size:12px}
.modal.compact .macts{margin-top:16px;gap:8px}
.fgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:14px}
.fgrid .full{grid-column:1 / -1}
@media (max-width:640px){.fgrid{grid-template-columns:minmax(0,1fr)}}
.fld{min-width:0}
.fld > label{display:block;font-size:12px;font-weight:500;margin-bottom:5px;color:var(--ink)}
/* Required field: the kit's `.req` marker (unsliced in the kit), scoped to the field label. */
.fld > label.req::after{content:" *";color:var(--d2)}
/* A hint that explains a field sits between its label and the control, in the kit's grey. */
.fld > label + .hint{margin:-1px 0 8px;color:var(--grey)}
```

### `.tokens.xs`, the 30px token field — ADDITION J

The token (tag) field on the 30px control height the rest of the form uses.

**From `additions.css`:** Extends: `.tokens` / `.tok` (select slice), which sit on the 48px rung.

**HTML**

```html
<div class="tokens xs">
  <span class="tok">Biology <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></span>
  <span class="tok">Online MBA <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></span>
  <input placeholder="Add a tag">
</div>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION J */
.tokens.xs{min-height:30px;padding:3px 6px;gap:4px;border-radius:7px}
.tokens.xs .tok{padding:2px 6px;gap:5px;font-size:11.5px;border-radius:5px}
.tokens.xs .tok svg{width:10px;height:10px}
.tokens.xs input{font-size:12px;min-width:60px}
```

### `.kstrip`, the headline metrics strip — ADDITION K

One band of equal cells for the headline numbers at the top of a page: label with (i), value, change or a neutral figure beside it. A `sm` variant for facts (dates, status).

**From `additions.css`:** A new object, a sibling of `.card`. One bordered band split into equal cells by hairlines: each cell is a label with an info glyph, then the value with its change beside it (`.dl` up, `.dl.dn` down) or a leading series dot. The band sits on `--m1` (mint-50 light, mint-800 dark) so the headline row reads apart from the white chart cards under it. Cells wrap to two rows on a narrow screen. The kit's `.stat` + `.kpi-lbl` pair is a separate card per figure, which is a different object.

**HTML**

```html
<div class="kstrip">
  <section class="kc">
    <div class="kl">Visibility <svg class="ki" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></div>
    <div class="kv">8.1%<span class="dl">+8.1%</span></div>
  </section>
  <section class="kc">
    <div class="kl">Position</div>
    <div class="kv">#3.1<span class="dl dn">−0.4</span></div>
  </section>
  <section class="kc">
    <div class="kl">Top domain</div>
    <div class="kv">usnews.com<span class="dl flat">10%</span></div>
  </section>
</div>

<!-- Facts rather than figures -->
<div class="kstrip sm">
  <section class="kc"><div class="kl">Status</div><div class="kv"><span class="pip"></span>Active</div></section>
  <section class="kc"><div class="kl">Archived</div><div class="kv"><span class="pip off"></span>Stopped</div></section>
  <section class="kc"><div class="kl">First seen</div><div class="kv">Mar 24, 2026, 8:36am</div></section>
</div>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION K */
.kstrip{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));background:var(--m1);border:1px solid var(--line);border-radius:12px;overflow:hidden}
.kstrip .kc{min-width:0;padding:10px 14px 11px;box-shadow:-1px 0 0 var(--line),0 -1px 0 var(--line)}
.kstrip .kl{display:flex;align-items:center;gap:5px;font-size:12px;color:var(--grey);white-space:nowrap}
.kstrip .ki{width:12px;height:12px;flex:none;stroke:var(--mf-icon);fill:none;stroke-width:2;cursor:help}
.kstrip .kv{display:flex;align-items:baseline;gap:6px;margin-top:4px;font-size:18px;line-height:1.2;letter-spacing:-0.01em;color:var(--ink);font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kstrip .kv .pip{width:7px;height:7px;border-radius:999px;background:var(--mf-success);align-self:center;flex:none}
.kstrip .dl{font-size:12.5px;color:var(--mf-success)}
.kstrip .dl.dn{color:var(--mf-clay)}
/* `.dl.flat` — a neutral figure beside a value (a share), not a change. */
.kstrip .dl.flat{color:var(--grey)}
.mf-dark .kstrip .dl.dn,.dark .kstrip .dl.dn{color:var(--mf-clay-200)}
/* `.kstrip.sm` — the same band holding facts rather than figures (a record's date added, topic,
   location, status): 14px values, and `.pip.off` for a stopped status. First used: prompt details, 2026-09-13. */
.kstrip.sm .kv{font-size:14px;letter-spacing:0}
/* Smaller values need less room, so up to eight facts fit on one row (a URL's summary). */
.kstrip.sm{grid-template-columns:repeat(auto-fit,minmax(124px,1fr))}
/* A fact that does not fit its cell wraps rather than being cut ("Mar 24, 2026, 8:36am"). */
.kstrip.sm .kv{white-space:normal;flex-wrap:wrap;column-gap:6px;row-gap:0}
.kstrip .kv .pip.off{background:var(--grey)}
```

### `.spin.xs`, the in-row spinner — ADDITION L

A 12px spinner that sits beside text in a table row.

**From `additions.css`:** Extends: `.spin` (spinner slice), which is 16px / 28px only; a 31px table row with 12px text needs a 12px ring beside the text.

**HTML**

```html
<td><span class="spin xs"></span> Processing</td>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION L */
.spin.xs{width:12px;height:12px;border-width:2px;vertical-align:-2px}
```

### `.macts .note`, a quiet status line inside a dialog's actions row — ADDITION M

A quiet status line ("3 of 5 mapped") on the left of a dialog's buttons.

**From `additions.css`:** Extends: `.modal .macts` (modal slice). Multi-step dialogs need "3 of 5 mapped" beside their buttons; the kit's row holds buttons only.

**HTML**

```html
<div class="macts">
  <span class="note">3 of 5 columns mapped</span>
  <button class="btn out xs">Back</button>
  <button class="btn xs">Continue</button>
</div>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION M */
.modal .macts .note{margin-right:auto;align-self:center;font-size:11.5px;color:var(--d3)}
```

### `.chhd`, a card's title row with actions — ADDITION N

A card title row that holds the title and subtitle on the left and actions (⋯ export, a switch) on the right.

**From `additions.css`:** Extends: `.card` + `.kpi-lbl` / `.ch-t` (card slice). Every dashboard chart carries a ⋯ export menu at its top right (operator, 13 September 2026); the kit's card heading has no slot for it. The row pulls the 26px `.more.sm` trigger into the card's padding so the title keeps its position.

**HTML**

```html
<section class="card chart sm">
  <div class="chhd">
    <div><div class="ch-t">Prompts by stage</div><div class="ch-s">Tracked prompts by stage.</div></div>
    <span class="pop"><button class="more sm" aria-label="More">⋯</button></span>
  </div>
  <div class="viz">…</div>
</section>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION N */
.chhd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:-5px -6px 6px 0;min-height:26px}
/* Under a kit `.ch-t` + `.ch-s` heading the ⋯ trigger sits on the title's line (not centred on the
   two-line block), and the graph starts a clear gap below the subtitle, as in the kit's chart card. */
.chhd:has(.ch-t){align-items:flex-start;margin:0 -6px 16px 0}
.chhd:has(.ch-t) > :last-child{margin-top:-1px}
.card.chart.sm{padding:18px 20px 16px}
.chhd .kpi-lbl,.chhd .ch-t{margin:0;min-width:0}
.chhd > :last-child{flex:none}
```

### `.menu > .selq`, a search field at the top of a menu panel — ADDITION P

A search field at the top of a dropdown panel that is rendered outside its trigger.

**From `additions.css`:** Extends: `.menu` (select slice). The kit's search row is `.sel .selq`, scoped to the kit select, so a PORTALLED panel (never inside `.sel`) cannot reach it. Same values, stated on the panel; `.menu.xs` takes the `.sel.xs .selq` rung. A `.menu .empty-note` line reports no matches.

**HTML**

```html
<div class="menu xs">
  <div class="selq">
    <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
    <input placeholder="Search tags">
  </div>
  <div class="its">
    <button class="it">Biology</button>
    <button class="it on">Online MBA</button>
  </div>
  <div class="empty-note">No tags match "xyz"</div>
</div>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION P */
.menu > .selq{position:relative;padding:2px 2px 6px;margin:-2px -2px 4px;border-bottom:1px solid var(--hair)}
.menu > .selq svg{position:absolute;left:12px;top:50%;transform:translateY(-50%);margin-top:-3px;width:14px;height:14px;stroke:var(--icon);fill:none;stroke-width:2;stroke-linecap:round}
.menu > .selq input{width:100%;height:36px;padding:0 12px 0 34px;font-family:inherit;font-size:13px;color:var(--ink);background:var(--m1);border:1px solid transparent;border-radius:9px;outline:none}
.menu > .selq input:focus{background:var(--surf);border-color:var(--mint);box-shadow:0 0 0 2px rgb(var(--mf-mint-rgb) / 0.18)}
.menu.xs > .selq{padding:1px 1px 4px;margin:-1px -1px 3px}
.menu.xs > .selq input{height:28px;font-size:12px;padding-left:28px;border-radius:5px}
.menu.xs > .selq svg{left:9px;width:12px;height:12px;margin-top:-2px}
.menu .empty-note{padding:6px 8px;font-size:12px;color:var(--d3)}
.menu .its{max-height:240px;overflow:auto}
```

### `.tcdate` as a controlled, positionable, keyboard-operable panel — ADDITION Q

The date-range panel opened by state (not hover), anchored left or right, with month and year pickers in the month header.

**From `additions.css`:** Extends: `.tcdate` (table slice), the kit's date-range picker — presets in `.pre`, From/To `.inputs`, two `.months` with `.mhead`, `.foot`. The kit opens it on HOVER of `.tcdw`, anchors it to the RIGHT edge, writes presets as `<a>`, leaves the From/To `<label>` to the bare `label` rule (never sliced), and clips it (`overflow:hidden`), so a month/year picker inside `.mhead` cannot open. · `.open`   — shown by state rather than hover. · `.start`  — anchored to the left edge, for a trigger at the start of a bar. · `.pre button` — the kit's `.pre a` values on a real button (a preset changes state; it is not a link). · `.inputs label`, `.inputs .on input` — the field caption, and the side being picked next. · `.mhead .sel.xs` — month and year pickers in the month header, at the header's 11px rung, so any month is one pick away instead of N clicks.

**HTML**

```html
<div class="tcdw">
  <button class="selv">Last 30 days</button>
  <div class="tcdate open start">
    <div class="pre">
      <button class="on">Last 30 days</button>
      <button>Last 90 days</button>
    </div>
    <div class="inputs">
      <div class="on"><label>From</label><input value="Aug 14, 2026"></div>
      <span class="to">–</span>
      <div><label>To</label><input value="Sep 12, 2026"></div>
    </div>
    <div class="months">
      <div class="mhead">
        <button aria-label="Previous month">‹</button>
        <span class="m">
          <div class="sel xs"><button class="selv">Aug <svg class="cv" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button></div>
          <div class="sel xs"><button class="selv">2026 <svg class="cv" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button></div>
        </span>
        <button aria-label="Next month">›</button>
      </div>
      …
    </div>
    <div class="foot"><button class="btn out xs">Cancel</button><button class="btn xs">Apply</button></div>
  </div>
</div>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION Q */
.tcdate.open{display:grid;overflow:visible}
.tcdate.start{left:0;right:auto}
.tcdate.open .pre{border-radius:9px 0 0 9px}
.tcdate .pre button{display:block;width:100%;text-align:left;padding:4px 8px;border:0;border-radius:7px;background:none;font:inherit;font-size:11px;color:var(--d3);white-space:nowrap;cursor:pointer}
.tcdate .pre button:hover{background:var(--surf);color:var(--ink)}
.tcdate .pre button.on{background:var(--surf);color:var(--ink);font-weight:500}
.tcdate .pre button:focus-visible{outline:2px solid var(--mint);outline-offset:-2px}
.tcdate .inputs label{display:block;font-size:10px;color:var(--grey);margin-bottom:3px}
.tcdate .inputs input{background:var(--surf);color:var(--ink);outline:none}
.tcdate .inputs input:focus,.tcdate .inputs .on input{border-color:var(--mint)}
.tcdate .inputs .to{align-self:flex-end;line-height:26px}
.tcdate .mhead .m{display:flex;align-items:center;gap:3px}
/* KIT BUG: `.tcdate .mhead button` is `display:grid`, which stacks the trigger's label over its chevron. */
.tcdate .mhead .sel.xs > .selv{display:inline-flex;align-items:center;width:auto;height:20px;padding:0 5px 0 6px;gap:3px;font-size:11px;font-weight:500;border-radius:5px;border-color:transparent;background:transparent}
.tcdate .mhead .sel.xs > .selv:hover{border-color:var(--line)}
.tcdate .mhead .sel.xs > .selv .cv{width:10px;height:10px}
.tcdate .mhead .sel.xs > .menu{max-height:200px;z-index:40}
/* `.tcdate .mhead button` sizes EVERY button in the header to an 18px square; the picker's rows are buttons too. */
.tcdate .mhead .sel .it{width:100%;height:auto;padding:5px 8px;border:0;border-radius:5px;display:flex;background:none}
.tcdate .mhead .sel .it:hover,.tcdate .mhead .sel .it.on{background:var(--m1)}
.tcdate .foot .btn.xs:disabled{opacity:0.5;cursor:not-allowed}
```

### `.olist`, a searchable option list (the one list every picker uses) — ADDITION S

The one option list every picker uses: search, select all, sections, checkboxes or a tick, icons, coloured pills, counts, and two-line options (a page title with its URL under it).

**From `additions.css`:** A new object that sits inside a `.menu` panel. Search row, "Select all" row, an optional slot (the filter bar's Or / And), sectioned options, and per option a checkbox (several) or a tick (one), an icon or a coloured pill, and a count. The kit's `.menu .it` rows carry a tick only and no search, sections, counts or pills. Values are the filter bar's (operator-approved, 12–13 September 2026), lifted out of its mockup stylesheet so the filter bar, the dialog selects and anything after them draw the same list. `.menu.olp` is the panel wearing it: no padding, the list scrolls, not the panel.

**HTML**

```html
<div class="menu xs olp">
  <div class="olist">
    <div class="oq">
      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input placeholder="Search tags">
      <button aria-label="Clear search">×</button>
    </div>
    <button class="oall">Select all tags <span class="ocount">12</span></button>
    <div class="ols" role="listbox">
      <div class="osec">
        <div class="ogrp">Custom tags</div>
        <button class="oo on" role="option"><span class="obox on"><svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg></span>
          <span class="opill" style="background:var(--mf-categorical-5-bg);color:var(--mf-categorical-5-fg)">Biology</span><span class="ocount">9</span></button>
        <button class="oo" role="option"><span class="obox"></span><span class="olb">Economics</span><span class="ocount">8</span></button>
        <!-- two-line option: a page title with its URL under it -->
        <button class="oo" role="option"><span class="obox"></span><span class="oic"><img src="usnews.png" alt=""></span>
          <span class="olb two"><span class="ot">Best Business Schools of 2027</span><span class="osub">www.usnews.com/best-graduate-schools/top-business-schools</span></span></button>
      </div>
    </div>
    <div class="ofoot"><button class="oo"><span class="oic">+</span><span class="olb">Add tag</span></button></div>
  </div>
</div>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION S */
/* `[class]`: must beat `.menu.xs{padding:3px}` even when this file loads before the select slice. */
.menu.olp[class]{padding:0;margin-top:0;overflow:hidden;display:flex;flex-direction:column;max-height:min(420px,var(--available-height,420px))}
.olist{display:flex;flex-direction:column;min-height:0;flex:1 1 auto}
.olist .oq{position:relative;display:flex;align-items:center;border-bottom:1px solid var(--hair);flex:none}
.olist .oq > svg{position:absolute;left:12px;width:14px;height:14px;stroke:var(--icon);fill:none;stroke-width:2}
.olist .oq input{width:100%;height:40px;padding:0 34px;border:0;background:transparent;outline:none;font:inherit;font-size:13px;color:var(--ink)}
.olist .oq button{position:absolute;right:8px;width:22px;height:22px;display:grid;place-items:center;border:0;background:none;cursor:pointer;color:var(--grey)}
.olist .oq button svg{width:13px;height:13px}
.olist .oall{display:flex;align-items:center;gap:8px;margin:6px 6px 0;padding:8px;border:0;border-radius:7px;background:var(--m1);color:var(--ink);font:inherit;font-size:12.5px;font-weight:500;text-align:left;cursor:pointer;flex:none}
.olist .oall:hover{background:var(--m2)}
.olist .oslot{display:flex;align-items:center;gap:8px;padding:8px 8px 2px;flex:none}
.olist .ols{overflow:auto;padding:4px 6px 6px;min-height:0}
.olist .osec + .osec{border-top:1px solid var(--hair);margin-top:4px}
.olist .ogrp{font-size:10.5px;letter-spacing:0.12em;text-transform:uppercase;color:var(--grey);padding:8px 8px 4px}
.olist .oo{width:100%;display:flex;align-items:center;gap:9px;padding:7px 8px;border:0;border-radius:7px;box-sizing:border-box;background:transparent;color:var(--ink);font:inherit;font-size:12.5px;text-align:left;cursor:pointer}
.olist .oo:hover,.olist .oo:focus-visible{background:var(--m1);outline:none}
/* `.olb.two` — an option on two lines: a page's title, and its URL under it (as in a response's sources). */
.olist .olb.two{display:flex;flex-direction:column;min-width:0;flex:1;line-height:1.35}
.olist .olb.two .ot,.olist .olb.two .osub{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.olist .olb.two .osub{font-size:11.5px;color:var(--grey)}
/* A picked value reads bold in a one-choice list; in a checkbox list the box already says it. */
.olist.one .oo.on{font-weight:500}
.olist .oo.none .olb{color:var(--grey)}
.olist .olb{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.olist .oic{width:15px;height:15px;flex:none;display:grid;place-items:center;color:var(--ink)}
.olist .oic svg{width:15px;height:15px}
.olist .opill{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:2px 8px;border-radius:6px;font-size:12px;margin-right:auto}
.olist .ocount{min-width:20px;height:18px;padding:0 6px;box-sizing:border-box;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font-size:11px;display:inline-grid;place-items:center;font-variant-numeric:tabular-nums;flex:none;margin-left:auto}
.olist .otick{width:14px;height:14px;stroke:var(--ink);fill:none;stroke-width:2.4;margin-left:auto;flex:none}
.olist .oall .otick{margin-left:0}
.olist .obox{width:15px;height:15px;flex:none;box-sizing:border-box;border:1px solid var(--line);border-radius:4px;display:grid;place-items:center;background:var(--bg)}
.olist .obox.on{background:var(--mint);border-color:var(--mint)}
.olist .obox svg{width:11px;height:11px;stroke:var(--mf-ink);fill:none;stroke-width:3}
.olist .oempty{padding:10px 8px;font-size:12px;color:var(--grey)}
.olist .ogrp.plain{text-transform:none;letter-spacing:0;font-size:12px;padding:6px 8px}
.olist .ofoot{border-top:1px solid var(--hair);padding:4px 6px 6px;flex:none}
.olist .ofoot .oo,.olist .ofoot .oic{color:var(--grey)}
```

### `.tc.xs`, the compact data table — ADDITION U

A compact table for dialogs and cards: 28px rows, tinted header, no minimum width.

**From `additions.css`:** Extends: `.tc` (table slice), whose rows are 31px, whose header sits on the surface colour and whose table has a 760px minimum width — sized for a page listing. A table inside a dialog or a card (a file preview, a column mapping) needs the dense rung, a header that reads apart from the rows without a toolbar above it, and no minimum width that forces a sideways scroll in a 760px dialog.

**HTML**

```html
<div class="tc xs">
  <div>
    <table>
      <thead><tr><th>Column in file</th><th>Maps to</th></tr></thead>
      <tbody>
        <tr><td>prompt_text</td><td>Prompt</td></tr>
        <tr><td class="tc-wrap">A long value that wraps onto a second line</td><td>Tags</td></tr>
      </tbody>
    </table>
  </div>
</div>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION U */
.tc.xs table{min-width:0;font-size:11.5px}
.tc.xs th{height:28px;line-height:28px;padding:0 8px;background:var(--m1);border-bottom:1px solid var(--line)}
.tc.xs td{height:28px;line-height:28px;padding:0 8px}
.tc.xs td.tc-wrap{height:auto;line-height:normal;padding:4px 8px}
.tc.xs tbody tr:last-child td{border-bottom:0}
```

### `.link.ul`, the always-underlined small text action, and `.link` on a <button> — ADDITION V

A small secondary action that reads as a link at rest (underlined), also usable on a `<button>`.

**From `additions.css`:** Extends: `.link` (button slice), which underlines on hover only and is written for an <a>. A secondary action that sits beside a primary surface (a template download next to an upload area) reads as a link at rest: bold, 12px, underlined. On a <button> the UA chrome (border, padding, background, font) is removed.

**HTML**

```html
<button type="button" class="link ul">Download CSV template</button>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION V */
button.link{background:none;border:0;padding:0;font-family:inherit;line-height:1.4}
.link.ul{font-size:12px;font-weight:600;color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.link.ul:hover{color:var(--d2)}
.link:focus-visible{outline:2px solid var(--mint);outline-offset:2px;border-radius:3px}
```

### `.drawer.xl`, a wide drawer with a fixed top and two scrolling columns — ADDITION Z

A wide drawer for viewing one record: a fixed top (title, facts, actions) and two columns that scroll on their own. Includes the record lists used inside it (`.kvlist` fields, `.dlist` rows with a link and a ↗ new-tab icon, expandable rows), `.tabs.sm`, and yes/no badges `.badge.ok` / `.badge.no`.

**From `additions.css`:** Extends: `.drawer` + `.dh` (modal slice). The kit drawer is a 480/640px panel that scrolls as one; a record viewer needs the width for two columns side by side, a header (title, summary, toolbar) that stays put, and each column scrolling on its own. `.dh .mx` is the kit's modal close button, in the header. The answer itself is drawn by AiChatView (apps/web …/ai-chat-view.css) in its platform's colours; that is not a kit object, so it is not here.

**HTML**

```html
<div class="drawer xl" role="dialog">
  <div class="dtop">
    <div class="dh"><span class="t">Response</span><button class="mx" aria-label="Close">×</button></div>
    <div class="kstrip sm">…</div>
    <div class="dtools"><button class="btn out xs">Copy response</button></div>
  </div>
  <div class="dbody">
    <div class="dcol chatcol">…the answer…</div>
    <div class="dcol side">
      <div class="tabs sm" role="tablist"><button class="tab on">Config</button><button class="tab">Sources</button></div>
      <dl class="kvlist">
        <div class="kvr"><dt>Model</dt><dd>ChatGPT</dd></div>
        <div class="kvr"><dt>Mentioned</dt><dd><span class="badge xs ok">Yes</span></dd></div>
      </dl>
      <ol class="dlist">
        <li>
          <a class="drow" href="/pages/…">
            <span class="n">1</span><img src="usnews.png" width="18" alt="">
            <span class="grow"><span class="one">Best Business Schools of 2027</span><span class="sub">https://www.usnews.com/…</span></span>
          </a>
          <a class="ext" href="https://www.usnews.com/…" target="_blank" aria-label="Open the page">↗</a>
        </li>
        <li class="open">
          <button class="exp" aria-expanded="true"><svg class="cv"/>Stanford University<span class="badge xs no">Negative</span><span class="end">38</span></button>
          <ul class="snips"><li><q>Stanford is known for …</q></li></ul>
        </li>
      </ol>
    </div>
  </div>
</div>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION Z */
.drawer.xl{--drawer-max:1180px;width:min(94%,var(--drawer-max));display:flex;flex-direction:column;padding:0;overflow:hidden}
.drawer .dtop{flex:none;display:flex;flex-direction:column;gap:12px;padding:16px 20px 12px;border-bottom:1px solid var(--line)}
.drawer .dtop .dh{margin:0;gap:12px}
.drawer .dh .t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.drawer .dh .mx{flex:none;width:30px;height:30px;display:grid;place-items:center;padding:0;border:0;background:transparent;border-radius:var(--radius-md);color:var(--icon);cursor:pointer}
.drawer .dh .mx svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round}
.drawer .dh .mx:hover,.drawer .dh .mx:focus-visible{background:var(--m1);color:var(--fg)}
.drawer .dtools{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.drawer .dtools .cnt{font-size:12px;color:var(--grey);font-variant-numeric:tabular-nums}
.drawer .dbody{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr)}
.drawer .dcol{min-height:0;overflow:auto;padding:16px 20px 24px}
.drawer .dcol.side{border-left:1px solid var(--line);background:var(--surf)}
/* The answer column: no padding, so the platform's own surface (AiChatView) fills it. */
.drawer .dcol.chatcol{padding:0}
.drawer .dcol.side > .tabs{position:sticky;top:-16px;z-index:1;margin:-16px -20px 14px;padding:14px 20px 0;background:var(--surf)}
@media (max-width:860px){.drawer .dbody{grid-template-columns:1fr;overflow:auto}.drawer .dcol{overflow:visible}.drawer .dcol.side{border-left:0;border-top:1px solid var(--line)}}
/* `.tabs.sm` — tighter tabs for a narrow column. */
.tabs.sm{gap:18px}
.tabs.sm .tab{font-size:13px;padding-bottom:10px}

/* `.kvlist` — a record's fields: label left, value right, a hairline between rows. */
/* Each row is a `.kvr` (a `<div>` inside the `<dl>`) so it can highlight on hover. */
.kvlist{display:grid;grid-template-columns:minmax(110px,auto) minmax(0,1fr);margin:0 -8px}
.kvlist .kvr{grid-column:1 / -1;display:grid;grid-template-columns:subgrid;border-radius:6px;transition:background-color var(--t-ui)}
.kvlist .kvr:hover{background:rgb(var(--mf-mint-rgb) / 0.06)}
.kvlist .kvr dt{padding-left:8px}
.kvlist .kvr dd{padding-right:8px}
.kvlist dt,.kvlist dd{margin:0;padding:9px 0;border-bottom:1px solid var(--hair);font-size:12.5px;line-height:1.5}
.kvlist dt{color:var(--grey);padding-right:14px}
.kvlist dd{color:var(--ink);display:flex;flex-wrap:wrap;align-items:center;gap:5px}

/* `.dlist` — a list of entities or pages inside a drawer column. */
.dlist{list-style:none;margin:0;padding:0}
.dlist{margin:0 -8px}
.dlist > li{display:flex;align-items:center;gap:10px;padding:9px 8px;border-bottom:1px solid var(--hair);border-radius:6px;font-size:12.5px;color:var(--ink);min-width:0;transition:background-color var(--t-ui)}
.dlist > li:hover{background:rgb(var(--mf-mint-rgb) / 0.06)}
/* `.drow` — the whole row is one link. */
.dlist .drow{flex:1;min-width:0;display:flex;align-items:center;gap:10px;color:inherit;text-decoration:none}
.dlist .drow:focus-visible{outline:2px solid var(--mint);outline-offset:4px;border-radius:4px}
/* `.ext` — a row's ↗, opening the website itself in a new tab, apart from the row's own link. */
.dlist .ext{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:6px;color:var(--icon);transition:background-color var(--t-ui),color var(--t-ui)}
.dlist .ext svg{width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2}
.dlist .ext:hover,.dlist .ext:focus-visible{background:var(--m2);color:var(--ink)}
.dlist .ext:focus-visible{outline:2px solid var(--mint);outline-offset:1px}
.dlist .snips li{border-radius:4px;padding:2px 4px;margin:0 -4px}
.dlist .snips li:hover{background:rgb(var(--mf-mint-rgb) / 0.06)}
.dlist .n{flex:none;min-width:18px;font-size:11.5px;color:var(--grey);font-variant-numeric:tabular-nums}
.dlist .grow{flex:1;min-width:0}
.dlist .one{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dlist .sub{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11.5px;color:var(--grey)}
.dlist a{color:inherit;text-decoration:none}
.dlist .end{flex:none;font-size:11.5px;color:var(--grey);font-variant-numeric:tabular-nums}
.dlist .exp{width:100%;display:flex;align-items:center;gap:10px;padding:0;border:0;background:none;font:inherit;color:inherit;text-align:left;cursor:pointer}
.dlist .exp svg.cv{flex:none;width:14px;height:14px;stroke:var(--icon);transition:transform var(--t-ui)}
.dlist .exp[aria-expanded="true"] svg.cv{transform:rotate(90deg)}
.dlist > li.open{flex-wrap:wrap}
.dlist .snips{flex-basis:100%;list-style:none;margin:2px 0 0;padding:0 0 0 24px;display:flex;flex-direction:column;gap:4px}
.dlist .snips li{display:flex;gap:8px;align-items:flex-start;font-size:12px;line-height:1.5;color:var(--d3)}
.dlist .snips q{flex:1;quotes:"\201C" "\201D"}

/* `.badge.ok` / `.badge.no` — a yes/no answer in the semantic success and danger colours. */
.badge.ok{background:var(--mf-success-bg);color:var(--mf-success)}
.badge.no{background:var(--mf-danger-bg);color:var(--mf-clay)}
.mf-dark .badge.no,.dark .badge.no{color:var(--mf-clay-200)}
```

### `.pgcell`, a web page in a list: title, its URL under it, and ↗ — ADDITION AE

How a web page is listed in any table: logo, title with URL under it (one link to the page's own page) and a ↗ that opens the page itself. Plus `.ncell`, a name with its logo on one line.

**From `additions.css`:** Extends: `.tc td` (table slice), which is one 31px line. A page reads by its title and is found by its URL, so the cell holds both (in a `.tc-wrap` cell), as one link to the page's own page, the same shape as a response's Sources list; `.ext` on the right opens the page itself in a new tab (operator, 14 September 2026).

**HTML**

```html
<td class="tc-wrap">
  <span class="pgcell">
    <img src="usnews.png" width="18" height="18" alt="">
    <a class="pgtx" href="/pages/https%3A%2F%2Fwww.usnews.com%2F…">
      <span class="one">Best Business Schools of 2027</span>
      <span class="sub">www.usnews.com/best-graduate-schools/top-business-schools</span>
    </a>
    <a class="ext" href="https://www.usnews.com/best-graduate-schools/top-business-schools" target="_blank" rel="noopener" aria-label="Open the page">
      <svg viewBox="0 0 24 24"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
    </a>
  </span>
</td>

<!-- a name with its logo on one line -->
<td><a class="ncell" href="/domains/usnews.com"><img src="usnews.png" width="18" alt=""><span>usnews.com</span></a></td>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION AE */
.pgcell{display:flex;align-items:center;gap:9px;min-width:0;padding:5px 0}
.pgcell > :first-child{flex:none}
.pgtx{flex:1;display:flex;flex-direction:column;min-width:0;line-height:1.35;color:var(--ink);text-decoration:none}
.pgtx .one,.pgtx .sub{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pgtx .sub{font-size:11.5px;color:var(--grey)}
.pgtx:focus-visible{outline:2px solid var(--mint);outline-offset:2px;border-radius:4px}
.pgcell .ext{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:6px;color:var(--icon);transition:background-color var(--t-ui),color var(--t-ui)}
.pgcell .ext svg{width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2}
.pgcell .ext:hover,.pgcell .ext:focus-visible{background:var(--m2);color:var(--ink)}
.pgcell .ext:focus-visible{outline:2px solid var(--mint);outline-offset:1px}
/* `.ncell` — a name with its logo on one line, as a link in the row's own colour (a site in a list). */
.ncell{display:inline-flex;align-items:center;gap:8px;max-width:100%;vertical-align:middle;color:var(--ink);text-decoration:none}
.ncell > span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
```

### `.ehead`, the header of a website's or a page's own page — ADDITION AF

The header of a website's or page's own page: large logo tile, name, and "Visit site ↗".

**From `additions.css`:** A new object. The site's logo as a large tile, then its name and, under it, a link that opens the website itself in a new tab ("Visit site ↗" or the URL).

**HTML**

```html
<header class="ehead">
  <span class="lg"><img src="research.png" width="40" height="40" alt=""></span>
  <div class="et">
    <h1>research.com</h1>
    <a class="ev" href="https://www.research.com" target="_blank" rel="noopener"><span>Visit site</span><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg></a>
  </div>
</header>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION AF */
.ehead{display:flex;align-items:center;gap:14px;min-width:0}
.ehead .lg{flex:none;display:grid;place-items:center;width:56px;height:56px;border:1px solid var(--line);border-radius:14px;background:var(--surf);overflow:hidden}
.ehead .et{display:flex;flex-direction:column;gap:2px;min-width:0}
.ehead h1{margin:0;font-size:22px;line-height:1.25;font-weight:500;letter-spacing:-0.01em;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ehead .ev{display:inline-flex;align-items:center;gap:4px;max-width:100%;font-size:13px;color:var(--grey);text-decoration:none;transition:color var(--t-ui)}
.ehead .ev span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ehead .ev svg{flex:none;width:13px;height:13px;stroke:currentColor;fill:none;stroke-width:2}
.ehead .ev:hover,.ehead .ev:focus-visible{color:var(--ink)}
```

### `.tc .tcedge`, "more columns to the right" — ADDITION AG

A table wider than its container shows a fading right edge with a › button while columns are hidden to the right; both go once the last column is visible.

**From `additions.css`:** Extends: `.tc .tcscroll` (table slice), which scrolls sideways with nothing to say so: a wide table cut at the card edge reads as complete. While columns are hidden to the right, the scroll area's right edge fades out and carries a round chevron in the header row that scrolls right; both go once the last column is in view (operator, 14 September 2026). The fade lets clicks through; only the chevron takes them.

**HTML**

```html
<div class="tc">
  <div class="tcbar">…</div>
  <div class="tcscroll"><table style="min-width:1348px">…</table></div>
  <!-- rendered while columns are hidden to the right; top/height = the scroll area's box -->
  <div class="tcedge" style="top:48px;height:720px">
    <button type="button" class="tcedge-go" aria-label="Show more columns">
      <svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>
    </button>
  </div>
  <div class="tcpager">…</div>
</div>
<!-- the button scrolls .tcscroll right by 60% of its width; .tcedge is removed at the end -->
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION AG */
.tc .tcedge{position:absolute;right:0;width:64px;z-index:3;pointer-events:none;background:linear-gradient(to right,transparent,var(--surf) 85%);border-radius:0 11px 0 0}
.tc .tcedge-go{pointer-events:auto;position:absolute;top:3px;right:6px;width:26px;height:26px;display:grid;place-items:center;padding:0;border:1px solid var(--line);border-radius:999px;background:var(--surf);color:var(--ink);cursor:pointer;box-shadow:0 1px 2px rgb(var(--mf-ink-rgb) / 0.08);transition:background-color var(--t-ui)}
.tc .tcedge-go svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:2}
.tc .tcedge-go:hover,.tc .tcedge-go:focus-visible{background:var(--m1)}
.tc .tcedge-go:focus-visible{outline:2px solid var(--mint);outline-offset:1px}
```

### `.lgrp`, a row of logos in a table cell — ADDITION AH

The first logos of a list in a table cell, then "+N". Hovering one logo fades the others to 85%.

**From `additions.css`:** A new object: the first logos of a list (schools a response names, sites it read), then "+N". Hovering or focusing one logo fades the others to 85%, so the one under the pointer stands out (operator, 14 September 2026).

**HTML**

```html
<td>
  <span class="lgrp">
    <a href="/schools/stanford.edu" title="Stanford University"><img src="stanford.png" width="18" alt="Stanford University"></a>
    <a href="/schools/ucla.edu" title="UCLA"><img src="ucla.png" width="18" alt="UCLA"></a>
    <span class="lmore" title="Purdue University, University of Michigan">+2</span>
  </span>
</td>
```

**CSS to add to the kit**

```css
/* additions.css — ADDITION AH */
.lgrp{display:inline-flex;align-items:center;gap:4px;vertical-align:middle}
.lgrp > a{transition:opacity var(--t-ui)}
.lgrp:has(> a:hover,> a:focus-visible) > a:not(:hover,:focus-visible){opacity:0.85}
.lgrp .lmore{font-size:12px;color:var(--grey)}
```

