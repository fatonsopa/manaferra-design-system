/* Prompt tracking: programme, topic, tag, stage, audience */
(function () {
  const { def, S, rect, circ, line, txt, path, sc, grid, band, d } = VZ;
  const W = 380, X0 = 46, X1 = 370, Y0 = 26, Y1 = 170, LY = 190;

  def('trk-parallel', () => {
    const stages = ['Discovery', 'Shortlist', 'Decision'];
    const inst = [
      ['Northfield', [18, 34, 46], 'km'],
      ['Northgate', [42, 28, 19], 'k1'],
      ['Harbor Inst.', [31, 36, 24], 'k3'],
      ['Lakeside', [22, 18, 26], 'k4'],
      ['Fairmount', [12, 15, 31], 'k5']
    ];
    const ax = [100, 208, 316], y = sc(0, 50, Y1, Y0);
    let o = ax.map((x, i) => line(x, Y0 - 6, x, Y1 + 6, 'ax') + txt(x, LY, stages[i], 'lb')).join('');
    o += [0, 10, 20, 30, 40, 50].map(v => line(ax[0], y(v), ax[2], y(v), 'gl') + txt(ax[0] - 10, y(v) + 3.5, v + '%', 'lb', 'end')).join('');
    const placed = [];
    inst.forEach(([name, vals, cls]) => {
      o += path(d(vals.map((v, i) => [ax[i], y(v)])), cls + ' bump');
      vals.forEach((v, i) => {
        o += circ(ax[i], y(v), 5.4, (cls === 'km' ? 'fm' : 'f' + cls.slice(1)) + ' fs',
          name + ' \u00b7 ' + stages[i] + ' prompts \u00b7 named in ' + v + '% of answers');
      });
      let ly2 = y(vals[2]) + 3.5;
      while (placed.some(p => Math.abs(p - ly2) < 11)) ly2 += 11;
      placed.push(ly2);
      o += txt(ax[2] + 9, ly2, name, 'lb', 'start');
    });
    o += txt(ax[0], 16, 'Share of answers naming each institution, by journey stage', 'lb', 'start');
    return S(o, W, 206);
  });

  def('trk-dotplot', () => {
    const progs = [
      ['Online MBA', [26, 38, 44]],
      ['Nursing (BSN)', [34, 31, 22]],
      ['Psychology', [18, 24, 29]],
      ['Education', [12, 16, 14]],
      ['Data science', [29, 34, 41]],
      ['Public health', [9, 11, 18]]
    ];
    const stages = ['Discovery', 'Shortlist', 'Decision'];
    const cls = ['q2', 'q4', 'q6'];
    const lx = 118, ax0 = 150, ax1 = 344, x = sc(0, 50, ax0, ax1), b = band(Y0 + 6, Y1 + 6, progs.length, 0.34);
    let o = [0, 10, 20, 30, 40, 50].map(v => line(x(v), Y0, x(v), Y1 + 8, 'gl') + txt(x(v), LY - 4, v + '%', 'lb')).join('');
    progs.forEach(([name, vals], ri) => {
      const yy = b.at(ri) + b.bw / 2;
      o += txt(lx, yy + 4, name, 'lbb', 'end');
      o += line(x(Math.min(...vals)), yy, x(Math.max(...vals)), yy, 'railx');
      vals.forEach((v, i) => {
        o += circ(x(v), yy, 6, cls[i] + ' fs', name + ' \u00b7 ' + stages[i] + ' \u00b7 ' + v + '% of prompts name us');
      });
    });
    const ly = LY + 12;
    o += stages.map((s, i) => {
      const bx = 118 + i * 84;
      return circ(bx, ly - 4, 6, cls[i]) + txt(bx + 11, ly, s, 'lb', 'start');
    }).join('');
    return S(o, W, ly + 12);
  });
})();
