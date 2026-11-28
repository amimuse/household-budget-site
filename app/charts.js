// Hand-drawn SVG charts, no libraries and no network: a donut that shows
// where this month's money went, bars that compare six months of income
// against spending, 50/30/20 rule bars, and a debt payoff curve. All of
// them take plain arrays and return SVG strings.

export function money(n) {
  return '¥' + Number(n).toLocaleString('en-US');
}

export function donutChart(slices, size, centerLabel = 'spent') {
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const r = 80;
  const cx = 100;
  const cy = 100;
  let angle = -90;
  const parts = slices.map((s) => {
    const sweep = (s.value / total) * 360;
    const a0 = (angle * Math.PI) / 180;
    const a1 = ((angle + sweep) * Math.PI) / 180;
    const large = sweep > 180 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    angle += sweep;
    if (s.value <= 0) return '';
    return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${s.color}"/>`;
  });
  const legend = slices
    .map(
      (s) =>
        `<li><span class="dot" style="background:${s.color}"></span>${s.label} — ${money(s.value)} (${Math.round((s.value / total) * 100)}%)</li>`,
    )
    .join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="Spending by category donut chart">${parts.join('')}
      <circle cx="100" cy="100" r="52" fill="#faf6ee"/>
      <text x="100" y="96" text-anchor="middle" class="donut-total">${money(total)}</text>
      <text x="100" y="116" text-anchor="middle" class="donut-label">${centerLabel}</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

export function monthlyBars(months, highlight) {
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent)));
  const bars = months
    .map((m) => {
      const ih = Math.round((m.income / max) * 120);
      const sh = Math.round((m.spent / max) * 120);
      const hot = highlight && m.month === highlight ? ' hot' : '';
      return `<div class="bar-group${hot}">
        <div class="bars">
          <div class="bar income" style="height:${ih}px" title="Income ${money(m.income)}"></div>
          <div class="bar spent" style="height:${sh}px" title="Spent ${money(m.spent)}"></div>
        </div>
        <span class="bar-month">${m.month}</span>
        <span class="bar-num">${money(m.spent)}</span>
      </div>`;
    })
    .join('');
  return `<div class="monthly-bars">${bars}</div>
  <p class="chart-key"><span class="key income"></span> Income &nbsp; <span class="key spent"></span> Spent</p>`;
}

// 50/30/20 rule bars: each row shows the household's real share next to
// the rule's target, so the gap is visible at a glance.
export function ruleBars(rows) {
  return rows
    .map(
      (r) => `<div class="rule-row">
      <div class="rule-head"><strong>${r.label}</strong><span>${r.actualPct}% of income · target ${r.targetPct}%</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.min(r.actualPct, 100)}%;background:${r.color}"></div></div>
      <div class="bar-track thin"><div class="bar-fill" style="width:${r.targetPct}%;background:#c9c2b4"></div></div>
      <p class="rule-note">${r.note}</p>
    </div>`,
    )
    .join('');
}

// Debt payoff curve: remaining balance month by month for two strategies.
// seriesA / seriesB are arrays of balances; months is the label count.
export function payoffCurve(seriesA, seriesB, labelA, labelB) {
  const all = [...seriesA, ...seriesB];
  const max = Math.max(...all, 1);
  const w = 560;
  const h = 180;
  const pad = 8;
  const point = (i, v, n) => {
    const x = pad + (i / Math.max(n - 1, 1)) * (w - pad * 2);
    const y = h - pad - (v / max) * (h - pad * 2 - 18);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  };
  const line = (series, color) =>
    `<polyline points="${series.map((v, i) => point(i, v, series.length)).join(' ')}" fill="none" stroke="${color}" stroke-width="2.5"/>`;
  return `<svg viewBox="0 0 ${w} ${h}" class="payoff-svg" role="img" aria-label="Debt balance falling month by month">
    ${line(seriesA, '#c2402a')}${line(seriesB, '#2f6b8f')}
    <text x="${pad}" y="${h - 2}" class="svg-cap">Month 0</text>
    <text x="${w - pad}" y="${h - 2}" text-anchor="end" class="svg-cap">Debt-free</text>
  </svg>
  <p class="chart-key"><span class="key" style="background:#c2402a"></span> ${labelA} &nbsp; <span class="key" style="background:#2f6b8f"></span> ${labelB}</p>`;
}
