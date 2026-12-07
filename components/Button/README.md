# Button

Manaferra button — signature 7px-radius button with the inset right-side arrow tile, no shadow. The exported `Button` component is canonical — cards and prototypes match it, not the other way round.

## What you provide

- `children` — the label (Basier Square 15 Medium, set by the class).
- `variant` — `primary` (default; `action-primary` ground, Dark Mint tile), `ink` (Dark Mint with a Clean Mint tile), `outline` (transparent, Clean Mint border), `ghost`, `warning`, `danger`.
- `size` — `lg` (default, 55px) · `sm` (45px) · `xs` (30px, the control rung for toolbars) · `xxs` (26px).
- `icon` — `true` (label + arrow tile, default), `false` (label only), `'only'` (icon-only control: no tile plate; give it an `aria-label`).
- `surf` — with `variant="outline"`, gives the button a cream body so it reads on a tinted ground (selection bar, banner, mint card).
- `type` — defaults to `"button"`; set `"submit"` inside a form. `onClick`, `disabled`, `className`, and `aria-*` / `data-*` pass through.

## Use it when

- Any call to action. Every visual value lives in `components/bundle.css` under `.btn`; the component only picks classes, so markup that uses `.btn` directly matches it.
- `warning` / `danger` carry the ground and text colour of their own validation banner — use them in or beside that banner. There is deliberately no info or success button: a confirmation is the primary button.

## Don't

- Don't build a view switcher from two buttons — use `.segs.io`.
- Don't add a shadow or a second icon; the arrow-up-right tile is the pattern.
- A count badge goes inside as `<span class="nb">12</span>`, with the count also in `aria-label`.
