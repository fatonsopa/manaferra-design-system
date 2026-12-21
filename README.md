# Manaferra Design System

Manaferra is the **discovery marketing agency for higher education**. They help colleges and universities be **found, trusted, and chosen** by prospective students across every channel where decisions actually happen — Google, ChatGPT, Gemini, Reddit, TikTok, peer communities — not just traditional SEO.

Their proprietary **AI Visibility Index** tracks how institutions appear across AI search: share of voice, rankings, top programs, competitor visibility, movement over time. They pair that diagnostic with **GEO (Generative Engine Optimization)**, authoritative program content, paid search/social, and platform-native presence (Reddit, social search) to earn visibility in the moments that drive enrollment.

Brand concept: **Ecosystem → Signals → Clarity.** They see the whole discovery ecosystem, read the signals that matter, and turn understanding into clear guidance.

Location: Prishtina, Kosova.

---

## Sources

All context used to build this system:

- **Figma file** — `manaferra_websitedesign.fig` (mounted, read-only VFS).
  Page: `/Page-1`. Frames explored: `Homepage01`, `ServicesOverview02`, `SolutionSegmentPageBrief04`, `ChallengePageBrief05`, `ServicesSinglepage03`.
- **Brand identity PDF** — `uploads/brand_identity.pdf` (81 pages). Full palette, typography, logo construction, and pattern system extracted.
- **Fonts** — provided as OTF in `uploads/`: `BasierSquare-{Regular,RegularItalic,Medium,MediumItalic,SemiBold,SemiBoldItalic,Bold,BoldItalic}.otf`, `SeasonMix-{Regular,SemiBold}.otf`.
- **GitHub repo** — `fatonsopa/claud-version-ai-index-2.0` (attached but not imported — the Figma file already covered the website surface we needed; revisit if app UI is required).

---

## File index

Root:

- `README.md` — this file (brand + content + visual foundations, iconography).
- `assets/notes/CLAUDE.from-standalone.md` — project instructions; points at `DECK-STANDARDS.md` for all slide work.
- `DECK-STANDARDS.md` — **binding** standards for Manaferra decks: the build procedure and layout catalogue up front, then grid, type scale, leading, header stack, colour ramp, charts, editing mechanics — and, equally binding, § 15 (copy) and § 16 (layout invention). **Read it in full before writing any slide, and build from `templates/manaferra-slides/` rather than from an empty file** — a deck built without both comes out on-palette and structurally wrong.
- `KEYNOTE-PLAYBOOK.md` — the topic-agnostic method for writing a Manaferra keynote's copy: narrative order, voice rules, the editing pass. Referenced by `DECK-STANDARDS.md` § 15, which is the slide-side enforcement of it.
- `assets/notes/SKILL.from-standalone.md` — skill manifest so this folder can be used as a Claude Code skill.
- `tokens.json` (compiled to `tokens.css`) with `components/bundle.css` — the token layer: palette, Clean Mint ramp, the acid / clay / blue hue ramps, neutrals, status, semantic tokens, radii, type, spacing, breakpoints, plus the semantic utility classes (`.mf-display`, `.mf-h1/2/3/4`, `.mf-eyebrow`, `.mf-body`, `.mf-surface-dark`, `.mf-dark`, …).
- `components/bundle.css` — the component layer: buttons, fields, selects, tables, calendars, charts, overlays, shells, states, plus focus, spinner, banner, validation summary and command palette. Reads only tokens, so it themes with `.mf-dark`.
- `styles.css` — the canonical entry point; imports both. Import this, not the parts.
- `tools/check_tokens.py` — the one check this repo has: it asserts that the colour blocks of `tokens.css` and the palette table of `api/tokens.md` are what `tokens.json` renders, and that no `var(--x)` in `tokens.css` or `components/bundle.css` names a property nothing defines. Run `python3 tools/check_tokens.py` from the root after editing `tokens.json`; it writes nothing.
- `fonts/` — the full brand families: **Basier Square** in Regular 400, Medium 500, SemiBold 600 and Bold 700 with matching italics (8 cuts), and **Season Mix** in Light 300, Regular 400, Medium 500, SemiBold 600, Bold 700 and Heavy 800 with matching italics (12 cuts). All declared in `tokens.json` with truthful `font-weight` / `font-style`, so `font-weight: 500` gets Medium and `600` gets SemiBold — no synthetic bolding. See the "Font families & weights" card in `components/FontFamilies/preview.html`, and the weight badges on the deck template's **Typefaces** slide, for a rendered specimen of every cut.
- `assets/` — brand images copied from the Figma file (see _Iconography_).
- `components/<Name>/preview.html` — design-system preview cards (typography, color, spacing, components).
- `components/` — the exported components (see _Components_ below).
- `thumbnail.html` — homepage tile for the design system.
- `ui_kits/manaferra-website/` — the Manaferra marketing-site UI kit (React/JSX prototype).
- `templates/manaferra-slides/` — the Manaferra deck template (`ManaferraSlides.dc.html`, 1920×1080, `deck-stage` shell + `assets/deck/` imagery). Governed by `DECK-STANDARDS.md`.

---

## Components

Exported on `window.ManaferraDesignSystem_e1a89f`, source in `components/`:

- **Button** — signature 7px-radius button with the inset right-side arrow tile. Variants: `primary`, `ink`, `outline`, `outline surf` (cream body, for tinted grounds), `ghost`; sizes `lg` / `sm`.
- **Chip** — small pill label for metadata, tags and filters. Tones: `mint`, `light`, `dark`, `outline`.
- **Eyebrow** — wide-tracked uppercase label that sits above a heading. Tones: `ink`, `butter`, `on-dark`.
- **ArrowUpRight** — the arrow glyph used inside Button tiles and CTAs; 24×24, 2.5px rounded stroke.

---

## CONTENT FUNDAMENTALS

Manaferra's voice, as it reads across every surface in the Figma file, is **confident, clear, and analytical — warmed up by plain-spoken humanity.** They sound like a senior strategist who has earned the right to be blunt.

### Voice pillars
- **Confident, never cold.** Declarative statements carry the weight. No hedging, no "we believe." Example: _"AI engines don't rank websites. They synthesize sources."_
- **Friendly, never vague.** First person plural (we / our) when introducing work; second person (you / your) when making a claim about the reader's situation. Example: _"We help institutions be found, trusted, and chosen…"_ / _"Your institution isn't showing up."_
- **Analytical, never complex for its own sake.** Jargon is explained inline; acronyms are spelled once (GEO = Generative Engine Optimization).

