/* @ds-bundle: {"format":4,"namespace":"ManaferraDesignSystem_e1a89f","components":[{"name":"ArrowUpRight","sourcePath":"components/ArrowUpRight.jsx"},{"name":"Button","sourcePath":"components/Button.jsx"},{"name":"Chip","sourcePath":"components/Chip.jsx"},{"name":"Eyebrow","sourcePath":"components/Eyebrow.jsx"}],"sourceHashes":{"components/ArrowUpRight.jsx":"ff92e83edaea","components/Button.jsx":"d3e83c5e0bb3","components/Chip.jsx":"3b49dc77e1c2","components/Eyebrow.jsx":"c68535677282","preview/dataviz/viz-ads.js":"f26b85fcd081","preview/dataviz/viz-ai.js":"600e6c2438a2","preview/dataviz/viz-basics.js":"cd3303b45bb9","preview/dataviz/viz-core.js":"725f06f93697","preview/dataviz/viz-enroll.js":"de026c660362","preview/dataviz/viz-exec.js":"27f9c45da134","preview/dataviz/viz-journey.js":"70400e5326f1","preview/dataviz/viz-leads.js":"16508bf35523","preview/dataviz/viz-reputation.js":"e9b37831dfb6","preview/dataviz/viz-search.js":"767177db825d","preview/dataviz/viz-sentiment.js":"d05012326c2f","preview/dataviz/viz-tables.js":"31c9d697ca68","preview/dataviz/viz-track.js":"c683a00b4a44","ui_kits/manaferra-website/Footer.jsx":"80d30756c840","ui_kits/manaferra-website/Hero.jsx":"12d832d04240","ui_kits/manaferra-website/Intro.jsx":"acaf1d54e8e3","ui_kits/manaferra-website/Method.jsx":"d405b99726da","ui_kits/manaferra-website/Nav.jsx":"b86b174c7d55","ui_kits/manaferra-website/Primitives.jsx":"5e1c72a7310f","ui_kits/manaferra-website/Proof.jsx":"b58b9bfdfe10","ui_kits/manaferra-website/Services.jsx":"d1b2b8ce8c68","ui_kits/manaferra-website/Who.jsx":"2728e2b6d863"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ManaferraDesignSystem_e1a89f = window.ManaferraDesignSystem_e1a89f || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/ArrowUpRight.jsx
try { (() => {
function ArrowUpRight({
  size = 22,
  stroke = 'currentColor',
  width = 2.5
}) {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "none",
    stroke: stroke,
    strokeWidth: width,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 17L17 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 7h9v9"
  }));
}
Object.assign(__ds_scope, { ArrowUpRight });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/ArrowUpRight.jsx", error: String((e && e.message) || e) }); }

// components/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* One source of truth: every visual value lives in components.css under .btn.
   This component only picks the classes, so the CSS and the React export can no
   longer drift apart. */
const VARIANT_CLASS = {
  primary: '',
  ink: 'ink',
  outline: 'out',
  ghost: 'ghost',
  warning: 'warning',
  danger: 'danger'
};
const SIZE_CLASS = {
  lg: '',
  sm: 'sm',
  xs: 'xs',
  xxs: 'xxs'
};

/** Manaferra button — signature right-side icon tile, 7px radius, no shadow. */
function Button({
  variant = 'primary',
  size = 'lg',
  icon = true,
  surf = false,
  type = 'button',
  children,
  onClick,
  className = '',
  ...rest
}) {
  const iconOnly = icon === 'only';
  const cls = ['btn', VARIANT_CLASS[variant] ?? '', SIZE_CLASS[size] ?? '', surf ? 'surf' : '', iconOnly ? 'io' : icon ? '' : 'plain', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    className: cls,
    onClick: onClick
  }, rest), !iconOnly && /*#__PURE__*/React.createElement("span", null, children), icon && /*#__PURE__*/React.createElement("span", {
    className: "tile"
  }, /*#__PURE__*/React.createElement(__ds_scope.ArrowUpRight, null)));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Button.jsx", error: String((e && e.message) || e) }); }

