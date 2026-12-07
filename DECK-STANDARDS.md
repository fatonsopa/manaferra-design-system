# Manaferra Deck — Standards

The single source of truth for `Manaferra Slides v1.dc.html`. Measured from the deck, not proposed.
Everything here is applied unless marked **⚠ open**. `CLAUDE.md` points here and adds nothing.

§ 0–14 govern geometry and colour. **§ 15 governs the copy and § 16 governs layout invention** — a
deck can satisfy every coordinate below and still be wrong on both, which is the most common way a
Manaferra deck fails review. Read all three groups before writing a slide.

---

## 0. Slides 13 and 14 are the reference templates — no exceptions

Every slide belongs to exactly one grid, and its shared elements must sit at the coordinates
below. **Slide 13 defines the standard grid; slide 14 defines the compacted grid.** If a slide
disagrees with its reference, the slide is wrong.

| Element | Standard (slide 13) | Compacted (slide 14) |
|---|---|---|
| Margin | 120 | 60 |
| Content right edge | 1800 | 1860 |
| Content bottom | 960 | 1020 |
| Label zone | `120 / 44.6` · 467.1 × 50.1 | `60 / 25.2` · 467.1 × 50.1 |
| Label text | `120 / 48.1` · 283.5 × 38.2 | `60 / 28.7` · 283.5 × 38.2 |
| Title | `120 / 120` · H 60.8 | `60 / 80.5` · H 60.8 |
| Subtitle | `120 / 189.8` · H 44 | `60 / 150.3` · H 44 |
| Content zone | `120 / 257` · 1679 × 733 | `60 / 221` · 1800 × 779 |
| Content icon | `936 / 542.2` · 48 × 43 | `932.9 / 542.2` · 48 × 43 |
| Content caption | `510 / 606.2` · 900 × 50.1, centred | `510 / 606.2` · 900 × 50.1, centred |
| Footnote | `120 / 1028` · H 42.2 | `60 / 1015` · H 48 |
| Corner mark | mint tile `1760 / 40` 40 × 40, glyph `1767.1 / 48.6` | wordmark `1695.1 / 1019` 164.9 × 40.3 |

**Margins are absolute.** A text box anchored to the margin sits at exactly 60 or 120 — never 88,
93, 96, 107, 127.1 or 137.3. Its right edge lands exactly on 1800 / 1860.

**But only margin-anchored boxes.** Elements nested inside a container — a label inside a chip, a
caption inside a diagram, a specimen inside a panel, a cell inside a table card — are positioned
relative to that container and are NOT margin-anchored. Never snap them to the margin; it
destroys the component. Before moving anything to a margin, confirm it is a direct child of the
slide's content area. Same for right edges: a right-hand panel in a split layout or a full-bleed
element legitimately ends at 1920.

**The label above the title and the footnote are optional.** They are slots, not requirements.
Add them only when the user asks or the content genuinely needs a source line — never to fill the
slot. When absent, nothing else moves.

**Vertical positions vary with content.** A section divider, a big-stat slide or a full-bleed
title may place its title lower than the reference; that is allowed. What may not vary is the
margin, the header gaps (§ 4), the footnote position and the corner mark.

## 1. Canvas and grid

- Slide is **1920 × 1080**, `overflow: hidden`.
- One square grid: **120px cells, 16 × 9**. 1920/16 = 120, 1080/9 = 120 exactly.

| | Margin | Content area | Right edge | Bottom |
|---|---|---|---|---|
| **Standard** | 120px (one cell) | 1680 × 840 | 1800 | 960 |
| **Compacted** | 60px (half a cell) | 1800 × 960 | 1860 | 1020 |

- Standard is for projected work (conferences, webinars) — bigger type, fewer words. Compacted is
  for sent deliverables (audits, reports) read at desk distance, where tables and charts need the
  width.
- Content must start and end on its grid's margin, vertically as well as horizontally. **A box
  whose right edge overshoots is the most common defect** — always check the edge, don't nudge the
  left.
- Full-bleed is a deliberate third category. Backgrounds and imagery may cross the margin;
  **text never does**.

## 2. Type scale

