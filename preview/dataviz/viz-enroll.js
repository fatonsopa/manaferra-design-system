/* 33–40 · Enrolment management */
(function () {
  const { def, S, rect, circ, line, txt, poly, path, sc, grid, band, d, arcp, pol } = VZ;
  const W = 380, H = 232, X0 = 46, X1 = 370, Y0 = 20, Y1 = 186, LY = 204;

  def('enr-bullet', () => {
    const rows = [['Online MBA', 142, 160, 118], ['BSN', 218, 200, 186], ['MEd', 64, 90, 71], ['MSW', 88, 85, 79], ['MS Data Sci.', 41, 70, 32]];
    const x = sc(0, 240, X0 + 92, X1 - 14), b = band(Y0, Y1 + 8, rows.length, 0.5);
    let o = [0, 80, 160, 240].map(v => txt(x(v), LY, v)).join('');
    rows.forEach((r, i) => {
      const yy = b.at(i), h = b.bw;
      o += txt(X0 + 86, yy + h / 2 + 4, r[0], 'lb', 'end');
      o += rect(x(0), yy, x(240) - x(0), h, 'fg', r[0] + ' \u00b7 capacity 240', 2);
      o += rect(x(0), yy, x(r[3]) - x(0), h, 'ftint', r[0] + ' \u00b7 last year at this date: ' + r[3], 2);
      o += rect(x(0), yy + h * 0.28, x(r[1]) - x(0), h * 0.44, r[1] >= r[2] ? 'fm' : 'f1',
        r[0] + ' \u00b7 ' + r[1] + ' deposits \u00b7 ' + Math.round(r[1] / r[2] * 100) + '% of the ' + r[2] + ' goal \u00b7 ' + (r[1] - r[3] > 0 ? '+' : '') + (r[1] - r[3]) + ' vs last year', 2);
      o += line(x(r[2]), yy - 2, x(r[2]), yy + h + 2, 'goal');
    });
    o += txt((X0 + X1) / 2, LY + 14, 'Deposits \u00b7 bar = actual, tick = goal, tint = last year', 'lb');
    return S(o, W, H + 10);
  });

  def('enr-gauge', () => {
    const val = 34.7, target = 38;
    const cx = 190, cy = 150, ro = 96, ri = 64;
    let o = path(arcp(cx, cy, ro, ri, -90, 90), 'fg');
    o += path(arcp(cx, cy, ro, ri, -90, -90 + 180 * val / 60), 'mk fm', 'Yield rate ' + val + '% \u00b7 ' + (val < target ? (target - val).toFixed(1) + ' points under' : 'above') + ' the ' + target + '% target');
    const ta = -90 + 180 * target / 60, p1 = pol(cx, cy, ri - 4, ta + 90), p2 = pol(cx, cy, ro + 4, ta + 90);
    o += line(p1[0], p1[1], p2[0], p2[1], 'goal');
    o += txt(cx, cy - 12, val + '%', 'big');
    o += txt(cx, cy + 10, 'admit \u2192 enrol', 'lb');
    o += txt(cx - ro - 4, cy + 16, '0%', 'lb') + txt(cx + ro + 4, cy + 16, '60%', 'lb');
    o += txt(cx, cy + 34, 'target ' + target + '% \u00b7 last year 32.1%', 'lbz');
    return S(o, W, 176);
  });

  def('enr-pictogram', () => {
    const groups = [['In-state', 42, 'f1'], ['Out-of-state', 28, 'f3'], ['Online, in-state', 18, 'f4'], ['International', 12, 'f5']];
    const cols = 14, s = 22;
    let o = '', n = 0;
    groups.forEach(g => {
      for (let i = 0; i < g[1]; i++, n++) {
        const c = n % cols, r = Math.floor(n / cols);
        const x = 52 + c * s, y = 24 + r * (s + 4);
        o += `<g class="mk ${g[2]}" data-tip="${g[0]} \u00b7 ${g[1]} of every 100 enrolled"><circle cx="${x + 7}" cy="${y + 5}" r="4.4"/><path d="M${x + 1.4} ${y + 20}c0-4.6 2.5-8 5.6-8s5.6 3.4 5.6 8z"/></g>`;
      }
    });
    return S(o, W, 24 + Math.ceil(100 / cols) * (s + 4) + 8) + leg(groups.map(g => [g[2].replace('f', 'sw-c'), g[0] + ' ' + g[1] + '%']));
  });

  def('enr-slope', () => {
    const rows = [['Online MBA', 28.4, 36.1], ['BSN', 41.2, 44.8], ['MEd', 34.6, 28.2], ['MSW', 31.8, 33.1], ['MS Data Sci.', 22.4, 19.6], ['MPH', 26.1, 30.4]];
    const xa = X0 + 96, xb = X1 - 96, y = sc(15, 48, Y1 - 6, Y0 + 6);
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
    const cw = 108, chh = 62, cols = 3;
    let o = '';
    progs.forEach((p, i) => {
      const gx = 22 + (i % cols) * cw, gy = 14 + Math.floor(i / cols) * (chh + 34);
      const max = Math.max(...p[1]);
      const x = sc(0, 7, gx, gx + cw - 26), y = sc(0, max, gy + chh, gy + 14);
      o += txt(gx, gy + 6, p[0], 'lbb', 'start');
      o += poly(p[1].map((v, j) => [x(j), y(v)]), p[2] ? 'km' : 'kc');
      o += line(gx, gy + chh, gx + cw - 26, gy + chh, 'ax');
      p[1].forEach((v, j) => { o += circ(x(j), y(v), 7, 'hit', p[0] + ' \u00b7 week ' + (j + 1) + ' \u00b7 ' + v + ' deposits'); });
      o += txt(gx + cw - 26, gy + 6, p[1][7], 'lbb', 'end');
    });
    return S(o, W, 14 + Math.ceil(progs.length / cols) * (chh + 34) + 6);
  });

  def('enr-portfolio', () => {
    const pts = [['Online MBA', 8100, 36.1, 142], ['BSN', 12100, 44.8, 218], ['MEd', 2400, 28.2, 64], ['MSW', 3600, 33.1, 88], ['MS Data Sci.', 2900, 19.6, 41], ['MPH', 1800, 30.4, 52], ['EdD', 720, 24.1, 22]];
    const x = sc(0, 14000, X0, X1 - 12), y = sc(15, 50, Y1, Y0), r = v => 5 + Math.sqrt(v) / 2.4;
    let o = rect(x(6000), Y0, x(14000) - x(6000), y(33) - Y0, 'zone', '', 0);
    o += txt(x(10000), Y0 + 14, 'Grow', 'lbz') + txt(x(2600), Y1 - 10, 'Review', 'lbz');
    o += line(x(6000), Y0, x(6000), Y1, 'gl dash') + line(X0, y(33), X1 - 12, y(33), 'gl dash');
    o += [20, 30, 40, 50].map(v => txt(X0 - 8, y(v) + 3.5, v + '%', 'lb', 'end')).join('');
    o += [0, 5000, 10000].map(v => txt(x(v), LY, v / 1000 + 'k')).join('');
    pts.forEach(p => {
      o += circ(x(p[1]), y(p[2]), r(p[3]), p[1] > 6000 && p[2] > 33 ? 'fm' : 'f1',
        p[0] + ' \u00b7 ' + p[1].toLocaleString() + ' monthly searches \u00b7 ' + p[2] + '% yield \u00b7 ' + p[3] + ' deposits');
      o += txt(x(p[1]), y(p[2]) - r(p[3]) - 6, p[0], 'lb');
    });
    o += txt((X0 + X1) / 2, LY + 14, 'Search demand \u2192   (bubble = deposits)', 'lb');
    return S(o, W, H + 10);
  });

  def('enr-gantt', () => {
    const rows = [['Search campaign live', 0, 11], ['Open houses', 2, 5], ['Application opens', 4, 8], ['Scholarship deadline', 7, 2], ['Admit letters', 8, 3], ['Deposit drive', 9, 3], ['Orientation', 11, 1]];
    const mo = ['Oct', 'Dec', 'Feb', 'Apr', 'Jun', 'Aug'];
    const x = sc(0, 12, X0 + 96, X1 - 8), b = band(Y0, Y1 + 8, rows.length, 0.36);
    let o = [0, 2, 4, 6, 8, 10].map((v, i) => line(x(v), Y0, x(v), Y1 + 4, 'gl') + txt(x(v), LY, mo[i])).join('');
    rows.forEach((r, i) => {
      const yy = b.at(i);
      o += txt(X0 + 90, yy + b.bw / 2 + 4, r[0], 'lb', 'end');
      o += rect(x(r[1]), yy, x(r[1] + r[2]) - x(r[1]), b.bw, i % 2 ? 'f4' : 'f1',
        r[0] + ' \u00b7 months ' + (r[1] + 1) + '\u2013' + (r[1] + r[2]) + ' of the cycle (' + r[2] + ' month' + (r[2] > 1 ? 's' : '') + ')', 3);
    });
    o += line(x(6.4), Y0 - 4, x(6.4), Y1 + 8, 'medv') + txt(x(6.4) + 5, Y0 + 4, 'today', 'lbz', 'start');
    return S(o, W, H);
  });

  def('enr-violin', () => {
    const progs = [['Online MBA', [3.1, 3.24, 3.38, 3.52, 3.66, 3.8], [4, 11, 26, 34, 19, 6]], ['BSN', [3.2, 3.32, 3.44, 3.56, 3.68, 3.9], [2, 8, 18, 38, 24, 10]], ['MEd', [2.9, 3.08, 3.26, 3.44, 3.62, 3.8], [7, 16, 28, 27, 16, 6]], ['MSW', [3.0, 3.16, 3.32, 3.48, 3.64, 3.8], [5, 14, 30, 29, 16, 6]]];
    const y = sc(2.8, 4.0, Y1, Y0), cw = 76;
    let o = [2.8, 3.2, 3.6, 4.0].map(v => line(X0 + 30, y(v), X1 - 8, y(v), 'gl') + txt(X0 + 24, y(v) + 3.5, v.toFixed(1), 'lb', 'end')).join('');
    progs.forEach((p, i) => {
      const cx = X0 + 74 + i * cw, maxW = 30, mx = Math.max(...p[2]);
      const left = [], right = [];
      p[1].forEach((g, j) => {
        const w = maxW * p[2][j] / mx;
        left.push([cx - w, y(g)]); right.unshift([cx + w, y(g)]);
      });
      o += path(d(left) + ' ' + d(right).replace('M', 'L') + ' Z', 'mk violin',
        p[0] + ' \u00b7 median GPA ' + p[1][3] + ' \u00b7 ' + p[2].reduce((s, v) => s + v, 0) + '% of admits between ' + p[1][0] + ' and ' + p[1][5]);
      o += line(cx - 12, y(p[1][3]), cx + 12, y(p[1][3]), 'med');
      o += txt(cx, LY, p[0].replace('Online ', ''));
    });
    o += txt(X0 + 4, Y0 - 4, 'Admitted GPA', 'lbz', 'start');
    return S(o, W, H);
  });

  function leg(items) { return '<div class="vzleg">' + items.map(([c, n]) => `<span><i class="${c}"></i>${n}</span>`).join('') + '</div>'; }
})();