// components/Chip.jsx
try { (() => {
const TONES = {
  mint: {
    bg: 'var(--mf-mint-200)',
    color: 'var(--mf-ink)',
    border: 'none'
  },
  light: {
    bg: 'var(--mf-mint-50)',
    color: 'var(--mf-ink)',
    border: 'none'
  },
  dark: {
    bg: 'var(--mf-mint-800)',
    color: 'var(--mf-cream)',
    border: 'none'
  },
  outline: {
    bg: 'transparent',
    color: 'var(--mf-ink)',
    border: '1px solid rgb(var(--mf-ink-rgb) / 0.25)'
  }
};

/** Small pill label for metadata, tags and filters. */
function Chip({
  tone = 'mint',
  children
}) {
  const t = TONES[tone] || TONES.mint;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: t.bg,
      color: t.color,
      border: t.border,
      padding: '6px 14px',
      borderRadius: 999,
      fontSize: 13,
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      letterSpacing: '-0.01em'
    }
  }, children);
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Chip.jsx", error: String((e && e.message) || e) }); }

// components/Eyebrow.jsx
try { (() => {
/** Wide-tracked uppercase label that sits above a heading. */
function Eyebrow({
  tone = 'ink',
  children
}) {
  const color = tone === 'butter' ? 'var(--mf-acid)' : tone === 'on-dark' ? 'rgb(var(--mf-cream-rgb) / 0.9)' : 'var(--mf-ink)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      letterSpacing: '0.35em',
      textTransform: 'uppercase',
      color,
      fontWeight: 400
    }
  }, children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// preview/dataviz/viz-ads.js
try { (() => {
/* 19–25 · Paid search (Google Ads) */
(function () {
  const {
    def,
    S,
    rect,
    circ,
    line,
    txt,
    poly,
    path,
    sc,
    grid,
    band,
    d
  } = VZ;
  const W = 380,
    H = 232,
    X0 = 46,
    X1 = 370,
    Y0 = 20,
    Y1 = 186,
    LY = 204;
  def('ads-bubble', () => {
    const pts = [['Online MBA', 14.2, 62, 18400], ['BSN', 9.8, 104, 12600], ['RN to BSN', 7.4, 88, 8200], ['MSW', 11.6, 41, 6400], ['MS Data Sci.', 16.8, 28, 5900], ['MEd', 6.2, 54, 3800], ['MPH', 8.9, 33, 2900]];
    const x = sc(4, 18, X0, X1 - 14),
      y = sc(0, 120, Y1, Y0),
      r = v => 6 + Math.sqrt(v) / 14;
    let o = grid(X0, X1 - 14, [0, 40, 80, 120].map(y));
    o += [0, 40, 80, 120].map(v => txt(X0 - 8, y(v) + 3.5, v, 'lb', 'end')).join('');
    o += [4, 8, 12, 16].map(v => txt(x(v), LY, '$' + v)).join('');
    pts.forEach(p => {
      o += circ(x(p[1]), y(p[2]), r(p[3]), p[2] / p[1] > 8 ? 'fm' : 'f1', p[0] + ' \u00b7 $' + p[1].toFixed(2) + ' CPC \u00b7 ' + p[2] + ' conversions \u00b7 $' + p[3].toLocaleString() + ' spend');
      o += txt(x(p[1]), y(p[2]) - r(p[3]) - 6, p[0], 'lb');
    });
    o += txt((X0 + X1) / 2, LY + 14, 'Average CPC \u2192   (bubble = spend)', 'lb');
    return S(o, W, H + 10);
  });
  def('ads-grouped', () => {
    const cats = ['Online MBA', 'Nursing', 'Education', 'Psychology', 'Data sci.'];
    const a = [128, 96, 54, 41, 28],
      b = [164, 142, 48, 62, 61];
    const bd = band(X0, X1 - 8, cats.length, 0.34),
      y = sc(0, 180, Y1, Y0);
    let o = grid(X0, X1 - 8, [0, 60, 120, 180].map(y)) + [0, 60, 120, 180].map(v => txt(X0 - 8, y(v) + 3.5, v, 'lb', 'end')).join('');
    cats.forEach((c, i) => {
      const w = bd.bw / 2 - 2;
      o += rect(bd.at(i), y(a[i]), w, Y1 - y(a[i]), 'f5', c + ' \u00b7 Fall 2025 \u00b7 ' + a[i] + ' applications', 3);
      o += rect(bd.at(i) + w + 4, y(b[i]), w, Y1 - y(b[i]), 'f1', c + ' \u00b7 Fall 2026 \u00b7 ' + b[i] + ' applications (' + (b[i] > a[i] ? '+' : '') + Math.round((b[i] / a[i] - 1) * 100) + '%)', 3);
      o += txt(bd.mid(i), LY, c);
    });
    return S(o, W, H) + leg([['sw-c5', 'Fall 2025'], ['sw-c1', 'Fall 2026']]);
  });
  def('ads-step', () => {
    const wk = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'];
    const v = [4200, 4200, 5600, 5600, 5600, 7400, 7400, 6200];
    const x = sc(0, 8, X0, X1 - 6),
      y = sc(0, 8000, Y1, Y0);
    let o = grid(X0, X1 - 6, [0, 2000, 4000, 6000, 8000].map(y));
    o += [0, 2000, 4000, 6000, 8000].map(t => txt(X0 - 8, y(t) + 3.5, '$' + t / 1000 + 'k', 'lb', 'end')).join('');
    const pts = [];
    v.forEach((val, i) => {
      pts.push([x(i), y(val)], [x(i + 1), y(val)]);
    });
    o += poly(pts, 'km step');
    v.forEach((val, i) => {
      o += rect(x(i), Y0, x(i + 1) - x(i), Y1 - Y0, 'hitr', wk[i] + ' \u00b7 $' + val.toLocaleString() + ' weekly budget' + (i && val !== v[i - 1] ? ' \u00b7 changed from $' + v[i - 1].toLocaleString() : ''));
      o += txt((x(i) + x(i + 1)) / 2, LY, wk[i]);
    });
    return S(o, W, H);
  });
  def('ads-box', () => {
    const rows = [['Brand', 18, 24, 31, 38, 52], ['Online MBA', 42, 58, 74, 96, 148], ['Nursing', 36, 48, 61, 78, 112], ['Education', 52, 68, 88, 124, 196], ['Competitor', 88, 124, 168, 224, 342]];
    const x = sc(0, 360, X0 + 86, X1 - 12),
      b = band(Y0, Y1 + 10, rows.length, 0.46);
    let o = [0, 120, 240, 360].map(v => line(x(v), Y0, x(v), Y1 + 6, 'gl') + txt(x(v), LY, '$' + v)).join('');
    rows.forEach((r, i) => {
      const yy = b.at(i),
        mid = yy + b.bw / 2;
      o += txt(X0 + 80, mid + 4, r[0], 'lb', 'end');
      o += line(x(r[1]), mid, x(r[5]), mid, 'whisk');
      o += line(x(r[1]), yy + 4, x(r[1]), yy + b.bw - 4, 'whisk') + line(x(r[5]), yy + 4, x(r[5]), yy + b.bw - 4, 'whisk');
      o += rect(x(r[2]), yy, x(r[4]) - x(r[2]), b.bw, 'f5', r[0] + ' \u00b7 median $' + r[3] + ' \u00b7 IQR $' + r[2] + '\u2013$' + r[4] + ' \u00b7 range $' + r[1] + '\u2013$' + r[5], 3);
      o += line(x(r[3]), yy, x(r[3]), yy + b.bw, 'med');
    });
    o += txt((X0 + X1) / 2, LY + 14, 'Cost per enquiry', 'lb');
    return S(o, W, H + 10);
  });
  def('ads-tornado', () => {
    const rows = [['Online MBA', 18, 26], ['Nursing', 12, 31], ['Education', 24, 14], ['Psychology', 9, 38], ['Data sci.', 31, 11]];
    const x = sc(0, 45, 0, 140),
      b = band(Y0, Y1 + 6, rows.length, 0.4),
      mid = 190;
    let o = line(mid, Y0, mid, Y1 + 2, 'ax');
    rows.forEach((r, i) => {
      const yy = b.at(i);
      o += rect(mid - 34 - x(r[1]), yy, x(r[1]), b.bw, 'f1', r[0] + ' \u00b7 ' + r[1] + '% impression share lost to rank', 3);
      o += rect(mid + 34, yy, x(r[2]), b.bw, 'f5', r[0] + ' \u00b7 ' + r[2] + '% impression share lost to budget', 3);
      o += txt(mid, yy + b.bw / 2 + 4, r[0], 'lb');
      o += txt(mid - 40 - x(r[1]), yy + b.bw / 2 + 4, r[1] + '%', 'vl', 'end');
      o += txt(mid + 40 + x(r[2]), yy + b.bw / 2 + 4, r[2] + '%', 'vl', 'start');
    });
    o += txt(mid - 90, LY, 'lost to rank', 'lb') + txt(mid + 90, LY, 'lost to budget', 'lb');
    return S(o, W, H);
  });
  def('ads-marimekko', () => {
    const cols = [['Online', 46], ['On-campus', 31], ['Hybrid', 23]];
    const segs = [[52, 28, 20], [34, 44, 22], [41, 33, 26]];
    const names = ['Applied', 'Enquired only', 'No action'];
    const x0 = X0,
      x1 = X1 - 6,
      y0 = Y0,
      y1 = Y1;
    let o = '',
      cx = x0;
    cols.forEach((c, ci) => {
      const cw = (x1 - x0) * c[1] / 100;
      let cy = y0;
      segs[ci].forEach((s, si) => {
        const sh = (y1 - y0) * s / 100;
        o += rect(cx + 1, cy, cw - 2, sh - 1, 'f' + (si * 2 + 1), c[0] + ' \u00b7 ' + names[si] + ' \u00b7 ' + s + '% of ' + c[1] + '% of spend', 2);
        if (sh > 22) o += txt(cx + cw / 2, cy + sh / 2 + 4, s + '%', 'vlw');
        cy += sh;
      });
      o += txt(cx + cw / 2, LY, c[0] + ' ' + c[1] + '%');
      cx += cw;
    });
    return S(o, W, H) + leg(names.map((n, i) => ['sw-c' + (i * 2 + 1), n]));
  });
  def('ads-scurve', () => {
    const days = 90,
      plan = [],
      act = [];
    for (let i = 0; i <= days; i += 5) {
      plan.push([i, 180000 * i / days]);
      const f = i / days;
      act.push([i, 180000 * (f < 0.4 ? f * 0.78 : f < 0.75 ? f * 0.94 : f * 1.06)]);
    }
    const x = sc(0, days, X0, X1 - 6),
      y = sc(0, 200000, Y1, Y0);
    let o = grid(X0, X1 - 6, [0, 50000, 100000, 150000, 200000].map(y));
    o += [0, 50, 100, 150, 200].map(v => txt(X0 - 8, y(v * 1000) + 3.5, '$' + v + 'k', 'lb', 'end')).join('');
    o += poly(plan.map(p => [x(p[0]), y(p[1])]), 'kd');
    o += poly(act.map(p => [x(p[0]), y(p[1])]), 'km');
    act.forEach((p, i) => {
      o += circ(x(p[0]), y(p[1]), 8, 'hit', 'Day ' + p[0] + ' \u00b7 spent $' + Math.round(p[1]).toLocaleString() + ' of $' + Math.round(plan[i][1]).toLocaleString() + ' planned (' + (p[1] >= plan[i][1] ? '+' : '') + Math.round((p[1] - plan[i][1]) / 1000) + 'k)');
    });
    o += [0, 30, 60, 90].map(v => txt(x(v), LY, 'Day ' + v)).join('');
    return S(o, W, H) + leg([['sw-m', 'Actual spend'], ['sw-d', 'Even-pace plan']]);
  });
  function leg(items) {
    return '<div class="vzleg">' + items.map(([c, n]) => `<span><i class="${c}"></i>${n}</span>`).join('') + '</div>';
  }
  def('ads-treemap', () => {
    // [name, spend £k, cost per enquiry £, row, fraction of its row]
    const rowA = [['Nursing \u00b7 generic', 26, 88], ['Online MBA \u00b7 generic', 22, 76], ['Online MBA \u00b7 brand', 14, 38]];
    const rowB = [['Data science', 13, 52], ['Psychology', 11, 64], ['Nursing \u00b7 brand', 9, 41], ['Education', 7, 58], ['Retargeting', 6, 29]];
    const X = 24,
      Y = 24,
      WD = 332,
      HT = 168,
      total = 108;
    const stepOf = c => c <= 35 ? 1 : c <= 50 ? 2 : c <= 60 ? 3 : c <= 70 ? 4 : c <= 80 ? 5 : 6;
    let o = '';
    const drawRow = (items, y, h) => {
      const sum = items.reduce((a, b) => a + b[1], 0);
      let x = X;
      items.forEach(([name, sp, cpe]) => {
        const w = sp / sum * WD,
          st = stepOf(cpe),
          dark = st >= 5;
        o += rect(x, y, w - 3, h - 3, 'q' + st + ' fs', name + ' \u00b7 \u00a3' + sp + 'k spend (' + Math.round(sp / total * 100) + '% of budget) \u00b7 \u00a3' + cpe + ' per enquiry', 3);
        if (w > 74) {
          o += txt(x + 10, y + 20, name, (dark ? 'vlw' : 'vl') + ' xs', 'start');
          o += txt(x + 10, y + 36, '\u00a3' + sp + 'k', dark ? 'vlw' : 'vl', 'start');
        } else if (w > 40) {
          o += txt(x + 8, y + 19, '\u00a3' + sp + 'k', (dark ? 'vlw' : 'vl') + ' xs', 'start');
        }
        x += w;
      });
    };
    drawRow(rowA, Y, HT * 0.58);
    drawRow(rowB, Y + HT * 0.58, HT * 0.42);
    const ly = Y + HT + 20;
    o += txt(X, ly, 'Cheaper', 'lb', 'start');
    for (let i = 1; i <= 6; i++) o += rect(X + 50 + (i - 1) * 15, ly - 8, 13, 10, 'q' + i, '', 2);
    o += txt(X + 146, ly, 'Dearer per enquiry', 'lb', 'start');
    return S(o, W, ly + 14);
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "preview/dataviz/viz-ads.js", error: String((e && e.message) || e) }); }

// preview/dataviz/viz-ai.js
try { (() => {
/* 11–18 · AI visibility (AEO / GEO) */
(function () {
  const {
    def,
    S,
    rect,
    circ,
    line,
    txt,
    poly,
    path,
    sc,
    grid,
    band,
    d,
    arcp,
    pol,
    curve
  } = VZ;
  const W = 380,
    H = 232,
    X0 = 46,
    X1 = 370,
    Y0 = 20,
    Y1 = 186,
    LY = 204;
  def('ai-stream', () => {
    const wk = ['W22', 'W23', 'W24', 'W25', 'W26', 'W27', 'W28', 'W29'];
    const rows = [[31, 32, 34, 36, 39, 41, 44, 46], [28, 27, 26, 26, 24, 23, 22, 21], [18, 19, 19, 18, 17, 16, 16, 15], [12, 11, 11, 11, 11, 11, 10, 10], [11, 11, 10, 9, 9, 9, 8, 8]];
    const names = ['Northfield', 'Northgate', 'Harbor Inst.', 'Lakeside', 'Fairmount'];
    const x = sc(0, 7, X0, X1 - 6),
      y = sc(-50, 50, Y1, Y0);
    let o = '';
    const tops = [],
      bases = [];
    wk.forEach((_, i) => {
      let t = rows.reduce((s, r) => s + r[i], 0);
      bases[i] = -t / 2;
    });
    let base = bases.slice();
    rows.forEach((r, ri) => {
      const top = r.map((v, i) => base[i] + v);
      const up = top.map((v, i) => [x(i), y(v)]);
      const dn = base.map((v, i) => [x(i), y(v)]).reverse();
      o += path(d(up) + ' ' + d(dn).replace('M', 'L') + ' Z', 'st' + (ri + 1));
      r.forEach((v, i) => {
        o += circ(x(i), y(base[i] + v / 2), 9, 'hit', names[ri] + ' · ' + wk[i] + ' · ' + v + '% share of answers');
      });
      base = top;
    });
    o += wk.map((w, i) => txt(x(i), LY, w)).join('');
    return S(o, W, H) + leg(names.map((n, i) => ['k' + (i + 1), n]));
  });
  def('ai-matrix', () => {
    const cols = ['ChatGPT', 'Gemini', 'Claude', 'Perplexity', 'AI Mode'];
    const rows = [['Online MBA', [6, 5, 4, 5, 3]], ['Nursing (BSN)', [5, 4, 4, 3, 3]], ['Psychology', [3, 3, 2, 2, 2]], ['Education', [2, 2, 1, 2, 1]], ['Data science', [4, 3, 3, 4, 2]], ['Public health', [1, 2, 1, 1, 0]]];
    const cw = 46,
      ch = 24,
      x0 = 128,
      y0 = 34;
    let o = cols.map((c, i) => txt(x0 + cw * i + cw / 2, 26, c, 'lb')).join('');
    rows.forEach((r, ri) => {
      o += txt(x0 - 10, y0 + ch * ri + ch / 2 + 4, r[0], 'lb', 'end');
      r[1].forEach((v, ci) => {
        o += rect(x0 + cw * ci + 1, y0 + ch * ri + 1, cw - 3, ch - 3, v ? 'q' + v : 'fnd', r[0] + ' \u00b7 ' + cols[ci] + ' \u00b7 ' + (v ? v * 16 + '% of prompts name us' : 'no answer sampled'), 3);
        o += txt(x0 + cw * ci + cw / 2 - 1, y0 + ch * ri + ch / 2 + 3, v ? v * 16 + '%' : '\u2014', (v >= 5 ? 'vlw' : 'vl') + ' xs');
      });
    });
    return S(o, W, y0 + ch * rows.length + 14) + ramp('0%', '96%');
  });
  def('ai-radar', () => {
    const ax = ['Affordable', 'Flexible', 'Accredited', 'Career outcomes', 'Support', 'Reputation'];
    const a = [78, 84, 92, 61, 70, 55],
      b = [62, 58, 90, 84, 52, 81];
    const cx = 190,
      cy = 112,
      R = 84;
    let o = [0.25, 0.5, 0.75, 1].map(f => path(ax.map((_, i) => pol(cx, cy, R * f, i * 60)).map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') + ' Z', 'gl web')).join('');
    o += ax.map((_, i) => {
      const p = pol(cx, cy, R, i * 60);
      return line(cx, cy, p[0], p[1], 'gl');
    }).join('');
    const poly2 = v => v.map((val, i) => pol(cx, cy, R * val / 100, i * 60));
    o += path(d(poly2(b)) + ' Z', 'shape s2') + path(d(poly2(a)) + ' Z', 'shape s1');
    poly2(a).forEach((p, i) => {
      o += circ(p[0], p[1], 6, 'fm', 'Northfield \u00b7 ' + ax[i] + ' \u00b7 ' + a[i] + '/100 in AI answers');
    });
    poly2(b).forEach((p, i) => {
      o += circ(p[0], p[1], 6, 'f1', 'Northgate State \u00b7 ' + ax[i] + ' \u00b7 ' + b[i] + '/100');
    });
    o += ax.map((t, i) => {
      const p = pol(cx, cy, R + 22, i * 60);
      return txt(p[0], p[1] + 4, t, 'lb');
    }).join('');
    return S(o, W, 236) + leg([['sw-m', 'Northfield'], ['sw-k1', 'Northgate State']]);
  });
  def('ai-waffle', () => {
    const groups = [['Northfield', 46, 'f1'], ['Northgate', 21, 'f4'], ['Harbor Inst.', 15, 'f6'], ['Lakeside', 10, 'f2'], ['Fairmount', 8, 'f5']];
    const s = 26,
      gap = 4,
      x0 = 56,
      y0 = 18;
    let o = '',
      n = 0;
    groups.forEach(g => {
      const start = n;
      for (let i = 0; i < g[1]; i++, n++) {
        const c = Math.floor(n / 10),
          r = n % 10;
        o += rect(x0 + c * (s + gap), y0 + r * (s + gap), s, s, g[2], g[0] + ' \u00b7 ' + g[1] + ' of every 100 answers named first', 3);
      }
    });
    return S(o, W, y0 + 10 * (s + gap) + 6) + leg(groups.map(g => [g[2].replace('f', 'sw-c'), g[0] + ' ' + g[1] + '%']));
  });
  def('ai-arc', () => {
    const nodes = ['usnews.com', 'reddit.com', 'niche.com', 'nursingschools.org', 'northfield.edu', 'gradschools.com'];
    const links = [[0, 1, 184], [0, 2, 142], [1, 4, 96], [2, 4, 88], [0, 4, 212], [3, 4, 74], [1, 5, 46], [2, 5, 38]];
    const x = sc(0, 5, X0 + 8, X1 - 20),
      base = 168;
    let o = line(X0, base, X1 - 6, base, 'ax');
    links.forEach(l => {
      const x1 = x(l[0]),
        x2 = x(l[1]),
        r = Math.abs(x2 - x1) / 2,
        m = (x1 + x2) / 2;
      o += path(`M${x1} ${base}A${r} ${r * 0.82} 0 0 1 ${x2} ${base}`, 'mk arc', nodes[l[0]] + ' + ' + nodes[l[1]] + ' \u00b7 co-cited in ' + l[2] + ' answers');
    });
    nodes.forEach((n, i) => {
      o += circ(x(i), base, 6, i === 4 ? 'fm' : 'f1', n);
      o += `<text class="lb rot" x="${x(i)}" y="${base + 14}" transform="rotate(38 ${x(i)} ${base + 14})" text-anchor="start">${n}</text>`;
    });
    return S(o, W, 236);
  });
  def('ai-network', () => {
    const nodes = [['Northfield', 190, 112, 26, 'fm'], ['Online MBA', 108, 62, 18, 'f1'], ['BSN', 272, 66, 17, 'f1'], ['Accreditation', 86, 160, 15, 'f3'], ['Tuition', 196, 196, 14, 'f3'], ['Reddit thread', 296, 160, 13, 'f5'], ['US News list', 316, 112, 12, 'f5'], ['Alumni outcomes', 130, 116, 11, 'f4']];
    const edges = [[0, 1, 412], [0, 2, 366], [0, 3, 214], [0, 4, 198], [0, 5, 142], [0, 6, 176], [0, 7, 96], [1, 6, 88], [2, 5, 64], [1, 4, 52]];
    let o = edges.map(e => line(nodes[e[0]][1], nodes[e[0]][2], nodes[e[1]][1], nodes[e[1]][2], 'edge')).join('');
    o += edges.map(e => {
      const a = nodes[e[0]],
        b = nodes[e[1]];
      return `<line class="mk ehit" x1="${a[1]}" y1="${a[2]}" x2="${b[1]}" y2="${b[2]}" data-tip="${a[0]} \u2194 ${b[0]} \u00b7 ${e[2]} co-occurrences"/>`;
    }).join('');
    o += nodes.map(n => circ(n[1], n[2], n[3], n[4], n[0] + ' \u00b7 ' + n[3] * 18 + ' mentions')).join('');
    o += nodes.map(n => txt(n[1], n[2] + n[3] + 13, n[0], 'lb')).join('');
    return S(o, W, 236);
  });
  def('ai-beeswarm', () => {
    const pts = [];
    const seed = [12, 18, 24, 31, 33, 38, 41, 44, 46, 48, 51, 53, 55, 56, 58, 59, 61, 62, 64, 65, 66, 68, 69, 70, 71, 72, 74, 75, 76, 78, 79, 81, 82, 84, 86, 88, 91, 94];
    const x = sc(0, 100, X0 + 10, X1 - 10),
      rowY = 104;
    let o = [0, 25, 50, 75, 100].map(v => line(x(v), Y0 + 24, x(v), 164, 'gl') + txt(x(v), 182, v)).join('');
    const used = [];
    seed.forEach((v, i) => {
      const px = x(v);
      const order = [0, 1, -1, 2, -2, 3, -3, 4, -4];
      let lane = order.find(L => !used.some(u => Math.abs(u.x - px) < 11 && u.lane === L));
      if (lane === undefined) lane = 0;
      used.push({
        x: px,
        lane
      });
      o += circ(px, rowY + lane * 12, 5.2, v >= 70 ? 'fm' : v >= 40 ? 'f4' : 'fc', 'Answer #' + (i + 1) + ' \u00b7 sentiment ' + v + '/100 \u00b7 ' + (v >= 70 ? 'favourable' : v >= 40 ? 'neutral' : 'unfavourable'));
    });
    o += txt((X0 + X1) / 2, 198, 'Sentiment score of each sampled answer', 'lb');
    return S(o, W, 214);
  });
  def('ai-quadrant', () => {
    const pts = [['Northfield', 46, 74, 1], ['Northgate', 21, 62, 0], ['Harbor Inst.', 15, 81, 0], ['Lakeside', 10, 48, 0], ['Fairmount', 8, 66, 0], ['Ridgeway', 5, 39, 0]];
    const x = sc(0, 50, X0, X1 - 10),
      y = sc(20, 100, Y1, Y0);
    let o = rect(x(25), Y0, x(50) - x(25), y(60) - Y0, 'zone', '', 0);
    o += line(x(25), Y0, x(25), Y1, 'gl dash') + line(X0, y(60), X1 - 10, y(60), 'gl dash');
    o += txt(x(37), Y0 + 14, 'Leaders', 'lbz') + txt(x(12), Y1 - 8, 'Laggards', 'lbz');
    o += grid(X0, X1 - 10, [20, 40, 60, 80, 100].map(y));
    o += [20, 40, 60, 80, 100].map(v => txt(X0 - 8, y(v) + 3.5, v, 'lb', 'end')).join('');
    o += [0, 10, 20, 30, 40, 50].map(v => txt(x(v), LY, v + '%')).join('');
    pts.forEach(p => {
      o += circ(x(p[1]), y(p[2]), p[3] ? 11 : 8, p[3] ? 'fm' : 'f1', p[0] + ' \u00b7 ' + p[1] + '% share of voice \u00b7 sentiment ' + p[2] + '/100');
      o += txt(x(p[1]), y(p[2]) - (p[3] ? 16 : 13), p[0], 'lb');
    });
    o += txt((X0 + X1) / 2, LY + 14, 'Share of voice \u2192', 'lb');
    return S(o, W, H + 10);
  });
  function leg(items) {
    return '<div class="vzleg">' + items.map(([c, n]) => `<span><i class="${c}"></i>${n}</span>`).join('') + '</div>';
  }
  function ramp(lo, hi) {
    return '<div class="vzleg"><span>' + lo + '</span><span class="rampbar"><i class="q1"></i><i class="q2"></i><i class="q3"></i><i class="q4"></i><i class="q5"></i><i class="q6"></i></span><span>' + hi + '</span><span><i class="fnd"></i>not sampled</span></div>';
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "preview/dataviz/viz-ai.js", error: String((e && e.message) || e) }); }

// preview/dataviz/viz-basics.js
try { (() => {
/* The basics: column, stacked area, combo, donut */
(function () {
  const {
    def,
    S,
    rect,
    circ,
    line,
    txt,
    path,
    area,
    sc,
    grid,
    band,
    d,
    arcp
  } = VZ;
  const W = 380,
    X0 = 46,
    X1 = 370,
    Y0 = 22,
    Y1 = 172,
    LY = 192;
  def('col-basic', () => {
    const mo = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
    const v = [820, 940, 710, 1480, 1320, 1110, 980, 1040, 760, 690, 1260, 1610];
    const y = sc(0, 1800, Y1, Y0),
      b = band(X0, X1 - 6, mo.length, 0.26);
    let o = grid(X0, X1 - 6, [0, 600, 1200, 1800].map(y)) + [0, 600, 1200, 1800].map(t => txt(X0 - 8, y(t) + 3.5, t ? (t / 1000).toFixed(1) + 'k' : '0', 'lb', 'end')).join('');
    v.forEach((n, i) => {
      o += rect(b.at(i), y(n), b.bw, Y1 - y(n), i === v.length - 1 ? 'fm' : 'f4', mo[i] + ' \u00b7 ' + n.toLocaleString() + ' enquiries' + (i ? ' \u00b7 ' + (n > v[i - 1] ? '+' : '') + Math.round((n - v[i - 1]) / v[i - 1] * 100) + '% on the month before' : ''), 2);
      o += txt(b.mid(i), LY - 6, mo[i], 'lb xs');
    });
    o += txt(b.mid(v.length - 1), y(v[v.length - 1]) - 6, '1.6k', 'vl xs');
    return S(o, W, 204);
  });
  def('area-stack', () => {
    const mo = ['O', 'N', 'D', 'J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S'];
    const series = [['Organic search', [3.1, 3.4, 2.9, 4.8, 4.4, 4.1, 3.8, 4.0, 3.2, 3.0, 4.6, 5.4], 'st1'], ['Paid search', [2.2, 2.4, 2.0, 3.1, 2.8, 2.6, 2.4, 2.5, 2.1, 1.9, 2.9, 3.2], 'st3'], ['AI assistants', [0.2, 0.3, 0.3, 0.5, 0.6, 0.7, 0.9, 1.1, 1.2, 1.4, 1.9, 2.4], 'st5']];
    const x = i => X0 + 10 + i * ((X1 - X0 - 22) / (mo.length - 1));
    const y = sc(0, 12, Y1, Y0);
    let o = grid(X0, X1, [0, 4, 8, 12].map(y)) + [0, 4, 8, 12].map(t => txt(X0 - 8, y(t) + 3.5, t + 'k', 'lb', 'end')).join('');
    let base = mo.map(() => 0);
    series.forEach(([name, vals, cls]) => {
      const top = vals.map((v, i) => base[i] + v);
      const up = top.map((v, i) => [x(i), y(v)]);
      const dn = base.map((v, i) => [x(i), y(v)]).reverse();
      o += `<path class="mk ${cls}" d="${d(up)} ${d(dn).replace('M', 'L')} Z"/>`;
      vals.forEach((v, i) => {
        o += circ(x(i), y(base[i] + v / 2), 8, 'hit', name + ' \u00b7 ' + mo[i] + ' \u00b7 ' + v.toFixed(1) + 'k sessions \u00b7 ' + Math.round(v / top[i] * 100) + '% of the month');
      });
      base = top;
    });
    mo.forEach((m, i) => {
      o += txt(x(i), LY - 4, m, 'lb xs');
    });
    const ly = 204;
    o += series.map(([name,, cls], i) => {
      const bx = 46 + i * 108;
      return rect(bx, ly - 9, 10, 10, cls, '', 2) + txt(bx + 15, ly, name, 'lb', 'start');
    }).join('');
    return S(o, W, ly + 12);
  });
  def('combo-dual', () => {
    const mo = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
    const spend = [34, 38, 41, 36, 44, 52],
      cpe = [82, 74, 69, 78, 61, 54];
    const y1 = sc(0, 60, Y1, Y0),
      y2 = sc(0, 100, Y1, Y0),
      b = band(X0 + 4, X1 - 30, mo.length, 0.44);
    let o = grid(X0 + 4, X1 - 30, [0, 20, 40, 60].map(y1)) + [0, 20, 40, 60].map(t => txt(X0 - 6, y1(t) + 3.5, '\u00a3' + t + 'k', 'lb', 'end')).join('') + [0, 50, 100].map(t => txt(X1 - 22, y2(t) + 3.5, '\u00a3' + t, 'lb', 'start')).join('');
    spend.forEach((v, i) => {
      o += rect(b.at(i), y1(v), b.bw, Y1 - y1(v), 'f4', mo[i] + ' \u00b7 spend \u00a3' + v + 'k', 2);
      o += txt(b.mid(i), LY - 4, mo[i], 'lb');
    });
    o += path(d(cpe.map((v, i) => [b.mid(i), y2(v)])), 'km');
    cpe.forEach((v, i) => {
      o += circ(b.mid(i), y2(v), 5.4, 'fm fs', mo[i] + ' \u00b7 cost per enquiry \u00a3' + v + ' \u00b7 spend \u00a3' + spend[i] + 'k');
    });
    o += txt(X0 + 4, Y0 - 6, 'Bars: media spend (left)', 'lb', 'start') + txt(X1 - 22, Y0 - 6, 'Line: cost per enquiry (right)', 'lb', 'end');
    return S(o, W, 204);
  });
  def('pie-donut', () => {
    const parts = [['Programme pages', 42, 'f1'], ['Resource articles', 27, 'f3'], ['Rankings & directories', 19, 'f4'], ['Press & news', 12, 'f5']];
    const cx = 104,
      cy = 104,
      ro = 70,
      ri = 40;
    let a = 0,
      o = '';
    parts.forEach(([name, v, cls]) => {
      const a1 = a + v * 3.6;
      o += path(arcp(cx, cy, ro, ri, a, a1), 'mk ' + cls + ' fs', name + ' \u00b7 ' + v + '% of cited pages');
      a = a1;
    });
    o += txt(cx, cy - 2, '1,248', 'lbb') + txt(cx, cy + 14, 'cited pages', 'lb');
    parts.forEach(([name, v, cls], i) => {
      const ly = 44 + i * 28;
      o += rect(196, ly - 9, 11, 11, cls, '', 2);
      o += txt(214, ly, name, 'lbb', 'start');
      o += txt(370, ly, v + '%', 'vl', 'end');
    });
    return S(o, W, 204);
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "preview/dataviz/viz-basics.js", error: String((e && e.message) || e) }); }

// preview/dataviz/viz-core.js
try { (() => {
/* Manaferra dataviz core — shared geometry, marks and hover plumbing.
   Renderers register with VZ.def(id, fn) and return an SVG string. */
window.VZ = function () {
  const reg = {};
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const tip = s => s ? ` data-tip="${esc(s)}"` : '';
  const n = v => Math.round(v * 10) / 10;
  const S = (inner, w, h, extra = '') => `<svg viewBox="0 0 ${w} ${h}" class="vzs" ${extra}>${inner}</svg>`;
  const rect = (x, y, w, h, cls = '', t = '', r = 0) => `<rect class="mk ${cls}" x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${r}"${tip(t)}/>`;
  const circ = (cx, cy, r, cls = '', t = '') => `<circle class="mk ${cls}" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}"${tip(t)}/>`;
  const line = (x1, y1, x2, y2, cls = 'ax') => `<line class="${cls}" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"/>`;
  const txt = (x, y, s, cls = 'lb', a = 'middle') => `<text class="${cls}" x="${n(x)}" y="${n(y)}" text-anchor="${a}">${esc(s)}</text>`;
  const d = pts => pts.map((p, i) => (i ? 'L' : 'M') + n(p[0]) + ' ' + n(p[1])).join(' ');
  const poly = (pts, cls = 'k1', t = '') => `<path class="${cls}" d="${d(pts)}"${tip(t)}/>`;
  const path = (dd, cls = 'k1', t = '') => `<path class="${cls}" d="${dd}"${tip(t)}/>`;
  const area = (pts, y0, cls = 'ar') => `<path class="${cls}" d="${d(pts)} L ${n(pts[pts.length - 1][0])} ${n(y0)} L ${n(pts[0][0])} ${n(y0)} Z"/>`;
  const sc = (d0, d1, r0, r1) => v => r0 + (v - d0) / (d1 - d0 || 1) * (r1 - r0);
  const grid = (x0, x1, ys) => ys.map(y => line(x0, y, x1, y, 'gl')).join('');
  const ticks = (s, vals, x, fmt = v => v) => vals.map(v => txt(x, s(v) + 3.5, fmt(v), 'lb', 'end')).join('');
  const band = (x0, x1, k, inner = 0.28) => {
    const step = (x1 - x0) / k,
      bw = step * (1 - inner);
    return {
      step,
      bw,
      at: i => x0 + step * i + (step - bw) / 2,
      mid: i => x0 + step * (i + 0.5)
    };
  };
  const arcp = (cx, cy, ro, ri, a0, a1) => {
    const p = (r, a) => {
      const t = (a - 90) * Math.PI / 180;
      return [cx + r * Math.cos(t), cy + r * Math.sin(t)];
    };
    const [x0, y0] = p(ro, a0),
      [x1, y1] = p(ro, a1),
      [x2, y2] = p(ri, a1),
      [x3, y3] = p(ri, a0),
      lg = a1 - a0 > 180 ? 1 : 0;
    return `M${n(x0)} ${n(y0)}A${ro} ${ro} 0 ${lg} 1 ${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}A${ri} ${ri} 0 ${lg} 0 ${n(x3)} ${n(y3)}Z`;
  };
  const pol = (cx, cy, r, a) => {
    const t = (a - 90) * Math.PI / 180;
    return [cx + r * Math.cos(t), cy + r * Math.sin(t)];
  };
  const flow = (x0, y0, x1, y1, t0, t1) => {
    const mx = (x0 + x1) / 2;
    return `M${n(x0)} ${n(y0)}C${n(mx)} ${n(y0)} ${n(mx)} ${n(y1)} ${n(x1)} ${n(y1)}` + `L${n(x1)} ${n(y1 + t1)}C${n(mx)} ${n(y1 + t1)} ${n(mx)} ${n(y0 + t0)} ${n(x0)} ${n(y0 + t0)}Z`;
  };
  const curve = (x0, y0, x1, y1) => {
    const mx = (x0 + x1) / 2;
    return `M${n(x0)} ${n(y0)}C${n(mx)} ${n(y0)} ${n(mx)} ${n(y1)} ${n(x1)} ${n(y1)}`;
  };
  const q = v => 'q' + Math.min(6, Math.max(1, v));
  const f = i => 'f' + (i % 6 + 1);
  const k = i => 'k' + (i % 6 + 1);
  function def(id, fn) {
    reg[id] = fn;
  }
  function boot() {
    document.querySelectorAll('[data-viz]').forEach(el => {
      const fn = reg[el.dataset.viz];
      try {
        el.innerHTML = fn ? fn() : `<div class="vempty">No renderer for <code>${esc(el.dataset.viz)}</code>.</div>`;
      } catch (e) {
        el.innerHTML = `<div class="vempty">${esc(el.dataset.viz)} failed to draw.</div>`;
        console.error(el.dataset.viz, e);
      }
    });
    const t = document.createElement('div');
    t.className = 'vztip';
    t.hidden = true;
    document.body.appendChild(t);
    let cur = null;
    document.addEventListener('mousemove', e => {
      const m = e.target.closest && e.target.closest('[data-tip]');
      if (!m) {
        if (cur) {
          cur = null;
          t.hidden = true;
        }
        return;
      }
      if (m !== cur) {
        cur = m;
        const num = m.getAttribute('data-tip-num');
        if (num) {
          t.className = 'vztip big';
          t.innerHTML = '<b>' + esc(num) + '</b><span>' + esc(m.getAttribute('data-tip-label') || '') + '</span>';
        } else {
          t.className = 'vztip';
          t.textContent = m.getAttribute('data-tip');
        }
        t.hidden = false;
      }
      const pad = 14,
        w = t.offsetWidth,
        h = t.offsetHeight;
      let x = e.clientX + pad,
        y = e.clientY - h - 10;
      if (x + w > innerWidth - 8) x = e.clientX - w - pad;
      if (y < 8) y = e.clientY + pad;
      t.style.transform = `translate(${x}px,${y}px)`;
    }, true);
    document.addEventListener('mouseleave', () => {
      t.hidden = true;
      cur = null;
    });
  }
  return {
    def,
    boot,
    S,
    rect,
    circ,
    line,
    txt,
    poly,
    path,
    area,
    d,
    sc,
    grid,
    ticks,
    band,
    arcp,
    pol,
    flow,
    curve,
    q,
    f,
    k,
    esc,
    tip,
    n
  };
}();
document.addEventListener('DOMContentLoaded', () => VZ.boot());
})(); } catch (e) { __ds_ns.__errors.push({ path: "preview/dataviz/viz-core.js", error: String((e && e.message) || e) }); }

// preview/dataviz/viz-enroll.js
try { (() => {
/* 33–40 · Enrolment management */
(function () {
  const {
    def,
    S,
    rect,
    circ,
    line,
    txt,
    poly,
    path,
    sc,
    grid,
    band,
    d,
    arcp,
    pol
  } = VZ;
  const W = 380,
    H = 232,
    X0 = 46,
    X1 = 370,
    Y0 = 20,
    Y1 = 186,
    LY = 204;
  def('enr-bullet', () => {
    const rows = [['Online MBA', 142, 160, 118], ['BSN', 218, 200, 186], ['MEd', 64, 90, 71], ['MSW', 88, 85, 79], ['MS Data Sci.', 41, 70, 32]];
    const x = sc(0, 240, X0 + 92, X1 - 14),
      b = band(Y0, Y1 + 8, rows.length, 0.5);
    let o = [0, 80, 160, 240].map(v => txt(x(v), LY, v)).join('');
    rows.forEach((r, i) => {
      const yy = b.at(i),
        h = b.bw;
      o += txt(X0 + 86, yy + h / 2 + 4, r[0], 'lb', 'end');
      o += rect(x(0), yy, x(240) - x(0), h, 'fg', r[0] + ' \u00b7 capacity 240', 2);
      o += rect(x(0), yy, x(r[3]) - x(0), h, 'ftint', r[0] + ' \u00b7 last year at this date: ' + r[3], 2);
      o += rect(x(0), yy + h * 0.28, x(r[1]) - x(0), h * 0.44, r[1] >= r[2] ? 'fm' : 'f1', r[0] + ' \u00b7 ' + r[1] + ' deposits \u00b7 ' + Math.round(r[1] / r[2] * 100) + '% of the ' + r[2] + ' goal \u00b7 ' + (r[1] - r[3] > 0 ? '+' : '') + (r[1] - r[3]) + ' vs last year', 2);
      o += line(x(r[2]), yy - 2, x(r[2]), yy + h + 2, 'goal');
    });
    o += txt((X0 + X1) / 2, LY + 14, 'Deposits \u00b7 bar = actual, tick = goal, tint = last year', 'lb');
    return S(o, W, H + 10);
  });
  def('enr-gauge', () => {
    const val = 34.7,
      target = 38;
    const cx = 190,
      cy = 150,
      ro = 96,
      ri = 64;
    let o = path(arcp(cx, cy, ro, ri, -90, 90), 'fg');
    o += path(arcp(cx, cy, ro, ri, -90, -90 + 180 * val / 60), 'mk fm', 'Yield rate ' + val + '% \u00b7 ' + (val < target ? (target - val).toFixed(1) + ' points under' : 'above') + ' the ' + target + '% target');
    const ta = -90 + 180 * target / 60,
      p1 = pol(cx, cy, ri - 4, ta + 90),
      p2 = pol(cx, cy, ro + 4, ta + 90);
    o += line(p1[0], p1[1], p2[0], p2[1], 'goal');
    o += txt(cx, cy - 12, val + '%', 'big');
    o += txt(cx, cy + 10, 'admit \u2192 enrol', 'lb');
    o += txt(cx - ro - 4, cy + 16, '0%', 'lb') + txt(cx + ro + 4, cy + 16, '60%', 'lb');
    o += txt(cx, cy + 34, 'target ' + target + '% \u00b7 last year 32.1%', 'lbz');
    return S(o, W, 176);
  });
  def('enr-pictogram', () => {
    const groups = [['In-state', 42, 'f1'], ['Out-of-state', 28, 'f3'], ['Online, in-state', 18, 'f4'], ['International', 12, 'f5']];
    const cols = 14,
      s = 22;
    let o = '',
      n = 0;
    groups.forEach(g => {
      for (let i = 0; i < g[1]; i++, n++) {
        const c = n % cols,
          r = Math.floor(n / cols);
        const x = 52 + c * s,
          y = 24 + r * (s + 4);
        o += `<g class="mk ${g[2]}" data-tip="${g[0]} \u00b7 ${g[1]} of every 100 enrolled"><circle cx="${x + 7}" cy="${y + 5}" r="4.4"/><path d="M${x + 1.4} ${y + 20}c0-4.6 2.5-8 5.6-8s5.6 3.4 5.6 8z"/></g>`;
      }
    });
    return S(o, W, 24 + Math.ceil(100 / cols) * (s + 4) + 8) + leg(groups.map(g => [g[2].replace('f', 'sw-c'), g[0] + ' ' + g[1] + '%']));
  });
  def('enr-slope', () => {
    const rows = [['Online MBA', 28.4, 36.1], ['BSN', 41.2, 44.8], ['MEd', 34.6, 28.2], ['MSW', 31.8, 33.1], ['MS Data Sci.', 22.4, 19.6], ['MPH', 26.1, 30.4]];
    const xa = X0 + 96,
      xb = X1 - 96,
      y = sc(15, 48, Y1 - 6, Y0 + 6);
    let o = line(xa, Y0, xa, Y1, 'gl') + line(xb, Y0, xb, Y1, 'gl');
    o += txt(xa, Y0 - 4, 'Fall 2025', 'lb') + txt(xb, Y0 - 4, 'Fall 2026', 'lb');
    rows.forEach(r => {
      const up = r[2] >= r[1];
      o += line(xa, y(r[1]), xb, y(r[2]), up ? 'slope up' : 'slope dn');
      o += circ(xa, y(r[1]), 5, up ? 'fm' : 'fc', r[0] + ' \u00b7 Fall 2025 yield ' + r[1] + '%');
      o += circ(xb, y(r[2]), 5, up ? 'fm' : 'fc', r[0] + ' \u00b7 Fall 2026 yield ' + r[2] + '% (' + (up ? '+' : '') + (r[2] - r[1]).toFixed(1) + ' pts)');
      o += txt(xa - 10, y(r[1]) + 4, r[0] + ' ' + r[1] + '%', 'lb', 'end');
      o += txt(xb + 10, y(r[2]) + 4, r[2] + '%', 'lbb', 'start');
    });
    return S(o, W, H);
  });
  def('enr-smallmult', () => {
    const progs = [['Online MBA', [14, 18, 22, 31, 44, 58, 72, 91], 1], ['BSN', [22, 38, 57, 79, 104, 132, 164, 186], 1], ['MEd', [8, 12, 16, 21, 27, 34, 41, 48], 0], ['MSW', [6, 11, 18, 26, 35, 46, 58, 71], 1], ['MPH', [4, 7, 11, 14, 18, 22, 26, 29], 0], ['MS Data Sci.', [3, 5, 8, 10, 13, 16, 19, 21], 0]];
    const cw = 108,
      chh = 62,
      cols = 3;
    let o = '';
    progs.forEach((p, i) => {
      const gx = 22 + i % cols * cw,
        gy = 14 + Math.floor(i / cols) * (chh + 34);
      const max = Math.max(...p[1]);
      const x = sc(0, 7, gx, gx + cw - 26),
        y = sc(0, max, gy + chh, gy + 14);
      o += txt(gx, gy + 6, p[0], 'lbb', 'start');
      o += poly(p[1].map((v, j) => [x(j), y(v)]), p[2] ? 'km' : 'kc');
      o += line(gx, gy + chh, gx + cw - 26, gy + chh, 'ax');
      p[1].forEach((v, j) => {
        o += circ(x(j), y(v), 7, 'hit', p[0] + ' \u00b7 week ' + (j + 1) + ' \u00b7 ' + v + ' deposits');
      });
      o += txt(gx + cw - 26, gy + 6, p[1][7], 'lbb', 'end');
    });
    return S(o, W, 14 + Math.ceil(progs.length / cols) * (chh + 34) + 6);
  });
  def('enr-portfolio', () => {
    const pts = [['Online MBA', 8100, 36.1, 142], ['BSN', 12100, 44.8, 218], ['MEd', 2400, 28.2, 64], ['MSW', 3600, 33.1, 88], ['MS Data Sci.', 2900, 19.6, 41], ['MPH', 1800, 30.4, 52], ['EdD', 720, 24.1, 22]];
    const x = sc(0, 14000, X0, X1 - 12),
      y = sc(15, 50, Y1, Y0),
      r = v => 5 + Math.sqrt(v) / 2.4;
    let o = rect(x(6000), Y0, x(14000) - x(6000), y(33) - Y0, 'zone', '', 0);
    o += txt(x(10000), Y0 + 14, 'Grow', 'lbz') + txt(x(2600), Y1 - 10, 'Review', 'lbz');
    o += line(x(6000), Y0, x(6000), Y1, 'gl dash') + line(X0, y(33), X1 - 12, y(33), 'gl dash');
    o += [20, 30, 40, 50].map(v => txt(X0 - 8, y(v) + 3.5, v + '%', 'lb', 'end')).join('');
    o += [0, 5000, 10000].map(v => txt(x(v), LY, v / 1000 + 'k')).join('');
    pts.forEach(p => {
      o += circ(x(p[1]), y(p[2]), r(p[3]), p[1] > 6000 && p[2] > 33 ? 'fm' : 'f1', p[0] + ' \u00b7 ' + p[1].toLocaleString() + ' monthly searches \u00b7 ' + p[2] + '% yield \u00b7 ' + p[3] + ' deposits');
      o += txt(x(p[1]), y(p[2]) - r(p[3]) - 6, p[0], 'lb');
    });
    o += txt((X0 + X1) / 2, LY + 14, 'Search demand \u2192   (bubble = deposits)', 'lb');
    return S(o, W, H + 10);
  });
  def('enr-gantt', () => {
    const rows = [['Search campaign live', 0, 11], ['Open houses', 2, 5], ['Application opens', 4, 8], ['Scholarship deadline', 7, 2], ['Admit letters', 8, 3], ['Deposit drive', 9, 3], ['Orientation', 11, 1]];
    const mo = ['Oct', 'Dec', 'Feb', 'Apr', 'Jun', 'Aug'];
    const x = sc(0, 12, X0 + 96, X1 - 8),
      b = band(Y0, Y1 + 8, rows.length, 0.36);
    let o = [0, 2, 4, 6, 8, 10].map((v, i) => line(x(v), Y0, x(v), Y1 + 4, 'gl') + txt(x(v), LY, mo[i])).join('');
    rows.forEach((r, i) => {
      const yy = b.at(i);
      o += txt(X0 + 90, yy + b.bw / 2 + 4, r[0], 'lb', 'end');
      o += rect(x(r[1]), yy, x(r[1] + r[2]) - x(r[1]), b.bw, i % 2 ? 'f4' : 'f1', r[0] + ' \u00b7 months ' + (r[1] + 1) + '\u2013' + (r[1] + r[2]) + ' of the cycle (' + r[2] + ' month' + (r[2] > 1 ? 's' : '') + ')', 3);
    });
    o += line(x(6.4), Y0 - 4, x(6.4), Y1 + 8, 'medv') + txt(x(6.4) + 5, Y0 + 4, 'today', 'lbz', 'start');
    return S(o, W, H);
  });
  def('enr-violin', () => {
    const progs = [['Online MBA', [3.1, 3.24, 3.38, 3.52, 3.66, 3.8], [4, 11, 26, 34, 19, 6]], ['BSN', [3.2, 3.32, 3.44, 3.56, 3.68, 3.9], [2, 8, 18, 38, 24, 10]], ['MEd', [2.9, 3.08, 3.26, 3.44, 3.62, 3.8], [7, 16, 28, 27, 16, 6]], ['MSW', [3.0, 3.16, 3.32, 3.48, 3.64, 3.8], [5, 14, 30, 29, 16, 6]]];
    const y = sc(2.8, 4.0, Y1, Y0),
      cw = 76;
    let o = [2.8, 3.2, 3.6, 4.0].map(v => line(X0 + 30, y(v), X1 - 8, y(v), 'gl') + txt(X0 + 24, y(v) + 3.5, v.toFixed(1), 'lb', 'end')).join('');
    progs.forEach((p, i) => {
      const cx = X0 + 74 + i * cw,
        maxW = 30,
        mx = Math.max(...p[2]);
      const left = [],
        right = [];
      p[1].forEach((g, j) => {
        const w = maxW * p[2][j] / mx;
        left.push([cx - w, y(g)]);
        right.unshift([cx + w, y(g)]);
      });
      o += path(d(left) + ' ' + d(right).replace('M', 'L') + ' Z', 'mk violin', p[0] + ' \u00b7 median GPA ' + p[1][3] + ' \u00b7 ' + p[2].reduce((s, v) => s + v, 0) + '% of admits between ' + p[1][0] + ' and ' + p[1][5]);
      o += line(cx - 12, y(p[1][3]), cx + 12, y(p[1][3]), 'med');
      o += txt(cx, LY, p[0].replace('Online ', ''));
    });
    o += txt(X0 + 4, Y0 - 4, 'Admitted GPA', 'lbz', 'start');
    return S(o, W, H);
  });
  function leg(items) {
    return '<div class="vzleg">' + items.map(([c, n]) => `<span><i class="${c}"></i>${n}</span>`).join('') + '</div>';
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "preview/dataviz/viz-enroll.js", error: String((e && e.message) || e) }); }

// preview/dataviz/viz-exec.js
try { (() => {
/* US tile map, Reddit/forum reputation, and executive decision views */
(function () {
  const {
    def,
    S,
    rect,
    circ,
    txt,
    path,
    line,
    arcp,
    esc
  } = VZ;
  const W = 380;
  def('ai-usmap', () => {
    const st = [['ME', 1, 12, 12, 96], ['WA', 2, 1, 26, 214], ['ID', 2, 2, 7, 88], ['MT', 2, 3, 6, 74], ['ND', 2, 4, null, 14], ['MN', 2, 5, 24, 198], ['WI', 2, 6, 19, 176], ['MI', 2, 8, 27, 242], ['NY', 2, 10, 41, 612], ['VT', 2, 11, null, 11], ['NH', 2, 12, 11, 92], ['OR', 3, 1, 18, 168], ['NV', 3, 2, 16, 132], ['WY', 3, 3, null, 9], ['SD', 3, 4, 5, 68], ['IA', 3, 5, 17, 154], ['IL', 3, 6, 33, 428], ['IN', 3, 7, 23, 186], ['OH', 3, 8, 31, 396], ['PA', 3, 9, 34, 442], ['NJ', 3, 10, 28, 276], ['CT', 3, 11, 20, 148], ['MA', 3, 12, 30, 354], ['CA', 4, 1, 46, 884], ['UT', 4, 2, 15, 142], ['CO', 4, 3, 22, 224], ['NE', 4, 4, 10, 86], ['MO', 4, 5, 22, 212], ['KY', 4, 6, 16, 138], ['WV', 4, 7, 9, 72], ['VA', 4, 8, 29, 288], ['MD', 4, 9, 25, 216], ['DE', 4, 10, 13, 64], ['RI', 4, 11, 11, 58], ['AZ', 5, 2, 32, 368], ['NM', 5, 3, 10, 94], ['KS', 5, 4, 15, 124], ['AR', 5, 5, 12, 98], ['TN', 5, 6, 24, 226], ['NC', 5, 7, 30, 342], ['SC', 5, 8, 20, 162], ['OK', 6, 4, 17, 136], ['LA', 6, 5, 18, 152], ['MS', 6, 6, 11, 88], ['AL', 6, 7, 19, 164], ['GA', 6, 8, 33, 386], ['TX', 7, 4, 43, 728], ['FL', 7, 8, 39, 584], ['AK', 8, 1, null, 8], ['HI', 8, 2, 9, 52]];
    const c = 26,
      g = 2.4,
      x0 = 24,
      y0 = 26;
    const step = v => v === null ? 0 : v >= 40 ? 6 : v >= 30 ? 5 : v >= 22 ? 4 : v >= 15 ? 3 : v >= 9 ? 2 : 1;
    let o = '';
    st.forEach(([ab, r, col, v, n]) => {
      const x = x0 + (col - 1) * (c + g),
        y = y0 + (r - 1) * (c + g),
        s = step(v);
      o += rect(x, y, c, c, s ? 'q' + s : 'fnd', ab + ' \u00b7 ' + (v === null ? 'no data, ' + n + ' prompts sampled (under 20)' : v + '% of ' + n + ' state-modified prompts name a tracked institution'), 4);
      o += txt(x + c / 2, y + c / 2 + 3.5, ab, s >= 5 ? 'vlw xs' : 'vl xs');
    });
    const ly = y0 + 8 * (c + g) + 16;
    o += txt(x0, ly, 'Fewer', 'lb', 'start');
    for (let i = 1; i <= 6; i++) o += rect(x0 + 38 + (i - 1) * 15, ly - 8, 13, 10, 'q' + i, '', 2);
    o += txt(x0 + 132, ly, 'More', 'lb', 'start');
    o += rect(x0 + 176, ly - 8, 13, 10, 'fnd', '', 2) + txt(x0 + 194, ly, 'Under 20 prompts — no data', 'lb', 'start');
    return S(o, W, ly + 14);
  });
  def('rep-reddit', () => {
    const t = [['r/ApplyingToCollege', 412, 0, 0, 0, 46, 54, 'mixed'], ['r/gradadmissions', 286, 46, 0, 30, 54, 'fav'], ['r/nursing', 198, 0, 54, 31, 46, 'neg'], ['r/MBA', 164, 46, 54, 26, 46, 'mixed'], ['r/OnlineEducation', 121, 72, 54, 28, 46, 'fav'], ['Nurse.com forums', 96, 46, 100, 54, 0, 'neg']];
    const X = 24,
      Y = 24,
      WD = 332,
      HT = 172;
    const boxes = [['r/ApplyingToCollege', 412, 0, 0, 0.46, 0.58, 'fm', 'Largely favourable'], ['r/gradadmissions', 286, 0.46, 0, 0.30, 0.58, 'f4', 'Mixed'], ['r/nursing', 198, 0.76, 0, 0.24, 0.58, 'fc', 'Unfavourable'], ['r/MBA', 164, 0, 0.58, 0.30, 0.42, 'f4', 'Mixed'], ['r/OnlineEducation', 121, 0.30, 0.58, 0.24, 0.42, 'fm', 'Largely favourable'], ['r/college', 108, 0.54, 0.58, 0.23, 0.42, 'f4', 'Mixed'], ['Nurse.com forums', 96, 0.77, 0.58, 0.23, 0.42, 'fc', 'Unfavourable']];
    const total = boxes.reduce((a, b) => a + b[1], 0);
    let o = '';
    boxes.forEach(([name, v, fx, fy, fw, fh, cls, mood]) => {
      const x = X + fx * WD,
        y = Y + fy * HT,
        w = fw * WD - 3,
        h = fh * HT - 3;
      o += rect(x, y, w, h, cls + ' fs', name + ' \u00b7 ' + v + ' citations in AI answers \u00b7 ' + Math.round(v / total * 100) + '% of forum citations \u00b7 ' + mood, 3);
      const dark = cls === 'fm' || cls === 'fc';
      if (w > 66) {
        o += txt(x + 9, y + 18, name.length > 17 && w < 110 ? name.replace('r/', '') : name, (dark ? 'vlw' : 'vl') + (w < 96 ? ' xs' : ''), 'start');
        o += txt(x + 9, y + 34, v + '', (dark ? 'vlw' : 'vl') + ' xs', 'start');
      }
    });
    const ly = Y + HT + 20;
    [['fm', 'Favourable'], ['f4', 'Mixed'], ['fc', 'Unfavourable']].forEach(([c, l], i) => {
      const x = X + i * 106;
      o += rect(x, ly - 9, 11, 11, c, '', 2) + txt(x + 17, ly, l, 'lb', 'start');
    });
    return S(o, W, ly + 12);
  });
  def('mck-harvey', () => {
    const cols = ['AI-cited', 'Ours', 'Cheap', 'Fast', 'Durable'];
    const full = ['Cited by AI answers', 'We control it', 'Low cost', 'Fast to move', 'Durable effect'];
    const rows = [['Programme pages', [3, 4, 3, 3, 4]], ['Third-party rankings', [4, 1, 2, 1, 3]], ['Reddit & forums', [3, 0, 4, 1, 2]], ['Paid search', [1, 4, 0, 4, 0]], ['Campus PR', [2, 2, 1, 2, 3]]];
    const lx = 126,
      cx0 = 166,
      cw = 42,
      ry = 48,
      rh = 27,
      r = 9;
    let o = cols.map((c, i) => txt(cx0 + i * cw, i % 2 ? 34 : 24, c, 'lb')).join('');
    rows.forEach(([name, vals], ri) => {
      const y = ry + ri * rh;
      o += txt(lx, y + 4, name, 'lbb', 'end');
      if (ri) o += line(24, y - rh / 2 + 1, 356, y - rh / 2 + 1, 'gl');
      vals.forEach((v, ci) => {
        const x = cx0 + ci * cw,
          lab = ['none', 'low', 'moderate', 'high', 'very high'][v],
          cname = full[ci];
        o += `<circle class="hb" cx="${x}" cy="${y}" r="${r}"/>`;
        if (v === 4) o += circ(x, y, r, 'fk', name + ' \u00b7 ' + cname + ' \u00b7 ' + lab);else if (v > 0) o += path(arcp(x, y, r, 0, 0, v * 90), 'fk', name + ' \u00b7 ' + cname + ' \u00b7 ' + lab);else o += circ(x, y, r, 'hbz', name + ' \u00b7 ' + cname + ' \u00b7 ' + lab);
      });
    });
    const ly = ry + rows.length * rh + 16;
    o += txt(24, ly, 'Filled quarters: none, low, moderate, high, very high', 'lb', 'start');
    return S(o, W, ly + 12);
  });
  def('mck-mirror', () => {
    const rows = [['Organic search', 18, 41], ['AI assistants', 4, 12], ['Paid search', 46, 21], ['Paid social', 19, 9], ['Email & CRM', 8, 11], ['Events & offline', 5, 6]];
    const mid0 = 130,
      mid1 = 250,
      maxv = 50,
      span = 100;
    const y0 = 46,
      rh = 24;
    let o = txt(mid0 - 4, 28, 'Share of spend', 'lb', 'end') + txt(mid1 + 4, 28, 'Share of enrolments', 'lb', 'start');
    rows.forEach(([name, spend, enrol], i) => {
      const y = y0 + i * rh,
        h = 14;
      const lw = spend / maxv * span,
        rw = enrol / maxv * span;
      o += rect(mid0 - lw, y, lw, h, 'f4', name + ' \u00b7 ' + spend + '% of spend', 2);
      o += rect(mid1, y, rw, h, 'fm', name + ' \u00b7 ' + enrol + '% of enrolments', 2);
      o += txt((mid0 + mid1) / 2, y + h / 2 + 4, name, 'lbb');
      o += txt(mid0 - lw - 6, y + h / 2 + 4, spend + '%', 'vl xs', 'end');
      o += txt(mid1 + rw + 6, y + h / 2 + 4, enrol + '%', 'vl xs', 'start');
    });
    const ly = y0 + rows.length * rh + 14;
    o += txt(24, ly, 'Paid search takes 46% of spend for 21% of enrolments', 'lb', 'start');
    return S(o, W, ly + 12);
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "preview/dataviz/viz-exec.js", error: String((e && e.message) || e) }); }

// preview/dataviz/viz-journey.js
try { (() => {
/* 41–45 · Student journey */
(function () {
  const {
    def,
    S,
    rect,
    circ,
    line,
    txt,
    poly,
    path,
    sc,
    grid,
    band,
    d,
    pol,
    curve
  } = VZ;
  const W = 380,
    H = 232,
    X0 = 46,
    X1 = 370,
    Y0 = 20,
    Y1 = 186,
    LY = 204;
  def('jrn-timeline', () => {
    const st = [['First touch', 'Day 0', 'AI answer or search'], ['Enquiry', 'Day 3', 'Form or chat'], ['Nurture', 'Day 4\u201328', '6 emails, 1 call'], ['Application', 'Day 31', 'Portal opened'], ['Admit', 'Day 52', 'Decision sent'], ['Deposit', 'Day 68', 'Seat confirmed']];
    const x = sc(0, 5, X0 + 14, X1 - 14),
      yy = 96;
    let o = line(x(0), yy, x(5), yy, 'railx');
    st.forEach((s, i) => {
      o += line(x(i), yy, x(i), yy, 'ax');
      o += circ(x(i), yy, i === 5 ? 11 : 8, i === 5 ? 'fm' : 'f1', s[0] + ' \u00b7 ' + s[1] + ' \u00b7 ' + s[2]);
      const up = i % 2 === 0;
      o += txt(x(i), up ? yy - 26 : yy + 34, s[0], 'lbb');
      o += txt(x(i), up ? yy - 12 : yy + 48, s[1], 'lb');
    });
    o += txt((X0 + X1) / 2, 176, 'Median 68 days from first touch to deposit', 'lbz');
    return S(o, W, 196);
  });
  def('jrn-chord', () => {
    const groups = [['Nursing', 0, 96, 'f1'], ['Business', 96, 186, 'f3'], ['Education', 186, 258, 'f4'], ['Health sci.', 258, 318, 'f5'], ['Psychology', 318, 360, 'f6']];
    const links = [[48, 140, 320], [140, 222, 210], [48, 288, 264], [222, 340, 148], [96, 288, 176], [186, 340, 120]];
    const cx = 190,
      cy = 112,
      R = 82;
    let o = groups.map(g => path(VZ.arcp(cx, cy, R + 12, R, g[1], g[2]), 'mk ' + g[3], g[0] + ' \u00b7 ' + Math.round((g[2] - g[1]) / 3.6) + '% of cross-programme enquiries')).join('');
    links.forEach(l => {
      const a = pol(cx, cy, R - 2, l[0]),
        b = pol(cx, cy, R - 2, l[1]);
      o += `<path class="mk chord" d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${cx} ${cy} ${b[0].toFixed(1)} ${b[1].toFixed(1)}" data-tip="${l[2]} enquirers asked about both areas"/>`;
    });
    o += groups.map(g => {
      const p = pol(cx, cy, R + 32, (g[1] + g[2]) / 2);
      return txt(p[0], p[1] + 4, g[0], 'lb');
    }).join('');
    return S(o, W, 226);
  });
  def('jrn-tree', () => {
    const nodes = [['/', 40, 104, 0], ['/programs', 138, 56, 1], ['/admissions', 138, 104, 1], ['/tuition-aid', 138, 152, 1], ['/online-mba', 246, 28, 2], ['/nursing', 246, 62, 2], ['/psychology', 246, 96, 2], ['/apply', 246, 130, 2], ['/deadlines', 246, 164, 2], ['/scholarships', 246, 196, 2]];
    const edges = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [1, 6], [2, 7], [2, 8], [3, 9]];
    const depth = [412, 148, 96];
    let o = edges.map(e => {
      const a = nodes[e[0]],
        b = nodes[e[1]];
      return path(curve(a[1] + 8, a[2], b[1] - 8, b[2]), 'tlink');
    }).join('');
    o += nodes.map(n => circ(n[1], n[2], n[3] === 0 ? 8 : 6, n[3] === 0 ? 'fk' : n[3] === 1 ? 'f1' : 'f4', n[0] + ' \u00b7 depth ' + n[3] + ' \u00b7 ' + (n[3] === 0 ? '1 page' : n[3] === 1 ? 'section hub' : 'leaf page'))).join('');
    o += nodes.map(n => txt(n[1] + 14, n[2] + 4, n[0], 'lb', 'start')).join('');
    return S(o, W, 224);
  });
  def('jrn-ridgeline', () => {
    const stages = [['Awareness', [4, 9, 18, 26, 21, 12, 7, 3]], ['Consideration', [2, 6, 12, 19, 24, 20, 12, 5]], ['Application', [1, 3, 7, 13, 21, 26, 19, 10]], ['Post-admit', [1, 2, 4, 8, 14, 22, 28, 21]]];
    const x = sc(0, 7, X0 + 84, X1 - 10),
      rowH = 38,
      top = 34;
    let o = [0, 2, 4, 6].map(i => line(x(i), top - 16, x(i), top + stages.length * rowH, 'gl')).join('');
    stages.slice().reverse().forEach((s, ri) => {
      const base = top + (stages.length - 1 - ri) * rowH + 24;
      const pts = s[1].map((v, i) => [x(i), base - v * 1.2]);
      o += path(d(pts) + ` L ${x(7)} ${base} L ${x(0)} ${base} Z`, 'ridge');
      o += poly(pts, 'km thin');
      o += txt(X0 + 78, base - 4, s[0], 'lb', 'end');
      s[1].forEach((v, i) => {
        o += circ(x(i), base - v * 1.2, 8, 'hit', s[0] + ' \u00b7 ' + ['<30s', '30s\u20131m', '1\u20132m', '2\u20134m', '4\u20138m', '8\u201315m', '15\u201330m', '30m+'][i] + ' \u00b7 ' + v + '% of sessions');
      });
    });
    o += ['<30s', '1\u20132m', '4\u20138m', '15\u201330m'].map((t, i) => txt(x(i * 2), top + stages.length * rowH + 16, t)).join('');
    return S(o, W, top + stages.length * rowH + 30);
  });
  def('jrn-calendar', () => {
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const data = [];
    const pat = [3, 5, 5, 4, 4, 1, 1];
    for (let w = 0; w < 13; w++) for (let d2 = 0; d2 < 7; d2++) {
      let v = pat[d2] + (w > 8 ? 1 : 0) - (w === 5 ? 2 : 0);
      if (w === 11 && d2 < 5) v = 6;
      data.push([w, d2, Math.max(0, Math.min(6, v))]);
    }
    const s = 22,
      x0 = 70,
      y0 = 30;
    let o = days.map((d2, i) => txt(x0 - 10, y0 + i * s + s / 2 + 4, d2, 'lb', 'end')).join('');
    o += ['Jul', 'Aug', 'Sep'].map((m, i) => txt(x0 + i * s * 4.4 + 10, 22, m, 'lb', 'start')).join('');
    data.forEach(([w, d2, v]) => {
      const n = v ? v * 12 + 4 : 0;
      o += rect(x0 + w * s + 1, y0 + d2 * s + 1, s - 3, s - 3, v ? 'q' + v : 'fnd', 'Week ' + (w + 27) + ', ' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][d2] + ' \u00b7 ' + (v ? n + ' enquiries' : 'no enquiries'), 3);
    });
    return S(o, W, y0 + 7 * s + 10) + '<div class="vzleg"><span>Fewer</span><span class="rampbar"><i class="q1"></i><i class="q2"></i><i class="q3"></i><i class="q4"></i><i class="q5"></i><i class="q6"></i></span><span>More</span><span><i class="fnd"></i>None</span></div>';
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "preview/dataviz/viz-journey.js", error: String((e && e.message) || e) }); }

// preview/dataviz/viz-leads.js
try { (() => {
/* 26–32 · Lead & enquiry management */
(function () {
  const {
    def,
    S,
    rect,
    circ,
    line,
    txt,
    poly,
    path,
    sc,
    grid,
    band,
    d,
    flow,
    curve
  } = VZ;
  const W = 380,
    H = 232,
    X0 = 46,
    X1 = 370,
    Y0 = 20,
    Y1 = 186,
    LY = 204;
  def('lead-funnel', () => {
    const st = [['Enquiries', 12400], ['Applications started', 5820], ['Applications submitted', 3140], ['Admitted', 1980], ['Deposited', 742], ['Enrolled', 688]];
    const h = 30,
      gap = 6,
      maxW = 150,
      cx = 268,
      lx = 186;
    let o = '';
    st.forEach((s, i) => {
      const w = maxW * s[1] / st[0][1],
        yy = Y0 + i * (h + gap),
        my = yy + h / 2 + 4;
      const val = s[1].toLocaleString();
      o += rect(cx - w / 2, yy, w, h, 'f' + Math.min(6, i + 1), s[0] + ' \u00b7 ' + val + ' \u00b7 ' + (i ? Math.round(s[1] / st[i - 1][1] * 100) + '% of previous step, ' : '') + Math.round(s[1] / st[0][1] * 100) + '% of enquiries', 3);
      o += txt(lx, my, s[0], 'lbb', 'end');
      const fits = w > val.length * 7.4 + 14;
      o += fits ? txt(cx, my, val, i < 3 ? 'vlw' : 'vl') : txt(cx + w / 2 + 7, my, val, 'vl', 'start');
      if (i) o += txt(X1, my, Math.round(s[1] / st[i - 1][1] * 100) + '%', 'lb', 'end');
    });
    o += txt(lx, Y0 - 6, 'Stage', 'lb', 'end') + txt(X1, Y0 - 6, 'Step rate', 'lb', 'end');
    return S(o, W, Y0 + st.length * (h + gap) + 10);
  });
  def('lead-waterfall', () => {
    const steps = [['Open pipeline, Jul 1', 4820, 'tot'], ['New enquiries', 2140, 'up'], ['Reactivated', 380, 'up'], ['Went cold', -1620, 'dn'], ['Withdrew', -540, 'dn'], ['Converted', -1180, 'dn'], ['Open, Sep 30', 4000, 'tot']];
    const b = band(X0, X1 - 6, steps.length, 0.3),
      y = sc(0, 8000, Y1, Y0);
    let o = grid(X0, X1 - 6, [0, 2000, 4000, 6000, 8000].map(y)) + [0, 2, 4, 6, 8].map(v => txt(X0 - 8, y(v * 1000) + 3.5, v + 'k', 'lb', 'end')).join('');
    const short = ['Open Jul 1', 'New', 'Reactivated', 'Went cold', 'Withdrew', 'Converted', 'Open Sep 30'];
    let run = 0,
      bars = [];
    steps.forEach((s, i) => {
      let y1, y2;
      if (s[2] === 'tot') {
        y1 = y(s[1]);
        y2 = Y1;
        run = s[1];
      } else if (s[1] > 0) {
        y1 = y(run + s[1]);
        y2 = y(run);
        run += s[1];
      } else {
        y1 = y(run);
        y2 = y(run + s[1]);
        run += s[1];
      }
      bars.push([y1, y2, run]);
      o += rect(b.at(i), y1, b.bw, y2 - y1, s[2] === 'tot' ? 'f1' : s[1] > 0 ? 'fm' : 'fc', s[0] + ' \u00b7 ' + (s[2] === 'tot' ? s[1].toLocaleString() + ' enquiries open' : (s[1] > 0 ? '+' : '') + s[1].toLocaleString() + ' \u00b7 running total ' + run.toLocaleString()), 3);
      o += txt(b.mid(i), LY + (i % 2 ? 13 : 0), short[i], 'lb');
      o += txt(b.mid(i), y1 - 5, (s[2] === 'tot' ? '' : s[1] > 0 ? '+' : '') + (s[1] / 1000).toFixed(1) + 'k', 'vl');
    });
    for (let i = 0; i < bars.length - 1; i++) {
      const yy = y(bars[i][2]);
      o += line(b.at(i) + b.bw, yy, b.at(i + 1), yy, 'kd');
    }
    return S(o, W, H);
  });
  def('lead-sankey', () => {
    const src = [['Organic search', 4200], ['AI assistants', 1800], ['Paid search', 3100], ['Referral', 1400]];
    const dst = [['Applied', 3140], ['Enquiry only', 5620], ['Lost', 1740]];
    const mix = [[0.34, 0.52, 0.14], [0.41, 0.48, 0.11], [0.22, 0.58, 0.20], [0.29, 0.51, 0.20]];
    const tot = src.reduce((s, r) => s + r[1], 0);
    const H2 = 196,
      top = 16,
      x0 = 108,
      x1 = 258;
    const sh = v => v / tot * (H2 - src.length * 8);
    let o = '',
      sy = top,
      dOff = [top, top, top];
    const dh = dst.map(dd => dd[1] / tot * (H2 - 3 * 8));
    let dsy = [top, top + dh[0] + 8, top + dh[0] + dh[1] + 16];
    const dCur = dsy.slice();
    src.forEach((s, i) => {
      const height = sh(s[1]);
      o += rect(x0 - 52, sy, 10, height, 'f' + (i + 1), s[0] + ' \u00b7 ' + s[1].toLocaleString() + ' enquiries (' + Math.round(s[1] / tot * 100) + '%)', 2);
      o += txt(x0 - 58, sy + height / 2 + 4, s[0], 'lb', 'end');
      let cy = sy;
      mix[i].forEach((m, j) => {
        const t = height * m;
        o += path(flow(x0 - 42, cy, x1, dCur[j], t, t), 'mk band' + (i + 1), s[0] + ' \u2192 ' + dst[j][0] + ' \u00b7 ' + Math.round(s[1] * m).toLocaleString() + ' enquiries');
        cy += t;
        dCur[j] += t;
      });
      sy += height + 8;
    });
    dst.forEach((dd, j) => {
      o += rect(x1, dsy[j], 10, dh[j], 'f' + (j * 2 + 1), dd[0] + ' \u00b7 ' + dd[1].toLocaleString(), 2);
      o += txt(x1 + 16, dsy[j] + dh[j] / 2 + 4, dd[0], 'lb', 'start');
    });
    return S(o, W, H2 + 16);
  });
  def('lead-cohort', () => {
    const cohorts = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
    const rows = [[100, 64, 41, 28, 19, 14], [100, 61, 38, 26, 17, null], [100, 68, 44, 31, null, null], [100, 71, 46, null, null, null], [100, 66, null, null, null, null], [100, null, null, null, null, null]];
    const cw = 44,
      ch = 24,
      x0 = 84,
      y0 = 36;
    let o = cohorts.map((c, i) => txt(x0 + cw * i + cw / 2, 28, 'M' + i, 'lb')).join('');
    rows.forEach((r, ri) => {
      o += txt(x0 - 10, y0 + ch * ri + ch / 2 + 4, cohorts[ri], 'lb', 'end');
      r.forEach((v, ci) => {
        if (v === null) {
          o += rect(x0 + cw * ci + 1, y0 + ch * ri + 1, cw - 3, ch - 3, 'fnd', cohorts[ri] + ' cohort \u00b7 month ' + ci + ' \u00b7 not yet reached', 3);
          return;
        }
        const q = v >= 90 ? 6 : v >= 60 ? 5 : v >= 40 ? 4 : v >= 25 ? 3 : v >= 15 ? 2 : 1;
        o += rect(x0 + cw * ci + 1, y0 + ch * ri + 1, cw - 3, ch - 3, 'q' + q, cohorts[ri] + ' enquiry cohort \u00b7 month ' + ci + ' \u00b7 ' + v + '% still progressing', 3);
        o += txt(x0 + cw * ci + cw / 2, y0 + ch * ri + ch / 2 + 4, v + '%', q >= 5 ? 'vlw xs' : 'vl xs');
      });
    });
    return S(o, W, y0 + ch * rows.length + 14);
  });
  def('lead-histogram', () => {
    const bins = [['0\u20132', 420], ['3\u20135', 890], ['6\u20139', 1240], ['10\u201314', 960], ['15\u201321', 640], ['22\u201330', 380], ['31\u201345', 210], ['46+', 120]];
    const b = band(X0, X1 - 6, bins.length, 0.12),
      y = sc(0, 1400, Y1, Y0);
    let o = grid(X0, X1 - 6, [0, 350, 700, 1050, 1400].map(y));
    o += [0, 350, 700, 1050, 1400].map(v => txt(X0 - 8, y(v) + 3.5, v, 'lb', 'end')).join('');
    const med = b.mid(2) + b.bw / 2;
    bins.forEach((bi, i) => {
      o += rect(b.at(i), y(bi[1]), b.bw, Y1 - y(bi[1]), i === 2 ? 'fm' : 'f4', bi[0] + ' days \u00b7 ' + bi[1].toLocaleString() + ' applicants (' + Math.round(bi[1] / 4860 * 100) + '%)', 0);
      o += txt(b.mid(i), LY, bi[0]);
    });
    o += line(med, Y0, med, Y1, 'medv') + txt(med + 6, Y0 + 10, 'median 8 days', 'lbz', 'start');
    o += txt((X0 + X1) / 2, LY + 14, 'Days from enquiry to application', 'lb');
    return S(o, W, H + 10);
  });
  def('lead-stack100', () => {
    const terms = ['Fall 25', 'Spring 26', 'Summer 26', 'Fall 26'];
    const rows = [[38, 36, 33, 31], [22, 23, 24, 24], [8, 11, 15, 19], [18, 17, 15, 14], [14, 13, 13, 12]];
    const names = ['Organic search', 'Paid search', 'AI assistants', 'Events & fairs', 'Referral'];
    const b = band(X0 + 20, X1 - 6, terms.length, 0.42),
      y = sc(0, 100, Y1, Y0);
    let o = [0, 25, 50, 75, 100].map(v => line(X0 + 16, y(v), X1 - 6, y(v), 'gl') + txt(X0 + 10, y(v) + 3.5, v + '%', 'lb', 'end')).join('');
    terms.forEach((t, i) => {
      let acc = 0;
      rows.forEach((r, ri) => {
        const h = (Y1 - Y0) * r[i] / 100;
        o += rect(b.at(i), y(acc + r[i]), b.bw, h, 'f' + (ri + 1), t + ' \u00b7 ' + names[ri] + ' \u00b7 ' + r[i] + '% of enquiries', 2);
        if (h > 20) o += txt(b.mid(i), y(acc + r[i]) + h / 2 + 4, r[i] + '%', ri < 2 ? 'vlw xs' : 'vl xs');
        acc += r[i];
      });
      o += txt(b.mid(i), LY, t);
    });
    return S(o, W, H) + leg(names.map((n, i) => ['sw-c' + (i + 1), n]));
  });
  def('lead-upset', () => {
    const sets = ['Attended an event', 'Requested info', 'Opened 3+ emails'];
    const combos = [[[0, 1, 2], 480], [[1, 2], 1240], [[0, 1], 620], [[2], 1860], [[1], 2240], [[0, 2], 310], [[0], 540]];
    const b = band(X0 + 96, X1 - 6, combos.length, 0.3),
      y = sc(0, 2400, 110, Y0);
    let o = [0, 800, 1600, 2400].map(v => line(X0 + 92, y(v), X1 - 6, y(v), 'gl') + txt(X0 + 86, y(v) + 3.5, v ? v / 1000 + 'k' : '0', 'lb', 'end')).join('');
    combos.forEach((c, i) => {
      o += rect(b.at(i), y(c[1]), b.bw, 110 - y(c[1]), c[0].length === 3 ? 'fm' : 'f1', c[0].map(s => sets[s]).join(' + ') + ' \u00b7 ' + c[1].toLocaleString() + ' enquiries', 3);
    });
    sets.forEach((s, si) => {
      const yy = 138 + si * 26;
      o += txt(X0 + 88, yy + 4, s, 'lb', 'end');
      combos.forEach((c, i) => {
        const on = c[0].includes(si);
        o += circ(b.mid(i), yy, 6, on ? 'fk' : 'fg', on ? s + ' \u00b7 in this combination' : s + ' \u00b7 not in this combination');
      });
      if (si < 2) combos.forEach((c, i) => {
        if (c[0].includes(si) && c[0].includes(si + 1)) o += line(b.mid(i), yy, b.mid(i), yy + 26, 'conn2');
      });
    });
    return S(o, W, 214);
  });
  function leg(items) {
    return '<div class="vzleg">' + items.map(([c, n]) => `<span><i class="${c}"></i>${n}</span>`).join('') + '</div>';
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "preview/dataviz/viz-leads.js", error: String((e && e.message) || e) }); }

// preview/dataviz/viz-reputation.js
try { (() => {
/* 46–50 · Reputation & reviews */
(function () {
  const {
    def,
    S,
    rect,
    circ,
    line,
    txt,
    poly,
    path,
    sc,
    grid,
    band,
    d,
    arcp,
    pol
  } = VZ;
  const W = 380,
    H = 232,
    X0 = 46,
    X1 = 370,
    Y0 = 20,
    Y1 = 186,
    LY = 204;
  def('rep-control', () => {
    const wk = 16,
      vals = [4.31, 4.28, 4.34, 4.22, 4.36, 4.41, 4.29, 4.18, 4.12, 4.02, 3.94, 4.08, 4.21, 4.33, 4.38, 4.42];
    const mean = 4.25,
      ucl = 4.55,
      lcl = 3.95;
    const x = sc(0, wk - 1, X0, X1 - 8),
      y = sc(3.8, 4.7, Y1, Y0);
    let o = rect(X0, y(ucl), X1 - 8 - X0, y(lcl) - y(ucl), 'zone', '', 0);
    o += line(X0, y(mean), X1 - 8, y(mean), 'meanl') + line(X0, y(ucl), X1 - 8, y(ucl), 'gl dash') + line(X0, y(lcl), X1 - 8, y(lcl), 'gl dash');
    o += txt(X1 - 4, y(ucl) + 3.5, 'UCL', 'lbz', 'start') + txt(X1 - 4, y(lcl) + 3.5, 'LCL', 'lbz', 'start') + txt(X1 - 4, y(mean) + 3.5, 'mean', 'lbz', 'start');
    o += [3.8, 4.0, 4.2, 4.4, 4.6].map(v => txt(X0 - 8, y(v) + 3.5, v.toFixed(1), 'lb', 'end')).join('');
    o += poly(vals.map((v, i) => [x(i), y(v)]), 'km');
    vals.forEach((v, i) => {
      const out = v < lcl || v > ucl;
      o += circ(x(i), y(v), out ? 6 : 4.6, out ? 'fc' : 'fm', 'Week ' + (i + 18) + ' \u00b7 ' + v.toFixed(2) + ' average rating' + (v < mean - 0.2 ? ' \u00b7 below the process mean' : ''));
    });
    o += [0, 5, 10, 15].map(i => txt(x(i), LY, 'W' + (i + 18))).join('');
    return S(o, W, H);
  });
  def('rep-likert', () => {
    // [very positive, positive, neutral, negative, very negative]
    const rows = [['Teaching quality', 28, 34, 24, 9, 5], ['Advising & support', 12, 26, 26, 22, 14], ['Campus facilities', 19, 35, 30, 11, 5], ['Career services', 9, 22, 28, 26, 15], ['Cost & aid', 6, 16, 24, 30, 24], ['Online platform', 16, 32, 32, 14, 6]];
    const names = ['very positive', 'positive', 'neutral', 'negative', 'very negative'];
    const mid = 232,
      unit = 1.28,
      b = band(Y0, Y1 + 8, rows.length, 0.36);
    let o = line(mid, Y0 - 4, mid, Y1 + 8, 'ax');
    rows.forEach((r, i) => {
      const yy = b.at(i),
        [vp, p, n, ng, vn] = r.slice(1);
      o += txt(X0 + 84, yy + b.bw / 2 + 4, r[0], 'lb', 'end');
      const half = n / 2 * unit;
      let xr = mid + half;
      [[p, 'sv2', 1], [vp, 'sv1', 0]].forEach(([v, c, ni]) => {
        o += rect(xr, yy, v * unit, b.bw, c, r[0] + ' \u00b7 ' + v + '% ' + names[ni], 0);
        xr += v * unit;
      });
      let xl = mid - half;
      [[ng, 'sv4', 3], [vn, 'sv5', 4]].forEach(([v, c, ni]) => {
        o += rect(xl - v * unit, yy, v * unit, b.bw, c, r[0] + ' \u00b7 ' + v + '% ' + names[ni], 0);
        xl -= v * unit;
      });
      o += rect(mid - half, yy, n * unit, b.bw, 'sv3', r[0] + ' \u00b7 ' + n + '% neutral', 0);
      const net = vp + p - ng - vn;
      o += txt(xr + 6, yy + b.bw / 2 + 4, (net > 0 ? '+' : '') + net, 'vl', 'start');
    });
    const ly = LY + 4;
    o += [['sv5', 'Very neg.'], ['sv4', 'Negative'], ['sv3', 'Neutral'], ['sv2', 'Positive'], ['sv1', 'Very pos.']].map(([c, l], i) => {
      const bx = 24 + i * 70;
      return rect(bx, ly - 9, 10, 10, c, '', 2) + txt(bx + 15, ly, l, 'lb', 'start');
    }).join('');
    return S(o, W, ly + 12);
  });
  def('rep-radial', () => {
    const rows = [['Google', 1840, 'f1'], ['Niche', 920, 'f3'], ['Reddit', 640, 'f4'], ['GradReports', 410, 'f5'], ['Facebook', 280, 'f6']];
    const cx = 190,
      cy = 122,
      max = 2000;
    let o = '';
    rows.forEach((r, i) => {
      const ro = 96 - i * 17,
        ri = ro - 13;
      o += path(arcp(cx, cy, ro, ri, 0, 358), 'fg');
      o += path(arcp(cx, cy, ro, ri, 0, 358 * r[1] / max), 'mk ' + r[2], r[0] + ' \u00b7 ' + r[1].toLocaleString() + ' reviews \u00b7 ' + Math.round(r[1] / 4090 * 100) + '% of all reviews');
      o += txt(cx, cy - ro + 10, '', 'lb');
    });
    o += txt(cx, cy + 4, '4,090', 'big2') + txt(cx, cy + 20, 'reviews', 'lb');
    return S(o, W, 236) + '<div class="vzleg">' + rows.map(r => `<span><i class="${r[2].replace('f', 'sw-c')}"></i>${r[0]} ${r[1].toLocaleString()}</span>`).join('') + '</div>';
  });
  def('rep-venn', () => {
    const cx = 190,
      cy = 112;
    let o = circ(cx - 42, cy - 14, 62, 'vset f1', 'Google reviewers \u00b7 1,840 \u00b7 1,190 review only here');
    o += circ(cx + 42, cy - 14, 54, 'vset f3', 'Niche reviewers \u00b7 920 \u00b7 470 review only here');
    o += circ(cx, cy + 46, 46, 'vset f5', 'Reddit posters \u00b7 640 \u00b7 380 post only here');
    o += txt(cx - 72, cy - 34, 'Google', 'lbb') + txt(cx + 74, cy - 34, 'Niche', 'lbb') + txt(cx, cy + 80, 'Reddit', 'lbb');
    o += txt(cx, cy - 22, '210', 'vl') + txt(cx - 34, cy + 30, '160', 'vl') + txt(cx + 32, cy + 30, '90', 'vl');
    o += txt(cx, cy + 8, '44', 'vl');
    return S(o, W, 214);
  });
  def('rep-balloon', () => {
    const cols = ['Main campus', 'Downtown', 'Online'];
    const rows = [['Advising', [42, 28, 96]], ['Facilities', [88, 34, 6]], ['Teaching', [74, 52, 118]], ['Cost & aid', [96, 61, 142]], ['Career help', [38, 24, 71]], ['Platform', [12, 9, 164]]];
    const x0 = 132,
      y0 = 34,
      cw = 74,
      ch = 26,
      r = v => 4 + Math.sqrt(v) * 0.9;
    let o = cols.map((c, i) => txt(x0 + cw * i + cw / 2, 24, c, 'lb')).join('');
    rows.forEach((rw, ri) => {
      o += txt(x0 - 14, y0 + ch * ri + ch / 2 + 4, rw[0], 'lb', 'end');
      rw[1].forEach((v, ci) => {
        o += circ(x0 + cw * ci + cw / 2, y0 + ch * ri + ch / 2, r(v), v > 90 ? 'f1' : v > 40 ? 'f3' : 'f5', rw[0] + ' \u00b7 ' + cols[ci] + ' \u00b7 ' + v + ' mentions in reviews');
      });
    });
    return S(o, W, y0 + ch * rows.length + 16);
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "preview/dataviz/viz-reputation.js", error: String((e && e.message) || e) }); }

// preview/dataviz/viz-search.js
try { (() => {
/* 1–10 · Organic search & SEO */
(function () {
  const {
    def,
    S,
    rect,
    circ,
    line,
    txt,
    poly,
    path,
    area,
    sc,
    grid,
    band,
    d,
    arcp,
    pol
  } = VZ;
  const W = 380,
    H = 232,
    X0 = 46,
    X1 = 370,
    Y0 = 20,
    Y1 = 186,
    LY = 204;
  def('seo-line', () => {
    const mo = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
    const s1 = [18.2, 19.1, 17.4, 24.8, 26.2, 25.1, 23.6, 21.8, 20.4, 22.9, 28.4, 31.2];
    const s2 = [9.1, 9.6, 8.8, 12.4, 13.1, 13.8, 14.2, 13.6, 12.9, 14.8, 17.2, 19.4];
    const s3 = [4.2, 4.4, 4.1, 5.2, 5.8, 6.4, 6.9, 7.2, 7.6, 8.9, 10.4, 12.8];
    const x = sc(0, 11, X0, X1),
      y = sc(0, 34, Y1, Y0);
    const p = a => a.map((v, i) => [x(i), y(v)]);
    let o = grid(X0, X1, [0, 8.5, 17, 25.5, 34].map(y));
    o += [0, 8.5, 17, 25.5, 34].map(v => txt(X0 - 8, y(v) + 3.5, v ? v + 'k' : '0', 'lb', 'end')).join('');
    o += area(p(s1), Y1, 'ar') + poly(p(s1), 'k1') + poly(p(s2), 'k3') + poly(p(s3), 'k5');
    [s1, s2, s3].forEach((s, si) => s.forEach((v, i) => {
      o += circ(x(i), y(v), 8, 'hit', ['Nursing', 'Business', 'Education'][si] + ' · ' + mo[i] + ' · ' + v.toFixed(1) + 'k sessions');
    }));
    o += mo.map((m, i) => i % 2 === 0 ? txt(x(i), LY, m) : '').join('');
    return S(o, W, H) + leg([['k1', 'Nursing'], ['k3', 'Business'], ['k5', 'Education']]);
  });
  def('seo-stack', () => {
    const mo = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
    const rows = [[14.2, 14.8, 15.4, 16.9, 18.2, 19.6], [6.1, 6.4, 6.2, 6.8, 7.1, 7.4], [2.8, 3.1, 3.4, 4.2, 5.6, 7.2], [3.4, 3.2, 3.1, 3.0, 2.9, 2.8], [1.2, 1.4, 1.6, 2.4, 3.8, 5.1]];
    const names = ['Organic search', 'Direct', 'AI assistants', 'Paid search', 'Referral'];
    const tot = mo.map((_, i) => rows.reduce((s, r) => s + r[i], 0));
    const x = sc(0, 5, X0, X1),
      y = sc(0, 45, Y1, Y0);
    let o = grid(X0, X1, [0, 15, 30, 45].map(y)) + [0, 15, 30, 45].map(v => txt(X0 - 8, y(v) + 3.5, v ? v + 'k' : '0', 'lb', 'end')).join('');
    let base = mo.map(() => 0);
    rows.forEach((r, ri) => {
      const top = r.map((v, i) => base[i] + v);
      const up = top.map((v, i) => [x(i), y(v)]);
      const dn = base.map((v, i) => [x(i), y(v)]).reverse();
      o += path(d(up) + ' ' + d(dn).replace('M', 'L') + ' Z', 'st' + (ri + 1));
      r.forEach((v, i) => {
        o += circ(x(i), y(base[i] + v / 2), 9, 'hit', names[ri] + ' · ' + mo[i] + ' · ' + v.toFixed(1) + 'k of ' + tot[i].toFixed(1) + 'k');
      });
      base = top;
    });
    o += mo.map((m, i) => txt(x(i), LY, m)).join('');
    return S(o, W, H) + leg(names.map((n, i) => ['k' + (i + 1), n]));
  });
  def('seo-hbar', () => {
    const rows = [['/online-mba', 4820, '+18%'], ['/nursing/bsn', 3940, '+9%'], ['/admissions/apply', 3120, '\u22124%'], ['/tuition-aid', 2760, '+2%'], ['/psychology-ba', 1980, '+31%'], ['/education/med', 1420, '\u221211%'], ['/data-science-ms', 1180, '+64%']];
    const max = 5000,
      x = sc(0, max, 150, X1 - 34);
    let o = '';
    const b = band(Y0, Y1 + 10, rows.length, 0.32);
    rows.forEach((r, i) => {
      const yy = b.at(i);
      o += txt(144, yy + b.bw / 2 + 4, r[0], 'lb', 'end');
      o += rect(150, yy, x(r[1]) - 150, b.bw, i ? 'f4' : 'f1', r[0] + ' · ' + r[1].toLocaleString() + ' clicks · ' + r[2] + ' YoY', 3);
      o += txt(x(r[1]) + 6, yy + b.bw / 2 + 4, r[1].toLocaleString(), 'vl', 'start');
    });
    return S(o, W, H);
  });
  def('seo-diverge', () => {
    const rows = [['online mba no gmat', 9], ['bsn programs near me', 6], ['best online nursing', 4], ['mba cost per credit', 2], ['psychology degree online', -3], ['med programs online', -5], ['data science masters', -8]];
    const mid = 212,
      x = sc(-10, 10, X0 + 92, X1 - 6),
      b = band(Y0, Y1 + 12, rows.length, 0.34);
    let o = line(x(0), Y0, x(0), Y1 + 6, 'ax');
    rows.forEach((r, i) => {
      const yy = b.at(i),
        up = r[1] > 0;
      o += txt(X0 + 86, yy + b.bw / 2 + 4, r[0], 'lb', 'end');
      o += rect(up ? x(0) : x(r[1]), yy, Math.abs(x(r[1]) - x(0)), b.bw, up ? 'fm' : 'fc', r[0] + ' · ' + (up ? '+' : '') + r[1] + ' positions', 3);
      o += txt(up ? x(r[1]) + 5 : x(r[1]) - 5, yy + b.bw / 2 + 4, (up ? '+' : '') + r[1], 'vl', up ? 'start' : 'end');
    });
    o += txt(x(0), LY + 2, 'positions gained / lost, 30 days');
    return S(o, W, H);
  });
  def('seo-lollipop', () => {
    const rows = [['online mba', 3], ['mba no gmat', 5], ['bsn online', 7], ['rn to bsn', 11], ['med curriculum', 14], ['msw online', 19], ['ms data science', 26]];
    const x = sc(1, 30, X0 + 96, X1 - 12),
      b = band(Y0, Y1 + 12, rows.length, 0.4);
    let o = [1, 3, 10, 20, 30].map(v => line(x(v), Y0, x(v), Y1 + 6, 'gl')).join('');
    o += [1, 3, 10, 20, 30].map(v => txt(x(v), LY, '#' + v)).join('');
    rows.forEach((r, i) => {
      const yy = b.at(i) + b.bw / 2;
      o += txt(X0 + 90, yy + 4, r[0], 'lb', 'end');
      o += line(x(1), yy, x(r[1]), yy, 'stem');
      o += circ(x(r[1]), yy, 6.5, r[1] <= 3 ? 'fm' : r[1] <= 10 ? 'f3' : 'f5', r[0] + ' · position ' + r[1]);
    });
    return S(o, W, H);
  });
  def('seo-dumbbell', () => {
    const rows = [['online mba', 14, 3], ['bsn online', 19, 7], ['rn to bsn', 24, 11], ['msw online', 31, 19], ['ms data science', 38, 26], ['med online', 22, 14]];
    const x = sc(1, 40, X0 + 96, X1 - 12),
      b = band(Y0, Y1 + 12, rows.length, 0.45);
    let o = [1, 10, 20, 30, 40].map(v => line(x(v), Y0, x(v), Y1 + 6, 'gl') + txt(x(v), LY, '#' + v)).join('');
    rows.forEach((r, i) => {
      const yy = b.at(i) + b.bw / 2;
      o += txt(X0 + 90, yy + 4, r[0], 'lb', 'end');
      o += line(x(r[1]), yy, x(r[2]), yy, 'conn');
      o += circ(x(r[1]), yy, 5.5, 'fg', r[0] + ' · before refresh: position ' + r[1]);
      o += circ(x(r[2]), yy, 5.5, 'fm', r[0] + ' · after refresh: position ' + r[2]);
    });
    return S(o, W, H) + leg([['sw-g', 'Before refresh'], ['sw-m', 'After refresh']]);
  });
  def('seo-bump', () => {
    const mo = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
    const series = [['Northfield', [4, 4, 3, 3, 2, 1], 'k1'], ['Northgate', [1, 1, 2, 2, 3, 2], 'k3'], ['Harbor Inst.', [2, 3, 4, 4, 4, 3], 'k5'], ['Lakeside', [3, 2, 1, 1, 1, 4], 'k6']];
    const x = sc(0, 5, X0 + 20, X1 - 40),
      y = sc(1, 4, Y0 + 10, Y1 - 16);
    let o = [1, 2, 3, 4].map(r => txt(X0 + 6, y(r) + 4, '#' + r, 'lb', 'end')).join('');
    series.forEach(([n, r, cls]) => {
      o += poly(r.map((v, i) => [x(i), y(v)]), cls + ' bump');
      r.forEach((v, i) => {
        o += circ(x(i), y(v), 6, 'fs ' + cls.replace('k', 'f'), n + ' · ' + mo[i] + ' · rank ' + v + ' of 4');
      });
      o += txt(x(5) + 10, y(r[5]) + 4, n, 'lbb', 'start');
    });
    o += mo.map((m, i) => txt(x(i), LY, m)).join('');
    return S(o, W, H);
  });
  def('seo-scatter', () => {
    const pts = [['online mba', 8100, 62, 3], ['mba no gmat', 5400, 41, 5], ['bsn online', 12100, 74, 7], ['rn to bsn', 6600, 38, 11], ['msw online', 3600, 44, 19], ['ms data science', 2900, 58, 26], ['med curriculum', 1300, 22, 14], ['nursing prereqs', 2400, 18, 9], ['mba cost', 1900, 31, 6], ['ed leadership', 880, 16, 21]];
    const x = sc(0, 80, X0, X1 - 8),
      y = sc(0, 13000, Y1, Y0);
    let o = rect(X0, Y0, x(40) - X0, y(4000) - Y0, 'zone', '', 0);
    o += txt(x(20), Y0 + 14, 'Low difficulty, high volume', 'lbz');
    o += grid(X0, X1 - 8, [0, 4000, 8000, 13000].map(y));
    o += [0, 4000, 8000, 13000].map(v => txt(X0 - 8, y(v) + 3.5, v ? v / 1000 + 'k' : '0', 'lb', 'end')).join('');
    o += [0, 20, 40, 60, 80].map(v => txt(x(v), LY, v)).join('');
    pts.forEach(p => {
      o += circ(x(p[2]), y(p[1]), 7, p[2] < 40 && p[1] > 4000 ? 'fm' : 'f5', p[0] + ' · ' + p[1].toLocaleString() + '/mo · KD ' + p[2] + ' · position ' + p[3]);
    });
    o += txt((X0 + X1) / 2, LY + 14, 'Keyword difficulty', 'lb');
    return S(o, W, H + 10);
  });
  def('seo-pareto', () => {
    const rows = [['Thin program pages', 148], ['Missing meta description', 96], ['Duplicate title', 74], ['Broken internal link', 52], ['Slow LCP', 38], ['Orphan page', 22], ['Missing alt text', 14]];
    const tot = rows.reduce((s, r) => s + r[1], 0);
    const b = band(X0, X1 - 8, rows.length, 0.3),
      y = sc(0, 160, Y1, Y0),
      y2 = sc(0, 100, Y1, Y0);
    let o = grid(X0, X1 - 8, [0, 40, 80, 120, 160].map(y));
    o += [0, 40, 80, 120, 160].map(v => txt(X0 - 8, y(v) + 3.5, v, 'lb', 'end')).join('');
    o += [25, 50, 75, 100].map(v => txt(X1 - 2, y2(v) + 3.5, v + '%', 'lb', 'start')).join('');
    let run = 0;
    const cum = [];
    rows.forEach((r, i) => {
      o += rect(b.at(i), y(r[1]), b.bw, Y1 - y(r[1]), i < 3 ? 'f1' : 'f5', r[0] + ' · ' + r[1] + ' pages (' + Math.round(r[1] / tot * 100) + '%)', 3);
      run += r[1];
      cum.push([b.mid(i), y2(run / tot * 100)]);
      o += txt(b.mid(i), LY, r[0].split(' ')[0]);
    });
    o += poly(cum, 'km cum');
    cum.forEach((c, i) => {
      o += circ(c[0], c[1], 7, 'hit', 'Cumulative through \u201c' + rows[i][0] + '\u201d \u00b7 ' + Math.round(cum[i] && rows.slice(0, i + 1).reduce((s, r) => s + r[1], 0) / tot * 100) + '% of all issues');
    });
    return S(o, W, H);
  });
  def('seo-sunburst', () => {
    const cx = 190,
      cy = 116,
      segs = [['Nursing', 0, 92, 'f1'], ['Business', 92, 168, 'f3'], ['Education', 168, 228, 'f4'], ['Health sci.', 228, 288, 'f5'], ['Arts & sci.', 288, 360, 'f6']];
    const kids = [['BSN', 0, 40, 'f1'], ['RN to BSN', 40, 68, 'f1'], ['MSN', 68, 92, 'f1'], ['Online MBA', 92, 138, 'f3'], ['MS Finance', 138, 168, 'f3'], ['MEd', 168, 204, 'f4'], ['EdD', 204, 228, 'f4'], ['MPH', 228, 262, 'f5'], ['MHA', 262, 288, 'f5'], ['Psychology', 288, 330, 'f6'], ['Comms', 330, 360, 'f6']];
    let o = segs.map(s => path(arcp(cx, cy, 62, 26, s[1], s[2]), 'mk ' + s[3], s[0] + ' \u00b7 ' + Math.round((s[2] - s[1]) / 3.6) + '% of ranked pages')).join('');
    o += kids.map(s => path(arcp(cx, cy, 100, 66, s[1], s[2]), 'mk ' + s[3] + ' lt', s[0] + ' \u00b7 ' + Math.round((s[2] - s[1]) / 3.6) + '% of ranked pages')).join('');
    o += txt(cx, cy + 4, '412 pages', 'lbb');
    return S(o, W, H + 10);
  });
  function leg(items) {
    return '<div class="vzleg">' + items.map(([c, n]) => `<span><i class="${c}"></i>${n}</span>`).join('') + '</div>';
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "preview/dataviz/viz-search.js", error: String((e && e.message) || e) }); }

// preview/dataviz/viz-sentiment.js
try { (() => {
/* Sentiment analysis & fact checking in AI answers */
(function () {
  const {
    def,
    S,
    rect,
    circ,
    line,
    txt,
    path,
    area,
    sc,
    grid,
    d
  } = VZ;
  const W = 380,
    X0 = 46,
    X1 = 370,
    Y0 = 22,
    Y1 = 176,
    LY = 196;
  def('ai-tone', () => {
    const wk = ['W22', 'W23', 'W24', 'W25', 'W26', 'W27', 'W28', 'W29'];
    // [very positive, positive, neutral, negative, very negative] — sums to 100
    const data = [[8, 26, 30, 22, 14], [9, 24, 31, 23, 13], [11, 27, 29, 21, 12], [13, 29, 28, 19, 11], [16, 31, 27, 17, 9], [15, 30, 29, 18, 8], [19, 33, 26, 14, 8], [23, 35, 24, 12, 6]];
    const names = ['Very positive', 'Positive', 'Neutral', 'Negative', 'Very negative'];
    const cls = ['sv1', 'sv2', 'sv3', 'sv4', 'sv5'];
    const x = i => X0 + 14 + i * ((X1 - X0 - 30) / (wk.length - 1));
    const y = sc(-80, 80, Y1, Y0),
      z = y(0);
    let o = grid(X0, X1, [-80, -40, 40, 80].map(y)) + [80, 40, 40, 80].map((v, i) => txt(X0 - 8, y(i < 2 ? v : -v) + 3.5, v + '%', 'lb', 'end')).join('');
    // stack boundaries per week, neutral straddling zero
    const bnds = data.map(dd => {
      const [vp, p, n, ng, vn] = dd;
      return [n / 2 + p + vp, n / 2 + p, n / 2, -n / 2, -n / 2 - ng, -n / 2 - ng - vn];
    });
    const ribbon = (hi, lo, c, idx) => {
      const top = bnds.map((b, i) => [x(i), y(b[hi])]);
      const bot = bnds.map((b, i) => [x(i), y(b[lo])]).reverse();
      return `<path class="mk ${c}" d="${d(top)} ${d(bot).replace('M', 'L')} Z"/>`;
    };
    [[0, 1, 0], [1, 2, 1], [2, 3, 2], [3, 4, 3], [4, 5, 4]].forEach(([hi, lo, ci]) => {
      o += ribbon(hi, lo, cls[ci], ci);
    });
    o += line(X0, z, X1, z, 'conn2');
    const net = data.map(dd => dd[0] + dd[1] - dd[3] - dd[4]);
    o += path(d(net.map((v, i) => [x(i), y(v)])), 'kd');
    data.forEach((dd, i) => {
      const b = bnds[i];
      dd.forEach((v, ci) => {
        o += circ(x(i), y((b[ci] + b[ci + 1]) / 2), 7, 'hit', wk[i] + ' \u00b7 ' + names[ci].toLowerCase() + ' ' + v + '%');
      });
      o += circ(x(i), y(net[i]), 7, 'hit', wk[i] + ' \u00b7 net sentiment ' + (net[i] > 0 ? '+' : '') + net[i]);
      o += txt(x(i), LY, wk[i]);
    });
    o += txt(X1, Y0 + 10, 'Dashed: net sentiment', 'lb', 'end');
    let ly = 212;
    o += names.map((n, i) => {
      const bx = 24 + i * 72;
      return rect(bx, ly - 9, 10, 10, cls[i], '', 2) + txt(bx + 15, ly, n.replace('Very ', 'V. '), 'lb', 'start');
    }).join('');
    return S(o, W, ly + 12);
  });
  def('ai-factcheck', () => {
    const facts = [['Tuition per credit', '$685', [-4, 0, 12, 28]], ['Application deadline', '15 Jan', [0, 0, -9, 0]], ['Acceptance rate', '71%', [6, -14, 0, 22]], ['Programme length', '24 months', [0, 0, 0, -17]], ['Accreditation body', 'CCNE', [0, 0, 0, 0]]];
    const engines = ['ChatGPT', 'Gemini', 'Claude', 'Perplexity'];
    const lx = 130,
      ax0 = 168,
      ax1 = 356,
      x = sc(-40, 40, ax0, ax1);
    const y0 = 42,
      rh = 29;
    let o = [-40, -20, 0, 20, 40].map(v => line(x(v), y0 - 12, x(v), y0 + facts.length * rh - 8, v ? 'gl' : 'conn2') + txt(x(v), y0 - 18, (v > 0 ? '+' : '') + v + '%', 'lb')).join('');
    o += txt(x(0), 12, 'As published', 'lbz');
    facts.forEach(([name, truth, devs], ri) => {
      const yy = y0 + ri * rh + 4;
      o += txt(lx, yy + 4, name, 'lbb', 'end');
      o += txt(lx, yy + 17, truth, 'lb', 'end');
      devs.forEach((dv, ci) => {
        const cls = dv === 0 ? 'fm' : Math.abs(dv) >= 15 ? 'fc' : 'f4';
        o += circ(x(dv) + (dv === 0 ? (ci - 1.5) * 5 : 0), yy + 4, 5.4, cls + ' fs', engines[ci] + ' \u00b7 ' + name + ' \u00b7 ' + (dv === 0 ? 'matches the published figure (' + truth + ')' : (dv > 0 ? 'overstates' : 'understates') + ' by ' + Math.abs(dv) + '%'));
      });
    });
    const ly = y0 + facts.length * rh + 14;
    [['fm', 'Matches'], ['f4', 'Off by under 15%'], ['fc', 'Off by 15% or more']].forEach(([c, l], i) => {
      const bx = 24 + i * 118;
      o += circ(bx + 5, ly - 4, 5.4, c) + txt(bx + 16, ly, l, 'lb', 'start');
    });
    return S(o, W, ly + 12);
  });
  def('ai-claimgrid', () => {
    const engines = ['ChatGPT', 'Gemini', 'Claude', 'Perplex.', 'AI Mode'];
    const rows = [['Accreditation', [1, 1, 1, 1, 1]], ['Tuition figure', [1, 2, 3, 2, 0]], ['Deadline', [1, 1, 2, 1, 2]], ['Acceptance rate', [2, 3, 1, 3, 0]], ['Clinical placements', [1, 2, 0, 1, 0]], ['Rankings claim', [3, 3, 2, 1, 3]]];
    const mark = {
      1: ['sv1', '\u2713', 'correct and current'],
      2: ['sv4', '~', 'outdated but once true'],
      3: ['sv5', '\u2717', 'incorrect'],
      0: ['fnd', '\u2013', 'not stated']
    };
    const engWrong = engines.map((_, ci) => rows.filter(r => r[1][ci] === 3).length);
    const engOff = engines.map((_, ci) => rows.filter(r => r[1][ci] === 3 || r[1][ci] === 2).length);
    const lx = 122,
      cx0 = 148,
      cw = 44,
      y0 = 44,
      rh = 25;
    let o = engines.map((e, i) => txt(cx0 + i * cw + cw / 2, 30, e, 'lb')).join('');
    rows.forEach(([name, vals], ri) => {
      const yy = y0 + ri * rh;
      o += txt(lx, yy + 16, name, 'lbb', 'end');
      vals.forEach((v, ci) => {
        const [cls, glyph, lab] = mark[v];
        const tipAttrs = v === 3 ? ' data-tip="x" data-tip-num="' + engWrong[ci] + '" data-tip-label="of ' + rows.length + ' claims wrong \u00b7 ' + engines[ci] + '"' : v === 2 ? ' data-tip="x" data-tip-num="' + engOff[ci] + '" data-tip-label="of ' + rows.length + ' claims off \u00b7 ' + engines[ci] + '"' : ' data-tip="' + name + ' \u00b7 ' + engines[ci] + ' \u00b7 ' + lab + '"';
        o += '<rect class="mk ' + cls + '" x="' + (cx0 + ci * cw + 3) + '" y="' + (yy + 2) + '" width="' + (cw - 6) + '" height="' + (rh - 5) + '" rx="3"' + tipAttrs + '/>';
        o += txt(cx0 + ci * cw + cw / 2, yy + 16, glyph, v === 1 || v === 3 ? 'vlw' : 'vl');
      });
    });
    const ly = y0 + rows.length * rh + 18;
    [[1, 'Correct'], [2, 'Outdated'], [3, 'Incorrect'], [0, 'Not stated']].forEach(([v, l], i) => {
      const bx = 24 + i * 90,
        [cls] = mark[v];
      o += rect(bx, ly - 9, 11, 11, cls, '', 2) + txt(bx + 17, ly, l, 'lb', 'start');
    });
    return S(o, W, ly + 12);
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "preview/dataviz/viz-sentiment.js", error: String((e && e.message) || e) }); }

// preview/dataviz/viz-tables.js
try { (() => {
/* Table-based views: index, leaderboard, cited sources */
(function () {
  const {
    def,
    esc
  } = VZ;
  const tip = s => ` data-tip="${esc(s)}"`;
  const bar = (pct, max, cls) => `<div class="vbar"><u><span class="${cls || ''}" style="width:${Math.round(pct / max * 100)}%"></span></u><b>${pct}%</b></div>`;
  const spark = pts => {
    const mn = Math.min(...pts),
      mx = Math.max(...pts),
      n = pts.length;
    const d = pts.map((v, i) => (i ? 'L' : 'M') + (i * (70 / (n - 1))).toFixed(1) + ' ' + (20 - (v - mn) / (mx - mn || 1) * 16).toFixed(1)).join(' ');
    const up = pts[n - 1] >= pts[0];
    return `<svg class="tspk" viewBox="0 0 70 22" preserveAspectRatio="none"><path class="${up ? 'km' : 'kc'} thin" d="${d}"/></svg>`;
  };
  const dlt = v => `<span class="dlt ${v > 0 ? 'up' : v < 0 ? 'dn' : ''}">${v > 0 ? '+' : ''}${v === 0 ? '—' : v}</span>`;
  def('tbl-index', () => {
    const rows = [['best online MBA in Texas', 'Decision', 'Online MBA', 46, 6, [28, 31, 30, 34, 38, 41, 43, 46], 'k'], ['is an online MBA worth it', 'Discovery', 'Online MBA', 18, -3, [24, 23, 25, 22, 21, 19, 20, 18], 'd'], ['accredited BSN programs near me', 'Shortlist', 'Nursing (BSN)', 34, 2, [29, 30, 28, 31, 33, 32, 33, 34], 's'], ['cheapest accelerated BSN', 'Decision', 'Nursing (BSN)', 22, 9, [11, 13, 14, 16, 18, 19, 21, 22], 'k'], ['how long is a psychology masters', 'Discovery', 'Psychology', 12, 0, [12, 13, 11, 12, 12, 13, 12, 12], 'd'], ['MPA vs MPP which is better', 'Shortlist', 'Public health', 9, -4, [15, 14, 13, 13, 12, 11, 10, 9], 's']];
    let o = `<table class="vtbl"><thead><tr><th>Prompt</th><th>Stage</th><th>Programme</th><th>Visibility</th><th class="num">7-day</th><th>8 weeks</th></tr></thead><tbody>`;
    rows.forEach(r => {
      o += `<tr${tip(r[0] + ' \u00b7 ' + r[2] + ' \u00b7 ' + r[1] + ' \u00b7 named in ' + r[3] + '% of answers, ' + (r[4] > 0 ? '+' : '') + r[4] + ' points on last week')}>` + `<td class="pr">${esc(r[0])}</td><td><span class="chip2 ${r[6]}">${r[1]}</span></td><td class="mut">${esc(r[2])}</td>` + `<td>${bar(r[3], 50)}</td><td class="num">${dlt(r[4])}</td><td>${spark(r[5])}</td></tr>`;
    });
    return o + '</tbody></table>';
  });
  def('tbl-leaderboard', () => {
    const rows = [[1, 'Northfield University', 46, 2.2, 62, 418, 1, [34, 36, 39, 41, 43, 44, 45, 46]], [2, 'Northgate State', 21, 3.4, 41, 286, 0, [24, 23, 24, 22, 22, 21, 21, 21]], [3, 'Harbor Institute', 15, 5.6, 28, 204, -1, [19, 18, 18, 17, 16, 16, 15, 15]], [4, 'Lakeside College', 10, 4.5, 34, 142, 0, [10, 11, 10, 10, 11, 10, 10, 10]], [5, 'Fairmount University', 8, 6.1, 19, 96, 1, [5, 6, 6, 7, 7, 8, 8, 8]]];
    let o = `<table class="vtbl"><thead><tr><th class="num">#</th><th>Institution</th><th>Share of voice</th><th class="num">Avg position</th><th class="num">Sentiment</th><th class="num">Citations</th></tr></thead><tbody>`;
    rows.forEach(r => {
      const mv = r[6] > 0 ? 'up' : r[6] < 0 ? 'dn' : '';
      o += `<tr${tip(r[1] + ' \u00b7 share of voice ' + r[2] + '% \u00b7 average position ' + r[3] + ' \u00b7 sentiment ' + r[4] + '/100 \u00b7 ' + r[5] + ' citations')}>` + `<td class="num rk"><span class="mv ${mv}">${r[0]}</span></td>` + `<td class="pr${r[0] === 1 ? ' own' : ''}">${esc(r[1])}</td>` + `<td>${bar(r[2], 50, r[0] === 1 ? '' : 'alt')}</td>` + `<td class="num">${r[3].toFixed(1)}</td><td class="num">${r[4]}</td><td class="num">${r[5]}</td></tr>`;
    });
    return o + '</tbody></table>';
  });
  def('tbl-sources', () => {
    const rows = [['usnews.com', 'Ranking site', 412, [6, 14, 46, 24, 10]], ['northfield.edu', 'Our own site', 386, [41, 38, 18, 2, 1]], ['reddit.com', 'Forum', 298, [9, 17, 28, 26, 20]], ['niche.com', 'Ranking site', 184, [12, 26, 38, 16, 8]], ['nursingschools.org', 'Directory', 121, [14, 31, 40, 11, 4]], ['collegeconfidential.com', 'Forum', 96, [7, 15, 32, 28, 18]]];
    const names = ['very positive', 'positive', 'neutral', 'negative', 'very negative'];
    const max = 412;
    let o = `<table class="vtbl"><thead><tr><th>Cited source</th><th>Type</th><th class="num">Citations</th><th>Share</th><th>Tone of the answer</th></tr></thead><tbody>`;
    rows.forEach(r => {
      const stack = r[3].map((v, i) => `<i class="bsv${i + 1}" style="width:${v}%"${tip(r[0] + ' \u00b7 ' + v + '% ' + names[i])}></i>`).join('');
      o += `<tr${tip(r[0] + ' \u00b7 ' + r[1] + ' \u00b7 ' + r[2] + ' citations across 2,412 answers')}>` + `<td class="pr${r[0] === 'northfield.edu' ? ' own' : ''}">${esc(r[0])}</td><td class="mut">${r[1]}</td>` + `<td class="num">${r[2]}</td><td>${bar(Math.round(r[2] / max * 100), 100, r[0] === 'northfield.edu' ? '' : 'alt')}</td>` + `<td><div class="mstack">${stack}</div></td></tr>`;
    });
    return o + '</tbody></table>';
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "preview/dataviz/viz-tables.js", error: String((e && e.message) || e) }); }

// preview/dataviz/viz-track.js
try { (() => {
/* Prompt tracking: programme, topic, tag, stage, audience */
(function () {
  const {
    def,
    S,
    rect,
    circ,
    line,
    txt,
    path,
    sc,
    grid,
    band,
    d
  } = VZ;
  const W = 380,
    X0 = 46,
    X1 = 370,
    Y0 = 26,
    Y1 = 170,
    LY = 190;
  def('trk-parallel', () => {
    const stages = ['Discovery', 'Shortlist', 'Decision'];
    const inst = [['Northfield', [18, 34, 46], 'km'], ['Northgate', [42, 28, 19], 'k1'], ['Harbor Inst.', [31, 36, 24], 'k3'], ['Lakeside', [22, 18, 26], 'k4'], ['Fairmount', [12, 15, 31], 'k5']];
    const ax = [100, 208, 316],
      y = sc(0, 50, Y1, Y0);
    let o = ax.map((x, i) => line(x, Y0 - 6, x, Y1 + 6, 'ax') + txt(x, LY, stages[i], 'lb')).join('');
    o += [0, 10, 20, 30, 40, 50].map(v => line(ax[0], y(v), ax[2], y(v), 'gl') + txt(ax[0] - 10, y(v) + 3.5, v + '%', 'lb', 'end')).join('');
    const placed = [];
    inst.forEach(([name, vals, cls]) => {
      o += path(d(vals.map((v, i) => [ax[i], y(v)])), cls + ' bump');
      vals.forEach((v, i) => {
        o += circ(ax[i], y(v), 5.4, (cls === 'km' ? 'fm' : 'f' + cls.slice(1)) + ' fs', name + ' \u00b7 ' + stages[i] + ' prompts \u00b7 named in ' + v + '% of answers');
      });
      let ly2 = y(vals[2]) + 3.5;
      while (placed.some(p => Math.abs(p - ly2) < 11)) ly2 += 11;
      placed.push(ly2);
      o += txt(ax[2] + 9, ly2, name, 'lb', 'start');
    });
    o += txt(ax[0], 16, 'Share of answers naming each institution, by journey stage', 'lb', 'start');
    return S(o, W, 206);
  });
  def('trk-dotplot', () => {
    const progs = [['Online MBA', [26, 38, 44]], ['Nursing (BSN)', [34, 31, 22]], ['Psychology', [18, 24, 29]], ['Education', [12, 16, 14]], ['Data science', [29, 34, 41]], ['Public health', [9, 11, 18]]];
    const stages = ['Discovery', 'Shortlist', 'Decision'];
    const cls = ['q2', 'q4', 'q6'];
    const lx = 118,
      ax0 = 150,
      ax1 = 344,
      x = sc(0, 50, ax0, ax1),
      b = band(Y0 + 6, Y1 + 6, progs.length, 0.34);
    let o = [0, 10, 20, 30, 40, 50].map(v => line(x(v), Y0, x(v), Y1 + 8, 'gl') + txt(x(v), LY - 4, v + '%', 'lb')).join('');
    progs.forEach(([name, vals], ri) => {
      const yy = b.at(ri) + b.bw / 2;
      o += txt(lx, yy + 4, name, 'lbb', 'end');
      o += line(x(Math.min(...vals)), yy, x(Math.max(...vals)), yy, 'railx');
      vals.forEach((v, i) => {
        o += circ(x(v), yy, 6, cls[i] + ' fs', name + ' \u00b7 ' + stages[i] + ' \u00b7 ' + v + '% of prompts name us');
      });
    });
    const ly = LY + 12;
    o += stages.map((s, i) => {
      const bx = 118 + i * 84;
      return circ(bx, ly - 4, 6, cls[i]) + txt(bx + 11, ly, s, 'lb', 'start');
    }).join('');
    return S(o, W, ly + 12);
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "preview/dataviz/viz-track.js", error: String((e && e.message) || e) }); }

// ui_kits/manaferra-website/Footer.jsx
try { (() => {
// Footer — ink background, large wordmark + link columns

const Footer = () => {
  const cols = [{
    title: 'Services',
    items: ['AI Visibility Index', 'GEO', 'Paid Search', 'Social', 'Reddit Presence']
  }, {
    title: 'Segments',
    items: ['Online Programs', 'MBA & Graduate', 'International', 'Undergraduate']
  }, {
    title: 'Company',
    items: ['About', 'Careers', 'Insights', 'Contact']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      padding: '22px 22px 22px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--mf-ink)',
      borderRadius: 44,
      padding: '72px 60px 40px',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.6fr repeat(3, 1fr)',
      gap: 40,
      marginBottom: 60
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Wordmark, {
    height: 48,
    color: "var(--mf-mint)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24,
      fontSize: 17,
      color: 'rgb(var(--mf-white-rgb) / 0.8)',
      maxWidth: 360,
      lineHeight: 1.5,
      letterSpacing: '-0.02em'
    }
  }, "Ecosystem \u2192 Signals \u2192 Clarity. An information discovery agency for higher education."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "Work With Us"))), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.title
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      color: 'var(--mf-butter)',
      marginBottom: 18
    }
  }, c.title), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, c.items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it
  }, /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'rgb(var(--mf-white-rgb) / 0.82)',
      textDecoration: 'none',
      fontSize: 15,
      cursor: 'pointer',
      letterSpacing: '-0.01em'
    }
  }, it))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderTop: '1px solid rgb(var(--mf-white-rgb) / 0.18)',
      paddingTop: 24,
      color: 'rgb(var(--mf-white-rgb) / 0.55)',
      fontSize: 13,
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement("div", null, "\xA9 2026 Manaferra sh.p.k. \xB7 Prishtina, Kosova"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'inherit',
      textDecoration: 'none'
    }
  }, "Privacy"), /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'inherit',
      textDecoration: 'none'
    }
  }, "Terms"), /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'inherit',
      textDecoration: 'none'
    }
  }, "LinkedIn")))));
};
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/manaferra-website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/manaferra-website/Hero.jsx
try { (() => {
// Hero section with AI Visibility Index URL input

const Hero = () => {
  const [url, setUrl] = React.useState('');
  const [checking, setChecking] = React.useState(false);
  const [checked, setChecked] = React.useState(false);
  const submit = () => {
    if (!url.trim()) return;
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      setChecked(true);
    }, 900);
  };
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '22px 22px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      borderRadius: 44,
      overflow: 'hidden',
      background: 'var(--mf-ink)',
      color: '#fff',
      padding: '72px 72px 60px',
      minHeight: 620
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 0,
      top: 0,
      bottom: 0,
      width: '48%',
      background: 'linear-gradient(rgb(var(--mf-ink-rgb) / 0.30), rgb(var(--mf-ink-rgb) / 0.30)), url(' + (window.__resources && window.__resources.heroImg || '../../assets/students-discovery.png') + ') center/cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 700
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "butter"
  }, "AI VISIBILITY INDEX"), /*#__PURE__*/React.createElement("h1", {
    className: "mf-h1",
    style: {
      color: 'var(--mf-teal)',
      marginTop: 20,
      marginBottom: 22,
      fontSize: 72,
      lineHeight: 1.04,
      letterSpacing: '-0.025em'
    }
  }, "Students are finding colleges in places you're not showing up."), /*#__PURE__*/React.createElement("p", {
    className: "mf-body",
    style: {
      color: 'rgb(var(--mf-white-rgb) / 0.82)',
      fontSize: 20,
      maxWidth: 560,
      lineHeight: 1.45
    }
  }, "Check your institution's share of voice across ChatGPT, Gemini, Perplexity and Google AI Overviews \u2014 in seconds."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      background: '#fff',
      borderRadius: 16,
      border: '3px solid rgb(var(--mf-white-rgb) / 0.22)',
      height: 72,
      padding: 6,
      marginTop: 34,
      maxWidth: 620
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: url,
    onChange: e => setUrl(e.target.value),
    onKeyDown: e => e.key === 'Enter' && submit(),
    placeholder: "youruniversity.edu",
    style: {
      flex: 1,
      border: 0,
      outline: 0,
      background: 'transparent',
      fontFamily: 'var(--font-sans)',
      fontSize: 20,
      padding: '0 18px',
      color: 'var(--mf-ink)',
      letterSpacing: '-0.02em'
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: submit,
    style: {
      height: 58,
      borderRadius: 12,
      background: 'var(--mf-ink)',
      color: 'var(--mf-teal)',
      padding: '0 22px',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 16,
      border: 0,
      cursor: 'pointer',
      letterSpacing: '-0.02em'
    }
  }, checking ? 'Scanning…' : checked ? 'Scanned' : 'Show my visibility', /*#__PURE__*/React.createElement(ArrowUpRight, {
    size: 20,
    stroke: "var(--mf-mint)",
    width: 2.5
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      fontSize: 13,
      color: 'rgb(var(--mf-white-rgb) / 0.6)',
      letterSpacing: '-0.01em'
    }
  }, "Free ", /*#__PURE__*/React.createElement(Dot, null), " No email required ", /*#__PURE__*/React.createElement(Dot, null), " Results in seconds"), checked && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 30,
      padding: '22px 26px',
      background: 'var(--mf-ink-5)',
      borderRadius: 16,
      maxWidth: 620,
      border: '1px solid rgb(var(--mf-white-rgb) / 0.12)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      letterSpacing: '0.2em',
      color: 'var(--mf-butter)'
    }
  }, "PRELIMINARY"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 42,
      color: 'var(--mf-teal)',
      marginTop: 8,
      lineHeight: 1
    }
  }, "18%"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgb(var(--mf-white-rgb) / 0.75)',
      fontSize: 14,
      marginTop: 8
    }
  }, "share of voice across 12 comparison prompts \u2014 below 3 of your 5 peer institutions.")))));
};
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/manaferra-website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/manaferra-website/Intro.jsx
try { (() => {
// "The shift" — intro on a light panel with eyebrow + sub-headline + CTA

const Intro = () => /*#__PURE__*/React.createElement("section", {
  style: {
    padding: '80px 60px 60px'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 900
  }
}, /*#__PURE__*/React.createElement(Eyebrow, null, "THE SHIFT"), /*#__PURE__*/React.createElement("h2", {
  style: {
    fontFamily: 'var(--font-display)',
    fontSize: 56,
    lineHeight: 1.08,
    letterSpacing: '-0.02em',
    marginTop: 20,
    marginBottom: 24,
    color: 'var(--mf-ink)'
  }
}, "AI engines don't rank websites. They synthesize sources."), /*#__PURE__*/React.createElement("p", {
  style: {
    fontFamily: 'var(--font-sans)',
    fontSize: 20,
    lineHeight: 1.55,
    color: 'var(--mf-slate)',
    maxWidth: 760,
    letterSpacing: '-0.02em'
  }
}, "Your institution isn't showing up \u2014 not ranking lower, not appearing with a weaker description. Simply not there. We read the signals in the discovery ecosystem and turn them into a plan you can act on."), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    gap: 14,
    marginTop: 36
  }
}, /*#__PURE__*/React.createElement(Button, {
  variant: "ink"
}, "Learn More About Us"), /*#__PURE__*/React.createElement(Button, {
  variant: "outline",
  icon: false
}, "See what we do"))));
window.Intro = Intro;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/manaferra-website/Intro.jsx", error: String((e && e.message) || e) }); }

// ui_kits/manaferra-website/Method.jsx
try { (() => {
// Numbered three-step method on a dark panel

const steps = [{
  t: 'Diagnose the ecosystem',
  b: 'We map where your prospects go — Google, AI engines, Reddit, TikTok, peer forums — and measure where you currently appear.'
}, {
  t: 'Prioritize the source gaps',
  b: 'We pinpoint the authoritative sources that AI synthesizes from, and prioritize the ones that move the most share of voice.'
}, {
  t: 'Build a GEO strategy',
  b: 'We write, publish, and distribute — then measure monthly, adjust quarterly, and compound your visibility.'
}];
const MethodRow = ({
  n,
  t,
  b,
  open,
  onOpen
}) => /*#__PURE__*/React.createElement("div", {
  onClick: onOpen,
  style: {
    display: 'grid',
    gridTemplateColumns: '60px 1fr auto',
    alignItems: 'start',
    padding: '26px 0',
    borderTop: '1px solid rgb(var(--mf-white-rgb) / 0.18)',
    cursor: 'pointer',
    color: '#fff'
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Step, {
  n: n
})), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'var(--font-display)',
    fontSize: 32,
    letterSpacing: '-0.01em',
    lineHeight: 1.15
  }
}, t), open && /*#__PURE__*/React.createElement("div", {
  style: {
    marginTop: 14,
    fontFamily: 'var(--font-sans)',
    fontSize: 17,
    lineHeight: 1.55,
    color: 'rgb(var(--mf-white-rgb) / 0.78)',
    letterSpacing: '-0.02em',
    maxWidth: 720
  }
}, b)), /*#__PURE__*/React.createElement("div", {
  style: {
    transform: open ? 'rotate(90deg)' : 'none',
    transition: 'transform 200ms'
  }
}, /*#__PURE__*/React.createElement(ArrowUpRight, {
  size: 26,
  stroke: "#fff",
  width: 2
})));
const Method = () => {
  const [open, setOpen] = React.useState(0);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '22px 22px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--mf-ink-3)',
      borderRadius: 44,
      padding: '72px 60px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 2fr',
      gap: 60,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "butter"
  }, "THE METHOD"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 48,
      color: 'var(--mf-teal)',
      marginTop: 16,
      lineHeight: 1.1,
      letterSpacing: '-0.02em'
    }
  }, "How we work.")), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgb(var(--mf-white-rgb) / 0.78)',
      fontSize: 18,
      lineHeight: 1.55,
      letterSpacing: '-0.02em',
      paddingTop: 30
    }
  }, "We don't run traditional SEO playbooks on a new medium. The method is built for how AI engines actually build answers.")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: '1px solid rgb(var(--mf-white-rgb) / 0.18)'
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement(MethodRow, {
    key: i,
    n: i + 1,
    t: s.t,
    b: s.b,
    open: open === i,
    onOpen: () => setOpen(open === i ? -1 : i)
  })))));
};
window.Method = Method;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/manaferra-website/Method.jsx", error: String((e && e.message) || e) }); }

// ui_kits/manaferra-website/Nav.jsx
try { (() => {
// Top navigation — mint pill header

const Nav = ({
  onNav
}) => {
  const items = ['Services', 'Intelligence', 'Insights', 'About', 'Careers'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 22px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 32,
      background: 'var(--mf-mint)',
      borderRadius: 30,
      padding: '12px 14px 12px 26px',
      color: 'var(--mf-ink)'
    }
  }, /*#__PURE__*/React.createElement(Wordmark, {
    height: 22,
    color: "var(--mf-ink)"
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 28,
      flex: 1
    }
  }, items.map(x => /*#__PURE__*/React.createElement("a", {
    key: x,
    onClick: () => onNav && onNav(x),
    style: {
      fontSize: 15,
      color: 'var(--mf-ink)',
      textDecoration: 'none',
      fontWeight: 500,
      letterSpacing: '-0.02em',
      cursor: 'pointer'
    }
  }, x))), /*#__PURE__*/React.createElement(Button, {
    variant: "ink",
    size: "sm"
  }, "Work With Us")));
};
window.Nav = Nav;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/manaferra-website/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/manaferra-website/Primitives.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Manaferra — shared UI primitives
// Button with the signature right-side icon tile, eyebrow, chip, arrow icon.

const ArrowUpRight = ({
  size = 22,
  stroke = 'currentColor',
  width = 2.5
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  width: size,
  height: size,
  fill: "none",
  stroke: stroke,
  strokeWidth: width,
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /*#__PURE__*/React.createElement("path", {
  d: "M7 17L17 7"
}), /*#__PURE__*/React.createElement("path", {
  d: "M8 7h9v9"
}));
const Eyebrow = ({
  children,
  tone = 'ink'
}) => {
  const color = tone === 'butter' ? 'var(--mf-butter)' : tone === 'on-dark' ? 'rgb(var(--mf-white-rgb) / 0.9)' : 'var(--mf-ink)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      letterSpacing: '0.35em',
      textTransform: 'uppercase',
      color,
      fontWeight: 400
    }
  }, children);
};
const Step = ({
  n
}) => /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'var(--font-sans)',
    fontSize: 13,
    letterSpacing: '0.2em',
    color: 'var(--mf-butter)',
    fontWeight: 400
  }
}, String(n).padStart(2, '0'));