`14.7` · `18.7` · `21.3` · `24` · `29.3` · `40` · `50.7` · `64` · `80` · `93.3` · `106.7` ·
`133.3` · `170` · `200`, plus `260` / `420` / `533.3` for oversized numerals. Nothing off-scale.

| Role | Size | Family |
|---|---|---|
| Eyebrow / label | 14.7 | Basier Square, ALL CAPS |
| Footnote / source | 18.7 | Basier Square |
| Body, rule text | 21.3 | Basier Square |
| Body (projected), button label | 24 | Basier Square |
| Subtitle | 29.3 | Basier Square |
| Card heading, sub-head | 40 | Season Mix |
| Slide title | 50.7 | Season Mix |
| Page title (large) | 93.3 | Season Mix |
| Stat | 64 / 80 / 106.7 / 133.3 | Season Mix |

**Floor:** 24px for anything a projected audience reads. Labels and footnotes at 14.7 / 18.7 are
reference chrome, exempt. On the standard grid, step body up to 29.3 and keep a slide to one
idea — around 30 words. Never shrink type to fit; cut words.

**Text never runs the full slide width.** A line longer than about **70% of the canvas — 1344px —
is hard to read**, so cap every text box at 1344px and let the copy wrap. Titles, subtitles, body,
captions and footnotes alike; a heading that wraps to two lines is correct, one running 1800px is
not. Table and chart containers are exempt — they are structures, not running text.

## 3. Line-height

Leading is derived from the size, not hard-coded per element. Big type needs proportionally less
leading than small type, so the ratio tightens as the size grows — but it **never drops below
1.05**, so a second line can never ride up into the first.

| Font size | Ratio | Rendered leading |
|---|---|---|
| 14.7 – 24 | **1.5** | 22 – 36 |
| 29.3 | **1.4** | 41 |
| 40 – 64 | **1.2** | 48 – 76.8 |
| 80 – 133.3 | **1.15** | 92 – 153.3 |
| 170 and up | **1.05** | 178.5 – 560 |

- Small text carries the most air: body, labels, captions and footnotes all sit at 1.5.
- The 29.3px subtitle steps to 1.4 — one line of a subtitle is a bridge, not a paragraph.
- Display sizes tighten so a multi-line headline reads as one block rather than separated lines.
- The 170+ band is oversized numerals (`87`, `01`, `+312%`) — single tokens that rarely wrap, set
  almost solid.
- **Never write a pixel line-height.** A hard-coded `line-height: 104px` breaks the moment the
  size changes and silently violates the floor. Always the ratio.
- A text box's height is `rendered lines × font-size × ratio`. When the ratio changes, every
  affected box is resized and the stack below it re-spaced (§ 4, § 5).

## 4. Header stack

The label / title / subtitle relationship is **relative, not fixed**. A bigger title pushes what
follows down; the gaps stay constant.

```
label bottom  →  33.7px clear  →  title top          (standard)
label bottom  →  13.6px clear  →  title top          (compacted)
title top + (rendered lines × font-size × its § 3 ratio) + 9px = subtitle top
```

Resolved for a one-line 50.7px title (ratio 1.2, box height 60.8):

| | Label top | Title top | Subtitle top |
|---|---|---|---|
| Standard | 48.1 | 120 | 189.8 |
| Compacted | 28.7 | 80.5 | 150.3 |

- **The stack is measured, never estimated.** Two slides on the same grid with the same title size
  and line count must land on identical coordinates — no slide gets its own spacing. Read the
  rendered paragraph height from the live page; a character-count estimate mis-counts wraps and
  leaves a box taller than its text, which reads as a hole between title and subtitle.
- When a title gains a line, the subtitle **and the whole content block below it** move down by
  that line height, keeping the 15 / 30 / 60 rhythm.
- On a **label-only** slide (no header title), the eyebrow sits at **48.1** / **28.7**.
- A label belonging to a mid-slide block keeps its own position — don't drag it to the top band.
- Title and subtitle are **separate text layers**, never one box with a `<br>` between them.

## 5. Vertical rhythm

Gaps between stacked blocks are eighths of a cell: **15 / 30 / 60**.

