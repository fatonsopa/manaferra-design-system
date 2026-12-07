// Manaferra — shared UI primitives
// Button with the signature right-side icon tile, eyebrow, chip, arrow icon.

const ArrowUpRight = ({size = 22, stroke = 'currentColor', width = 2.5}) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none"
       stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7"/><path d="M8 7h9v9"/>
  </svg>
);

const Eyebrow = ({children, tone = 'ink'}) => {
  const color = tone === 'butter' ? 'var(--mf-butter)'
              : tone === 'on-dark' ? 'rgb(var(--mf-white-rgb) / 0.9)'
              : 'var(--mf-ink)';
  return (
    <div style={{
      fontFamily:'var(--font-sans)', fontSize:14, letterSpacing:'0.35em',
      textTransform:'uppercase', color, fontWeight:400,
    }}>{children}</div>
  );
};

const Step = ({n}) => (
  <span style={{
    fontFamily:'var(--font-sans)', fontSize:13, letterSpacing:'0.2em',
    color:'var(--mf-butter)', fontWeight:400,
  }}>{String(n).padStart(2,'0')}</span>
);

// Button — the same thin class-picker as components/Button.jsx. Every ground, border,
// tile fill and glyph stroke lives in components.css under .btn (linked by index.html),
// so this file states no colour of its own and cannot drift from the kit.
const BTN_VARIANT = {primary:'', ink:'ink', outline:'out', ghost:'ghost', warning:'warning', danger:'danger'};
const BTN_SIZE = {lg:'', sm:'sm', xs:'xs', xxs:'xxs'};
const Button = ({variant='primary', children, icon=true, onClick, size='lg', surf=false, type='button', className='', ...rest}) => {
  const iconOnly = icon === 'only';
  const cls = ['btn', BTN_VARIANT[variant] ?? '', BTN_SIZE[size] ?? '', surf ? 'surf' : '', iconOnly ? 'io' : icon ? '' : 'plain', className].filter(Boolean).join(' ');
  return (
    <button type={type} className={cls} onClick={onClick} {...rest}>
      {!iconOnly && <span>{children}</span>}
      {icon && <span className="tile"><ArrowUpRight/></span>}
    </button>
  );
};

const Chip = ({children, tone = 'mint'}) => {
  const bg = tone === 'mint' ? 'var(--mf-mint-200)'
           : tone === 'dark' ? 'var(--mf-mint-800)'
           : tone === 'outline' ? 'transparent'
           : 'var(--mf-cream)';
  const color = tone === 'dark' ? 'var(--mf-cream)' : 'var(--mf-ink)';
  const border = tone === 'outline' ? '1px solid rgb(var(--mf-white-rgb) / 0.3)' : 'none';
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:8,
      background:bg, color, border, padding:'6px 14px',
      borderRadius:999, fontSize:13, fontFamily:'var(--font-sans)',
      fontWeight:500, letterSpacing:'-0.01em',
    }}>{children}</span>
  );
};

// Dot divider used between inline metadata
const Dot = () => (
  <span style={{display:'inline-block', width:3, height:3, borderRadius:999,
    background:'currentColor', opacity:0.4, margin:'0 10px', verticalAlign:'middle'}}/>
);


