/* 41–45 · Student journey */
(function () {
  const { def, S, rect, circ, line, txt, poly, path, sc, grid, band, d, pol, curve } = VZ;
  const W = 380, H = 232, X0 = 46, X1 = 370, Y0 = 20, Y1 = 186, LY = 204;

  def('jrn-timeline', () => {
    const st = [['First touch', 'Day 0', 'AI answer or search'], ['Enquiry', 'Day 3', 'Form or chat'], ['Nurture', 'Day 4\u201328', '6 emails, 1 call'], ['Application', 'Day 31', 'Portal opened'], ['Admit', 'Day 52', 'Decision sent'], ['Deposit', 'Day 68', 'Seat confirmed']];
    const x = sc(0, 5, X0 + 14, X1 - 14), yy = 96;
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
    const cx = 190, cy = 112, R = 82;
    let o = groups.map(g => path(VZ.arcp(cx, cy, R + 12, R, g[1], g[2]), 'mk ' + g[3], g[0] + ' \u00b7 ' + Math.round((g[2] - g[1]) / 3.6) + '% of cross-programme enquiries')).join('');
    links.forEach(l => {
      const a = pol(cx, cy, R - 2, l[0]), b = pol(cx, cy, R - 2, l[1]);
      o += `<path class="mk chord" d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${cx} ${cy} ${b[0].toFixed(1)} ${b[1].toFixed(1)}" data-tip="${l[2]} enquirers asked about both areas"/>`;
    });
    o += groups.map(g => { const p = pol(cx, cy, R + 32, (g[1] + g[2]) / 2); return txt(p[0], p[1] + 4, g[0], 'lb'); }).join('');
    return S(o, W, 226);
  });

  def('jrn-tree', () => {
    const nodes = [
      ['/', 40, 104, 0], ['/programs', 138, 56, 1], ['/admissions', 138, 104, 1], ['/tuition-aid', 138, 152, 1],
      ['/online-mba', 246, 28, 2], ['/nursing', 246, 62, 2], ['/psychology', 246, 96, 2],
      ['/apply', 246, 130, 2], ['/deadlines', 246, 164, 2], ['/scholarships', 246, 196, 2]
    ];
    const edges = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [1, 6], [2, 7], [2, 8], [3, 9]];
    const depth = [412, 148, 96];
    let o = edges.map(e => {
      const a = nodes[e[0]], b = nodes[e[1]];
      return path(curve(a[1] + 8, a[2], b[1] - 8, b[2]), 'tlink');
    }).join('');
    o += nodes.map(n => circ(n[1], n[2], n[3] === 0 ? 8 : 6, n[3] === 0 ? 'fk' : n[3] === 1 ? 'f1' : 'f4',
      n[0] + ' \u00b7 depth ' + n[3] + ' \u00b7 ' + (n[3] === 0 ? '1 page' : n[3] === 1 ? 'section hub' : 'leaf page'))).join('');
    o += nodes.map(n => txt(n[1] + 14, n[2] + 4, n[0], 'lb', 'start')).join('');
    return S(o, W, 224);
  });

  def('jrn-ridgeline', () => {
    const stages = [['Awareness', [4, 9, 18, 26, 21, 12, 7, 3]], ['Consideration', [2, 6, 12, 19, 24, 20, 12, 5]], ['Application', [1, 3, 7, 13, 21, 26, 19, 10]], ['Post-admit', [1, 2, 4, 8, 14, 22, 28, 21]]];
    const x = sc(0, 7, X0 + 84, X1 - 10), rowH = 38, top = 34;
    let o = [0, 2, 4, 6].map(i => line(x(i), top - 16, x(i), top + stages.length * rowH, 'gl')).join('');
    stages.slice().reverse().forEach((s, ri) => {
      const base = top + (stages.length - 1 - ri) * rowH + 24;
      const pts = s[1].map((v, i) => [x(i), base - v * 1.2]);
      o += path(d(pts) + ` L ${x(7)} ${base} L ${x(0)} ${base} Z`, 'ridge');
      o += poly(pts, 'km thin');
      o += txt(X0 + 78, base - 4, s[0], 'lb', 'end');
      s[1].forEach((v, i) => { o += circ(x(i), base - v * 1.2, 8, 'hit', s[0] + ' \u00b7 ' + ['<30s', '30s\u20131m', '1\u20132m', '2\u20134m', '4\u20138m', '8\u201315m', '15\u201330m', '30m+'][i] + ' \u00b7 ' + v + '% of sessions'); });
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
    const s = 22, x0 = 70, y0 = 30;
    let o = days.map((d2, i) => txt(x0 - 10, y0 + i * s + s / 2 + 4, d2, 'lb', 'end')).join('');
    o += ['Jul', 'Aug', 'Sep'].map((m, i) => txt(x0 + i * s * 4.4 + 10, 22, m, 'lb', 'start')).join('');
    data.forEach(([w, d2, v]) => {
      const n = v ? v * 12 + 4 : 0;
      o += rect(x0 + w * s + 1, y0 + d2 * s + 1, s - 3, s - 3, v ? 'q' + v : 'fnd',
        'Week ' + (w + 27) + ', ' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][d2] + ' \u00b7 ' + (v ? n + ' enquiries' : 'no enquiries'), 3);
    });
    return S(o, W, y0 + 7 * s + 10) + '<div class="vzleg"><span>Fewer</span><span class="rampbar"><i class="q1"></i><i class="q2"></i><i class="q3"></i><i class="q4"></i><i class="q5"></i><i class="q6"></i></span><span>More</span><span><i class="fnd"></i>None</span></div>';
  });
})();
