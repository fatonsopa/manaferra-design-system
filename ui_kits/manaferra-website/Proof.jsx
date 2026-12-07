// Proof band — three oversized stats with butter underline

const stats = [
  { num:'+312%', cap:'AI share of voice across 14 comparison prompts' },
  { num:'-38%',  cap:'Cost per enrolled inquiry, year over year' },
  { num:'2.4x',  cap:'Qualified application growth for online MBA partners' },
];

const Proof = () => (
  <section style={{padding:'80px 60px 60px'}}>
    <div style={{maxWidth:820, marginBottom:54}}>
      <Eyebrow>PROOF</Eyebrow>
      <h2 style={{
        fontFamily:'var(--font-display)', fontSize:48, lineHeight:1.1,
        letterSpacing:'-0.02em', marginTop:16, marginBottom:0,
        color:'var(--mf-ink)',
      }}>Built on intelligence no other higher-ed agency has.</h2>
    </div>
    <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:60}}>
      {stats.map(s => (
        <div key={s.num} style={{borderTop:'1px solid rgb(var(--mf-ink-rgb) / 0.17)', paddingTop:24}}>
          <div style={{
            fontFamily:'var(--font-display)', fontSize:92, color:'var(--mf-teal)',
            letterSpacing:'-0.035em', lineHeight:1, marginBottom:14,
          }}>{s.num}</div>
          <div style={{height:3, width:56, background:'var(--mf-butter)', marginBottom:20}}/>
          <div style={{
            fontFamily:'var(--font-sans)', fontSize:18, lineHeight:1.4,
            color:'var(--mf-ink)', letterSpacing:'-0.02em', maxWidth:240,
          }}>{s.cap}</div>
        </div>
      ))}
    </div>
  </section>
);

window.Proof = Proof;