### Sentence shape
- **Front-load the point.** Headlines are statements, not questions. Example: _"Students are finding colleges in places you're not showing up."_
- **Use em-dashes to add a friendly, conversational pivot.** Example: _"We optimize for discovery — not just Google."_
- **Short → long → short.** Periods do a lot of work; rhythmic punctuation is part of the voice.
- **Triads.** Three-beat groups recur: _"found, trusted, and chosen"_; _"diagnose / prioritize / build"_; _"They ask ChatGPT. They scroll TikTok. They read Reddit."_

### Casing
- **Headlines and section titles** use **sentence case** (Season Mix display). Not Title Case. Example: _"Every channel where students decide. One agency."_
- **Eyebrows** (tiny labels above a section) are **ALL CAPS** with very wide tracking (`0.35em`). Examples: `THE SHIFT`, `WHO WE ARE`, `AI VISIBILITY INDEX`, `TECHNOLOGY`.
- **CTAs** use Title Case. Examples: `Check Your AI Visibility`, `Work With Us`, `Learn More About Us`, `See what we do` (sentence case also appears — internally consistent per button variant).
- **Numbered steps** ("01", "02", "03") are small, butter-yellow, letter-spaced.

### Persona pronouns
- **We / our** for Manaferra's actions and methodology.
- **You / your** when addressing the institution/client directly.
- **They / students** when describing the audience the institution is trying to reach.
- Never "I."

### Emoji & exclamation
- **No emoji.** Anywhere.
- **No exclamation marks.** The voice is calm and certain; exclamation reads as marketing froth.

### Numbers & proof
- Big stats are the headline, set **huge in Season Mix** (e.g. `+312%`, `-38%`, `2.4x`, `5 6`), with a one-line caption underneath in Basier Square.
- Concrete and specific. Not "significant growth" — _"AI share of voice across 14 comparison prompts."_

### What they do / don't say
- **Say:** "discovery ecosystem," "signals," "clarity," "GEO," "AI Visibility Index," "share of voice," "discovery," "visibility," "higher-ed," "institutions."
- **Don't say:** "synergy," "solutions" (generically), "unlock," "leverage," "revolutionary," "cutting-edge," "best-in-class." No buzzword stacks.

### Sample voice snippets (pulled from the site)
- _"Built on intelligence no other higher-ed agency has."_
- _"National competition, AI-driven discovery, and high-intent comparison behavior."_
- _"Not ranking lower. Not appearing with a weaker description. Simply not there."_
- _"Free · No email required · Results in seconds."_ (middle-dot separator for inline metadata)

---

## VISUAL FOUNDATIONS

Manaferra's visual system is a **deep, institutional green + mint + butter-yellow palette** paired with a **serif display face** for headlines and a **neo-grot sans** for everything else. The system looks serious and intelligent — it reads as "analytics partner," not "trendy startup." But it's warmed up by the mint, the friendly radii, and the honest photography.

### Type
- **Display — Season Mix (serif).** Light 300 · Regular 400 · Medium 500 · SemiBold 600 · Bold 700 · Heavy 800, each with an italic; brand usage stays on Regular and SemiBold. Hero statements, section titles, big stats. Set at 38–56px on the web; 85–90px for oversized stats. Line-height hugs the caps (1.03–1.13). Letter-spacing is subtle (-0.02em display, -0.035em oversized). Used in the ink green `rgb(4,31,29)` on light, in teal `rgb(64,181,169)` on dark.
- **Sans — Basier Square.** Everything else. Regular 400 · Medium 500 · SemiBold 600 · Bold 700, each with an italic. 13 / 15 / 16 / 18 / 20 / 22 / 24 / 32 px. Body is 18 / 20. Buttons are 15 Medium (500). Tracking on body is tight (`-0.03em`).
- **Inter** shows up in the Figma file for a handful of body passages (20px) — it's a safe fallback if Basier isn't loaded.

Headlines **mix scripts within a single section**: a serif display line sits over a sans eyebrow and a sans body paragraph. This is the signature type rhythm.

### Color palette (official, per Brand Identity PDF p.18–28)

**Primary:**
- **Clean Mint `#40B5A9`** — the primary brand color. Works on both light and dark surfaces. Note it is the brand colour, not the primary *button* fill: that is `--action-primary`, currently Mint 300 `#6BC6BD`. Change the button ground by editing that one token, never by editing Clean Mint.
- **Dark Mint `#041F1D`** — base dark surface; used as a background, for type on light, and for the symbol on light.
- **Calm Cream `#FFFAF6`** — base light surface. The "white" of the brand — not true white.
- **Acid Green `#E8E680`** — secondary accent. Used **sparingly** for emphasis.

**Monochromatic Clean Mint scale:** `#ECF8F7 · #C1E8E5 · #96D7D1 · #6BC6BD · #40B5A9`.
**Monochromatic Dark Mint scale:** `#40B5A9 · #318E84 · #23655E · #153C38 · #041F1D`.

**Gradient:** `linear-gradient(#041F1D → #153C38)` — when placed over gradients, logo/symbol uses Clean Mint.

**Contrast rules (p.25–27):**
- On light backgrounds: text in Dark Mint. Clean Mint may also be used on pure white.
- On dark backgrounds: text in Clean Mint. On pure black, use white.
- Acid Green appears on both light & dark, but sparingly.

**Don't:** apply unapproved colors, use unapproved gradients, use the logo on colors outside the palette, use low-contrast combos, modify logo color applications (p.16, p.28).

### Hue ramps
Three hues carry a full eleven-step ramp — `--mf-acid-50…950` (the Acid Green hue), `--mf-clay-50…950` and `--mf-blue-50…950` — so a surface picks the step its contrast needs instead of mixing a one-off. 50 is the lightest tint, 950 the darkest shade, and the numbering is the one a product theme maps onto, which is the whole reason the steps exist. Green is the Clean Mint scale above: the Brand Identity PDF fixes it at nine steps, and `--mf-success-strong` `#1B4D48` carries the one deeper step a product surface needed.

**A ramp step is one value in both themes.** None of the three takes a dark-theme override — the theme picks a different step rather than moving the step under a name. That is what separates a ramp from the status pairs, which do flip.

Each ramp runs through the values the system already had, and the semantic tokens now point at their step: `--mf-acid` is step 300 and `--mf-warning` is `--mf-acid-700` (5.82:1 on cream); `--mf-clay` is `--mf-clay-600`. `--mf-categorical-2-bg` / `-strong` / `-fg` sit at blue 100 / 500 / 700 and `--mf-categorical-5-strong` at clay 500, but those four keep their own literals: the categorical ramp is tuned as a set at one lightness, and it must not move when a lightness ramp is retuned.

**`--mf-clay-200` was renumbered.** It held `#D9A88E`, the clay the dark theme gives `--mf-clay`; on the eleven-step scale that value is step **300**. So `--mf-clay-300` is `#D9A88E` and `--mf-clay-200` is now `#E6C3B1`. Every reference in this repo moved with it, so nothing here changed colour — but a consumer that read `--mf-clay-200` for "clay on dark" wants `--mf-clay-300`.

