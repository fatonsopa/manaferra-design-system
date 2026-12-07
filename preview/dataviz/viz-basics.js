/* The basics: column, stacked area, combo, donut */
(function () {
  const { def, S, rect, circ, line, txt, path, area, sc, grid, band, d, arcp } = VZ;
  const W = 380, X0 = 46, X1 = 370, Y0 = 22, Y1 = 172, LY = 192;

  def('col-basic', () => {
    const mo = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
    const v = [820, 940, 710, 1480, 1320, 1110, 980, 1040, 760, 690, 1260, 1610];
    const y = sc(0, 1800, Y1, Y0), b = band(X0, X1 - 6, mo.length, 0.26);
    let o = grid(X0, X1 - 6, [0, 600, 1200, 1800].map(y)) +
      [0, 600, 1200, 1800].map(t => txt(X0 - 8, y(t) + 3.5, t ? (t / 1000).toFixed(1) + 'k' : '0', 'lb', 'end')).join('');
    v.forEach((n, i) => {
      o += rect(b.at(i), y(n), b.bw, Y1 - y(n), i === v.length - 1 ? 'fm' : 'f4',
        mo[i] + ' \u00b7 ' + n.toLocaleString() + ' enquiries' + (i ? ' \u00b7 ' + (n > v[i - 1] ? '+' : '') + Math.round((n - v[i - 1]) / v[i - 1] * 100) + '% on the month before' : ''), 2);
      o += txt(b.mid(i), LY - 6, mo[i], 'lb xs');
    });
    o += txt(b.mid(v.length - 1), y(v[v.length - 1]) - 6, '1.6k', 'vl xs');
    return S(o, W, 204);
  });

  def('area-stack', () => {
    const mo = ['O', 'N', 'D', 'J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S'];
    const series = [
      ['Organic search', [3.1, 3.4, 2.9, 4.8, 4.4, 4.1, 3.8, 4.0, 3.2, 3.0, 4.6, 5.4], 'st1'],
      ['Paid search', [2.2, 2.4, 2.0, 3.1, 2.8, 2.6, 2.4, 2.5, 2.1, 1.9, 2.9, 3.2], 'st3'],
      ['AI assistants', [0.2, 0.3, 0.3, 0.5, 0.6, 0.7, 0.9, 1.1, 1.2, 1.4, 1.9, 2.4], 'st5']
    ];
    const x = i => X0 + 10 + i * ((X1 - X0 - 22) / (mo.length - 1));
    const y = sc(0, 12, Y1, Y0);
    let o = grid(X0, X1, [0, 4, 8, 12].map(y)) + [0, 4, 8, 12].map(t => txt(X0 - 8, y(t) + 3.5, t + 'k', 'lb', 'end')).join('');
    let base = mo.map(() => 0);
    series.forEach(([name, vals, cls]) => {
      const top = vals.map((v, i) => base[i] + v);
      const up = top.map((v, i) => [x(i), y(v)]);
      const dn = base.map((v, i) => [x(i), y(v)]).reverse();
      o += `<path class="mk ${cls}" d="${d(up)} ${d(dn).replace('M', 'L')} Z"/>`;
      vals.forEach((v, i) => { o += circ(x(i), y(base[i] + v / 2), 8, 'hit', name + ' \u00b7 ' + mo[i] + ' \u00b7 ' + v.toFixed(1) + 'k sessions \u00b7 ' + Math.round(v / top[i] * 100) + '% of the month'); });
      base = top;
    });
    mo.forEach((m, i) => { o += txt(x(i), LY - 4, m, 'lb xs'); });
    const ly = 204;
    o += series.map(([name, , cls], i) => {
      const bx = 46 + i * 108;
      return rect(bx, ly - 9, 10, 10, cls, '', 2) + txt(bx + 15, ly, name, 'lb', 'start');
    }).join('');
    return S(o, W, ly + 12);
  });

  def('combo-dual', () => {
    const mo = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
    const spend = [34, 38, 41, 36, 44, 52], cpe = [82, 74, 69, 78, 61, 54];
    const y1 = sc(0, 60, Y1, Y0), y2 = sc(0, 100, Y1, Y0), b = band(X0 + 4, X1 - 30, mo.length, 0.44);
    let o = grid(X0 + 4, X1 - 30, [0, 20, 40, 60].map(y1)) +
      [0, 20, 40, 60].map(t => txt(X0 - 6, y1(t) + 3.5, '\u00a3' + t + 'k', 'lb', 'end')).join('') +
      [0, 50, 100].map(t => txt(X1 - 22, y2(t) + 3.5, '\u00a3' + t, 'lb', 'start')).join('');
    spend.forEach((v, i) => {
      o += rect(b.at(i), y1(v), b.bw, Y1 - y1(v), 'f4', mo[i] + ' \u00b7 spend \u00a3' + v + 'k', 2);
      o += txt(b.mid(i), LY - 4, mo[i], 'lb');
    });
    o += path(d(cpe.map((v, i) => [b.mid(i), y2(v)])), 'km');
    cpe.forEach((v, i) => { o += circ(b.mid(i), y2(v), 5.4, 'fm fs', mo[i] + ' \u00b7 cost per enquiry \u00a3' + v + ' \u00b7 spend \u00a3' + spend[i] + 'k'); });
    o += txt(X0 + 4, Y0 - 6, 'Bars: media spend (left)', 'lb', 'start') + txt(X1 - 22, Y0 - 6, 'Line: cost per enquiry (right)', 'lb', 'end');
    return S(o, W, 204);
  });

  def('pie-donut', () => {
    const parts = [['Programme pages', 42, 'f1'], ['Resource articles', 27, 'f3'], ['Rankings & directories', 19, 'f4'], ['Press & news', 12, 'f5']];
    const cx = 104, cy = 104, ro = 70, ri = 40;
    let a = 0, o = '';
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
