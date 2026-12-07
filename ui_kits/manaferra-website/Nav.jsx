// Top navigation — mint pill header

const Nav = ({onNav}) => {
  const items = ['Services', 'Intelligence', 'Insights', 'About', 'Careers'];
  return (
    <div style={{padding:'18px 22px 0'}}>
      <div style={{
        display:'flex', alignItems:'center', gap:32,
        background:'var(--mf-mint)', borderRadius:30,
        padding:'12px 14px 12px 26px', color:'var(--mf-ink)',
      }}>
        <Wordmark height={22} color="var(--mf-ink)"/>
        <nav style={{display:'flex', gap:28, flex:1}}>
          {items.map(x => (
            <a key={x} onClick={() => onNav && onNav(x)}
              style={{fontSize:15, color:'var(--mf-ink)', textDecoration:'none',
                fontWeight:500, letterSpacing:'-0.02em', cursor:'pointer'}}>{x}</a>
          ))}
        </nav>
        <Button variant="ink" size="sm">Work With Us</Button>
      </div>
    </div>
  );
};

window.Nav = Nav;