- **30** — default between two stacked content blocks (subtitle → caption → panel).
- **15** — a tight pair (a label and the thing it labels).
- **60** — a major separation.

No other values, and never an arbitrary leftover gap. Within a table or list, rows keep one
constant pitch, and a column header sits vertically centred in its header band.

## 6. Footnote and corner mark

| Element | Standard | Compacted |
|---|---|---|
| Footnote, one line | `1028` H 42.2 | `1015` H 48 |
| Footnote, wrapping | `958.5` H 56.1 | `958.5` H 61.5 |
| Wordmark | — | `1695.1 / 1019` · 164.9 × 40.3 |

- Left edge = the slide's grid margin. Width capped so the box ends on the right margin.
- A footnote that wraps must use the two-line variant so its text bottom lands on the bottom
  margin. Shrinking the box height only clips it — the text still overflows.
- **The corner mark is never omitted and never free-floating, but it is not pinned to one spot.**
  It moves between five sanctioned placements: tile top-right `1760 / 40` (standard default,
  radius 4, glyph inset `1767.1 / 48.6` · 25.7 × 22.8), tile top-left `120 / 120`, tile bottom-left
  `120 / 1000`, wordmark bottom-right right-aligned to the grid margin (compacted default), or
  wordmark top-left `120 / 40` (title only). Pick whichever the slide's content leaves clear. One
  mark per slide — never a tile and a wordmark together.
- **The icon tile's asset is picked to match the surface it sits on (§ 8b).** A tile built for the
  wrong surface reads as a smudge or disappears entirely — swap the asset, don't tint it.
- **The wordmark is always the Clean Mint lockup, `#40B5A9`, on every slide and every
  background** — never the Dark Mint lockup, never recoloured. Dark Mint disappears on a dark
  background and reads as a smudge on cream; mint holds on both, which is why the wordmark (unlike
  the tile) never swaps by surface.
- Check it on every slide, not once: the corner mark is copied per section, so one stale paste
  survives a whole build unnoticed.

## 7. Fonts and weights

- **Season Mix** — display only (titles, stats, card headings).
- **Basier Square** — everything else.
- Weights: **400 and 600 only.** No Medium 500, no Bold 700.
- **`@font-face` weights must be declared truthfully.** Two faces claiming the same
  `font-weight` means the later rule wins silently — Medium declared at 400 made every 400 span
  in the deck render as Medium. Regular 400, Medium 500, SemiBold 600, Bold 700.

## 8. Colour

The palette is **monochromatic mint** — one continuous nine-step ramp, and monochromatic means
these steps, not any tone between them.

| Step | Hex | Name |
|---|---|---|
| 1 | `#ECF8F7` | Mint 1 |
| 2 | `#C1E8E5` | Mint 2 |
| 3 | `#96D7D1` | Mint 3 |
| 4 | `#6BC6BD` | Mint 4 |
| 5 | `#40B5A9` | **Clean Mint** |
| 6 | `#318E84` | Dark Mint 2 |
| 7 | `#23655E` | Dark Mint 3 |
| 8 | `#153C38` | Dark Mint 4 |
| 9 | `#041F1D` | **Dark Mint** |

Off the ramp, only these:

| Hex | Role |
|---|---|
| `#8A8A8A` | Grey — subtitles, captions, footnotes, axis labels |
| `#FFFFFF` | White — type on dark |
| `#FFFAF6` | Calm Cream — type on dark panels, light surface |
| `#E8E680` | Acid Green — emphasis, sparingly. **Never a chart mark** |
| `#A2ADA9` | Placeholder grey — template slides only |

Ramp roles in the deck: `#041F1D` titles and body copy on light, dark surfaces · `#153C38`
oversized section numerals on dark · `#23655E` compacted-grid accent, eyebrows, attributions ·
`#40B5A9` primary accent, eyebrows · `#C1E8E5` light type and chart marks on dark.

- **Subtitles are grey `#8A8A8A`** — binding, on every slide and both grids. Grey is the
  secondary text colour: subtitles, captions, footnotes, axis labels. `#041F1D` is for titles and
  body copy, not the subtitle under a title.