Measured on cream, the first step of each ramp that holds text at 4.5:1 is acid 700 (5.82:1), clay 500 (4.58:1) and blue 600 (5.76:1). Everything lighter is a ground, not text.

### Backgrounds
- **Solid ink-green panels** with 30–44px radii, full-bleed photography inside, or solid mint-3 tinted panels.
- **Photography** sits _inside_ rounded panels, clipped by the panel's radius. Never full-bleed edge to edge.
- **Photo treatment**: warm, natural light, shot on campus. The tech / dark panels use imagery with a ~49%-black overlay to let mint/butter text sit on top.
- **Subtle patterns**: on the "Challenge" page there's a vertical dot/grain column running the left margin of dark sections. No heavy textures; no repeating illustration backgrounds.
- **Gradients**: rare. When present, a flat dark overlay over photography (`linear-gradient(rgba(20,20,20,0.49), rgba(20,20,20,0.49))`). No mint-to-purple smears.

### Corner radii
Seven steps, no others. Tokens: `--radius-xs` … `--radius-3xl`, plus `--radius-pill`.

| Token | Value | Used for |
|---|---|---|
| `--radius-xs` | 5px | inset icon tile inside a button |
| `--radius-sm` | 7px | buttons, chips, badges, small controls, the M symbol |
| `--radius-md` | 9px | menu rows, compact fields, pagination |
| `--radius-lg` | 12px | inputs, tables, small cards |
| `--radius-xl` | 16px | cards, modals, small panels |
| `--radius-2xl` | 30px | website cards, nav pill |
| `--radius-3xl` | 44px | full-width section panels |
| `--radius-pill` | 999px | avatars, dots, switches |

An element inset inside another drops one step, so corners stay concentric — a 7px button holds a 5px icon tile.

### Borders
- On light: `--border` = `rgba(4, 31, 29, 0.17)`; hairlines `--border-soft` = `rgba(4, 31, 29, 0.06)`.
- On dark: `--border-on-dark` = `rgba(255, 250, 246, 0.18)`.
- Mint outline button: 1px solid `--mf-mint`.
- Inputs: 3px teal-tinted on focus.

### Links
Always defined, never browser-default blue: `--link` (`#318E84`) resolving to `--link-hover` (Dark Mint) on hover. On a dark surface the `.mf-dark` scope remaps them to Light Mint and Calm Cream. `components/bundle.css` sets global `a` / `a:hover` from these tokens.

### Dark surfaces
Add `.mf-dark` to any container — it is the only switch. It remaps the semantic layer (`--bg`, `--bg-raised`, `--fg`, `--fg-muted`, `--border`, `--link`, the status pairs) and `components/bundle.css` mirrors the Clean Mint ramp against it, so tints that were fills become darks and mid-ramp greens become text colours. Every component reads the semantic layer, so nothing needs a dark variant of its own. Fixed brand fills (Clean Mint, Acid Green) keep Dark Mint labels rather than following `--fg`. See the Light / Dark switch on the UI / UX kit card.

### Status
Four states, all expressed in brand colour rather than a borrowed traffic-light set: `--mf-success` `#2A7A70`, `--mf-info` (deep mint), `--mf-warning` `#78600F` (the Acid Green hue darkened until it holds text on the Acid Green badge), `--mf-clay` (negative / failed). Each has a `-bg` companion, and all eight remap under `.mf-dark`. Every one of these is a **text** token and clears 4.5:1 on cream and on its own `-bg`; `--mf-success` carries its own value rather than aliasing `--mf-mint-600`, because the ramp step is chosen for the ramp and measures only 3.79:1.

`--mf-success-strong` `#1B4D48` is the deep companion of `--mf-success`: a hover or active success fill, and the one success ground dark enough to carry cream text (9.20:1 on cream). It holds its own value for the same reason `--mf-success` does. On dark it takes Mint 100, one step lighter than `--mf-success` there, which is the direction every `-strong` moves on a dark field.

### Banners — always name the severity
Every banner and validation message opens with `.bk`, the severity as a word: **Info**, **Success**, **Warning**, **Error**. Not optional, and not a copy decision — it is a required part of the component. That includes `.vsum`, the form-level validation summary: it shares the clay ground with `.banner.danger` and its whole purpose is validation, so it is the last component that should make a reader infer severity from colour.

A banner encodes its severity twice already, in the ground colour and in the icon, and both fail for someone who cannot use them: colour alone is not an accessible signal, and the icon is decorative to a screen reader. The word is the only carrier that always survives. It also removes the guess for a sighted reader who has not learnt the palette — clay and Acid Green mean nothing until someone tells you which is worse.

`.bk` inherits the banner's own text colour at **full opacity**, so the label can never disagree with the ground it names, and it sits above `.bt` (the headline) in small caps. It first shipped at `opacity: .72`, which measured 2.79–3.02:1 — below AA at 10px, so the word backing up the colour was less legible than the colour it was backing up. Hierarchy comes from size, tracking and weight; never from opacity on text this small. Use **Error**, not "Danger" — `.banner.danger` is the class, but Error is what the reader needs. The headline then says what happened; the body says what to do.

### Text vs. non-text colour
Clean Mint `#40B5A9` is a **surface** colour — active states, focus rings, switch fills, borders on dark. It measures 2.41:1 on cream, so it is never text on a light background; `--mf-mint-700` (6.29:1) is the accent text colour and `--fg-accent` points at it. `--mf-grey-500` `#6E6E6E` (4.92:1) is the muted-text grey; `--mf-slate`, `--fg-muted` and `--mf-chart-axis` all alias it.

### Ordinal state ramp
For ordered evidence with more steps than the status set can carry — match precision, fixture tier, verdict. `--mf-ordinal-1` (strongest) through `--mf-ordinal-8` (weakest), five values per step (`` fill, `-on`, `-bg`, `-fg`, `-strong`), plus `--mf-ordinal-neutral-*` for anything off the axis. One monotonic hue arc from `--mf-mint-700` to `--mf-clay`, walked in OKLab — seven ~20° turns across 141°, lightness held flat so hue alone carries the order. **The dark theme holds that hue arc and varies only lightness and chroma**; it does not mirror lightness the way `--mf-chart-*` does, because a categorical ramp encodes identity in hue while an ordinal ramp encodes order in it, and compressing the arc destroys exactly the property the ramp exists for. Two invariants hold in both themes and are worth asserting at build time: hue is monotonic (no sign flips), and adjacent-step ΔE in OKLab is ≥ 0.02. Ordered data only: categorical sets (syntax highlighting, tags) must not borrow it, because that asserts an order that does not exist.

