// Numbered three-step method on a dark panel

const steps = [
  { t:'Diagnose the ecosystem',
    b:'We map where your prospects go — Google, AI engines, Reddit, TikTok, peer forums — and measure where you currently appear.' },
  { t:'Prioritize the source gaps',
    b:'We pinpoint the authoritative sources that AI synthesizes from, and prioritize the ones that move the most share of voice.' },
  { t:'Build a GEO strategy',
    b:'We write, publish, and distribute — then measure monthly, adjust quarterly, and compound your visibility.' },
];

const MethodRow = ({n, t, b, open, onOpen}) => (
  <div onClick={onOpen} style={{
    display:'grid', gridTemplateColumns:'60px 1fr auto',
    alignItems:'start', padding:'26px 0',
    borderTop:'1px solid rgb(var(--mf-white-rgb) / 0.18)', cursor:'pointer',
    color:'#fff',
  }}>
    <div><Step n={n}/></div>
    <div>
      <div style={{
        fontFamily:'var(--font-display)', fontSize:32, letterSpacing:'-0.01em',
        lineHeight:1.15,
      }}>{t}</div>
      {open && (
        <div style={{
          marginTop:14, fontFamily:'var(--font-sans)', fontSize:17,
          lineHeight:1.55, color:'rgb(var(--mf-white-rgb) / 0.78)',
          letterSpacing:'-0.02em', maxWidth:720,
        }}>{b}</div>
      )}
    </div>
    <div style={{transform: open ? 'rotate(90deg)' : 'none', transition:'transform 200ms'}}>
      <ArrowUpRight size={26} stroke="#fff" width={2}/>
    </div>
  </div>
);

const Method = () => {
  const [open, setOpen] = React.useState(0);
  return (
    <section style={{padding:'22px 22px 0'}}>
      <div style={{
        background:'var(--mf-ink-3)', borderRadius:44, padding:'72px 60px',
      }}>
        <div style={{display:'grid', gridTemplateColumns:'1fr 2fr', gap:60, marginBottom:20}}>
          <div>
            <Eyebrow tone="butter">THE METHOD</Eyebrow>
            <div style={{
              fontFamily:'var(--font-display)', fontSize:48, color:'var(--mf-teal)',
              marginTop:16, lineHeight:1.1, letterSpacing:'-0.02em',
            }}>How we work.</div>
          </div>
          <div style={{color:'rgb(var(--mf-white-rgb) / 0.78)', fontSize:18, lineHeight:1.55, letterSpacing:'-0.02em', paddingTop:30}}>
            We don't run traditional SEO playbooks on a new medium. The method is built
            for how AI engines actually build answers.
          </div>
        </div>
        <div style={{borderBottom:'1px solid rgb(var(--mf-white-rgb) / 0.18)'}}>
          {steps.map((s, i) => (
            <MethodRow key={i} n={i+1} t={s.t} b={s.b}
              open={open === i} onOpen={() => setOpen(open===i ? -1 : i)}/>
          ))}
        </div>
      </div>
    </section>
  );
};

window.Method = Method;
