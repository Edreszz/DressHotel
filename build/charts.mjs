/* Tiny inline SVG chart helpers — no external chart library needed */

export function lineChart(values, { width = 640, height = 160, color = "var(--dp-teal)", fill = true, grid = 4, labels = [] } = {}) {
  const max = Math.max(...values) * 1.1;
  const min = 0;
  const stepX = width / (values.length - 1);
  const pt = values.map((v, i) => [i * stepX, height - ((v - min) / (max - min)) * height]);
  const line = pt.map(([x, y], i) => (i ? `L${x.toFixed(1)},${y.toFixed(1)}` : `M${x.toFixed(1)},${y.toFixed(1)}`)).join(" ");
  const area = `${line} L${width},${height} L0,${height} Z`;
  const guid = "g" + Math.random().toString(36).slice(2, 7);
  return `<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" style="width:100%;height:${height}px;display:block" role="img" aria-label="Trend chart">
    <defs><linearGradient id="${guid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${color}" stop-opacity=".22"/><stop offset="100%" stop-color="${color}" stop-opacity="0"/>
    </linearGradient></defs>
    ${Array.from({ length: grid + 1 }, (_, i) => `<line x1="0" y1="${(height / grid) * i}" x2="${width}" y2="${(height / grid) * i}" stroke="var(--dp-line)" stroke-width="1" opacity=".7"/>`).join("")}
    ${fill ? `<path d="${area}" fill="url(#${guid})"/>` : ""}
    <path d="${line}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    ${labels.map((l, i) => `<text x="${(i * stepX).toFixed(1)}" y="${height + 14}" font-size="10" fill="var(--dp-muted)" text-anchor="${i === 0 ? "start" : i === labels.length - 1 ? "end" : "middle"}">${l}</text>`).join("")}
  </svg>`;
}

export function barChart(values, { width = 640, height = 170, labels = [], highlightIndex = -1, color = "var(--dp-teal)" } = {}) {
  const max = Math.max(...values) * 1.15;
  const gap = width / values.length;
  const barW = Math.min(30, gap * 0.55);
  return `<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" style="width:100%;height:${height}px;display:block" role="img" aria-label="Bar chart">
    ${[0, 1, 2, 3].map((i) => `<line x1="0" y1="${(height / 4) * i + 6}" x2="${width}" y2="${(height / 4) * i + 6}" stroke="var(--dp-line)" opacity=".7"/>`).join("")}
    ${values.map((v, i) => {
      const h = (v / max) * (height - 24);
      const x = i * gap + (gap - barW) / 2;
      return `<rect x="${x.toFixed(1)}" y="${(height - 18 - h).toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="2" fill="${i === highlightIndex ? "var(--dp-gold)" : color}"/>`;
    }).join("")}
    ${labels.map((l, i) => `<text x="${(i * gap + gap / 2).toFixed(1)}" y="${height - 3}" font-size="9" fill="var(--dp-muted)" text-anchor="middle">${l}</text>`).join("")}
  </svg>`;
}

export function donut(segments, { size = 140, thickness = 20, center = "" } = {}) {
  let acc = 0;
  const stops = segments.map(([value, color]) => {
    const from = acc;
    acc += value;
    return `${color} ${from}% ${acc}%`;
  });
  return `<div style="position:relative;width:${size}px;height:${size}px">
    <div style="width:100%;height:100%;border-radius:50%;background:conic-gradient(${stops.join(",")})"></div>
    <div style="position:absolute;inset:${thickness}px;border-radius:50%;background:var(--dp-surface);display:grid;place-items:center;text-align:center;font-size:.8rem;font-weight:600;color:var(--dp-ink)">${center}</div>
  </div>`;
}

export const spark = (values, color = "var(--dp-success)") =>
  lineChart(values, { width: 120, height: 32, color, fill: false, grid: 0 });