- **Never dark type on a dark mint panel.** Reading text on a dark surface goes cream or white.
- **Every chart is built from the nine-step ramp and nothing else.** No exceptions: bars, lines,
  areas, arcs, donut segments, stacked segments, chips, peak bars, point markers and legend
  swatches all take ramp steps. No Acid Green, no grey, no invented tint.
  - Order series by walking the ramp, not by picking neighbours: on cream start dark and step
    lighter (`#041F1D` → `#23655E` → `#318E84` → `#40B5A9` → `#6BC6BD` → `#96D7D1` → `#C1E8E5`);
    on dark start light and step darker.
  - Adjacent series must be **at least two steps apart** so they stay distinguishable; a
    six-series chart uses steps 1/2/4/5/7/9, never six consecutive steps.
  - The series being argued about takes **Clean Mint `#40B5A9`**; everything else sits further
    down the ramp.
  - Tracks, gridlines and hairlines are not ramp steps — they are `rgba(4,31,29,0.06–0.141)` on
    light and `rgba(255,255,255,0.10)` on dark. Axis labels are `#8A8A8A`.
- Any tone off both scales is drift and gets snapped to its nearest step. **Snap by role, not by
  hex** — one off-scale hex often serves two roles (`#5C6B65` was both 18.7px specimen captions
  and 21.3px body copy). Map each role to its own step, or body copy silently turns grey and a
  sentence changes colour mid-line.

**Backgrounds — four only:**

1. **Cream + dot pattern** — the default. Verbatim:

   ```css
   background: linear-gradient(to top right, rgba(255,250,246,0.7) 0%, rgba(255,250,246,0.82) 55%, rgba(255,250,246,1) 100%),
               url('assets/deck/image24.png') center/100% 100% no-repeat, #FFFAF6;
   ```

   The dots read strongest at the top left and fade toward the top right.
2. Dark teal gradient
3. Flat cream `#FFFAF6` — only where the pattern would fight a split
4. Ink gradient `#041F1D → #0f4c45`

Max two background colours per deck.

**Dot art is required on every patterned surface.** A dark mint or ink-gradient slide carries one
of the dot images — bottom band, left panel, or top left — chosen for the slide's content so it
sits behind the copy, never across it. A full-cream slide carries the pattern at the top left via
the declaration above. The only exemption is a slide split into two colour fields.

### 8b. Corner-mark assets by surface

The icon tile changes asset to suit the surface it sits on; the wordmark never does (§ 6).

| Asset | Ground | Glyph | Use on |
|---|---|---|---|
| `symbol-on-cream.svg` | `#041F1D` | `#FFFAF6` | Cream / light slides |
| `symbol-on-dark-mint.svg` | `#40B5A9` | `#041F1D` | Dark mint / ink-gradient slides |
| `symbol-on-mint.svg` | `#041F1D` | `#40B5A9` | Flat mint panels |
| `symbol-on-black.svg` | white | black | Photography with a black mat |

Pick by the tile's immediate background, not the whole slide — a tile sitting inside a dark panel
on an otherwise cream slide still takes the dark-mint variant.

### 8c. Cover 3D element

Slide 1's right-hand field, and title-variant slides 43–54, take one of the thirteen renders in
`assets/3d/`, in the reserved right 40% of the cover: left `1152`, `768 × 1080`. Copy never enters
it; the render never passes behind type.

- **Selected at random, automatically, on every new deck** — never left as whatever the last deck
  used, never defaulted to `bloom`. State which one was picked so the user can override. The only
  override is an explicit user request for a particular element, form or mood.
- **`object-position` is fixed per element**, not per category — take it verbatim:

  bloom 16.7% · fan-open 16.7% · fan-arc 55.7% · spiral-frames 55.7% · helix-ribbon 40.7% ·
  all field and linear renders center center

  Never recompute it from the category, never reuse one element's value on another. A radial form
  bisected by the slide edge looks deliberate; cut mid-slide it looks broken. 16.7% lands a centred
  form's middle on x 1920; fan-arc and helix-ribbon carry their mass off-centre, which is why they
  differ. Judge it on the rendered slide.
