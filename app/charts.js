// Charts — one job: build small inline SVG charts from numbers (no libraries).
// Donut: spending share by category. Bars: monthly trend.
export function donutSVG(slices, size) {
  const r = size / 2 - 8;
  const cx = size / 2;
  const cy = size / 2;
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  let angle = -Math.PI / 2;
  let paths = '';
  for (const s of slices) {
    if (s.value <= 0) continue;
    const frac = s.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    paths += `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${s.color}"><title>${s.name}: $${s.value.toFixed(2)}</title></path>`;
    angle = a1;
  }
  const hole = r * 0.58;
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category">`
    + paths
    + `<circle cx="${cx}" cy="${cy}" r="${hole}" fill="#fffdf8"/>`
    + `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#1f2937">$${Math.round(total).toLocaleString('en-US')}</text>`
    + `<text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="11" fill="#6b7280">spent in Nov</text></svg>`;
}

export function trendBarsSVG(points, width, height) {
  const max = Math.max(...points.map((p) => p.spent));
  const bw = Math.floor(width / points.length);
  const barW = Math.min(44, bw - 18);
  let out = `<svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" role="img" aria-label="Monthly spending trend">`;
  points.forEach((p, i) => {
    const h = Math.max(6, Math.round((p.spent / max) * (height - 48)));
    const x = i * bw + (bw - barW) / 2;
    const y = height - 24 - h;
    const last = i === points.length - 1;
    out += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="4" fill="${last ? '#2f7d5b' : '#c9d6cc'}"><title>${p.month}: $${p.spent.toLocaleString('en-US')}</title></rect>`;
    out += `<text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" font-size="11" font-weight="600" fill="#1f2937">$${Math.round(p.spent).toLocaleString('en-US')}</text>`;
    out += `<text x="${x + barW / 2}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b7280">${p.month}</text>`;
  });
  return out + '</svg>';
}

export function progressBar(pctValue, color) {
  const p = Math.max(0, Math.min(100, pctValue));
  const cls = p >= 100 ? 'bar over' : p >= 85 ? 'bar warm' : 'bar';
  return `<div class="${cls}"><span style="width:${p.toFixed(1)}%;background:${color}"></span></div>`;
}
