/* 1–10 · Organic search & SEO */
(function () {
  const { def, S, rect, circ, line, txt, poly, path, area, sc, grid, band, d, arcp, pol } = VZ;
  const W = 380, H = 232, X0 = 46, X1 = 370, Y0 = 20, Y1 = 186, LY = 204;

  def('seo-line', () => {
    const mo = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
    const s1 = [18.2, 19.1, 17.4, 24.8, 26.2, 25.1, 23.6, 21.8, 20.4, 22.9, 28.4, 31.2];
    const s2 = [9.1, 9.6, 8.8, 12.4, 13.1, 13.8, 14.2, 13.6, 12.9, 14.8, 17.2, 19.4];
    const s3 = [4.2, 4.4, 4.1, 5.2, 5.8, 6.4, 6.9, 7.2, 7.6, 8.9, 10.4, 12.8];
    const x = sc(0, 11, X0, X1), y = sc(0, 34, Y1, Y0);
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
    const x = sc(0, 5, X0, X1), y = sc(0, 45, Y1, Y0);
    let o = grid(X0, X1, [0, 15, 30, 45].map(y)) + [0, 15, 30, 45].map(v => txt(X0 - 8, y(v) + 3.5, v ? v + 'k' : '0', 'lb', 'end')).join('');
    let base = mo.map(() => 0);
    rows.forEach((r, ri) => {
      const top = r.map((v, i) => base[i] + v);
      const up = top.map((v, i) => [x(i), y(v)]);
      const dn = base.map((v, i) => [x(i), y(v)]).reverse();
      o += path(d(up) + ' ' + d(dn).replace('M', 'L') + ' Z', 'st' + (ri + 1));
      r.forEach((v, i) => { o += circ(x(i), y(base[i] + v / 2), 9, 'hit', names[ri] + ' · ' + mo[i] + ' · ' + v.toFixed(1) + 'k of ' + tot[i].toFixed(1) + 'k'); });
      base = top;
    });
    o += mo.map((m, i) => txt(x(i), LY, m)).join('');
    return S(o, W, H) + leg(names.map((n, i) => ['k' + (i + 1), n]));
  });

  def('seo-hbar', () => {
    const rows = [['/online-mba', 4820, '+18%'], ['/nursing/bsn', 3940, '+9%'], ['/admissions/apply', 3120, '\u22124%'], ['/tuition-aid', 2760, '+2%'], ['/psychology-ba', 1980, '+31%'], ['/education/med', 1420, '\u221211%'], ['/data-science-ms', 1180, '+64%']];
    const max = 5000, x = sc(0, max, 150, X1 - 34);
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
    const mid = 212, x = sc(-10, 10, X0 + 92, X1 - 6), b = band(Y0, Y1 + 12, rows.length, 0.34);
    let o = line(x(0), Y0, x(0), Y1 + 6, 'ax');
    rows.forEach((r, i) => {
      const yy = b.at(i), up = r[1] > 0;
      o += txt(X0 + 86, yy + b.bw / 2 + 4, r[0], 'lb', 'end');
      o += rect(up ? x(0) : x(r[1]), yy, Math.abs(x(r[1]) - x(0)), b.bw, up ? 'fm' : 'fc', r[0] + ' · ' + (up ? '+' : '') + r[1] + ' positions', 3);
      o += txt(up ? x(r[1]) + 5 : x(r[1]) - 5, yy + b.bw / 2 + 4, (up ? '+' : '') + r[1], 'vl', up ? 'start' : 'end');
    });
    o += txt(x(0), LY + 2, 'positions gained / lost, 30 days');
    return S(o, W, H);
  });

  def('seo-lollipop', () => {
    const rows = [['online mba', 3], ['mba no gmat', 5], ['bsn online', 7], ['rn to bsn', 11], ['med curriculum', 14], ['msw online', 19], ['ms data science', 26]];
    const x = sc(1, 30, X0 + 96, X1 - 12), b = band(Y0, Y1 + 12, rows.length, 0.4);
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
    const x = sc(1, 40, X0 + 96, X1 - 12), b = band(Y0, Y1 + 12, rows.length, 0.45);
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
    const x = sc(0, 5, X0 + 20, X1 - 40), y = sc(1, 4, Y0 + 10, Y1 - 16);
    let o = [1, 2, 3, 4].map(r => txt(X0 + 6, y(r) + 4, '#' + r, 'lb', 'end')).join('');
    series.forEach(([n, r, cls]) => {
      o += poly(r.map((v, i) => [x(i), y(v)]), cls + ' bump');
      r.forEach((v, i) => { o += circ(x(i), y(v), 6, 'fs ' + cls.replace('k', 'f'), n + ' · ' + mo[i] + ' · rank ' + v + ' of 4'); });
      o += txt(x(5) + 10, y(r[5]) + 4, n, 'lbb', 'start');
    });
    o += mo.map((m, i) => txt(x(i), LY, m)).join('');
    return S(o, W, H);
  });

  def('seo-scatter', () => {
    const pts = [['online mba', 8100, 62, 3], ['mba no gmat', 5400, 41, 5], ['bsn online', 12100, 74, 7], ['rn to bsn', 6600, 38, 11], ['msw online', 3600, 44, 19], ['ms data science', 2900, 58, 26], ['med curriculum', 1300, 22, 14], ['nursing prereqs', 2400, 18, 9], ['mba cost', 1900, 31, 6], ['ed leadership', 880, 16, 21]];
    const x = sc(0, 80, X0, X1 - 8), y = sc(0, 13000, Y1, Y0);
    let o = rect(X0, Y0, x(40) - X0, y(4000) - Y0, 'zone', '', 0);
    o += txt(x(20), Y0 + 14, 'Low difficulty, high volume', 'lbz');
    o += grid(X0, X1 - 8, [0, 4000, 8000, 13000].map(y));
    o += [0, 4000, 8000, 13000].map(v => txt(X0 - 8, y(v) + 3.5, v ? (v / 1000) + 'k' : '0', 'lb', 'end')).join('');
    o += [0, 20, 40, 60, 80].map(v => txt(x(v), LY, v)).join('');
    pts.forEach(p => { o += circ(x(p[2]), y(p[1]), 7, p[2] < 40 && p[1] > 4000 ? 'fm' : 'f5', p[0] + ' · ' + p[1].toLocaleString() + '/mo · KD ' + p[2] + ' · position ' + p[3]); });
    o += txt((X0 + X1) / 2, LY + 14, 'Keyword difficulty', 'lb');
    return S(o, W, H + 10);
  });

  def('seo-pareto', () => {
    const rows = [['Thin program pages', 148], ['Missing meta description', 96], ['Duplicate title', 74], ['Broken internal link', 52], ['Slow LCP', 38], ['Orphan page', 22], ['Missing alt text', 14]];
    const tot = rows.reduce((s, r) => s + r[1], 0);
    const b = band(X0, X1 - 8, rows.length, 0.3), y = sc(0, 160, Y1, Y0), y2 = sc(0, 100, Y1, Y0);
    let o = grid(X0, X1 - 8, [0, 40, 80, 120, 160].map(y));
    o += [0, 40, 80, 120, 160].map(v => txt(X0 - 8, y(v) + 3.5, v, 'lb', 'end')).join('');
    o += [25, 50, 75, 100].map(v => txt(X1 - 2, y2(v) + 3.5, v + '%', 'lb', 'start')).join('');
    let run = 0; const cum = [];
    rows.forEach((r, i) => {
      o += rect(b.at(i), y(r[1]), b.bw, Y1 - y(r[1]), i < 3 ? 'f1' : 'f5', r[0] + ' · ' + r[1] + ' pages (' + Math.round(r[1] / tot * 100) + '%)', 3);
      run += r[1]; cum.push([b.mid(i), y2(run / tot * 100)]);
      o += txt(b.mid(i), LY, r[0].split(' ')[0]);
    });
    o += poly(cum, 'km cum');
    cum.forEach((c, i) => { o += circ(c[0], c[1], 7, 'hit', 'Cumulative through \u201c' + rows[i][0] + '\u201d \u00b7 ' + Math.round(cum[i] && (rows.slice(0, i + 1).reduce((s, r) => s + r[1], 0) / tot * 100)) + '% of all issues'); });
    return S(o, W, H);
  });

  def('seo-sunburst', () => {
    const cx = 190, cy = 116, segs = [
      ['Nursing', 0, 92, 'f1'], ['Business', 92, 168, 'f3'], ['Education', 168, 228, 'f4'], ['Health sci.', 228, 288, 'f5'], ['Arts & sci.', 288, 360, 'f6']
    ];
    const kids = [
      ['BSN', 0, 40, 'f1'], ['RN to BSN', 40, 68, 'f1'], ['MSN', 68, 92, 'f1'],
      ['Online MBA', 92, 138, 'f3'], ['MS Finance', 138, 168, 'f3'],
      ['MEd', 168, 204, 'f4'], ['EdD', 204, 228, 'f4'],
      ['MPH', 228, 262, 'f5'], ['MHA', 262, 288, 'f5'],
      ['Psychology', 288, 330, 'f6'], ['Comms', 330, 360, 'f6']
    ];
    let o = segs.map(s => path(arcp(cx, cy, 62, 26, s[1], s[2]), 'mk ' + s[3], s[0] + ' \u00b7 ' + Math.round((s[2] - s[1]) / 3.6) + '% of ranked pages')).join('');
    o += kids.map(s => path(arcp(cx, cy, 100, 66, s[1], s[2]), 'mk ' + s[3] + ' lt', s[0] + ' \u00b7 ' + Math.round((s[2] - s[1]) / 3.6) + '% of ranked pages')).join('');
    o += txt(cx, cy + 4, '412 pages', 'lbb');
    return S(o, W, H + 10);
  });

  function leg(items) {
    return '<div class="vzleg">' + items.map(([c, n]) => `<span><i class="${c}"></i>${n}</span>`).join('') + '</div>';
  }
})();