- The slot carries a left-edge fade (already on the img): transparent at `1152`, ~30% at `1382`,
  opaque by `1628`, so the render dissolves into the slide gradient instead of ending in a hard
  vertical line. Fade to transparent, never to a colour. Keep both the `-webkit-` and unprefixed
  mask properties.
- This table is the source of truth so the framing survives deleting cover slides 43–54.

## 9. Corner radius

Six values only: **4** (icon tiles) · **7** (buttons, chips) · **12** (small cards, inputs) ·
**16** (cards) · **28** (standard panels) · **30** (large panels, hero beds).

## 10. Thin lines

- Dividers are **1px**. Anything ≤ 4px carries **no padding** — `box-sizing: border-box` floors
  the box at the padding size and the height/width field stops responding.
- Applies to both axes: a 1px vertical rule has the same bug as a horizontal one.
- On dark, hairlines are `rgba(255,255,255,0.10)`; on light, `rgba(4,31,29,0.141)`.

## 11. Charts and screenshots

- Charts are **native SVG**, drawn in the slide — never bitmap screenshots. They scale, print and
  recolour with the deck.
- Charts sit directly on the slide background with **no panel or fill of their own**.
- Where a browser/app window is depicted: the toolbar is **darker** than the slide, the window
  body **lighter**, separated by a 1px hairline. Consistent across every such slide.

## 12. Text-layer hygiene

- **One text layer per text box.** Line breaks are `<br>` inside a single span — not sibling
  spans, not sibling paragraph divs. Multiple same-styled siblings make every line its own
  selectable layer in the editor.
- **Never leave an orphan.** A wrapped line must not end with one or two words alone. Bind the
  last two words of every wrapped display line with `&nbsp;`, and set `text-wrap: balance` on
  display paragraphs; body copy keeps `text-wrap: pretty`.
- **A span followed by a sibling span keeps its trailing space.** Rebuilding span text with
  split/join eats it and words collide.
- **No empty text boxes.** An absolutely-positioned text host with no content is invisible on the
  slide but still selectable — it reads as a lost element. Audit after any edit that could empty
  one:

```js
[...document.querySelectorAll('section > div')].filter(d =>
  /text-align/.test(d.innerHTML) &&
  !d.querySelector('img,svg') &&
  !/background|border:/.test(d.getAttribute('style') || '') &&
  d.textContent.replace(/\u00a0/g, '').trim() === '');
```

- Button labels: height = font-size × 1.5, vertically centred in the pill. A taller box spills the
  text out of the button.
- Every slide carries `data-screen-label` and `data-label`; speaker notes live in
  `data-speaker-notes` so they travel with the slide on reorder.

## 13. Never silently delete copy (critical)

Text content is the user's work. Do not remove it as a side effect of any other change.

- **Never empty a text span.** If an instruction, diff, or reconcile payload would leave a span or
  text div with no content, that is almost always an editor artefact, not intent. Stop and ask.
- A conflict-reconcile diff showing copy replaced by nothing (`>Title</span>` → `></span>`) is
  **suspect by default** — the user's edit was interrupted and the "after" state may be a
  half-saved snapshot. Confirm first.
- Renames are fine. Deletions to empty are not.
- Before writing, diff the copy: if the number of non-empty text runs went **down**, explain why
  or don't ship it.
- Keep the user's wording verbatim. Format and position it; don't rewrite it.

## 14. Editing mechanics

- Locate sections by `data-om-slide-id`, **not by index** — indices shift when the user adds,
  deletes or reorders slides between turns.
- **Re-read the file at the start of every turn.** The user edits directly in the visual editor.
- **The user's edits use `position: absolute` with a space; generated markup uses
  `position:absolute`.** Match both (`position:\s*absolute`) or you silently skip every element
  the user has touched.
- After a reorder or splice, assert the section count is unchanged and no `data-om-slide-id` went
  missing before saving.
- The preview does not auto-refresh after a write. Reload before trusting any DOM read.
- When a fix is described positionally ("the label at top:28.7"), verify you have the right
  element before writing — two elements can share a coordinate and the wrong one will match.
- **No blanket geometry passes.** A sweep that moves "everything near a margin" will move insets,
  split-layout panels and full-bleed art too. Survey first, list what would change, apply per
  element. Bound every shift sweep so it can't carry footnotes off the slide.