// Wordmark — official Manaferra logotype (no TM), colour via `color`
const Wordmark = ({height = 26, color = 'var(--mf-ink)'}) => (
  <svg viewBox="0 0 933 142" height={height} width={height * (933/142)} fill={color}
       xmlns="http://www.w3.org/2000/svg" style={{display:'block'}} role="img" aria-label="Manaferra">
    <path d="M0 0.06V19.88H19.82V140.32H39.68V28.3L75.89 140.33H101L137.21 28.3V140.33H157.04V0H126.09L88.44 117.61L50.81 0L0 0.06Z"/>
    <path d="M703.232 62.96V140.33H723.422V63.17C723.422 53.59 726.852 50.06 736.112 50.06H761.702V31.74H736.292C714.992 31.74 703.232 42.84 703.232 62.99V62.96Z"/>
    <path d="M765.57 62.96V140.33H785.76V63.17C785.76 53.59 789.19 50.06 798.45 50.06H824.04V31.74H798.63C777.33 31.74 765.57 42.84 765.57 62.99V62.96Z"/>
    <path d="M580.121 0V18.03H560.931C551.751 18.03 548.351 21.51 548.351 30.94V36.98H571.611V55.47H548.351V138.67H528.331V30.76C528.341 10.92 540.001 0 561.111 0H580.121Z"/>
    <path d="M257.336 139.49V121.76C250.476 133.53 235.446 140.32 221.066 140.32C192.756 140.32 168.656 118.59 168.656 85.0801C168.656 51.5701 192.766 30.0601 221.066 30.0601C235.446 30.0601 250.256 36.1701 257.336 48.1701V31.7301H277.236V139.48H257.336V139.49ZM257.106 84.8601C257.106 62.2201 239.636 50.2201 222.826 50.2201C204.246 50.2201 189.206 64.0301 189.206 84.8601C189.206 105.69 204.246 120.18 222.826 120.18C241.406 120.18 257.106 107.28 257.106 84.8601Z"/>
    <path d="M912.731 139.49V121.76C905.881 133.53 890.841 140.32 876.461 140.32C848.151 140.32 824.041 118.59 824.041 85.0801C824.041 51.5701 848.151 30.0601 876.461 30.0601C890.841 30.0601 905.651 36.1701 912.731 48.1701V31.7301H932.641V139.48H912.731V139.49ZM912.501 84.8601C912.501 62.2201 895.031 50.2201 878.221 50.2201C859.641 50.2201 844.601 64.0301 844.601 84.8601C844.601 105.69 859.641 120.18 878.221 120.18C896.801 120.18 912.501 107.28 912.501 84.8601Z"/>
    <path d="M492.259 139.49V121.76C485.399 133.53 470.369 140.32 455.989 140.32C427.679 140.32 403.579 118.59 403.579 85.0801C403.579 51.5701 427.689 30.0601 455.989 30.0601C470.369 30.0601 485.179 36.1701 492.259 48.1701V31.7301H512.159V139.48H492.259V139.49ZM492.039 84.8601C492.039 62.2201 474.569 50.2201 457.759 50.2201C439.179 50.2201 424.139 64.0301 424.139 84.8601C424.139 105.69 439.179 120.18 457.759 120.18C476.339 120.18 492.039 107.28 492.039 84.8601Z"/>
    <path d="M687.041 86.54C687.041 53.03 664.571 31.74 634.381 31.74C604.191 31.74 580.121 53.02 580.121 86.54C580.121 120.06 604.181 142 634.381 142C654.191 142 672.521 133.43 682.011 116.16C683.901 113.05 685.571 109.31 686.221 106.92H665.341C659.211 117.56 647.781 123.44 635.071 123.44C616.911 123.44 603.291 112.56 600.791 94.69H686.831C687.061 92.2 687.061 89.03 687.061 86.54H687.041ZM600.791 78.6C603.281 60.71 616.911 50.3 634.391 50.3C651.871 50.3 664.131 60.71 666.631 78.6H600.791Z"/>
    <path d="M391.963 75.67V139.25H371.713V79.06C371.713 74.06 371.083 69.61 369.823 65.72C368.543 61.84 366.633 58.53 364.053 55.8C358.893 50.22 351.863 47.48 343.123 47.48C338.743 47.48 334.793 48.17 331.263 49.55C327.743 50.93 324.643 53.01 322.003 55.79C316.833 61.24 314.323 69.06 314.323 79.06V139.25H293.873V31.8H314.323V46.35L316.313 43.94C319.913 39.57 324.473 36.16 330.023 33.7C335.723 31.24 341.743 30.01 348.093 30.01C356.563 30.01 364.083 31.77 370.663 35.26C377.363 38.74 382.573 43.89 386.323 50.73C390.063 57.56 391.953 65.86 391.953 75.67H391.963Z"/>
  </svg>
);

Object.assign(window, {ArrowUpRight, Wordmark, Eyebrow, Step, Button, Chip, Dot});
