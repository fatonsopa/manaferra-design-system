/* Manaferra dataviz core — shared geometry, marks and hover plumbing.
   Renderers register with VZ.def(id, fn) and return an SVG string. */
window.VZ = (function () {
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
  const sc = (d0, d1, r0, r1) => v => r0 + ((v - d0) / ((d1 - d0) || 1)) * (r1 - r0);
  const grid = (x0, x1, ys) => ys.map(y => line(x0, y, x1, y, 'gl')).join('');
  const ticks = (s, vals, x, fmt = v => v) => vals.map(v => txt(x, s(v) + 3.5, fmt(v), 'lb', 'end')).join('');
  const band = (x0, x1, k, inner = 0.28) => {
    const step = (x1 - x0) / k, bw = step * (1 - inner);
    return { step, bw, at: i => x0 + step * i + (step - bw) / 2, mid: i => x0 + step * (i + 0.5) };
  };
  const arcp = (cx, cy, ro, ri, a0, a1) => {
    const p = (r, a) => { const t = (a - 90) * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; };
    const [x0, y0] = p(ro, a0), [x1, y1] = p(ro, a1), [x2, y2] = p(ri, a1), [x3, y3] = p(ri, a0), lg = (a1 - a0) > 180 ? 1 : 0;
    return `M${n(x0)} ${n(y0)}A${ro} ${ro} 0 ${lg} 1 ${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}A${ri} ${ri} 0 ${lg} 0 ${n(x3)} ${n(y3)}Z`;
  };
  const pol = (cx, cy, r, a) => { const t = (a - 90) * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; };
  const flow = (x0, y0, x1, y1, t0, t1) => {
    const mx = (x0 + x1) / 2;
    return `M${n(x0)} ${n(y0)}C${n(mx)} ${n(y0)} ${n(mx)} ${n(y1)} ${n(x1)} ${n(y1)}` +
      `L${n(x1)} ${n(y1 + t1)}C${n(mx)} ${n(y1 + t1)} ${n(mx)} ${n(y0 + t0)} ${n(x0)} ${n(y0 + t0)}Z`;
  };
  const curve = (x0, y0, x1, y1) => { const mx = (x0 + x1) / 2; return `M${n(x0)} ${n(y0)}C${n(mx)} ${n(y0)} ${n(mx)} ${n(y1)} ${n(x1)} ${n(y1)}`; };
  const q = v => 'q' + Math.min(6, Math.max(1, v));
  const f = i => 'f' + (i % 6 + 1);
  const k = i => 'k' + (i % 6 + 1);

  function def(id, fn) { reg[id] = fn; }

  function boot() {
    document.querySelectorAll('[data-viz]').forEach(el => {
      const fn = reg[el.dataset.viz];
      try { el.innerHTML = fn ? fn() : `<div class="vempty">No renderer for <code>${esc(el.dataset.viz)}</code>.</div>`; }
      catch (e) { el.innerHTML = `<div class="vempty">${esc(el.dataset.viz)} failed to draw.</div>`; console.error(el.dataset.viz, e); }
    });
    const t = document.createElement('div');
    t.className = 'vztip'; t.hidden = true; document.body.appendChild(t);
    let cur = null;
    document.addEventListener('mousemove', e => {
      const m = e.target.closest && e.target.closest('[data-tip]');
      if (!m) { if (cur) { cur = null; t.hidden = true; } return; }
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
      const pad = 14, w = t.offsetWidth, h = t.offsetHeight;
      let x = e.clientX + pad, y = e.clientY - h - 10;
      if (x + w > innerWidth - 8) x = e.clientX - w - pad;
      if (y < 8) y = e.clientY + pad;
      t.style.transform = `translate(${x}px,${y}px)`;
    }, true);
    document.addEventListener('mouseleave', () => { t.hidden = true; cur = null; });
  }

  return { def, boot, S, rect, circ, line, txt, poly, path, area, d, sc, grid, ticks, band, arcp, pol, flow, curve, q, f, k, esc, tip, n };
})();
document.addEventListener('DOMContentLoaded', () => VZ.boot());
