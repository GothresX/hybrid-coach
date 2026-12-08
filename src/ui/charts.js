import {
  addDays,
  getMondayOfWeek,
  getScheduledSession,
  isDayCompleted,
} from "../logic/schedule.js";

export function renderSparkline(values, color = "var(--accent-primary-bright)", invertY = false) {
  if (values.length === 0) {
    return '<svg viewBox="0 0 72 24" class="sparkline" aria-hidden="true"><line x1="4" y1="12" x2="68" y2="12" stroke="currentColor" stroke-opacity="0.2" stroke-width="1.5" stroke-dasharray="3 3"/></svg>';
  }
  if (values.length === 1) {
    return `<svg viewBox="0 0 72 24" class="sparkline" aria-hidden="true"><line x1="6" y1="12" x2="66" y2="12" stroke="${color}" stroke-width="2" stroke-opacity="0.45"/><circle cx="36" cy="12" r="2.8" fill="${color}"/></svg>`;
  }

  const minVal = Math.min(...values);
  const range = Math.max(...values) - minVal || 1;
  const points = values
    .map((val, idx) => {
      const x = 4 + (idx / (values.length - 1)) * 64;
      const norm = (val - minVal) / range;
      const y = invertY ? 4 + norm * 16 : 20 - norm * 16;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  const lastPoint = points.split(" ").pop().split(",");

  return `<svg viewBox="0 0 72 24" class="sparkline" aria-hidden="true"><polyline fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${points}"/><circle cx="${lastPoint[0]}" cy="${lastPoint[1]}" r="2.6" fill="${color}"/></svg>`;
}

export function renderWeightChart(checkIns) {
  const recent = [...checkIns].sort((a, b) => a.date.localeCompare(b.date)).slice(-12);
  if (recent.length === 0) {
    return '<div class="empty-inline">Sin registros de peso todavía.</div>';
  }

  const width = 320;
  const height = 140;
  const padLeft = 38;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 26;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const insetX = 18;

  const weights = recent.map((c) => c.weightKg);
  const minKg = Math.floor(Math.min(...weights) - 1);
  const maxKg = Math.ceil(Math.max(...weights) + 1);
  const span = Math.max(1, maxKg - minKg);

  const pts = recent.map((item, idx) => {
    const x =
      recent.length === 1
        ? padLeft + plotW / 2
        : padLeft + insetX + (idx / (recent.length - 1)) * (plotW - insetX * 2);
    const y = padTop + (1 - (item.weightKg - minKg) / span) * plotH;
    return { x, y, date: item.date.slice(5), weightKg: item.weightKg };
  });

  const linePoints = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPoints =
    pts.length > 1
      ? `${pts[0].x.toFixed(1)},${padTop + plotH} ${linePoints} ${pts[pts.length - 1].x.toFixed(1)},${padTop + plotH}`
      : "";

  return `
    <svg viewBox="0 0 ${width} ${height}" class="trend-svg" role="img" aria-label="Evolución de peso corporal">
      <defs>
        <linearGradient id="hcWeightGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent-primary-bright)" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="var(--accent-primary-bright)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <line x1="${padLeft}" y1="${padTop}" x2="${width - padRight}" y2="${padTop}" stroke="currentColor" stroke-opacity="0.08"/>
      <line x1="${padLeft}" y1="${padTop + plotH / 2}" x2="${width - padRight}" y2="${padTop + plotH / 2}" stroke="currentColor" stroke-opacity="0.08"/>
      <line x1="${padLeft}" y1="${padTop + plotH}" x2="${width - padRight}" y2="${padTop + plotH}" stroke="currentColor" stroke-opacity="0.14"/>
      <text x="${padLeft - 6}" y="${padTop + 4}" text-anchor="end" class="svg-axis">${maxKg}</text>
      <text x="${padLeft - 6}" y="${padTop + plotH / 2 + 4}" text-anchor="end" class="svg-axis">${((maxKg + minKg) / 2).toFixed(0)}</text>
      <text x="${padLeft - 6}" y="${padTop + plotH + 4}" text-anchor="end" class="svg-axis">${minKg}</text>
      ${areaPoints ? `<polygon points="${areaPoints}" fill="url(#hcWeightGrad)"/>` : ""}
      ${pts.length > 1 ? `<polyline fill="none" stroke="var(--accent-primary-bright)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="${linePoints}"/>` : ""}
      ${pts
        .map(
          (p) => `
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="var(--accent-primary-bright)" stroke="var(--bg-card)" stroke-width="2"/>
          <text x="${p.x.toFixed(1)}" y="${(p.y - 8).toFixed(1)}" text-anchor="middle" class="svg-val">${p.weightKg.toFixed(1)}</text>
          <text x="${p.x.toFixed(1)}" y="${height - 6}" text-anchor="middle" class="svg-axis">${p.date}</text>
        `,
        )
        .join("")}
    </svg>
  `;
}

export function renderActivityHeatmap(state, today) {
  const thisMonday = getMondayOfWeek(today);
  const startMonday = addDays(thisMonday, -49);
  const labels = ["L", "M", "X", "J", "V", "S", "D"];
  const cols = [];

  for (let week = 0; week < 8; week++) {
    const weekStart = addDays(startMonday, week * 7);
    const cells = [];
    for (let day = 0; day < 7; day++) {
      const date = addDays(weekStart, day);
      const isFuture = date > today;
      const beforePlan = date < state.settings.planStartDate;
      const scheduled = getScheduledSession(state, date);
      const done = isDayCompleted(state, date);

      let cls = "hm-cell";
      if (date === today) cls += " hm-today";
      if (isFuture || beforePlan) cls += " hm-empty";
      else if (done) cls += " hm-done";
      else if (scheduled === "rest") cls += " hm-rest";
      else cls += " hm-missed";

      cells.push(`<div class="${cls}" title="${date}"></div>`);
    }
    cols.push(`<div class="hm-col">${cells.join("")}</div>`);
  }

  return `
    <div class="heatmap-wrap">
      <div class="hm-labels">${labels.map((l) => `<span>${l}</span>`).join("")}</div>
      <div class="hm-grid">${cols.join("")}</div>
    </div>
    <div class="hm-legend">
      <span><i class="dot dot-done"></i>Cumplido</span>
      <span><i class="dot dot-rest"></i>Descanso</span>
      <span><i class="dot dot-missed"></i>Perdido</span>
    </div>
  `;
}
