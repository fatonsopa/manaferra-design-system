/* Table-based views: index, leaderboard, cited sources */
(function () {
  const { def, esc } = VZ;
  const tip = s => ` data-tip="${esc(s)}"`;

  const bar = (pct, max, cls) => `<div class="vbar"><u><span class="${cls || ''}" style="width:${Math.round(pct / max * 100)}%"></span></u><b>${pct}%</b></div>`;
  const spark = pts => {
    const mn = Math.min(...pts), mx = Math.max(...pts), n = pts.length;
    const d = pts.map((v, i) => (i ? 'L' : 'M') + (i * (70 / (n - 1))).toFixed(1) + ' ' + (20 - (v - mn) / ((mx - mn) || 1) * 16).toFixed(1)).join(' ');
    const up = pts[n - 1] >= pts[0];
    return `<svg class="tspk" viewBox="0 0 70 22" preserveAspectRatio="none"><path class="${up ? 'km' : 'kc'} thin" d="${d}"/></svg>`;
  };
  const dlt = v => `<span class="dlt ${v > 0 ? 'up' : v < 0 ? 'dn' : ''}">${v > 0 ? '+' : ''}${v === 0 ? '—' : v}</span>`;

  def('tbl-index', () => {
    const rows = [
      ['best online MBA in Texas', 'Decision', 'Online MBA', 46, 6, [28, 31, 30, 34, 38, 41, 43, 46], 'k'],
      ['is an online MBA worth it', 'Discovery', 'Online MBA', 18, -3, [24, 23, 25, 22, 21, 19, 20, 18], 'd'],
      ['accredited BSN programs near me', 'Shortlist', 'Nursing (BSN)', 34, 2, [29, 30, 28, 31, 33, 32, 33, 34], 's'],
      ['cheapest accelerated BSN', 'Decision', 'Nursing (BSN)', 22, 9, [11, 13, 14, 16, 18, 19, 21, 22], 'k'],
      ['how long is a psychology masters', 'Discovery', 'Psychology', 12, 0, [12, 13, 11, 12, 12, 13, 12, 12], 'd'],
      ['MPA vs MPP which is better', 'Shortlist', 'Public health', 9, -4, [15, 14, 13, 13, 12, 11, 10, 9], 's']
    ];
    let o = `<table class="vtbl"><thead><tr><th>Prompt</th><th>Stage</th><th>Programme</th><th>Visibility</th><th class="num">7-day</th><th>8 weeks</th></tr></thead><tbody>`;
    rows.forEach(r => {
      o += `<tr${tip(r[0] + ' \u00b7 ' + r[2] + ' \u00b7 ' + r[1] + ' \u00b7 named in ' + r[3] + '% of answers, ' + (r[4] > 0 ? '+' : '') + r[4] + ' points on last week')}>` +
        `<td class="pr">${esc(r[0])}</td><td><span class="chip2 ${r[6]}">${r[1]}</span></td><td class="mut">${esc(r[2])}</td>` +
        `<td>${bar(r[3], 50)}</td><td class="num">${dlt(r[4])}</td><td>${spark(r[5])}</td></tr>`;
    });
    return o + '</tbody></table>';
  });

  def('tbl-leaderboard', () => {
    const rows = [
      [1, 'Northfield University', 46, 2.2, 62, 418, 1, [34, 36, 39, 41, 43, 44, 45, 46]],
      [2, 'Northgate State', 21, 3.4, 41, 286, 0, [24, 23, 24, 22, 22, 21, 21, 21]],
      [3, 'Harbor Institute', 15, 5.6, 28, 204, -1, [19, 18, 18, 17, 16, 16, 15, 15]],
      [4, 'Lakeside College', 10, 4.5, 34, 142, 0, [10, 11, 10, 10, 11, 10, 10, 10]],
      [5, 'Fairmount University', 8, 6.1, 19, 96, 1, [5, 6, 6, 7, 7, 8, 8, 8]]
    ];
    let o = `<table class="vtbl"><thead><tr><th class="num">#</th><th>Institution</th><th>Share of voice</th><th class="num">Avg position</th><th class="num">Sentiment</th><th class="num">Citations</th></tr></thead><tbody>`;
    rows.forEach(r => {
      const mv = r[6] > 0 ? 'up' : r[6] < 0 ? 'dn' : '';
      o += `<tr${tip(r[1] + ' \u00b7 share of voice ' + r[2] + '% \u00b7 average position ' + r[3] + ' \u00b7 sentiment ' + r[4] + '/100 \u00b7 ' + r[5] + ' citations')}>` +
        `<td class="num rk"><span class="mv ${mv}">${r[0]}</span></td>` +
        `<td class="pr${r[0] === 1 ? ' own' : ''}">${esc(r[1])}</td>` +
        `<td>${bar(r[2], 50, r[0] === 1 ? '' : 'alt')}</td>` +
        `<td class="num">${r[3].toFixed(1)}</td><td class="num">${r[4]}</td><td class="num">${r[5]}</td></tr>`;
    });
    return o + '</tbody></table>';
  });

  def('tbl-sources', () => {
    const rows = [
      ['usnews.com', 'Ranking site', 412, [6, 14, 46, 24, 10]],
      ['northfield.edu', 'Our own site', 386, [41, 38, 18, 2, 1]],
      ['reddit.com', 'Forum', 298, [9, 17, 28, 26, 20]],
      ['niche.com', 'Ranking site', 184, [12, 26, 38, 16, 8]],
      ['nursingschools.org', 'Directory', 121, [14, 31, 40, 11, 4]],
      ['collegeconfidential.com', 'Forum', 96, [7, 15, 32, 28, 18]]
    ];
    const names = ['very positive', 'positive', 'neutral', 'negative', 'very negative'];
    const max = 412;
    let o = `<table class="vtbl"><thead><tr><th>Cited source</th><th>Type</th><th class="num">Citations</th><th>Share</th><th>Tone of the answer</th></tr></thead><tbody>`;
    rows.forEach(r => {
      const stack = r[3].map((v, i) => `<i class="bsv${i + 1}" style="width:${v}%"${tip(r[0] + ' \u00b7 ' + v + '% ' + names[i])}></i>`).join('');
      o += `<tr${tip(r[0] + ' \u00b7 ' + r[1] + ' \u00b7 ' + r[2] + ' citations across 2,412 answers')}>` +
        `<td class="pr${r[0] === 'northfield.edu' ? ' own' : ''}">${esc(r[0])}</td><td class="mut">${r[1]}</td>` +
        `<td class="num">${r[2]}</td><td>${bar(Math.round(r[2] / max * 100), 100, r[0] === 'northfield.edu' ? '' : 'alt')}</td>` +
        `<td><div class="mstack">${stack}</div></td></tr>`;
    });
    return o + '</tbody></table>';
  });
})();