- Fix the class of problem, not just the instance: after any positional fix, audit the whole deck
  for the same defect.

## 15. Copy (binding)

`KEYNOTE-PLAYBOOK.md` is the method for writing a Manaferra keynote and it governs every word on
every slide. Read it before drafting copy; this section is the slide-side enforcement of it, plus
the failures that keep recurring.

**The test.** Read the line out loud as if you were standing in front of the room. If you would
never say it that way, it does not ship. Written-sounding copy is the default failure mode of a
draft, so run the playbook's editing pass on every slide before calling it done.

**Never describe the deck.** A slide talks about its subject, never about its own structure,
sequence or design. "Five chapters, in the order the numbers build" is a sentence about a file, and
no one has ever said it. The subtitle slot is optional (§ 0) — leaving it empty is always better
than filling it with a description of the slide it sits on.

| Instead of | Write |
|---|---|
| Five chapters, in the order the numbers build | Where students actually look, and who AI names when they do |
| What the data shows about AI visibility | 59% used AI in their college search, up from 27% a year ago |
| Clarity compounds — see the signal, not the noise | Winning in Google still predicts winning in AI. Correlation 0.68 across 3,000 schools |

**The cover slide carries no findings.** A title slide names the deck and says what is inside it.
It never states a conclusion, a headline stat or a pitch — those are the payload, and spending one
on the cover both gives away the argument and leaves the audience with nothing to arrive at.

- **Title** — the subject of the deck, written to open a question rather than answer one, or its
  plain name if it has one: "What AI answers say about Babson today", "AI Search Growth Proposal".
  Not "AI recommends Babson for one thing."
- **Subtitle** — what the deck covers: scope, period, method, who it is for. Not a finding, not a
  promise about winning. "Entrepreneurship earns 76 percent of every AI answer that names Babson.
  This audit shows where the other answers go, and how to win them" is two conclusions and a sales
  line on the one slide that should hold none.
- Any figure that would have gone on the cover belongs on the slide that earns it (§ 15, one point
  one home).

**A subtitle describes the slide. It never argues.** One plain sentence saying what is on the slide
— the scope, the unit, the period, the source. The headline states the point and the narration
makes the case; a subtitle that also does that leaves the slide arguing with itself, and it tells
the audience the answer before they have seen the evidence.

A subtitle is never:

