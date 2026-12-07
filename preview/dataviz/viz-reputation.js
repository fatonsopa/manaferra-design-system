/* 46–50 · Reputation & reviews */
(function () {
  const { def, S, rect, circ, line, txt, poly, path, sc, grid, band, d, arcp, pol } = VZ;
  const W = 380, H = 232, X0 = 46, X1 = 370, Y0 = 20, Y1 = 186, LY = 204;

  def('rep-control', () => {
    const wk = 16, vals = [4.31, 4.28, 4.34, 4.22, 4.36, 4.41, 4.29, 4.18, 4.12, 4.02, 3.94, 4.08, 4.21, 4.33, 4.38, 4.42];
    const mean = 4.25, ucl = 4.55, lcl = 3.95;
    const x = sc(0, wk - 1, X0, X1 - 8), y = sc(3.8, 4.7, Y1, Y0);
    let o = rect(X0, y(ucl), X1 - 8 - X0, y(lcl) - y(ucl), 'zone', '', 0);
    o += line(X0, y(mean), X1 - 8, y(mean), 'meanl') + line(X0, y(ucl), X1 - 8, y(ucl), 'gl dash') + line(X0, y(lcl), X1 - 8, y(lcl), 'gl dash');
    o += txt(X1 - 4, y(ucl) + 3.5, 'UCL', 'lbz', 'start') + txt(X1 - 4, y(lcl) + 3.5, 'LCL', 'lbz', 'start') + txt(X1 - 4, y(mean) + 3.5, 'mean', 'lbz', 'start');
    o += [3.8, 4.0, 4.2, 4.4, 4.6].map(v => txt(X0 - 8, y(v) + 3.5, v.toFixed(1), 'lb', 'end')).join('');
    o += poly(vals.map((v, i) => [x(i), y(v)]), 'km');
    vals.forEach((v, i) => {
      const out = v < lcl || v > ucl;
      o += circ(x(i), y(v), out ? 6 : 4.6, out ? 'fc' : 'fm',
        'Week ' + (i + 18) + ' \u00b7 ' + v.toFixed(2) + ' average rating' + (v < mean - 0.2 ? ' \u00b7 below the process mean' : ''));
    });
    o += [0, 5, 10, 15].map(i => txt(x(i), LY, 'W' + (i + 18))).join('');
    return S(o, W, H);
  });

  def('rep-likert', () => {
    // [very positive, positive, neutral, negative, very negative]
    const rows = [
      ['Teaching quality', 28, 34, 24, 9, 5],
      ['Advising & support', 12, 26, 26, 22, 14],
      ['Campus facilities', 19, 35, 30, 11, 5],
      ['Career services', 9, 22, 28, 26, 15],
      ['Cost & aid', 6, 16, 24, 30, 24],
      ['Online platform', 16, 32, 32, 14, 6]
    ];
    const names = ['very positive', 'positive', 'neutral', 'negative', 'very negative'];
    const mid = 232, unit = 1.28, b = band(Y0, Y1 + 8, rows.length, 0.36);
    let o = line(mid, Y0 - 4, mid, Y1 + 8, 'ax');
    rows.forEach((r, i) => {
      const yy = b.at(i), [vp, p, n, ng, vn] = r.slice(1);
      o += txt(X0 + 84, yy + b.bw / 2 + 4, r[0], 'lb', 'end');
      const half = n / 2 * unit;
      let xr = mid + half;
      [[p, 'sv2', 1], [vp, 'sv1', 0]].forEach(([v, c, ni]) => {
        o += rect(xr, yy, v * unit, b.bw, c, r[0] + ' \u00b7 ' + v + '% ' + names[ni], 0); xr += v * unit;
      });
      let xl = mid - half;
      [[ng, 'sv4', 3], [vn, 'sv5', 4]].forEach(([v, c, ni]) => {
        o += rect(xl - v * unit, yy, v * unit, b.bw, c, r[0] + ' \u00b7 ' + v + '% ' + names[ni], 0); xl -= v * unit;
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
    const cx = 190, cy = 122, max = 2000;
    let o = '';
    rows.forEach((r, i) => {
      const ro = 96 - i * 17, ri = ro - 13;
      o += path(arcp(cx, cy, ro, ri, 0, 358), 'fg');
      o += path(arcp(cx, cy, ro, ri, 0, 358 * r[1] / max), 'mk ' + r[2],
        r[0] + ' \u00b7 ' + r[1].toLocaleString() + ' reviews \u00b7 ' + Math.round(r[1] / 4090 * 100) + '% of all reviews');
      o += txt(cx, cy - ro + 10, '', 'lb');
    });
    o += txt(cx, cy + 4, '4,090', 'big2') + txt(cx, cy + 20, 'reviews', 'lb');
    return S(o, W, 236) + '<div class="vzleg">' + rows.map(r => `<span><i class="${r[2].replace('f', 'sw-c')}"></i>${r[0]} ${r[1].toLocaleString()}</span>`).join('') + '</div>';
  });

  def('rep-venn', () => {
    const cx = 190, cy = 112;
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
    const x0 = 132, y0 = 34, cw = 74, ch = 26, r = v => 4 + Math.sqrt(v) * 0.9;
    let o = cols.map((c, i) => txt(x0 + cw * i + cw / 2, 24, c, 'lb')).join('');
    rows.forEach((rw, ri) => {
      o += txt(x0 - 14, y0 + ch * ri + ch / 2 + 4, rw[0], 'lb', 'end');
      rw[1].forEach((v, ci) => {
        o += circ(x0 + cw * ci + cw / 2, y0 + ch * ri + ch / 2, r(v), v > 90 ? 'f1' : v > 40 ? 'f3' : 'f5',
          rw[0] + ' \u00b7 ' + cols[ci] + ' \u00b7 ' + v + ' mentions in reviews');
      });
    });
    return S(o, W, y0 + ch * rows.length + 16);
  });
})();
