# Manaferra Design System — project instructions

## Slides — binding

**Any time you build, edit, or extend a Manaferra slide deck, read `DECK-STANDARDS.md`
at the project root first. It is the single source of truth for slides and it is binding.**
This applies to new decks, single-slide edits, exports, and anything derived from
`templates/manaferra-slides/`. No slide rule lives in this file — if a standard needs adding
or changing, write it into `DECK-STANDARDS.md`.

Start every deck from `templates/manaferra-slides/ManaferraSlides.dc.html` rather than a blank
file — copy slides out of it and replace the copy. Address layouts by their `data-layout` name, not
by slide number: `grid-standard-reference` and `grid-compacted-reference` (the "grid in use" slides,
currently 12 and 13) are the reference grids, and every content slide must match the reference for
its own `data-grid`. The only departures allowed are the exception layouts listed in that file's
START HERE section.

### Ask rather than guess

When an instruction is ambiguous, or when following it would conflict with a rule in
`DECK-STANDARDS.md`, ask before writing. Specifically:

- The change would delete or empty copy (see § 13 there — deletions are suspect by default).
- The change would break a binding coordinate: a margin, the header stack, the footnote
  position, the corner mark.
- "Fix it everywhere" could mean one element, one class of element, or the whole deck —
  confirm the scope before a bulk pass.
- A colour, size, radius or line-height is needed that isn't on the defined scales.

State the options plainly, recommend one, and wait.

## Everything else

`README.md` covers brand voice, content fundamentals, visual foundations and iconography.
Tokens live in `colors_and_type.css`; exported components in `components/`.