### Calendar caption
`.cal-head .m` is display type. `.cal-head button.m` is the operable form — the month caption opens a month/year picker, which is how a user leaves the current year without clicking the arrow twelve times. It restates the caption's display family and 20px size — `font: inherit` would take them from `.cal-head`, not from `.cal-head .m`, and the button selector outranks it — so the two forms are visually identical; only the chevron and the hover colour mark it as a control.

### Date cells
`.cal .d` composes four independent axes: selection (`.sel`, `.range`), marks (`.today`, `.mark`), de-emphasis (`.mute`) and availability (`.off`, `.no`).

Selectable states keep the `--m1` hover wash and `cursor: pointer`. Both unselectable states drop the background, set `cursor: default` and `pointer-events: none` — hover is suppressed wherever the day cannot be chosen, so nothing invites a click that does nothing. Neither renders the `.mark` dot.

| Class | Meaning | Colour | Hover | Dark |
|---|---|---|---|---|
| — | selectable | `--ink` | yes | inherits |
| `.mute` | adjacent month, weekend | `--mf-grey-300` | yes | `--mf-dark-grey-3` |
| `.off` | outside min/max | `--mf-grey-300` at 62% into the page background | no | `--mf-dark-grey-4` |
| `.no` | excluded by rule (blackout, non-business day) | `--mf-grey-300` + diagonal strike | no | `--mf-dark-grey-3` |

**Adjacent-month and out-of-range are distinct.** `.mute` is presentational and still clickable — the leading and trailing days navigate. `.off` is a permission state. They stack: an adjacent-month day outside the bound carries both and reads as `.off`. `aria-disabled="true"` paints identically to `.off`, so a picker driven by ARIA needs no extra class.

**`.no` sits between them in weight.** It stays legible at full `--mf-grey-300` rather than fading out, because a blackout date is information the user needs to read; the strike says excluded rather than merely absent.

**Selected but unavailable** — a saved filter whose stored value has fallen out of range — is `.sel.off` (or `.sel.no`), and it reads as both: the ink fill is dropped for a 1px `--line` outline with `--grey` text. Present, not active, not clickable.

**Today** is `.today`, a 1px inset `--mint` ring, and it composes with everything above — including `.off`, for a picker whose bound excludes the present day.

### Application shell
`.appshell` is the page frame: an `.appbar` row over a `.shellbody` of rail + `.pane`, each pane scrolling independently. Two tokens carry the geometry — `--appbar-h` (44px) and `--rail-w` (240px).

**44px is derived, not chosen.** The control rung is 30px (`.btn.xs`, `.sel.xs`, `.tcbar input`) and `.tcbar` is 30 + 2×8 = 47, so the bar is that same rung at 30 + 2×7. On a listing route the app bar and a table bar sit within about 100px of each other, and two heights there read as two systems.

**The alignment is the part that is easy to get wrong.** `.appbar .brand` is `--rail-w` wide and the bar's own left padding is 0, so with the 24px gutter the first control begins exactly where the breadcrumb, the page title and the first card begin. That is why the rail width is a token rather than a number in two places: if the brand block and the rail disagree, everything below the bar stops lining up.

`.side.flush` is the rail form of `.side`. `.side` proper is a raised panel — bordered, `--radius-xl`, sized to its content. A rail is a different object: it fills its column, drops the radius and the box border, and divides itself from the content with a single `--line` hairline on the right. Its nav scrolls in `.snav` and `.sf` pins to the bottom via `margin-top:auto`, which a content-height panel cannot express.

**Active nav rows are colour + weight at both levels, never a fill.** The two levels used to disagree — top-level carried an `--m1` fill, sub-items did not. The fill lost, for two reasons: `.side a:hover` is already colour-only, so a filled active state was the only fill in the component; and a fill costs the rail its ability to sit on a tinted ground, since on an `--m1` panel the active row and the panel are the same colour and the state disappears entirely. The active row's icon takes `--d2` too, so the whole row moves together.

### Text fields — `.field`
`.field` is the class form of the text input. Use it on `input`, `textarea` and anything that has to sit level with a `.srch` or a `.sel` trigger — the declarations are the same ones those two already carry (48px · `--radius-lg` · `--surf` · `--line` · 14px · `0 14px` · `--mint` focus), so a field, a search box and a select trigger are interchangeable in a row.

**Why it exists.** The bare `input[type=text], …` rule styles inputs by *element*, and element rules ship in no slice by design — a slice that restyled every input in a consuming app would be unusable. That left the text field as the only kit concept with no class form, so every consumer wrote its own. If you have a `.mf-field` or an `.adm-auth-field`, delete it and use `.field` — on the `input` or `textarea` itself.

**The selector is `input.field, textarea.field`, never a bare `.field`.** `.field` is one of the most common class names in application CSS, and it is usually a *wrapper* — `<div class="field"><label>…</label><input></div>` — not the control. A bare `.field` rule would turn that wrapper into a 48px flex box with a border and padding and crush its children, which is a worse collision than the one this class exists to fix. It is also the collision all three registered consumers were already routing around by prefixing; element-scoping is what lets them drop the prefix instead of colliding with it.

`textarea.field` is the one place `height` gives way to `min-height: 88px`. Invalid state is `.field.bad` or `aria-invalid="true"`; `.field-err` stays for the bare-element form.

### The field rung ladder — 48 and 30, no 40
Two rungs, and this is the ruling: **48px** is the form rung — a field in a form, a dialog, a settings page, anywhere a label sits above it. **30px** is the dense rung — filter bars, toolbars, table footers, the app bar. `.field`, `.field.xs`, `.sel`, `.sel.xs` and `.srch`, `.srch.xs` all use it.

**There is no 40px rung, and apps that landed on 40 should move to 48.** A middle step earns nothing: it is not comfortable enough to be the form size and not dense enough to be the toolbar size, so its only effect is to give a context something extra to disagree with — which is exactly what happened when two apps arrived at 40 independently and neither matched the other's neighbours. Note the reason usually given for 40 is already wrong: it is *not* "the standard control height / Button size sm", because `.btn.sm` is 45px. Buttons run 55 / 45 / 30 / 26 and fields run 48 / 30; the two ladders meet at 30, which is the rung that matters for a toolbar, and nowhere else. A 48px field beside a 45px `.btn.sm` is the intended pairing — the 3px is the button's optical weight, not a mistake to correct.

### Search field
`.srch` is self-contained — every property is declared on `.srch input`, not inherited from the bare `input[type=text]` rule. A consumer that declines bare-element selectors (because importing them would restyle every input in their app) still gets a field rather than a glyph floating over nothing. `.srch.xs` is the 30px rung for an app bar or toolbar, and `.srch .kbd` is the shortcut hint pinned right for a command palette.

