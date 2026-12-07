/* 19–25 · Paid search (Google Ads) */
(function () {
  const { def, S, rect, circ, line, txt, poly, path, sc, grid, band, d } = VZ;
  const W = 380, H = 232, X0 = 46, X1 = 370, Y0 = 20, Y1 = 186, LY = 204;

  def('ads-bubble', () => {
    const pts = [['Online MBA', 14.2, 62, 18400], ['BSN', 9.8, 104, 12600], ['RN to BSN', 7.4, 88, 8200], ['MSW', 11.6, 41, 6400], ['MS Data Sci.', 16.8, 28, 5900], ['MEd', 6.2, 54, 3800], ['MPH', 8.9, 33, 2900]];
    const x = sc(4, 18, X0, X1 - 14), y = sc(0, 120, Y1, Y0), r = v => 6 + Math.sqrt(v) / 14;
    let o = grid(X0, X1 - 14, [0, 40, 80, 120].map(y));
    o += [0, 40, 80, 120].map(v => txt(X0 - 8, y(v) + 3.5, v, 'lb', 'end')).join('');
    o += [4, 8, 12, 16].map(v => txt(x(v), LY, '$' + v)).join('');
    pts.forEach(p => {
      o += circ(x(p[1]), y(p[2]), r(p[3]), p[2] / p[1] > 8 ? 'fm' : 'f1',
        p[0] + ' \u00b7 $' + p[1].toFixed(2) + ' CPC \u00b7 ' + p[2] + ' conversions \u00b7 $' + p[3].toLocaleString() + ' spend');
      o += txt(x(p[1]), y(p[2]) - r(p[3]) - 6, p[0], 'lb');
    });
    o += txt((X0 + X1) / 2, LY + 14, 'Average CPC \u2192   (bubble = spend)', 'lb');
    return S(o, W, H + 10);
  });

  def('ads-grouped', () => {
    const cats = ['Online MBA', 'Nursing', 'Education', 'Psychology', 'Data sci.'];
    const a = [128, 96, 54, 41, 28], b = [164, 142, 48, 62, 61];
    const bd = band(X0, X1 - 8, cats.length, 0.34), y = sc(0, 180, Y1, Y0);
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
    const x = sc(0, 8, X0, X1 - 6), y = sc(0, 8000, Y1, Y0);
    let o = grid(X0, X1 - 6, [0, 2000, 4000, 6000, 8000].map(y));
    o += [0, 2000, 4000, 6000, 8000].map(t => txt(X0 - 8, y(t) + 3.5, '$' + t / 1000 + 'k', 'lb', 'end')).join('');
    const pts = [];
    v.forEach((val, i) => { pts.push([x(i), y(val)], [x(i + 1), y(val)]); });
    o += poly(pts, 'km step');
    v.forEach((val, i) => {
      o += rect(x(i), Y0, x(i + 1) - x(i), Y1 - Y0, 'hitr', wk[i] + ' \u00b7 $' + val.toLocaleString() + ' weekly budget' + (i && val !== v[i - 1] ? ' \u00b7 changed from $' + v[i - 1].toLocaleString() : ''));
      o += txt((x(i) + x(i + 1)) / 2, LY, wk[i]);
    });
    return S(o, W, H);
  });

  def('ads-box', () => {
    const rows = [['Brand', 18, 24, 31, 38, 52], ['Online MBA', 42, 58, 74, 96, 148], ['Nursing', 36, 48, 61, 78, 112], ['Education', 52, 68, 88, 124, 196], ['Competitor', 88, 124, 168, 224, 342]];
    const x = sc(0, 360, X0 + 86, X1 - 12), b = band(Y0, Y1 + 10, rows.length, 0.46);
    let o = [0, 120, 240, 360].map(v => line(x(v), Y0, x(v), Y1 + 6, 'gl') + txt(x(v), LY, '$' + v)).join('');
    rows.forEach((r, i) => {
      const yy = b.at(i), mid = yy + b.bw / 2;
      o += txt(X0 + 80, mid + 4, r[0], 'lb', 'end');
      o += line(x(r[1]), mid, x(r[5]), mid, 'whisk');
      o += line(x(r[1]), yy + 4, x(r[1]), yy + b.bw - 4, 'whisk') + line(x(r[5]), yy + 4, x(r[5]), yy + b.bw - 4, 'whisk');
      o += rect(x(r[2]), yy, x(r[4]) - x(r[2]), b.bw, 'f5',
        r[0] + ' \u00b7 median $' + r[3] + ' \u00b7 IQR $' + r[2] + '\u2013$' + r[4] + ' \u00b7 range $' + r[1] + '\u2013$' + r[5], 3);
      o += line(x(r[3]), yy, x(r[3]), yy + b.bw, 'med');
    });
    o += txt((X0 + X1) / 2, LY + 14, 'Cost per enquiry', 'lb');
    return S(o, W, H + 10);
  });

  def('ads-tornado', () => {
    const rows = [['Online MBA', 18, 26], ['Nursing', 12, 31], ['Education', 24, 14], ['Psychology', 9, 38], ['Data sci.', 31, 11]];
    const x = sc(0, 45, 0, 140), b = band(Y0, Y1 + 6, rows.length, 0.4), mid = 190;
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
    const x0 = X0, x1 = X1 - 6, y0 = Y0, y1 = Y1;
    let o = '', cx = x0;
    cols.forEach((c, ci) => {
      const cw = (x1 - x0) * c[1] / 100;
      let cy = y0;
      segs[ci].forEach((s, si) => {
        const sh = (y1 - y0) * s / 100;
        o += rect(cx + 1, cy, cw - 2, sh - 1, 'f' + (si * 2 + 1),
          c[0] + ' \u00b7 ' + names[si] + ' \u00b7 ' + s + '% of ' + c[1] + '% of spend', 2);
        if (sh > 22) o += txt(cx + cw / 2, cy + sh / 2 + 4, s + '%', 'vlw');
        cy += sh;
      });
      o += txt(cx + cw / 2, LY, c[0] + ' ' + c[1] + '%');
      cx += cw;
    });
    return S(o, W, H) + leg(names.map((n, i) => ['sw-c' + (i * 2 + 1), n]));
  });

  def('ads-scurve', () => {
    const days = 90, plan = [], act = [];
    for (let i = 0; i <= days; i += 5) {
      plan.push([i, 180000 * i / days]);
      const f = i / days;
      act.push([i, 180000 * (f < 0.4 ? f * 0.78 : f < 0.75 ? f * 0.94 : f * 1.06)]);
    }
    const x = sc(0, days, X0, X1 - 6), y = sc(0, 200000, Y1, Y0);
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

  function leg(items) { return '<div class="vzleg">' + items.map(([c, n]) => `<span><i class="${c}"></i>${n}</span>`).join('') + '</div>'; }

  def('ads-treemap', () => {
    // [name, spend £k, cost per enquiry £, row, fraction of its row]
    const rowA = [['Nursing \u00b7 generic', 26, 88], ['Online MBA \u00b7 generic', 22, 76], ['Online MBA \u00b7 brand', 14, 38]];
    const rowB = [['Data science', 13, 52], ['Psychology', 11, 64], ['Nursing \u00b7 brand', 9, 41], ['Education', 7, 58], ['Retargeting', 6, 29]];
    const X = 24, Y = 24, WD = 332, HT = 168, total = 108;
    const stepOf = c => c <= 35 ? 1 : c <= 50 ? 2 : c <= 60 ? 3 : c <= 70 ? 4 : c <= 80 ? 5 : 6;
    let o = '';
    const drawRow = (items, y, h) => {
      const sum = items.reduce((a, b) => a + b[1], 0);
      let x = X;
      items.forEach(([name, sp, cpe]) => {
        const w = sp / sum * WD, st = stepOf(cpe), dark = st >= 5;
        o += rect(x, y, w - 3, h - 3, 'q' + st + ' fs',
          name + ' \u00b7 \u00a3' + sp + 'k spend (' + Math.round(sp / total * 100) + '% of budget) \u00b7 \u00a3' + cpe + ' per enquiry', 3);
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
