// Who we are — dark band with portrait on right

const Who = () => (
  <section style={{padding:'22px 22px 0'}}>
    <div style={{
      background:'var(--mf-ink)', borderRadius:44, padding:'72px 60px',
      display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:60, alignItems:'center',
      color:'#fff',
    }}>
      <div>
        <Eyebrow tone="butter">WHO WE ARE</Eyebrow>
        <h2 style={{
          fontFamily:'var(--font-display)', fontSize:56, lineHeight:1.1,
          letterSpacing:'-0.02em', marginTop:20, marginBottom:24, color:'var(--mf-teal)',
        }}>An information discovery agency built for higher education.</h2>
        <p style={{
          fontFamily:'var(--font-sans)', fontSize:19, lineHeight:1.55,
          color:'rgb(var(--mf-white-rgb) / 0.82)', maxWidth:560, letterSpacing:'-0.02em',
        }}>We're based in Prishtina, Kosova — working with institutions across the US,
          UK, and EU. Ecosystem, signals, clarity — that's the work.</p>
        <div style={{marginTop:32}}>
          <Button variant="primary">Learn More About Us</Button>
        </div>
      </div>
      <div style={{
        borderRadius:30, overflow:'hidden', aspectRatio:'1 / 1.1',
        background:'url('+((window.__resources&&window.__resources.whoImg)||'../../assets/challenge-portrait.png')+') center/cover',
      }}/>
    </div>
  </section>
);

window.Who = Who;
