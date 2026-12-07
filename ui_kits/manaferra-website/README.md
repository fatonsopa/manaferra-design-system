# Manaferra Website — UI Kit

A pixel-aware recreation of the Manaferra marketing site, rebuilt from the Figma file's Homepage, Services, Solution-Segment, Challenge, and Services-Single frames.

## Screens
- `index.html` — the full homepage scroll: nav, hero (interactive AI Visibility Index URL input), intro, services, method, proof, who-we-are, footer.

## Components
- `Primitives.jsx` — `ArrowUpRight`, `Button` (primary / ink / outline / ghost), `Eyebrow`, `Step`, `Chip`, `Dot`.
- `Nav.jsx` — Mint-pill top navigation.
- `Hero.jsx` — Dark hero panel with inline URL input + mock visibility result.
- `Intro.jsx` — Light "The Shift" panel.
- `Services.jsx` — Three-up dark service tiles with inset icon tiles.
- `Method.jsx` — Numbered three-step method with expand-on-click rows.
- `Proof.jsx` — Three oversized stats with butter underline.
- `Who.jsx` — Dark portrait band.
- `Footer.jsx` — Link columns + wordmark.

## Conventions
- Design width: 1440px.
- All radii / shadows / colors come from `../../tokens.json` (compiled to `../../tokens.css`).
- The signature arrow icon (`ArrowUpRight`) is used for every "proceed" affordance, housed in a contrasting 47×45 rounded tile when inside a button.