### Categorical ramp
`--mf-categorical-1…10`, three values per step: `-bg` (tint), `-fg` (text on that tint, ≥4.5:1), `-strong` (solid mark). For sets with no order — vendors, tools, owners, tags.

**Hue carries the identity; lightness carries nothing.** Every `-bg` sits at the same value with the same weight of `-fg` on it, so no step outranks another and contrast is one number for the whole set. That is the difference from the other three ramps, and the reason none of them can stand in:

- `--mf-ordinal-*` is a lightness arc, so it reads as ranked. Its own comment forbids categorical use.
- `--mf-seq-*` is lightness as the value itself.
- `--mf-chart-*` is six ordered series on the mint ramp. Used for seven categories, three of its steps measured 3.94:1, 2.50:1 and 1.62:1 against a card.

**Ten steps, deliberately.** At one lightness, past about eight the remaining gaps get smaller than the difference a chip's own ground already makes, so a ninth and a first start being confused at badge size once they are scattered through a table rather than sitting side by side. **Past step 10, cycle** — back to 1, and let the label carry the distinction; an honest repeat beats four steps nobody can tell apart. If a surface needs more than ten simultaneous categories, colour has stopped being the encoding: group them, or label them.

On dark the tint darkens and the text takes the light theme's tint value, so hue identity survives the flip. `-strong` does **not** move — a legend swatch that changed hue between themes would break the one thing the ramp is for.

### Channel triples
Every colour token ships a `--<name>-rgb: R G B` twin, so a consumer can reference a kit colour at an alpha without hardcoding it: `rgb(var(--mf-ink-rgb) / 0.08)`. This exists because the CSS-native forms do not preserve the computed value — both `color-mix(in srgb, var(--mf-ink) 8%, transparent)` and `rgb(from var(--mf-ink) r g b / 0.08)` compute to `color(srgb …)` rather than `rgba(4, 31, 29, 0.08)`, which breaks any `getComputedStyle` comparison written against them. Aliases point at the alias's triple, so the indirection survives, and `.mf-dark` remaps its own. Keep them in step when you add a colour.

### Semantic buttons on a tinted ground
`.btn.danger.surf` / `.btn.warning.surf` are the semantic twins of `.btn.out.surf`, and only dark needs them. On light, danger already inverts to a fill because a 10% clay wash is too weak a ground for an action. In dark the wash **is** the default, and on a mid-tone ground — `--m2` inside `.tc .tcsel` is mint-700 — it all but vanishes, so the irreversible action becomes the faintest control on the bar beside three solid siblings. `.surf` gives it the fill for the same reason light already has one: ink on clay-300 is 9.1:1, on Acid Green 12.6:1.

### Toolbar overflow
`.tc .tcbar` is **one row, always** (`flex-wrap: nowrap`). A toolbar that wraps changes height, and because `.tcsel` replaces it in the same slot, ticking one checkbox then moves `thead` by the difference — 38px on a 12-control bar. The bar scrolls horizontally instead (`overflow-x: auto`), so nothing renders outside its own box and the height is fixed whatever the control count. Put surplus controls behind a `.tcmore` trigger carrying a `.badge.xs` count — it sticks to the right edge while the bar scrolls under it — but **the collapse itself is yours to wire**: the kit ships the slot and the styling, not the JS that moves controls into it, so an un-wired bar scrolls rather than collapsing. A filter that disappears silently into a menu is worse than a second row, which is why the count is part of the pattern. Consumers who want the old behaviour opt in with `.tcbar.wrap`.

### Segmented controls and the view switcher
`.segs` is a single choice among alternatives — not two toggles that happen to sit together, which is what a pair of native buttons reads as. Three forms:

- **`.segs`** — 41px, labelled. The page-level form.
- **`.segs.xs`** — 30px, the control rung, so it can sit in a toolbar or an app bar. `.segs` at full size measures 41px against a 30px rung and cannot.
- **`.segs.io`** — icon-only square segments. This is the **grid/list view switcher**: two squares in one tinted trough, so the pair reads as one control with one active state. Give each segment an `aria-label`; the group takes `role="group"` and an `aria-label`, and each segment `aria-pressed`.

`.seg` is `inline-flex` with a 7px gap and `stroke: currentColor` on its glyph. It previously took the browser default, so a segment with an icon stacked the glyph above its label and pushed the control to 68px — if you see a tall segmented control, that is the bug, not a size choice. The active segment is an ink fill; the trough is `--m1`. Never build a view switcher from two `.btn`s: a pressed/idle button pair must differ by fill, and `.btn.ink`'s fill resolves to cream under `.mf-dark` while `.btn.out.surf` pins literal cream, so the two states measure identical in dark apart from a 1px border.

### Icon-only triggers and badges
`.btn.io` is the whole answer for a bare icon trigger, at any of the four sizes. It has **no** tile plate — the plate is stripped and the icon sits directly on the button surface at `currentColor`, so an icon-only button never reads as a button inside a button. A bell and a Queue control side by side are `.btn.io.xs` and `.btn.io.xs`; if they differ, one has a plate it should not have.

For a count, nest `<span class="nb">12</span>` inside the button. It overlaps the top-right corner, half outside the border (`translate(38%, -38%)`), so adding a badge never changes the button's box or the toolbar's metrics — the alternative, reserving space outside the tile, would make a bell wider than the control beside it. Its colours key off the **button**, never the page — a badge is always sitting on a filled or outlined body, so a token picked against the page background is wrong by construction. The default `.btn` is the filled primary, so the default badge is the inverted one: cream pill, `--mf-ink` numerals, tabular figures, and no ring (the button body already separates it). On `out`/`ghost` it becomes an ink pill with cream numerals and a 2px page-coloured ring; on dark those flip to a mint pill with ink numerals. `.surf` keeps the light treatment in both themes because its body is literally cream. It shrinks at `xs`/`xxs` (14px vs 16px). `.nb.pip` is the same badge with no number — an 8px dot for "unread, count unknown" — and deliberately sets no colour of its own, so it always matches what a counted badge would look like in the same place.

`.nb` is not `.badge` — that one is an uppercase inline label with padding, for use in flow. Keep the count out of the accessible name's way: put it in `aria-label` ("Notifications, 12 unread") and leave `.nb` `pointer-events: none`.

### Class names — reserved, and one rename
Every kit class is unscoped, so a consumer whose own CSS uses the same name inherits kit layout silently. Six names were short enough to be a real hazard and shipped `display`, `width`, `height` or `margin`, so they have been renamed. **This is a breaking change; find-and-replace the class token:**

