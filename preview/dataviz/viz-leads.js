/* 26–32 · Lead & enquiry management */
(function () {
  const { def, S, rect, circ, line, txt, poly, path, sc, grid, band, d, flow, curve } = VZ;
  const W = 380, H = 232, X0 = 46, X1 = 370, Y0 = 20, Y1 = 186, LY = 204;

  def('lead-funnel', () => {
    const st = [['Enquiries', 12400], ['Applications started', 5820], ['Applications submitted', 3140], ['Admitted', 1980], ['Deposited', 742], ['Enrolled', 688]];
    const h = 30, gap = 6, maxW = 150, cx = 268, lx = 186;
    let o = '';
    st.forEach((s, i) => {
      const w = maxW * s[1] / st[0][1], yy = Y0 + i * (h + gap), my = yy + h / 2 + 4;
      const val = s[1].toLocaleString();
      o += rect(cx - w / 2, yy, w, h, 'f' + Math.min(6, i + 1),
        s[0] + ' \u00b7 ' + val + ' \u00b7 ' + (i ? Math.round(s[1] / st[i - 1][1] * 100) + '% of previous step, ' : '') + Math.round(s[1] / st[0][1] * 100) + '% of enquiries', 3);
      o += txt(lx, my, s[0], 'lbb', 'end');
      const fits = w > val.length * 7.4 + 14;
      o += fits ? txt(cx, my, val, i < 3 ? 'vlw' : 'vl')
                : txt(cx + w / 2 + 7, my, val, 'vl', 'start');
      if (i) o += txt(X1, my, Math.round(s[1] / st[i - 1][1] * 100) + '%', 'lb', 'end');
    });
    o += txt(lx, Y0 - 6, 'Stage', 'lb', 'end') + txt(X1, Y0 - 6, 'Step rate', 'lb', 'end');
    return S(o, W, Y0 + st.length * (h + gap) + 10);
  });

  def('lead-waterfall', () => {
    const steps = [['Open pipeline, Jul 1', 4820, 'tot'], ['New enquiries', 2140, 'up'], ['Reactivated', 380, 'up'], ['Went cold', -1620, 'dn'], ['Withdrew', -540, 'dn'], ['Converted', -1180, 'dn'], ['Open, Sep 30', 4000, 'tot']];
    const b = band(X0, X1 - 6, steps.length, 0.3), y = sc(0, 8000, Y1, Y0);
    let o = grid(X0, X1 - 6, [0, 2000, 4000, 6000, 8000].map(y)) + [0, 2, 4, 6, 8].map(v => txt(X0 - 8, y(v * 1000) + 3.5, v + 'k', 'lb', 'end')).join('');
    const short = ['Open Jul 1', 'New', 'Reactivated', 'Went cold', 'Withdrew', 'Converted', 'Open Sep 30'];
    let run = 0, bars = [];
    steps.forEach((s, i) => {
      let y1, y2;
      if (s[2] === 'tot') { y1 = y(s[1]); y2 = Y1; run = s[1]; }
      else if (s[1] > 0) { y1 = y(run + s[1]); y2 = y(run); run += s[1]; }
      else { y1 = y(run); y2 = y(run + s[1]); run += s[1]; }
      bars.push([y1, y2, run]);
      o += rect(b.at(i), y1, b.bw, y2 - y1, s[2] === 'tot' ? 'f1' : s[1] > 0 ? 'fm' : 'fc',
        s[0] + ' \u00b7 ' + (s[2] === 'tot' ? s[1].toLocaleString() + ' enquiries open' : (s[1] > 0 ? '+' : '') + s[1].toLocaleString() + ' \u00b7 running total ' + run.toLocaleString()), 3);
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
    const H2 = 196, top = 16, x0 = 108, x1 = 258;
    const sh = v => v / tot * (H2 - src.length * 8);
    let o = '', sy = top, dOff = [top, top, top];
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
        o += path(flow(x0 - 42, cy, x1, dCur[j], t, t), 'mk band' + (i + 1),
          s[0] + ' \u2192 ' + dst[j][0] + ' \u00b7 ' + Math.round(s[1] * m).toLocaleString() + ' enquiries');
        cy += t; dCur[j] += t;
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
    const cw = 44, ch = 24, x0 = 84, y0 = 36;
    let o = cohorts.map((c, i) => txt(x0 + cw * i + cw / 2, 28, 'M' + i, 'lb')).join('');
    rows.forEach((r, ri) => {
      o += txt(x0 - 10, y0 + ch * ri + ch / 2 + 4, cohorts[ri], 'lb', 'end');
      r.forEach((v, ci) => {
        if (v === null) { o += rect(x0 + cw * ci + 1, y0 + ch * ri + 1, cw - 3, ch - 3, 'fnd', cohorts[ri] + ' cohort \u00b7 month ' + ci + ' \u00b7 not yet reached', 3); return; }
        const q = v >= 90 ? 6 : v >= 60 ? 5 : v >= 40 ? 4 : v >= 25 ? 3 : v >= 15 ? 2 : 1;
        o += rect(x0 + cw * ci + 1, y0 + ch * ri + 1, cw - 3, ch - 3, 'q' + q,
          cohorts[ri] + ' enquiry cohort \u00b7 month ' + ci + ' \u00b7 ' + v + '% still progressing', 3);
        o += txt(x0 + cw * ci + cw / 2, y0 + ch * ri + ch / 2 + 4, v + '%', q >= 5 ? 'vlw xs' : 'vl xs');
      });
    });
    return S(o, W, y0 + ch * rows.length + 14);
  });

  def('lead-histogram', () => {
    const bins = [['0\u20132', 420], ['3\u20135', 890], ['6\u20139', 1240], ['10\u201314', 960], ['15\u201321', 640], ['22\u201330', 380], ['31\u201345', 210], ['46+', 120]];
    const b = band(X0, X1 - 6, bins.length, 0.12), y = sc(0, 1400, Y1, Y0);
    let o = grid(X0, X1 - 6, [0, 350, 700, 1050, 1400].map(y));
    o += [0, 350, 700, 1050, 1400].map(v => txt(X0 - 8, y(v) + 3.5, v, 'lb', 'end')).join('');
    const med = b.mid(2) + b.bw / 2;
    bins.forEach((bi, i) => {
      o += rect(b.at(i), y(bi[1]), b.bw, Y1 - y(bi[1]), i === 2 ? 'fm' : 'f4',
        bi[0] + ' days \u00b7 ' + bi[1].toLocaleString() + ' applicants (' + Math.round(bi[1] / 4860 * 100) + '%)', 0);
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
    const b = band(X0 + 20, X1 - 6, terms.length, 0.42), y = sc(0, 100, Y1, Y0);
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
    const b = band(X0 + 96, X1 - 6, combos.length, 0.3), y = sc(0, 2400, 110, Y0);
    let o = [0, 800, 1600, 2400].map(v => line(X0 + 92, y(v), X1 - 6, y(v), 'gl') + txt(X0 + 86, y(v) + 3.5, v ? v / 1000 + 'k' : '0', 'lb', 'end')).join('');
    combos.forEach((c, i) => {
      o += rect(b.at(i), y(c[1]), b.bw, 110 - y(c[1]), c[0].length === 3 ? 'fm' : 'f1',
        c[0].map(s => sets[s]).join(' + ') + ' \u00b7 ' + c[1].toLocaleString() + ' enquiries', 3);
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

  function leg(items) { return '<div class="vzleg">' + items.map(([c, n]) => `<span><i class="${c}"></i>${n}</span>`).join('') + '</div>'; }
})();