- a conclusion or a mechanism explained ("AI does not rank websites. It reads sources and rewrites
  them. Change the sources and the answer changes.")
- a task, an instruction or a call to action ("One strategy across search and AI answers, and a
  first move small enough to start this term.")
- stacked fragments with no verb ("Program by program, and question by question. Each gap has a
  name and a number.")
- anything that puts the audience in the wrong, owes them a lesson, or asks them to concede
  something ("Before any number means anything, we have to agree on which questions Babson should
  be winning."). **The client is in the room.** A subtitle never assigns them fault, never demands
  agreement, and never opens with what they have to accept first. Say what the slide shows and let
  the number do the work.

| Instead of | Write |
|---|---|
| Before any number means anything, we have to agree on which questions Babson should be winning. | The 12 comparison questions this audit measures, and how they were chosen. |
| Program by program, and question by question. Each gap has a name and a number. | AI share of voice for each of Babson's nine graduate programs. |
| AI does not rank websites. It reads sources and rewrites them. Change the sources and the answer changes. | How an AI answer is assembled, from the sources it retrieves to the text a student reads. |
| One strategy across search and AI answers, and a first move small enough to start this term. | The 90-day plan, by owner and channel. |

Every one of those rewrites is shorter, and none of them spends the slide's argument early. When a
subtitle has nothing to describe, leave the slot empty (§ 0).

**Banned outright:**

- Contrast constructions — "not X, but Y", "X isn't Y. It's Z."
- Throat-clearing and meta-narration — "Here's what matters", "In this section", "Let's look at".
- Abstract nouns doing verbs — "clarity compounds", "visibility is earned".
- Pithy fragments and aphorism endings. A slide never closes on a line that sounds like a tagline.
- Invented triads. Three items because there are three things, never because three sounds good.
- Loaded qualifiers — only, just, simply — and emphatic restatement.
- Em-dash-per-sentence rhythm, hyphen-joined coinages, emoji, exclamation marks.

**Required:**

- A headline states the point as a fact someone could disagree with. If the line still reads fine
  with its numbers deleted, it says nothing — rewrite it.
- Every figure carries its source and its sample on the slide (footnote slot), and its meaning in
  the narration. Tables have authority over narration on any conflict.
- Sentence case for titles and subtitles; ALL CAPS with `0.35em` tracking for eyebrows; Title Case
  for buttons.
- One point, one home. A number, an urgency beat or a CTA appears on exactly one slide in the deck.
  Two slides carrying the same beat means merge or cut one.
- Raw lists belong on the slide, interpretation belongs in the speaker notes — not the reverse.
- Around 30 words on a standard-grid slide. Cut words, never type size (§ 2).

**If the real number, name or source is not known, ask for it.** Placeholder copy and invented
example wording never ship, and a figure is never described at a level finer than it was measured
(a topic category is a topic, not a question someone typed).

## 16. Invention in the content area

Everything in § 0–§ 14 is fixed: margins, header stack, footnote, corner mark, type scale, leading,
ramp, radii. **Inside the content zone, composition is open, and it is expected to change from
slide to slide.** A deck where forty content zones hold the same centred block reads as a form
someone filled in. The grid exists so that invention stays coherent, not so that every slide looks
identical.

**Decide the structure before writing markup**, from what the slide has to carry — one number, two
things compared, a sequence, a list of six, a screenshot. Then build it. Choosing "title, subtitle,
paragraph" by default is the failure.

The moves, all of which land on cell lines:

1. **Split field** — content zone divided on a cell line (2/3 · 1/3, 1/2, 1/3 · 2/3); type one
   side, chart, image or dark panel the other.
2. **Full-bleed image** with type held in a reserved quiet area. Image crosses the margin, text
   never does.
3. **Oversized numeral** as the whole composition (170–533.3px, § 2) with one caption line.
4. **Column bands** — two, three or four columns on cell lines, each an eyebrow, a figure and one
   line. Gutters 30 or 60 (§ 5).
5. **Inset dark panel** on cream (radius 28 / 30) carrying the argument, cream type inside.
6. **Chart at full content width**, title only, no subtitle — the chart is the sentence.
7. **Statement slide** — one 93.3px line, attribution or source on the bottom margin.
8. **Stacked comparison** — two full-width bands separated by a 1px hairline (§ 10), before over
   after.
9. **Progression** — steps along one axis on cell lines, ramp steps encoding the order.
10. **Diagram** built only from the radius set, the ramp and Basier labels.

**Rules that bind the invention:**

- Every edge you introduce lands on a 120 cell line or its half (60). Nothing free-floating,
  nothing at 93 or 114.
- Asymmetry is encouraged; a centred block is a choice, not the default. Do not centre everything.
- Vary the background on a rhythm the audience can feel — dividers dark, evidence on cream, the
  capstone dark — inside the two-background maximum (§ 8). Dot art rules still apply.
- **No structure runs more than twice in a row, and any ten consecutive slides use at least four
  different ones.** Check it on the thumbnail rail: if two neighbours have the same silhouette,
  rebuild one.
- Invention never buys itself an exemption. If a custom layout needs a colour, size, radius or
  leading that is not on the scales, the layout is wrong — or the scale needs a decision from the
  user first.

---

## Still open

Nothing. Both prior questions are resolved:

1. **Off-scale tones — snapped.** 25 uses moved onto the defined steps: `#5C6B65` → `#8A8A8A`
   (12), `#204241` → `#153C38` (4), `#3C6561` / `#305653` / `#4F605E` → `#23655E` (5),
   `#093431` → `#041F1D` as a panel fill (2) and `#8A8A8A` as footnote text (2). No tone off
   either scale remains.
2. **The "slide at left 93" was a false positive** in my own audit. Every element between 88 and
   118 is an inset inside a container — type specimens in their panels, rules inside cards, table
   cells inside slide 39's card at 100/114. Nested elements are not margin-anchored.