| Was | Now | What it is |
|---|---|---|
| `.opt` | `.choice` | checkbox / radio row |
| `.box` | `.check` | checkbox square |
| `.dot` | `.radio` | radio circle |
| `.sw` | `.switch` | toggle switch |
| `.st` | `.status` | status pip + label |
| `.mini` | `.micro` | small muted caption |

`.micro` also **dropped its `margin-top: 12px`**. A typographic utility should not carry spacing — that margin was the actual collision damage, since a consumer's own `.mini` inherited a 12px shift with no visible cause. Put the spacing on the container.

Still generic and still reserved, kept because they are load-bearing across the kit: `.card`, `.row`, `.stack`, `.grid`, `.hint`, `.lbl`, `.tag`, `.pip`, `.it`, `.n`, `.m`, `.d`, `.e`, `.q`, `.a`. If you slice the kit, check these against your own stylesheet before importing — and if one collides, import that rule under a wrapper rather than editing the kit.

### Focus
One treatment everywhere: `outline: 2px solid var(--mf-mint)` at `2px` offset, on `:focus-visible`, applied to every interactive element — buttons, fields, selects, checkboxes, radios, tabs, menu rows, pagination, chips, segments, accordion headers, sidebar and breadcrumb links. Not a shadow; the brand has none.

