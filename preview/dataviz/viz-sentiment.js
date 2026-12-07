/* Sentiment analysis & fact checking in AI answers */
(function () {
  const { def, S, rect, circ, line, txt, path, area, sc, grid, d } = VZ;
  const W = 380, X0 = 46, X1 = 370, Y0 = 22, Y1 = 176, LY = 196;

  def('ai-tone', () => {
    const wk = ['W22', 'W23', 'W24', 'W25', 'W26', 'W27', 'W28', 'W29'];
    // [very positive, positive, neutral, negative, very negative] — sums to 100
    const data = [[8,26,30,22,14],[9,24,31,23,13],[11,27,29,21,12],[13,29,28,19,11],[16,31,27,17,9],[15,30,29,18,8],[19,33,26,14,8],[23,35,24,12,6]];
    const names = ['Very positive', 'Positive', 'Neutral', 'Negative', 'Very negative'];
    const cls = ['sv1', 'sv2', 'sv3', 'sv4', 'sv5'];
    const x = i => X0 + 14 + i * ((X1 - X0 - 30) / (wk.length - 1));
    const y = sc(-80, 80, Y1, Y0), z = y(0);
    let o = grid(X0, X1, [-80, -40, 40, 80].map(y)) +
      [80, 40, 40, 80].map((v, i) => txt(X0 - 8, y(i < 2 ? v : -v) + 3.5, v + '%', 'lb', 'end')).join('');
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
    [[0, 1, 0], [1, 2, 1], [2, 3, 2], [3, 4, 3], [4, 5, 4]].forEach(([hi, lo, ci]) => { o += ribbon(hi, lo, cls[ci], ci); });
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
    const facts = [
      ['Tuition per credit', '$685', [-4, 0, 12, 28]],
      ['Application deadline', '15 Jan', [0, 0, -9, 0]],
      ['Acceptance rate', '71%', [6, -14, 0, 22]],
      ['Programme length', '24 months', [0, 0, 0, -17]],
      ['Accreditation body', 'CCNE', [0, 0, 0, 0]]
    ];
    const engines = ['ChatGPT', 'Gemini', 'Claude', 'Perplexity'];
    const lx = 130, ax0 = 168, ax1 = 356, x = sc(-40, 40, ax0, ax1);
    const y0 = 42, rh = 29;
    let o = [-40, -20, 0, 20, 40].map(v => line(x(v), y0 - 12, x(v), y0 + facts.length * rh - 8, v ? 'gl' : 'conn2') +
      txt(x(v), y0 - 18, (v > 0 ? '+' : '') + v + '%', 'lb')).join('');
    o += txt(x(0), 12, 'As published', 'lbz');
    facts.forEach(([name, truth, devs], ri) => {
      const yy = y0 + ri * rh + 4;
      o += txt(lx, yy + 4, name, 'lbb', 'end');
      o += txt(lx, yy + 17, truth, 'lb', 'end');
      devs.forEach((dv, ci) => {
        const cls = dv === 0 ? 'fm' : Math.abs(dv) >= 15 ? 'fc' : 'f4';
        o += circ(x(dv) + (dv === 0 ? (ci - 1.5) * 5 : 0), yy + 4, 5.4, cls + ' fs',
          engines[ci] + ' \u00b7 ' + name + ' \u00b7 ' + (dv === 0 ? 'matches the published figure (' + truth + ')' : (dv > 0 ? 'overstates' : 'understates') + ' by ' + Math.abs(dv) + '%'));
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
    const rows = [
      ['Accreditation', [1, 1, 1, 1, 1]],
      ['Tuition figure', [1, 2, 3, 2, 0]],
      ['Deadline', [1, 1, 2, 1, 2]],
      ['Acceptance rate', [2, 3, 1, 3, 0]],
      ['Clinical placements', [1, 2, 0, 1, 0]],
      ['Rankings claim', [3, 3, 2, 1, 3]]
    ];
    const mark = { 1: ['sv1', '\u2713', 'correct and current'], 2: ['sv4', '~', 'outdated but once true'], 3: ['sv5', '\u2717', 'incorrect'], 0: ['fnd', '\u2013', 'not stated'] };
    const engWrong = engines.map((_, ci) => rows.filter(r => r[1][ci] === 3).length);
    const engOff = engines.map((_, ci) => rows.filter(r => r[1][ci] === 3 || r[1][ci] === 2).length);
    const lx = 122, cx0 = 148, cw = 44, y0 = 44, rh = 25;
    let o = engines.map((e, i) => txt(cx0 + i * cw + cw / 2, 30, e, 'lb')).join('');
    rows.forEach(([name, vals], ri) => {
      const yy = y0 + ri * rh;
      o += txt(lx, yy + 16, name, 'lbb', 'end');
      vals.forEach((v, ci) => {
        const [cls, glyph, lab] = mark[v];
        const tipAttrs = v === 3
          ? ' data-tip="x" data-tip-num="' + engWrong[ci] + '" data-tip-label="of ' + rows.length + ' claims wrong \u00b7 ' + engines[ci] + '"'
          : v === 2
            ? ' data-tip="x" data-tip-num="' + engOff[ci] + '" data-tip-label="of ' + rows.length + ' claims off \u00b7 ' + engines[ci] + '"'
            : ' data-tip="' + name + ' \u00b7 ' + engines[ci] + ' \u00b7 ' + lab + '"';
        o += '<rect class="mk ' + cls + '" x="' + (cx0 + ci * cw + 3) + '" y="' + (yy + 2) + '" width="' + (cw - 6) + '" height="' + (rh - 5) + '" rx="3"' + tipAttrs + '/>';
        o += txt(cx0 + ci * cw + cw / 2, yy + 16, glyph, (v === 1 || v === 3 ? 'vlw' : 'vl'));
      });
    });
    const ly = y0 + rows.length * rh + 18;
    [[1, 'Correct'], [2, 'Outdated'], [3, 'Incorrect'], [0, 'Not stated']].forEach(([v, l], i) => {
      const bx = 24 + i * 90, [cls] = mark[v];
      o += rect(bx, ly - 9, 11, 11, cls, '', 2) + txt(bx + 17, ly, l, 'lb', 'start');
    });
    return S(o, W, ly + 12);
  });
})();
