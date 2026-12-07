const TONES = {
  mint: { bg: 'var(--mf-mint-200)', color: 'var(--mf-ink)', border: 'none' },
  light: { bg: 'var(--mf-mint-50)', color: 'var(--mf-ink)', border: 'none' },
  dark: { bg: 'var(--mf-mint-800)', color: 'var(--mf-cream)', border: 'none' },
  outline: { bg: 'transparent', color: 'var(--mf-ink)', border: '1px solid rgb(var(--mf-ink-rgb) / 0.25)' },
};

/** Small pill label for metadata, tags and filters. */
export function Chip({ tone = 'mint', children }) {
  const t = TONES[tone] || TONES.mint;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 8, background: t.bg, color: t.color,
      border: t.border, padding: '6px 14px', borderRadius: 999, fontSize: 13,
      fontFamily: 'var(--font-sans)', fontWeight: 500, letterSpacing: '-0.01em',
    }}>{children}</span>
  );
}
