export function calculatePlates(targetKg, barWeightKg = 20, availablePlatesKg = [20, 10, 5, 2.5]) {
  const sorted = [...availablePlatesKg].filter((p) => p > 0).sort((a, b) => b - a);
  if (targetKg <= barWeightKg || sorted.length === 0) {
    return {
      targetKg,
      actualKg: barWeightKg,
      barWeightKg,
      perSide: [],
      remainderKg: Math.max(0, targetKg - barWeightKg),
    };
  }

  let remainingPerSide = (targetKg - barWeightKg) / 2;
  const perSide = [];
  for (const plate of sorted) {
    while (remainingPerSide + 1e-6 >= plate) {
      perSide.push(plate);
      remainingPerSide = Math.round((remainingPerSide - plate) * 100) / 100;
    }
  }

  const sideSum = perSide.reduce((acc, p) => acc + p, 0);
  const actualKg = Math.round((barWeightKg + sideSum * 2) * 100) / 100;
  const remainderKg = Math.round(Math.abs(targetKg - actualKg) * 100) / 100;
  return { targetKg, actualKg, barWeightKg, perSide, remainderKg };
}

function plateColor(weight) {
  if (weight >= 25) return "#EF4444";
  if (weight >= 20) return "#3B82F6";
  if (weight >= 15) return "#EAB308";
  if (weight >= 10) return "#22C55E";
  if (weight >= 5) return "#E2E8F0";
  if (weight >= 2.5) return "#F97316";
  return "#94A3B8";
}

function plateHeightPct(weight) {
  if (weight >= 20) return 100;
  if (weight >= 15) return 90;
  if (weight >= 10) return 80;
  if (weight >= 5) return 66;
  if (weight >= 2.5) return 54;
  return 44;
}

export function renderPlateVisual(load) {
  const plates = load.perSide;
  const width = 260;
  const midY = 30;
  let rects = "";

  let leftX = 74;
  for (const plate of plates) {
    const w = plate >= 20 ? 11 : plate >= 10 ? 9 : 7;
    const h = Math.round((plateHeightPct(plate) / 100) * 44);
    leftX -= w + 2;
    rects += `<rect x="${leftX}" y="${midY - h / 2}" width="${w}" height="${h}" rx="2" fill="${plateColor(plate)}" stroke="#0B0F17" stroke-width="1"/>`;
  }

  let rightX = 186;
  for (const plate of plates) {
    const w = plate >= 20 ? 11 : plate >= 10 ? 9 : 7;
    const h = Math.round((plateHeightPct(plate) / 100) * 44);
    rects += `<rect x="${rightX}" y="${midY - h / 2}" width="${w}" height="${h}" rx="2" fill="${plateColor(plate)}" stroke="#0B0F17" stroke-width="1"/>`;
    rightX += w + 2;
  }

  const caption =
    plates.length > 0
      ? `Barra ${load.barWeightKg} kg + ${plates.join(" + ")} kg por lado`
      : `Solo barra (${load.barWeightKg} kg)`;

  return `
    <div class="plate-visual" aria-label="${caption}">
      <svg viewBox="0 0 ${width} 60" class="plate-svg" role="img" aria-hidden="true">
        <rect x="12" y="${midY - 3}" width="${width - 24}" height="6" rx="3" fill="#64748B"/>
        <rect x="74" y="${midY - 8}" width="6" height="16" rx="1.5" fill="#94A3B8"/>
        <rect x="180" y="${midY - 8}" width="6" height="16" rx="1.5" fill="#94A3B8"/>
        ${rects}
      </svg>
      <div class="plate-caption">
        <span>${caption}</span>
        ${load.remainderKg > 0 ? `<span class="plate-note">≈ ${load.actualKg} kg exactos</span>` : ""}
      </div>
    </div>
  `;
}
