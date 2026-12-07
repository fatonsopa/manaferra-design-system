/** Wide-tracked uppercase label that sits above a heading. */
export function Eyebrow({ tone = 'ink', children }) {
  const color = tone === 'butter' ? 'var(--mf-acid)' : tone === 'on-dark' ? 'rgb(var(--mf-cream-rgb) / 0.9)' : 'var(--mf-ink)';
  return (
    <div style={{
      fontFamily: 'var(--font-sans)', fontSize: 14, letterSpacing: '0.35em',
      textTransform: 'uppercase', color, fontWeight: 400,
    }}>{children}</div>
  );
}
