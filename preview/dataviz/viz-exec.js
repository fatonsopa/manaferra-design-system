/* US tile map, Reddit/forum reputation, and executive decision views */
(function () {
  const { def, S, rect, circ, txt, path, line, arcp, esc } = VZ;
  const W = 380;

  def('ai-usmap', () => {
    const st = [
      ['ME',1,12,12,96],['WA',2,1,26,214],['ID',2,2,7,88],['MT',2,3,6,74],['ND',2,4,null,14],['MN',2,5,24,198],
      ['WI',2,6,19,176],['MI',2,8,27,242],['NY',2,10,41,612],['VT',2,11,null,11],['NH',2,12,11,92],
      ['OR',3,1,18,168],['NV',3,2,16,132],['WY',3,3,null,9],['SD',3,4,5,68],['IA',3,5,17,154],['IL',3,6,33,428],
      ['IN',3,7,23,186],['OH',3,8,31,396],['PA',3,9,34,442],['NJ',3,10,28,276],['CT',3,11,20,148],['MA',3,12,30,354],
      ['CA',4,1,46,884],['UT',4,2,15,142],['CO',4,3,22,224],['NE',4,4,10,86],['MO',4,5,22,212],['KY',4,6,16,138],
      ['WV',4,7,9,72],['VA',4,8,29,288],['MD',4,9,25,216],['DE',4,10,13,64],['RI',4,11,11,58],
      ['AZ',5,2,32,368],['NM',5,3,10,94],['KS',5,4,15,124],['AR',5,5,12,98],['TN',5,6,24,226],['NC',5,7,30,342],['SC',5,8,20,162],
      ['OK',6,4,17,136],['LA',6,5,18,152],['MS',6,6,11,88],['AL',6,7,19,164],['GA',6,8,33,386],
      ['TX',7,4,43,728],['FL',7,8,39,584],['AK',8,1,null,8],['HI',8,2,9,52]
    ];
    const c = 26, g = 2.4, x0 = 24, y0 = 26;
    const step = v => v === null ? 0 : v >= 40 ? 6 : v >= 30 ? 5 : v >= 22 ? 4 : v >= 15 ? 3 : v >= 9 ? 2 : 1;
    let o = '';
    st.forEach(([ab, r, col, v, n]) => {
      const x = x0 + (col - 1) * (c + g), y = y0 + (r - 1) * (c + g), s = step(v);
      o += rect(x, y, c, c, s ? 'q' + s : 'fnd',
        ab + ' \u00b7 ' + (v === null ? 'no data, ' + n + ' prompts sampled (under 20)' : v + '% of ' + n + ' state-modified prompts name a tracked institution'), 4);
      o += txt(x + c / 2, y + c / 2 + 3.5, ab, s >= 5 ? 'vlw xs' : 'vl xs');
    });
    const ly = y0 + 8 * (c + g) + 16;
    o += txt(x0, ly, 'Fewer', 'lb', 'start');
    for (let i = 1; i <= 6; i++) o += rect(x0 + 38 + (i - 1) * 15, ly - 8, 13, 10, 'q' + i, '', 2);
    o += txt(x0 + 132, ly, 'More', 'lb', 'start');
    o += rect(x0 + 176, ly - 8, 13, 10, 'fnd', '', 2) + txt(x0 + 194, ly, 'Under 20 prompts — no data', 'lb', 'start');
    return S(o, W, ly + 14);
  });

  def('rep-reddit', () => {
    const t = [
      ['r/ApplyingToCollege', 412, 0, 0, 0, 46, 54, 'mixed'],
      ['r/gradadmissions', 286, 46, 0, 30, 54, 'fav'],
      ['r/nursing', 198, 0, 54, 31, 46, 'neg'],
      ['r/MBA', 164, 46, 54, 26, 46, 'mixed'],
      ['r/OnlineEducation', 121, 72, 54, 28, 46, 'fav'],
      ['Nurse.com forums', 96, 46, 100, 54, 0, 'neg']
    ];
    const X = 24, Y = 24, WD = 332, HT = 172;
    const boxes = [
      ['r/ApplyingToCollege', 412, 0, 0, 0.46, 0.58, 'fm', 'Largely favourable'],
      ['r/gradadmissions', 286, 0.46, 0, 0.30, 0.58, 'f4', 'Mixed'],
      ['r/nursing', 198, 0.76, 0, 0.24, 0.58, 'fc', 'Unfavourable'],
      ['r/MBA', 164, 0, 0.58, 0.30, 0.42, 'f4', 'Mixed'],
      ['r/OnlineEducation', 121, 0.30, 0.58, 0.24, 0.42, 'fm', 'Largely favourable'],
      ['r/college', 108, 0.54, 0.58, 0.23, 0.42, 'f4', 'Mixed'],
      ['Nurse.com forums', 96, 0.77, 0.58, 0.23, 0.42, 'fc', 'Unfavourable']
    ];
    const total = boxes.reduce((a, b) => a + b[1], 0);
    let o = '';
    boxes.forEach(([name, v, fx, fy, fw, fh, cls, mood]) => {
      const x = X + fx * WD, y = Y + fy * HT, w = fw * WD - 3, h = fh * HT - 3;
      o += rect(x, y, w, h, cls + ' fs', name + ' \u00b7 ' + v + ' citations in AI answers \u00b7 ' + Math.round(v / total * 100) + '% of forum citations \u00b7 ' + mood, 3);
      const dark = cls === 'fm' || cls === 'fc';
      if (w > 66) {
        o += txt(x + 9, y + 18, name.length > 17 && w < 110 ? name.replace('r/', '') : name, (dark ? 'vlw' : 'vl') + (w < 96 ? ' xs' : ''), 'start');
        o += txt(x + 9, y + 34, v + '', (dark ? 'vlw' : 'vl') + ' xs', 'start');
      }
    });
    const ly = Y + HT + 20;
    [['fm', 'Favourable'], ['f4', 'Mixed'], ['fc', 'Unfavourable']].forEach(([c, l], i) => {
      const x = X + i * 106;
      o += rect(x, ly - 9, 11, 11, c, '', 2) + txt(x + 17, ly, l, 'lb', 'start');
    });
    return S(o, W, ly + 12);
  });

  def('mck-harvey', () => {
    const cols = ['AI-cited', 'Ours', 'Cheap', 'Fast', 'Durable'];
    const full = ['Cited by AI answers', 'We control it', 'Low cost', 'Fast to move', 'Durable effect'];
    const rows = [
      ['Programme pages', [3, 4, 3, 3, 4]],
      ['Third-party rankings', [4, 1, 2, 1, 3]],
      ['Reddit & forums', [3, 0, 4, 1, 2]],
      ['Paid search', [1, 4, 0, 4, 0]],
      ['Campus PR', [2, 2, 1, 2, 3]]
    ];
    const lx = 126, cx0 = 166, cw = 42, ry = 48, rh = 27, r = 9;
    let o = cols.map((c, i) => txt(cx0 + i * cw, i % 2 ? 34 : 24, c, 'lb')).join('');
    rows.forEach(([name, vals], ri) => {
      const y = ry + ri * rh;
      o += txt(lx, y + 4, name, 'lbb', 'end');
      if (ri) o += line(24, y - rh / 2 + 1, 356, y - rh / 2 + 1, 'gl');
      vals.forEach((v, ci) => {
        const x = cx0 + ci * cw, lab = ['none', 'low', 'moderate', 'high', 'very high'][v], cname = full[ci];
        o += `<circle class="hb" cx="${x}" cy="${y}" r="${r}"/>`;
        if (v === 4) o += circ(x, y, r, 'fk', name + ' \u00b7 ' + cname + ' \u00b7 ' + lab);
        else if (v > 0) o += path(arcp(x, y, r, 0, 0, v * 90), 'fk', name + ' \u00b7 ' + cname + ' \u00b7 ' + lab);
        else o += circ(x, y, r, 'hbz', name + ' \u00b7 ' + cname + ' \u00b7 ' + lab);
      });
    });
    const ly = ry + rows.length * rh + 16;
    o += txt(24, ly, 'Filled quarters: none, low, moderate, high, very high', 'lb', 'start');
    return S(o, W, ly + 12);
  });

  def('mck-mirror', () => {
    const rows = [
      ['Organic search', 18, 41],
      ['AI assistants', 4, 12],
      ['Paid search', 46, 21],
      ['Paid social', 19, 9],
      ['Email & CRM', 8, 11],
      ['Events & offline', 5, 6]
    ];
    const mid0 = 130, mid1 = 250, maxv = 50, span = 100;
    const y0 = 46, rh = 24;
    let o = txt(mid0 - 4, 28, 'Share of spend', 'lb', 'end') + txt(mid1 + 4, 28, 'Share of enrolments', 'lb', 'start');
    rows.forEach(([name, spend, enrol], i) => {
      const y = y0 + i * rh, h = 14;
      const lw = spend / maxv * span, rw = enrol / maxv * span;
      o += rect(mid0 - lw, y, lw, h, 'f4', name + ' \u00b7 ' + spend + '% of spend', 2);
      o += rect(mid1, y, rw, h, 'fm', name + ' \u00b7 ' + enrol + '% of enrolments', 2);
      o += txt((mid0 + mid1) / 2, y + h / 2 + 4, name, 'lbb');
      o += txt(mid0 - lw - 6, y + h / 2 + 4, spend + '%', 'vl xs', 'end');
      o += txt(mid1 + rw + 6, y + h / 2 + 4, enrol + '%', 'vl xs', 'start');
    });
    const ly = y0 + rows.length * rh + 14;
    o += txt(24, ly, 'Paid search takes 46% of spend for 21% of enrolments', 'lb', 'start');
    return S(o, W, ly + 12);
  });
})();