// Button — the same thin class-picker as components/Button.jsx. Every ground, border,
// tile fill and glyph stroke lives in components.css under .btn (linked by index.html),
// so this file states no colour of its own and cannot drift from the kit.
const BTN_VARIANT = {
  primary: '',
  ink: 'ink',
  outline: 'out',
  ghost: 'ghost',
  warning: 'warning',
  danger: 'danger'
};
const BTN_SIZE = {
  lg: '',
  sm: 'sm',
  xs: 'xs',
  xxs: 'xxs'
};
const Button = ({
  variant = 'primary',
  children,
  icon = true,
  onClick,
  size = 'lg',
  surf = false,
  type = 'button',
  className = '',
  ...rest
}) => {
  const iconOnly = icon === 'only';
  const cls = ['btn', BTN_VARIANT[variant] ?? '', BTN_SIZE[size] ?? '', surf ? 'surf' : '', iconOnly ? 'io' : icon ? '' : 'plain', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    className: cls,
    onClick: onClick
  }, rest), !iconOnly && /*#__PURE__*/React.createElement("span", null, children), icon && /*#__PURE__*/React.createElement("span", {
    className: "tile"
  }, /*#__PURE__*/React.createElement(ArrowUpRight, null)));
};
const Chip = ({
  children,
  tone = 'mint'
}) => {
  const bg = tone === 'mint' ? 'var(--mf-mint-200)' : tone === 'dark' ? 'var(--mf-mint-800)' : tone === 'outline' ? 'transparent' : 'var(--mf-cream)';
  const color = tone === 'dark' ? 'var(--mf-cream)' : 'var(--mf-ink)';
  const border = tone === 'outline' ? '1px solid rgb(var(--mf-white-rgb) / 0.3)' : 'none';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: bg,
      color,
      border,
      padding: '6px 14px',
      borderRadius: 999,
      fontSize: 13,
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      letterSpacing: '-0.01em'
    }
  }, children);
};

