---
name: manaferra-design
description: Use this skill to generate well-branded interfaces, slides and assets for Manaferra, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, a full 1920×1080 deck template with binding slide standards, and UI kit components for prototyping.
user-invocable: true
---

Read `README.md` in this skill first, then explore the other files.

## Slides and decks — read this before writing any slide

**Any slide, deck or presentation work: read `DECK-STANDARDS.md` in full first. It is binding.**

Then build from `templates/manaferra-slides/ManaferraSlides.dc.html` by copying slides out of it
and replacing the copy. **Never build a Manaferra slide from an empty file.** The template already
carries the correct grid, margins, type scale, line-heights, backgrounds, fonts, dot art and corner
marks on every slide, and `DECK-STANDARDS.md` opens with the build procedure plus a layout
catalogue mapping what a slide needs to say to the template slide that says it.

Every section in the template carries a `data-layout` name and `data-grid`
(`standard`, `compacted`, or `any` for the title, dividers and full-bleed layouts, which suit either
deck). Address layouts by `data-layout`, never by slide number — the deck renumbers
`data-screen-label` by position, so numbers shift whenever a slide is added or removed.

The reference grids are `grid-standard-reference` and `grid-compacted-reference` (the "grid in use"
slides). Every content slide must match the reference for its own `data-grid`.

**Two zones, opposite rules.** The chrome — label, title, subtitle, footnote, corner mark — is
locked to those reference coordinates. The content zone below the header stack is open: compose it
however the argument needs. The scales govern how you draw, not what you draw. Slides tagged
`data-header="free"` (whole canvas is one image or one dark field) may place their header anywhere.

The cover's 3D element is **selected at random on every new deck, automatically** — one of the thirteen
renders in `assets/3d/`, picked without asking and never defaulted to `bloom`. Say which one you picked;
the only override is the user asking for a different element, form or mood. Its `object-position` is fixed per element and must be taken verbatim
from the table in `DECK-STANDARDS.md` § 8c, which also carries the full slot markup — the table is the
source of truth so the framing survives deleting the template's cover option slides. § 8c is binding
on the choice, the framing and the left-edge fade.

The symbol is the exception to the exception: it is never omitted and never free-floating. It moves
only between the five sanctioned placements in `DECK-STANDARDS.md` § 6, chosen so it sits on a clear
part of the surface, in the colour that surface requires (§ 8b).

A deck built without both of those files will be on-palette and structurally wrong. That failure
looks like success at a glance, which is why this instruction is first.

## Everything else

If creating visual artifacts (mocks, throwaway prototypes, etc), copy assets out and create static
HTML files for the user to view. If working on production code, you can copy assets and read the
rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or
design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_
production code, depending on the need.
