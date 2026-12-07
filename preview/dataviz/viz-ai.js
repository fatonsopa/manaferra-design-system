/* 11–18 · AI visibility (AEO / GEO) */
(function () {
  const { def, S, rect, circ, line, txt, poly, path, sc, grid, band, d, arcp, pol, curve } = VZ;
  const W = 380, H = 232, X0 = 46, X1 = 370, Y0 = 20, Y1 = 186, LY = 204;

  def('ai-stream', () => {
    const wk = ['W22', 'W23', 'W24', 'W25', 'W26', 'W27', 'W28', 'W29'];
    const rows = [[31, 32, 34, 36, 39, 41, 44, 46], [28, 27, 26, 26, 24, 23, 22, 21], [18, 19, 19, 18, 17, 16, 16, 15], [12, 11, 11, 11, 11, 11, 10, 10], [11, 11, 10, 9, 9, 9, 8, 8]];
    const names = ['Northfield', 'Northgate', 'Harbor Inst.', 'Lakeside', 'Fairmount'];
    const x = sc(0, 7, X0, X1 - 6), y = sc(-50, 50, Y1, Y0);
    let o = '';
    const tops = [], bases = [];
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
      r.forEach((v, i) => { o += circ(x(i), y(base[i] + v / 2), 9, 'hit', names[ri] + ' · ' + wk[i] + ' · ' + v + '% share of answers'); });
      base = top;
    });
    o += wk.map((w, i) => txt(x(i), LY, w)).join('');
    return S(o, W, H) + leg(names.map((n, i) => ['k' + (i + 1), n]));
  });

  def('ai-matrix', () => {
    const cols = ['ChatGPT', 'Gemini', 'Claude', 'Perplexity', 'AI Mode'];
    const rows = [['Online MBA', [6, 5, 4, 5, 3]], ['Nursing (BSN)', [5, 4, 4, 3, 3]], ['Psychology', [3, 3, 2, 2, 2]], ['Education', [2, 2, 1, 2, 1]], ['Data science', [4, 3, 3, 4, 2]], ['Public health', [1, 2, 1, 1, 0]]];
    const cw = 46, ch = 24, x0 = 128, y0 = 34;
    let o = cols.map((c, i) => txt(x0 + cw * i + cw / 2, 26, c, 'lb')).join('');
    rows.forEach((r, ri) => {
      o += txt(x0 - 10, y0 + ch * ri + ch / 2 + 4, r[0], 'lb', 'end');
      r[1].forEach((v, ci) => {
        o += rect(x0 + cw * ci + 1, y0 + ch * ri + 1, cw - 3, ch - 3, v ? 'q' + v : 'fnd',
          r[0] + ' \u00b7 ' + cols[ci] + ' \u00b7 ' + (v ? (v * 16) + '% of prompts name us' : 'no answer sampled'), 3);
        o += txt(x0 + cw * ci + cw / 2 - 1, y0 + ch * ri + ch / 2 + 3, v ? v * 16 + '%' : '\u2014', (v >= 5 ? 'vlw' : 'vl') + ' xs');
      });
    });
    return S(o, W, y0 + ch * rows.length + 14) + ramp('0%', '96%');
  });

  def('ai-radar', () => {
    const ax = ['Affordable', 'Flexible', 'Accredited', 'Career outcomes', 'Support', 'Reputation'];
    const a = [78, 84, 92, 61, 70, 55], b = [62, 58, 90, 84, 52, 81];
    const cx = 190, cy = 112, R = 84;
    let o = [0.25, 0.5, 0.75, 1].map(f => path(ax.map((_, i) => pol(cx, cy, R * f, i * 60)).map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ') + ' Z', 'gl web')).join('');
    o += ax.map((_, i) => { const p = pol(cx, cy, R, i * 60); return line(cx, cy, p[0], p[1], 'gl'); }).join('');
    const poly2 = v => v.map((val, i) => pol(cx, cy, R * val / 100, i * 60));
    o += path(d(poly2(b)) + ' Z', 'shape s2') + path(d(poly2(a)) + ' Z', 'shape s1');
    poly2(a).forEach((p, i) => { o += circ(p[0], p[1], 6, 'fm', 'Northfield \u00b7 ' + ax[i] + ' \u00b7 ' + a[i] + '/100 in AI answers'); });
    poly2(b).forEach((p, i) => { o += circ(p[0], p[1], 6, 'f1', 'Northgate State \u00b7 ' + ax[i] + ' \u00b7 ' + b[i] + '/100'); });
    o += ax.map((t, i) => { const p = pol(cx, cy, R + 22, i * 60); return txt(p[0], p[1] + 4, t, 'lb'); }).join('');
    return S(o, W, 236) + leg([['sw-m', 'Northfield'], ['sw-k1', 'Northgate State']]);
  });

  def('ai-waffle', () => {
    const groups = [['Northfield', 46, 'f1'], ['Northgate', 21, 'f4'], ['Harbor Inst.', 15, 'f6'], ['Lakeside', 10, 'f2'], ['Fairmount', 8, 'f5']];
    const s = 26, gap = 4, x0 = 56, y0 = 18;
    let o = '', n = 0;
    groups.forEach(g => {
      const start = n;
      for (let i = 0; i < g[1]; i++, n++) {
        const c = Math.floor(n / 10), r = n % 10;
        o += rect(x0 + c * (s + gap), y0 + r * (s + gap), s, s, g[2], g[0] + ' \u00b7 ' + g[1] + ' of every 100 answers named first', 3);
      }
    });
    return S(o, W, y0 + 10 * (s + gap) + 6) + leg(groups.map(g => [g[2].replace('f', 'sw-c'), g[0] + ' ' + g[1] + '%']));
  });

  def('ai-arc', () => {
    const nodes = ['usnews.com', 'reddit.com', 'niche.com', 'nursingschools.org', 'northfield.edu', 'gradschools.com'];
    const links = [[0, 1, 184], [0, 2, 142], [1, 4, 96], [2, 4, 88], [0, 4, 212], [3, 4, 74], [1, 5, 46], [2, 5, 38]];
    const x = sc(0, 5, X0 + 8, X1 - 20), base = 168;
    let o = line(X0, base, X1 - 6, base, 'ax');
    links.forEach(l => {
      const x1 = x(l[0]), x2 = x(l[1]), r = Math.abs(x2 - x1) / 2, m = (x1 + x2) / 2;
      o += path(`M${x1} ${base}A${r} ${r * 0.82} 0 0 1 ${x2} ${base}`, 'mk arc',
        nodes[l[0]] + ' + ' + nodes[l[1]] + ' \u00b7 co-cited in ' + l[2] + ' answers');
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
      const a = nodes[e[0]], b = nodes[e[1]];
      return `<line class="mk ehit" x1="${a[1]}" y1="${a[2]}" x2="${b[1]}" y2="${b[2]}" data-tip="${a[0]} \u2194 ${b[0]} \u00b7 ${e[2]} co-occurrences"/>`;
    }).join('');
    o += nodes.map(n => circ(n[1], n[2], n[3], n[4], n[0] + ' \u00b7 ' + (n[3] * 18) + ' mentions')).join('');
    o += nodes.map(n => txt(n[1], n[2] + n[3] + 13, n[0], 'lb')).join('');
    return S(o, W, 236);
  });

  def('ai-beeswarm', () => {
    const pts = [];
    const seed = [12, 18, 24, 31, 33, 38, 41, 44, 46, 48, 51, 53, 55, 56, 58, 59, 61, 62, 64, 65, 66, 68, 69, 70, 71, 72, 74, 75, 76, 78, 79, 81, 82, 84, 86, 88, 91, 94];
    const x = sc(0, 100, X0 + 10, X1 - 10), rowY = 104;
    let o = [0, 25, 50, 75, 100].map(v => line(x(v), Y0 + 24, x(v), 164, 'gl') + txt(x(v), 182, v)).join('');
    const used = [];
    seed.forEach((v, i) => {
      const px = x(v);
      const order = [0, 1, -1, 2, -2, 3, -3, 4, -4];
      let lane = order.find(L => !used.some(u => Math.abs(u.x - px) < 11 && u.lane === L));
      if (lane === undefined) lane = 0;
      used.push({ x: px, lane });
      o += circ(px, rowY + lane * 12, 5.2, v >= 70 ? 'fm' : v >= 40 ? 'f4' : 'fc',
        'Answer #' + (i + 1) + ' \u00b7 sentiment ' + v + '/100 \u00b7 ' + (v >= 70 ? 'favourable' : v >= 40 ? 'neutral' : 'unfavourable'));
    });
    o += txt((X0 + X1) / 2, 198, 'Sentiment score of each sampled answer', 'lb');
    return S(o, W, 214);
  });

  def('ai-quadrant', () => {
    const pts = [['Northfield', 46, 74, 1], ['Northgate', 21, 62, 0], ['Harbor Inst.', 15, 81, 0], ['Lakeside', 10, 48, 0], ['Fairmount', 8, 66, 0], ['Ridgeway', 5, 39, 0]];
    const x = sc(0, 50, X0, X1 - 10), y = sc(20, 100, Y1, Y0);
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

  function leg(items) { return '<div class="vzleg">' + items.map(([c, n]) => `<span><i class="${c}"></i>${n}</span>`).join('') + '</div>'; }
  function ramp(lo, hi) {
    return '<div class="vzleg"><span>' + lo + '</span><span class="rampbar"><i class="q1"></i><i class="q2"></i><i class="q3"></i><i class="q4"></i><i class="q5"></i><i class="q6"></i></span><span>' + hi + '</span><span><i class="fnd"></i>not sampled</span></div>';
  }
})();