// Dot divider used between inline metadata
const Dot = () => /*#__PURE__*/React.createElement("span", {
  style: {
    display: 'inline-block',
    width: 3,
    height: 3,
    borderRadius: 999,
    background: 'currentColor',
    opacity: 0.4,
    margin: '0 10px',
    verticalAlign: 'middle'
  }
});

// Wordmark — official Manaferra logotype (no TM), colour via `color`
const Wordmark = ({
  height = 26,
  color = 'var(--mf-ink)'
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 933 142",
  height: height,
  width: height * (933 / 142),
  fill: color,
  xmlns: "http://www.w3.org/2000/svg",
  style: {
    display: 'block'
  },
  role: "img",
  "aria-label": "Manaferra"
}, /*#__PURE__*/React.createElement("path", {
  d: "M0 0.06V19.88H19.82V140.32H39.68V28.3L75.89 140.33H101L137.21 28.3V140.33H157.04V0H126.09L88.44 117.61L50.81 0L0 0.06Z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M703.232 62.96V140.33H723.422V63.17C723.422 53.59 726.852 50.06 736.112 50.06H761.702V31.74H736.292C714.992 31.74 703.232 42.84 703.232 62.99V62.96Z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M765.57 62.96V140.33H785.76V63.17C785.76 53.59 789.19 50.06 798.45 50.06H824.04V31.74H798.63C777.33 31.74 765.57 42.84 765.57 62.99V62.96Z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M580.121 0V18.03H560.931C551.751 18.03 548.351 21.51 548.351 30.94V36.98H571.611V55.47H548.351V138.67H528.331V30.76C528.341 10.92 540.001 0 561.111 0H580.121Z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M257.336 139.49V121.76C250.476 133.53 235.446 140.32 221.066 140.32C192.756 140.32 168.656 118.59 168.656 85.0801C168.656 51.5701 192.766 30.0601 221.066 30.0601C235.446 30.0601 250.256 36.1701 257.336 48.1701V31.7301H277.236V139.48H257.336V139.49ZM257.106 84.8601C257.106 62.2201 239.636 50.2201 222.826 50.2201C204.246 50.2201 189.206 64.0301 189.206 84.8601C189.206 105.69 204.246 120.18 222.826 120.18C241.406 120.18 257.106 107.28 257.106 84.8601Z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M912.731 139.49V121.76C905.881 133.53 890.841 140.32 876.461 140.32C848.151 140.32 824.041 118.59 824.041 85.0801C824.041 51.5701 848.151 30.0601 876.461 30.0601C890.841 30.0601 905.651 36.1701 912.731 48.1701V31.7301H932.641V139.48H912.731V139.49ZM912.501 84.8601C912.501 62.2201 895.031 50.2201 878.221 50.2201C859.641 50.2201 844.601 64.0301 844.601 84.8601C844.601 105.69 859.641 120.18 878.221 120.18C896.801 120.18 912.501 107.28 912.501 84.8601Z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M492.259 139.49V121.76C485.399 133.53 470.369 140.32 455.989 140.32C427.679 140.32 403.579 118.59 403.579 85.0801C403.579 51.5701 427.689 30.0601 455.989 30.0601C470.369 30.0601 485.179 36.1701 492.259 48.1701V31.7301H512.159V139.48H492.259V139.49ZM492.039 84.8601C492.039 62.2201 474.569 50.2201 457.759 50.2201C439.179 50.2201 424.139 64.0301 424.139 84.8601C424.139 105.69 439.179 120.18 457.759 120.18C476.339 120.18 492.039 107.28 492.039 84.8601Z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M687.041 86.54C687.041 53.03 664.571 31.74 634.381 31.74C604.191 31.74 580.121 53.02 580.121 86.54C580.121 120.06 604.181 142 634.381 142C654.191 142 672.521 133.43 682.011 116.16C683.901 113.05 685.571 109.31 686.221 106.92H665.341C659.211 117.56 647.781 123.44 635.071 123.44C616.911 123.44 603.291 112.56 600.791 94.69H686.831C687.061 92.2 687.061 89.03 687.061 86.54H687.041ZM600.791 78.6C603.281 60.71 616.911 50.3 634.391 50.3C651.871 50.3 664.131 60.71 666.631 78.6H600.791Z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M391.963 75.67V139.25H371.713V79.06C371.713 74.06 371.083 69.61 369.823 65.72C368.543 61.84 366.633 58.53 364.053 55.8C358.893 50.22 351.863 47.48 343.123 47.48C338.743 47.48 334.793 48.17 331.263 49.55C327.743 50.93 324.643 53.01 322.003 55.79C316.833 61.24 314.323 69.06 314.323 79.06V139.25H293.873V31.8H314.323V46.35L316.313 43.94C319.913 39.57 324.473 36.16 330.023 33.7C335.723 31.24 341.743 30.01 348.093 30.01C356.563 30.01 364.083 31.77 370.663 35.26C377.363 38.74 382.573 43.89 386.323 50.73C390.063 57.56 391.953 65.86 391.953 75.67H391.963Z"
}));
Object.assign(window, {
  ArrowUpRight,
  Wordmark,
  Eyebrow,
  Step,
  Button,
  Chip,
  Dot
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/manaferra-website/Primitives.jsx", error: String((e && e.message) || e) }); }

// ui_kits/manaferra-website/Proof.jsx
try { (() => {
// Proof band — three oversized stats with butter underline

const stats = [{
  num: '+312%',
  cap: 'AI share of voice across 14 comparison prompts'
}, {
  num: '-38%',
  cap: 'Cost per enrolled inquiry, year over year'
}, {
  num: '2.4x',
  cap: 'Qualified application growth for online MBA partners'
}];
const Proof = () => /*#__PURE__*/React.createElement("section", {
  style: {
    padding: '80px 60px 60px'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 820,
    marginBottom: 54
  }
}, /*#__PURE__*/React.createElement(Eyebrow, null, "PROOF"), /*#__PURE__*/React.createElement("h2", {
  style: {
    fontFamily: 'var(--font-display)',
    fontSize: 48,
    lineHeight: 1.1,
    letterSpacing: '-0.02em',
    marginTop: 16,
    marginBottom: 0,
    color: 'var(--mf-ink)'
  }
}, "Built on intelligence no other higher-ed agency has.")), /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 60
  }
}, stats.map(s => /*#__PURE__*/React.createElement("div", {
  key: s.num,
  style: {
    borderTop: '1px solid rgb(var(--mf-ink-rgb) / 0.17)',
    paddingTop: 24
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'var(--font-display)',
    fontSize: 92,
    color: 'var(--mf-teal)',
    letterSpacing: '-0.035em',
    lineHeight: 1,
    marginBottom: 14
  }
}, s.num), /*#__PURE__*/React.createElement("div", {
  style: {
    height: 3,
    width: 56,
    background: 'var(--mf-butter)',
    marginBottom: 20
  }
}), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'var(--font-sans)',
    fontSize: 18,
    lineHeight: 1.4,
    color: 'var(--mf-ink)',
    letterSpacing: '-0.02em',
    maxWidth: 240
  }
}, s.cap)))));
window.Proof = Proof;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/manaferra-website/Proof.jsx", error: String((e && e.message) || e) }); }