### Responsive
Three breakpoints, documented as `--bp-sm` 640 / `--bp-md` 900 / `--bp-lg` 1200 (reference values — custom properties can't be used in `@media`). At 1200 the 3- and 4-up grids drop to 2; at 900 everything stacks, sidebars go full-bleed, tables scroll horizontally with a 760px floor, the date popover goes single-column, modals and drawers widen; at 640 tabs scroll, toolbar buttons go icon-only.

### Page shell
`.shell` is the **page** container — `--shell-max` 1440px (the width the kit is drawn at), `--shell-gutter` 32px, 20px under 900. `.shell.wide` 1720, `.shell.text` 760 (prose measure), `.shell.flush` drops the gutter. Vertical rhythm is `.shell-sec`. **`.grid` is a card grid that lives inside a shell** and never sets page width itself — nest them, don't substitute one for the other.

### Data visualisation
The kit owns colour, mark, label, empty state and dark rule; geometry — projection, tiling, packing, arc maths — belongs to the renderer and is deliberately not encoded. `.viz` is the shared shell (`.vempty` for no-data). Shapes: `.cho` choropleth, `.heat` heat strip, `.tmap` treemap, `.pack` bubble pack, `.donut`, `.sparkl` line sparkline (the bar form is `.bar`), `.mrq` / `.mosaic` logo marquee and mosaic.

A choropleth uses the **sequential** ramp `--mf-seq-1…6`, not `--mf-chart-*`: an ordered quantity needs ordered lightness, six categorical series are a different object. `--mf-seq-none` is mandatory — an unshaded region must read as *no data*, never as zero — and belongs in the legend. Reversed under `.mf-dark`.

### Dropdown sizes
Two steps, because the product has two densities: `.sel` 48px for forms and `.sel.xs` 30px for filter bars, toolbars and table footers. A middle step earned nothing and only gave contexts something extra to disagree with. **The panel scales with the trigger** — each step sets its own menu radius, padding, item size, check and sub-level indent; a compact trigger with a default-size menu was the failure this replaces. `.menu.xs` stands alone for menus with no `.sel` trigger, `.pop.xs` for overflow menus. **Size lives on the component, never on the context**: context rules pick a step, they never restate one.

### Overlays
`.scrim`, `.modal` and `.drawer` are authored for a **portal**: `position:fixed`, so a dialog appended to `<body>` centres on the viewport rather than on whatever ancestor happens to be positioned. Widths are clamped — `min(76%, --modal-max)` at 560px default, `.modal.sm` 420, `.modal.lg` 760; the drawer is `min(64%, 480px)` with `.drawer.lg` 640. A bare percentage tracks the screen, which puts a 76% dialog at ~1460px on a 1920 monitor. `.modal .macts` is the footer action row (`.end` to right-align, `.sp` to push one button away) so consumers do not inline it. The kit's demo box re-scopes all three to `absolute`; nothing else should.

`.scrim` paints `--mf-scrim` — Dark Mint at 45% on light, 60% on dark. It is the only thing in the kit that dims a page, and the token is the only place the wash is set; a dialog that wants a different backdrop is a dialog in the wrong system.

### Popover placement
The kit specifies the **contract**, not the collision maths: default side and align (tooltip top/center, menu bottom-start), 6px offset, 6px arrow that tracks the box. `.tip[data-side]` / `[data-align]` draw the arrow; `.sel.up` / `.pop.up` and `data-side="top"` flip a menu upward; `.end` / `data-align="end"` right-aligns it. The consumer's positioner (Radix, Floating UI) must write the resolved side back as `data-side` for these to apply. `.pop` + `.more` is the overflow ("three dots") menu — its state is colour plus a ghost wash, never a border or focus ring.

### Route progress
`.rbar` — a 2px strip fixed to the viewport top with the `mf-indeterminate` keyframe, `.done` to fade out, `.det` + `--rbar-progress` for the determinate form, `.under-header` to sit below a fixed header. Distinct from `.bar`, which is an in-flow 6px progress bar.

### Rendered content
`.prose` for markdown output (headings on the display face, lists, blockquote, tables, links), `pre` / `code` on `--mf-code-bg`, `.codeblock` for the titled variant, `.tree` for collapsible JSON. The six categorical **syntax** hues are deliberately not in the kit: they are not brand-derived and not ordered, so they must not borrow the ordinal ramp either.

### Icons
One token, `--mf-icon` (`--mf-mint-700` light, `--mf-mint-200` dark), referenced by every icon rule. Coloured fills re-bind it locally (`.btn.ink .tile{--icon:…}`) because one literal cannot serve both a mint capsule and a cream panel. `currentColor` stays `currentColor` where the icon carries a semantic — a clay banner icon must stay clay. Sizes and stroke widths are unchanged: 15px nav, 22px tile, 13px at `.btn.xs`.

### Avatars
An avatar's primary content is an **image**; initials are the fallback. `.av img` fills and crops with no per-consumer CSS. People keep the circle; **institutions take `.av.sq`** — a circular crop eats a wordmark, so the square variant uses `object-fit:contain` on a white ground. Sizes: `.av.smx` 28 · default 40 · `.av.lg` 56.

### Semantic buttons
Two: `.btn.warning` and `.btn.danger`, each carrying the ground and text colour of its own validation banner, so a button placed in or beside a banner belongs to it. No plate on the icon — the banners have none either. There is deliberately no info or success button: both tokens are mint-family greens, so either would be indistinguishable from the default Clean Mint action, and a confirmation is the primary button anyway. Both override the standard hover wash, which is light and vanishes on a tint.

### Shadows
No shadows. The brand is flat — depth comes from the rounded-square motif, color contrast, and the mint/dark-mint gradient, never from drop shadows or glows.

### Buttons (signature pattern)
A pill-like rounded rectangle (7px radius, ~55px tall) with an **inset icon tile on the right**. The icon tile is a 47×45 rounded-5px square in a _contrasting color_ — the primary button is `--action-primary` (Mint 200 `#96D7D1`) with a Dark Mint tile and an arrow in the same fill, punched through the plate; the ink button is Dark Mint with a Clean Mint tile and a Dark Mint arrow; the outline button is transparent with a Clean Mint border, a `#318E84` label and no tile fill. **Icon-only buttons (`.io`) drop the tile plate entirely** — the icon sits directly on the button surface, coloured against it. The arrow is an **"arrow-up-right"** glyph, which is the most-used component in the file (79 instances). The exported `Button` component is canonical — cards and prototypes match it, not the other way round.

**`.surf` — outline on a body.** An outline button is transparent, which is correct on cream and wrong on any tinted ground: on the selection bar, inside a banner, on a mint card, the tint shows through the button and the mint border, plate and ground merge into one mass. Adding `surf` gives it a body so it reads as an object standing on the tint. It does **not** invert — the chip is the same object in both themes, so both pin the literal `--mf-cream` rather than the `--cream` alias (which resolves to `--bg` and flips under `.mf-dark`). On dark, border, label and plate go Dark Mint `--mf-ink` with a cream icon. Hover and active washes are **mixed into** cream (7% and 14% mint) rather than laid over it — the generic outline hover would restore the transparency the variant exists to remove. Appearance lives entirely on the variant: `.tc .tcsel` picks it in markup, with no context rules restating it, so a consumer who forgets `surf` gets something plainly wrong rather than half-right.

### Layout rules
- Web frames designed at **1946px wide** (canvas). Live content sits inside a ~1592–1720px inner column.
- Dark panels float **inside** the page, inset 15–45px from the viewport edge, giving a "card-on-page" feel.
- Section rhythm: eyebrow → display headline (serif) → body paragraph (sans) → CTA / data block. Always in that order.
- Three-up grids for services / tiers; data blocks often use divided columns (vertical 1px hairlines in `rgba(0,0,0,0.1)`).

### Interaction & motion
The static Figma file doesn't declare motion. The brand voice ("confident, knowledgeable") implies:
- **Hover**: dark button → slight brighten toward mint-2; mint button → shift toward mint-3. Text links shift to ink. Cards: very gentle lift (2–4px) with the standard card shadow deepening.
- **Press**: 2% darken, no scale-down shrink (feels brittle on a brand this composed).
- **Transitions**: 150–200ms ease-out. Avoid bouncy springs. The brand isn't playful; it's considered.
- **Fades** over **slides** for section reveals. Tiny parallax on photography inside panels (4–8%).

### Imagery vibe
- **Warm**, natural daylight, campus or classroom scenes, mid-focal-length. Realistic — not stock "diverse team laughing at whiteboard."
- When placed on a dark panel, photos get a **49% black overlay** so mint/butter type stays crisp.
- Small thumbnails (podcast host avatars, product screenshots, book-cover mockups) frequently appear in proof bands with soft drop shadows.

### Transparency & blur
- Used sparsely. Opacity 0.17–0.18 for hairline dividers on dark. Opacity 0.5 for placeholder input text.
- No backdrop-filter glassmorphism.

---

### Brand concept — the Square

The core visual motif is **the square** (PDF p.8). It represents clarity within the discovery ecosystem — the moment signals become actionable. The Manaferra symbol is the first letter of the wordmark **placed inside a rounded square**, and the square recurs throughout patterns, layouts, and iconography as a structural unit.

### 3D elements

Renders of the square motif as stacked mint plates — the brand's only illustrative art. Nine transparent cut-outs and two composed scenes live in `assets/3d/`:

- Cut-outs (transparent PNG): `bloom.png` · `helix-ribbon.png` · `stacked-steps.png` · `blade-rows.png` · `tile-field.png` · `plate-run.png` · `fan-open.png` · `fan-arc.png` · `spiral-frames.png`
- Composed scenes (already on the gradient, use full bleed): `scene-tile-field.png` · `scene-twin-stacks.png`

**Card backgrounds.** A card can take a 3D element as its background by zooming in and showing part of the render — a crop of the plates, not the whole composition — over the card's Dark Mint gradient, with an optional dark scrim where copy needs one.

**They belong on a Dark Mint gradient** (`#041F1D → #153C38`) — the surface they were rendered for. One element per surface, cropped full bleed or bled off one edge; never floated small with air around it. Keep copy on the empty side of the frame, or on a knockout plate where it must overlap. Do not recolour, rotate, mirror, add shadows, or place them on cream or Clean Mint. See `components/Elements3D/preview.html`.

### Symbol — the knocked-out M (binding)

The M is **knocked out of its tile**, so it always takes the colour of the surface the symbol sits on — never a third colour:

| Surface | Tile | M |
|---|---|---|
| Calm Cream `#FFFAF6` | Dark Mint `#041F1D` | Calm Cream `#FFFAF6` |
| Dark Mint `#041F1D` | Clean Mint `#40B5A9` | Dark Mint `#041F1D` |
| Clean Mint `#40B5A9` | Dark Mint `#041F1D` | Clean Mint `#40B5A9` |
| Dark Mint gradient | Clean Mint `#40B5A9` | Dark Mint `#041F1D` |
| Black `#000000` | White `#FFFFFF` | Black `#000000` |

Tiles are square (radius 0). Ready-made files in `assets/`: `symbol-on-cream.svg`, `symbol-on-dark-mint.svg` (also the gradient case), `symbol-on-mint.svg`, `symbol-on-black.svg` — the filename names the **surface** it goes on, not the tile colour. See `components/SymbolUsage/preview.html`.

### Patterns — "Signal" system (p.38–39)

Six square-dot fields, supplied as vectors in `assets/patterns/` (each a 20 × 20 grid of Clean Mint squares with size and opacity varying across the field; the source exports were pale mint `#5FE3D2` and have been snapped to Clean Mint `#40B5A9`):

- **`signal-flow.svg`** — even field with drifting rows. The default backdrop.
- **`signal-fade.svg`** — decays across the field; use where copy needs quiet.
- **`clarity-control.svg`** — outlined squares on an even field; structure without weight. **Generated here** to match the family — the Figma export for this one came out as a duplicate of Signal fade, so replace this file when you re-export.
- **`signal-density.svg`** — clusters toward the centre. Data and index surfaces.
- **`signal-pulse.svg`** — concentric emphasis expanding outward.
- **`discovery-depth.svg`** — uniform squares, graded opacity; recedes into the surface.

Behind copy, never across it — a band along one edge, a left-hand column, or a corner. One pattern per surface. See `components/SignalPatterns/preview.html`.

### Photography (p.34–35)

- Natural lighting, balanced compositions, subtle color alignment with the mint palette.
- **Subjects are NOT centered or frontal** — positioned off-center to leave intentional negative space for typography/graphic overlays.
- Themes: shared experiences, active exploration/research, digital discovery.

## ICONOGRAPHY

Manaferra's iconography is **line-based**, rendered as single-weight strokes — the Figma file overwhelmingly uses one component: the **"arrow-up-1 / arrow-up-keyboard"** icon (node `0:1352`), 24×24 by default, **79 instances**, appearing in nearly every CTA as the "go / proceed" arrow (pointing up-right when rotated).

Beyond that arrow, a handful of **custom line icons** appear in the services grid — a graduation cap, a hand-drawn "collaboration-idea," plus a few service-tile glyphs. Style conventions:

- **Line, not fill.** 1.5–2px stroke weight, rounded caps & joins.
- **24×24 viewbox** for the base grid; sized up to 32–37px on hero CTAs.
- **Housed inside a rounded tile** that gives them color: the icon itself is ink-green, the tile is mint (or vice-versa). The tile is 47×45 rounded 3–5px. That tile-plus-icon pattern is the single most consistent visual motif across every CTA in the system.
- **No emoji.** No unicode chars used as icons.
- **No icon fonts.** Every icon is an inline SVG.

**What was copied in:** `assets/` contains the brand imagery from the Figma file — campus photography, a dark AI-tech overlay, and a challenge portrait. The arrow and line icons are redrawn in `ui_kits/manaferra-website/` using the same stroke conventions (2px, rounded, 24×24).

**Substitution flag:** for the handful of service-tile glyphs (graduation cap, collaboration/lightbulb, analytics chart, lead funnel, content document), I've used **Lucide** (`https://unpkg.com/lucide@latest`) as a CDN fallback — Lucide matches the stroke weight (2px) and rounded cap style of the Figma custom icons closely. Swap to the real SVGs when you can extract them; Figma node IDs are in the `.jsx` files under `/Page-1/APPROVED-DESIGNS/*/Vector*/`.

---

## CAVEATS / help me iterate

- **Zebra striping is opt-in**, not the default: add `.zebra` to a `.tc` table. Dense scanning benefits from it; the brand's flat, hairline-led surfaces don't want it everywhere. Say if you'd rather it were on by default for compact tables.
- **Column resize and column pinning are not built.** Everything else on the admin-table list is — sortable headers with `aria-sort`, indeterminate select-all, sticky header, selection action bar, pagination with rows-per-page. Resize and pin need drag behaviour and a frozen-column layer; tell me if they're needed and I'll build them.
- **Fonts ship as 20 `.otf` faces** with no `woff2` — around 4 MB for the pair. Fine for design work, heavy for production. Worth converting; I can't do the conversion here.
- **Palette was reconciled with the official PDF.** The Figma file used slightly different RGB values (a brighter mint `#5FE3D2` and darker ink greens); the official Brand Identity PDF specifies Clean Mint `#40B5A9`, Dark Mint `#041F1D`, Calm Cream `#FFFAF6`, Acid Green `#E8E680`. The CSS tokens and preview cards now use the **official values**. The hero UI in the kit may still carry a couple of Figma-specific ink shades — please confirm which you prefer.
- **Logo** — the official wordmark is in `assets/` as three colour cuts, all without the ™: `logo-wordmark-dark-mint.svg` (on light), `logo-wordmark-mint.svg` (on dark), `logo-wordmark-white.svg` (on photography and pure black). `logo-wordmark.svg` is an alias of the dark-mint cut. The M symbol is `assets/logo-symbol-m.svg`.
- **Icon set is a Lucide fallback** for anything beyond the signature arrow. If you have the real 5–10 service-tile SVGs, drop them into `assets/icons/` and I'll swap references.
- **No motion spec** was given; the hover/press/transition recommendations are inferred from brand voice. Worth confirming with the team.
- **Mobile wasn't in the Figma file** — the kit is desktop-first (1440 design width). If mobile designs exist, share them and I'll add mobile components.
- **GitHub repo not imported** — the Figma file covered everything the design system needed. If `claud-version-ai-index-2.0` contains a live product surface (e.g. the AI Visibility Index app), tell me and I'll pull it in and build a second UI kit.

**Biggest ask:** skim the `components/` preview cards and the `ui_kits/manaferra-website/index.html` prototype, and flag anything that doesn't feel like Manaferra. The palette and type are rock-solid from the Figma; the judgement calls were around motion, hover states, and icon substitutions.

## Data tables — resize and pin

Compact tables never scroll inside themselves. `.tc.freeze` sticks the header to the top of the window as the page scrolls. Wide tables add `.tc.pinned` and wrap the table in `.tcscroll`, so only the body scrolls sideways — the toolbar, selection bar and pager stay flush with the table edge — and the header is held at the window top by a translate on the header cells (a scroll container would otherwise capture the sticky).

**Column resize.** Every `<th>` carries a 6px `.rz` strip on its right edge, invisible at rest, a 2px Clean Mint line on hover or focus, and a 1px full-height mint guide down the body while dragging. Minimum width 64px, no maximum. Double-click autofits to content; the strip is focusable and takes Arrow Left / Right (±8px, ±32px with Shift) and Enter to autofit. It sits above the header's own sort target, so resizing never fires the sort. `aria-disabled="true"` disables a strip.

**Column pin.** `.pin` makes a column `position:sticky`, with `.pin1` / `.pin2` carrying the cumulative left offsets (the second reads `--tc-pin2`, which the resize handler keeps in step with the first column's width). The seam is a 1px `--line` border on `.pin-edge`, shown only while `.tc` is `.scrolled` — a border, not a shadow. The pin toggle appears on header hover and stays visible once pinned; it is a real button, so it is reachable by Tab.

Three things this has to get right:

- **Background.** A sticky cell is transparent by default, so pinned cells set `background-color: var(--surf)` — which remaps on `.mf-dark` to the dark card surface.
- **State inheritance.** The opaque fill would otherwise freeze the pinned cell out of its row's state, pinned cells *repaint* each row state (`--mf-row-zebra`, `--mf-row-hover`, `--mf-row-selected`) as a `linear-gradient` layer over the opaque base, rather than relying on the row background showing through.
- **Z-index.** Body cell auto · pinned body cell 2 · header cell 3 · pinned header cell 4 · resize strip 5 · drag guide 6.
# manaferra-design-system
