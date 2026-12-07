// Footer — ink background, large wordmark + link columns

const Footer = () => {
  const cols = [
    {title:'Services', items:['AI Visibility Index','GEO','Paid Search','Social','Reddit Presence']},
    {title:'Segments', items:['Online Programs','MBA & Graduate','International','Undergraduate']},
    {title:'Company',  items:['About','Careers','Insights','Contact']},
  ];
  return (
    <footer style={{padding:'22px 22px 22px'}}>
      <div style={{
        background:'var(--mf-ink)', borderRadius:44, padding:'72px 60px 40px',
        color:'#fff',
      }}>
        <div style={{display:'grid', gridTemplateColumns:'1.6fr repeat(3, 1fr)', gap:40, marginBottom:60}}>
          <div>
            <Wordmark height={48} color="var(--mf-mint)"/>
            <div style={{
              marginTop:24, fontSize:17, color:'rgb(var(--mf-white-rgb) / 0.8)', maxWidth:360,
              lineHeight:1.5, letterSpacing:'-0.02em',
            }}>Ecosystem → Signals → Clarity. An information discovery agency for higher education.</div>
            <div style={{marginTop:28}}>
              <Button variant="primary">Work With Us</Button>
            </div>
          </div>
          {cols.map(c => (
            <div key={c.title}>
              <div style={{fontSize:13, letterSpacing:'0.2em', textTransform:'uppercase', color:'var(--mf-butter)', marginBottom:18}}>{c.title}</div>
              <ul style={{listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:12}}>
                {c.items.map(it => (
                  <li key={it}>
                    <a style={{color:'rgb(var(--mf-white-rgb) / 0.82)', textDecoration:'none', fontSize:15, cursor:'pointer', letterSpacing:'-0.01em'}}>{it}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{
          display:'flex', justifyContent:'space-between', alignItems:'center',
          borderTop:'1px solid rgb(var(--mf-white-rgb) / 0.18)', paddingTop:24,
          color:'rgb(var(--mf-white-rgb) / 0.55)', fontSize:13, letterSpacing:'-0.01em',
        }}>
          <div>© 2026 Manaferra sh.p.k. · Prishtina, Kosova</div>
          <div style={{display:'flex', gap:24}}>
            <a style={{color:'inherit', textDecoration:'none'}}>Privacy</a>
            <a style={{color:'inherit', textDecoration:'none'}}>Terms</a>
            <a style={{color:'inherit', textDecoration:'none'}}>LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

window.Footer = Footer;