// ui_kits/manaferra-website/Services.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Three-up service tiles on a dark background

const serviceList = [{
  title: 'Online Programs',
  body: 'National competition, AI-driven discovery, and high-intent comparison behavior.',
  icon: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M22 10v6M2 10l10-5 10 5-10 5z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"
  }))
}, {
  title: 'MBA & Graduate',
  body: 'High-stakes decisions, long research cycles, and dense peer comparison.',
  icon: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "6",
    width: "18",
    height: "14",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 12h18"
  }))
}, {
  title: 'International Recruitment',
  body: 'Multilingual discovery, Reddit communities, and regional AI surfaces.',
  icon: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"
  }))
}];
const ServiceTile = ({
  title,
  body,
  icon,
  tone
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    background: tone,
    borderRadius: 30,
    padding: 32,
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
    minHeight: 380,
    position: 'relative',
    overflow: 'hidden'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 86,
    height: 82,
    background: 'var(--mf-mint)',
    borderRadius: '0 0 30px 0',
    display: 'grid',
    placeItems: 'center'
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    width: 38,
    height: 38,
    color: 'var(--mf-ink)'
  }
}, icon)), /*#__PURE__*/React.createElement("div", {
  style: {
    height: 100
  }
}), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'var(--font-display)',
    fontSize: 34,
    lineHeight: 1.12,
    letterSpacing: '-0.01em'
  }
}, title), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'var(--font-sans)',
    fontSize: 17,
    lineHeight: 1.45,
    color: 'rgb(var(--mf-white-rgb) / 0.78)',
    letterSpacing: '-0.02em'
  }
}, body), /*#__PURE__*/React.createElement("div", {
  style: {
    marginTop: 'auto',
    paddingTop: 20
  }
}, /*#__PURE__*/React.createElement("a", {
  style: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    color: 'var(--mf-mint)',
    fontSize: 15,
    fontWeight: 500,
    textDecoration: 'none',
    cursor: 'pointer'
  }
}, "Explore this service ", /*#__PURE__*/React.createElement(ArrowUpRight, {
  size: 18,
  stroke: "var(--mf-mint)"
}))));
const Services = () => {
  const tones = ['var(--mf-ink-3)', 'var(--mf-ink-4)', 'var(--mf-ink-5)'];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '22px 22px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--mf-ink)',
      borderRadius: 44,
      padding: '72px 60px 72px',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginBottom: 54,
      gap: 40,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 600
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "butter"
  }, "WHAT WE DO"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 52,
      lineHeight: 1.08,
      letterSpacing: '-0.02em',
      marginTop: 18,
      color: 'var(--mf-teal)'
    }
  }, "Every channel where students decide. One agency.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 18,
      lineHeight: 1.5,
      color: 'rgb(var(--mf-white-rgb) / 0.75)',
      maxWidth: 380,
      letterSpacing: '-0.02em'
    }
  }, "We help institutions be found, trusted, and chosen \u2014 across search, AI, social, and community platforms.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 22
    }
  }, serviceList.map((s, i) => /*#__PURE__*/React.createElement(ServiceTile, _extends({
    key: s.title
  }, s, {
    tone: tones[i]
  }))))));
};
window.Services = Services;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/manaferra-website/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/manaferra-website/Who.jsx
try { (() => {
// Who we are — dark band with portrait on right

const Who = () => /*#__PURE__*/React.createElement("section", {
  style: {
    padding: '22px 22px 0'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    background: 'var(--mf-ink)',
    borderRadius: 44,
    padding: '72px 60px',
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gap: 60,
    alignItems: 'center',
    color: '#fff'
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
  tone: "butter"
}, "WHO WE ARE"), /*#__PURE__*/React.createElement("h2", {
  style: {
    fontFamily: 'var(--font-display)',
    fontSize: 56,
    lineHeight: 1.1,
    letterSpacing: '-0.02em',
    marginTop: 20,
    marginBottom: 24,
    color: 'var(--mf-teal)'
  }
}, "An information discovery agency built for higher education."), /*#__PURE__*/React.createElement("p", {
  style: {
    fontFamily: 'var(--font-sans)',
    fontSize: 19,
    lineHeight: 1.55,
    color: 'rgb(var(--mf-white-rgb) / 0.82)',
    maxWidth: 560,
    letterSpacing: '-0.02em'
  }
}, "We're based in Prishtina, Kosova \u2014 working with institutions across the US, UK, and EU. Ecosystem, signals, clarity \u2014 that's the work."), /*#__PURE__*/React.createElement("div", {
  style: {
    marginTop: 32
  }
}, /*#__PURE__*/React.createElement(Button, {
  variant: "primary"
}, "Learn More About Us"))), /*#__PURE__*/React.createElement("div", {
  style: {
    borderRadius: 30,
    overflow: 'hidden',
    aspectRatio: '1 / 1.1',
    background: 'url(' + (window.__resources && window.__resources.whoImg || '../../assets/challenge-portrait.png') + ') center/cover'
  }
})));
window.Who = Who;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/manaferra-website/Who.jsx", error: String((e && e.message) || e) }); }

__ds_ns.ArrowUpRight = __ds_scope.ArrowUpRight;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

})();
