// Hand-drawn SVG charts, no libraries and no network: a donut that shows
// where this month's money went, and bars that compare six months of
// income against spending. Both take plain arrays and return SVG strings.

export function money(n) {
  return '¥' + Number(n).toLocaleString('en-US');
}

export function donutChart(slices, size) {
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
      <circle cx="100" cy="100" r="52" fill="#fffdf6"/>
      <text x="100" y="96" text-anchor="middle" class="donut-total">${money(total)}</text>
      <text x="100" y="116" text-anchor="middle" class="donut-label">spent in Nov</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

export function monthlyBars(months) {
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent)));
  const bars = months
    .map((m) => {
      const ih = Math.round((m.income / max) * 120);
      const sh = Math.round((m.spent / max) * 120);
      return `<div class="bar-group">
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
