// Three-up service tiles on a dark background

const serviceList = [
  {
    title: 'Online Programs',
    body: 'National competition, AI-driven discovery, and high-intent comparison behavior.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/>
      </svg>
    ),
  },
  {
    title: 'MBA & Graduate',
    body: 'High-stakes decisions, long research cycles, and dense peer comparison.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="6" width="18" height="14" rx="2"/>
        <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>
        <path d="M3 12h18"/>
      </svg>
    ),
  },
  {
    title: 'International Recruitment',
    body: 'Multilingual discovery, Reddit communities, and regional AI surfaces.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>
      </svg>
    ),
  },
];

const ServiceTile = ({title, body, icon, tone}) => (
  <div style={{
    background: tone, borderRadius:30, padding:32, color:'#fff',
    display:'flex', flexDirection:'column', gap:14, minHeight:380,
    position:'relative', overflow:'hidden',
  }}>
    <div style={{
      position:'absolute', top:0, left:0, width:86, height:82,
      background:'var(--mf-mint)', borderRadius:'0 0 30px 0',
      display:'grid', placeItems:'center',
    }}>
      <span style={{width:38, height:38, color:'var(--mf-ink)'}}>{icon}</span>
    </div>
    <div style={{height:100}}/>
    <div style={{
      fontFamily:'var(--font-display)', fontSize:34, lineHeight:1.12,
      letterSpacing:'-0.01em',
    }}>{title}</div>
    <div style={{
      fontFamily:'var(--font-sans)', fontSize:17, lineHeight:1.45,
      color:'rgb(var(--mf-white-rgb) / 0.78)', letterSpacing:'-0.02em',
    }}>{body}</div>
    <div style={{marginTop:'auto', paddingTop:20}}>
      <a style={{
        display:'inline-flex', alignItems:'center', gap:10,
        color:'var(--mf-mint)', fontSize:15, fontWeight:500,
        textDecoration:'none', cursor:'pointer',
      }}>Explore this service <ArrowUpRight size={18} stroke="var(--mf-mint)"/></a>
    </div>
  </div>
);

const Services = () => {
  const tones = ['var(--mf-ink-3)', 'var(--mf-ink-4)', 'var(--mf-ink-5)'];
  return (
    <section style={{padding:'22px 22px 0'}}>
      <div style={{
        background:'var(--mf-ink)', borderRadius:44, padding:'72px 60px 72px',
        color:'#fff',
      }}>
        <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:54, gap:40, flexWrap:'wrap'}}>
          <div style={{maxWidth:600}}>
            <Eyebrow tone="butter">WHAT WE DO</Eyebrow>
            <h2 style={{
              fontFamily:'var(--font-display)', fontSize:52, lineHeight:1.08,
              letterSpacing:'-0.02em', marginTop:18, color:'var(--mf-teal)',
            }}>Every channel where students decide. One agency.</h2>
          </div>
          <p style={{
            fontFamily:'var(--font-sans)', fontSize:18, lineHeight:1.5,
            color:'rgb(var(--mf-white-rgb) / 0.75)', maxWidth:380, letterSpacing:'-0.02em',
          }}>We help institutions be found, trusted, and chosen — across search, AI,
            social, and community platforms.</p>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:22}}>
          {serviceList.map((s, i) => <ServiceTile key={s.title} {...s} tone={tones[i]}/>)}
        </div>
      </div>
    </section>
  );
};

window.Services = Services;
