// Hero section with AI Visibility Index URL input

const Hero = () => {
  const [url, setUrl] = React.useState('');
  const [checking, setChecking] = React.useState(false);
  const [checked, setChecked] = React.useState(false);

  const submit = () => {
    if (!url.trim()) return;
    setChecking(true);
    setTimeout(() => { setChecking(false); setChecked(true); }, 900);
  };

  return (
    <section style={{padding:'22px 22px 0'}}>
      <div style={{
        position:'relative', borderRadius:44, overflow:'hidden',
        background:'var(--mf-ink)', color:'#fff',
        padding:'72px 72px 60px', minHeight:620,
      }}>
        {/* image side */}
        <div style={{
          position:'absolute', right:0, top:0, bottom:0, width:'48%',
          background:'linear-gradient(rgb(var(--mf-ink-rgb) / 0.30), rgb(var(--mf-ink-rgb) / 0.30)), url('+((window.__resources&&window.__resources.heroImg)||'../../assets/students-discovery.png')+') center/cover',
        }}/>
        <div style={{position:'relative', maxWidth:700}}>
          <Eyebrow tone="butter">AI VISIBILITY INDEX</Eyebrow>
          <h1 className="mf-h1" style={{
            color:'var(--mf-teal)', marginTop:20, marginBottom:22,
            fontSize:72, lineHeight:1.04, letterSpacing:'-0.025em',
          }}>Students are finding colleges in places you're not showing up.</h1>
          <p className="mf-body" style={{
            color:'rgb(var(--mf-white-rgb) / 0.82)', fontSize:20, maxWidth:560,
            lineHeight:1.45,
          }}>Check your institution's share of voice across ChatGPT,
            Gemini, Perplexity and Google AI Overviews — in seconds.</p>

          {/* URL field */}
          <div style={{
            display:'flex', alignItems:'center', background:'#fff',
            borderRadius:16, border:'3px solid rgb(var(--mf-white-rgb) / 0.22)',
            height:72, padding:6, marginTop:34, maxWidth:620,
          }}>
            <input value={url} onChange={e=>setUrl(e.target.value)}
              onKeyDown={e=>e.key==='Enter' && submit()}
              placeholder="youruniversity.edu"
              style={{flex:1, border:0, outline:0, background:'transparent',
                fontFamily:'var(--font-sans)', fontSize:20, padding:'0 18px',
                color:'var(--mf-ink)', letterSpacing:'-0.02em'}}/>
            <button onClick={submit} style={{
              height:58, borderRadius:12, background:'var(--mf-ink)', color:'var(--mf-teal)',
              padding:'0 22px', display:'inline-flex', alignItems:'center', gap:10,
              fontFamily:'var(--font-sans)', fontWeight:500, fontSize:16, border:0,
              cursor:'pointer', letterSpacing:'-0.02em',
            }}>
              {checking ? 'Scanning…' : checked ? 'Scanned' : 'Show my visibility'}
              <ArrowUpRight size={20} stroke="var(--mf-mint)" width={2.5}/>
            </button>
          </div>

          <div style={{
            marginTop:16, fontSize:13, color:'rgb(var(--mf-white-rgb) / 0.6)',
            letterSpacing:'-0.01em',
          }}>
            Free <Dot/> No email required <Dot/> Results in seconds
          </div>

          {checked && (
            <div style={{
              marginTop:30, padding:'22px 26px', background:'var(--mf-ink-5)',
              borderRadius:16, maxWidth:620,
              border:'1px solid rgb(var(--mf-white-rgb) / 0.12)',
            }}>
              <div style={{fontSize:12, letterSpacing:'0.2em', color:'var(--mf-butter)'}}>PRELIMINARY</div>
              <div style={{fontFamily:'var(--font-display)', fontSize:42, color:'var(--mf-teal)', marginTop:8, lineHeight:1}}>18%</div>
              <div style={{color:'rgb(var(--mf-white-rgb) / 0.75)', fontSize:14, marginTop:8}}>
                share of voice across 12 comparison prompts — below 3 of your 5 peer institutions.
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

window.Hero = Hero;
