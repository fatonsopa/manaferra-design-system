// "The shift" — intro on a light panel with eyebrow + sub-headline + CTA

const Intro = () => (
  <section style={{padding:'80px 60px 60px'}}>
    <div style={{maxWidth:900}}>
      <Eyebrow>THE SHIFT</Eyebrow>
      <h2 style={{
        fontFamily:'var(--font-display)', fontSize:56, lineHeight:1.08,
        letterSpacing:'-0.02em', marginTop:20, marginBottom:24, color:'var(--mf-ink)',
      }}>AI engines don't rank websites. They synthesize sources.</h2>
      <p style={{
        fontFamily:'var(--font-sans)', fontSize:20, lineHeight:1.55,
        color:'var(--mf-slate)', maxWidth:760, letterSpacing:'-0.02em',
      }}>Your institution isn't showing up — not ranking lower, not appearing with a
        weaker description. Simply not there. We read the signals in the discovery
        ecosystem and turn them into a plan you can act on.</p>
      <div style={{display:'flex', gap:14, marginTop:36}}>
        <Button variant="ink">Learn More About Us</Button>
        <Button variant="outline" icon={false}>See what we do</Button>
      </div>
    </div>
  </section>
);

window.Intro = Intro;
