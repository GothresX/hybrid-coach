const EQUIPMENT_META = {
  barbell: {
    label: "Barra",
    fullLabel: "Peso libre · Barra",
    category: "Peso libre",
    color: "#FF453A",
    bg: "rgba(255, 69, 58, 0.14)",
    border: "rgba(255, 69, 58, 0.34)",
  },
  dumbbell: {
    label: "Mancuernas",
    fullLabel: "Peso libre · Mancuernas",
    category: "Peso libre",
    color: "#FF9F0A",
    bg: "rgba(255, 159, 10, 0.14)",
    border: "rgba(255, 159, 10, 0.34)",
  },
  cable: {
    label: "Polea",
    fullLabel: "Polea",
    category: "Polea",
    color: "#38BDF8",
    bg: "rgba(56, 189, 248, 0.14)",
    border: "rgba(56, 189, 248, 0.34)",
  },
  machine: {
    label: "Máquina",
    fullLabel: "Máquina",
    category: "Máquina",
    color: "#A855F7",
    bg: "rgba(168, 85, 247, 0.15)",
    border: "rgba(168, 85, 247, 0.36)",
  },
  assisted: {
    label: "Máquina",
    fullLabel: "Máquina asistida",
    category: "Máquina",
    color: "#A855F7",
    bg: "rgba(168, 85, 247, 0.15)",
    border: "rgba(168, 85, 247, 0.36)",
  },
  bodyweight: {
    label: "Corporal",
    fullLabel: "Peso corporal",
    category: "Corporal",
    color: "#30D158",
    bg: "rgba(48, 209, 88, 0.14)",
    border: "rgba(48, 209, 88, 0.34)",
  },
};

export function getEquipmentMeta(equipment) {
  return EQUIPMENT_META[equipment] ?? EQUIPMENT_META.bodyweight;
}

export function renderEquipmentPill(equipment, verbose = false) {
  const meta = getEquipmentMeta(equipment);
  return `<span class="eq-pill" style="--eq-color:${meta.color};--eq-bg:${meta.bg};--eq-border:${meta.border}"><i class="eq-dot"></i>${verbose ? meta.fullLabel : meta.label}</span>`;
}

// Minimalist athletic posture illustrations (64x64 viewBox)
// Uses CSS classes: .art-prop (bench/frame), .art-body (athlete), .art-eq (highlighted equipment)
const ART_SVGS = {
  incline_barbell_press: `
    <path class="art-prop" d="M12 52h40M18 52l14-18M38 52l-3-10"/>
    <circle class="art-body" cx="22" cy="27" r="4"/>
    <path class="art-body" d="M24 31l10 11 10-1 4 9M28 35l4-13"/>
    <path class="art-eq" d="M20 18h24M22 14v8M42 14v8M32 10l-3 3m3-3l3 3"/>
  `,
  machine_row_neutral: `
    <path class="art-prop" d="M14 52h36M34 52V24M34 38h12M18 52V18"/>
    <circle class="art-body" cx="40" cy="21" r="4"/>
    <path class="art-body" d="M39 26l-2 12 9 2 2 10M38 29l-9 4-4-2"/>
    <path class="art-eq" d="M18 31h10M25 27v8M29 24l3 3-3 3"/>
  `,
  flat_db_press: `
    <path class="art-prop" d="M10 52h44M16 42h32M20 42v10M44 42v10"/>
    <circle class="art-body" cx="20" cy="36" r="4"/>
    <path class="art-body" d="M25 38h17l6 10M30 37V21"/>
    <path class="art-eq" d="M24 19h12M25 16v6M35 16v6M30 11l-3 3m3-3l3 3"/>
  `,
  lat_pulldown_wide: `
    <path class="art-prop" d="M14 54h36M22 44h20M32 44v10M16 10h32"/>
    <circle class="art-body" cx="32" cy="25" r="4"/>
    <path class="art-body" d="M32 30v12M32 42l-7 2-2 8M32 42l7 2 2 8M32 32l-11-9M32 32l11-9"/>
    <path class="art-eq" d="M32 10v10M16 20h32M16 20l-2 3M48 20l2 3"/>
  `,
  cable_lateral_raise: `
    <path class="art-prop" d="M14 10v44M10 54h44"/>
    <circle class="art-body" cx="34" cy="18" r="4"/>
    <path class="art-body" d="M34 23v14M34 37l-5 15M34 37l5 15M34 26l-7 8M34 26l16-3"/>
    <path class="art-eq" d="M14 48l36-25M50 20v6M49 16l4 2"/>
  `,
  bayesian_cable_curl: `
    <path class="art-prop" d="M14 12v42M10 54h44"/>
    <circle class="art-body" cx="38" cy="17" r="4"/>
    <path class="art-body" d="M37 22l-1 15M36 37l-5 15M36 37l7 15M36 25l-7 8 4 6"/>
    <path class="art-eq" d="M14 48l19-9M31 37l4 4"/>
  `,
  overhead_triceps_ext_a: `
    <path class="art-prop" d="M14 12v42M10 54h44"/>
    <circle class="art-body" cx="36" cy="22" r="4"/>
    <path class="art-body" d="M35 27l-3 12M32 39l-6 13M32 39l7 13M35 28l-6-10 15-4"/>
    <path class="art-eq" d="M14 36l15-18M44 14h6M48 11l3 3-3 3"/>
  `,
  assisted_pullup: `
    <path class="art-prop" d="M16 12h32M18 12v42M46 12v42"/>
    <circle class="art-body" cx="32" cy="23" r="4"/>
    <path class="art-body" d="M32 28v11M32 39l-4 5h8l-4-5M32 30l-9-8 1-10M32 30l9-8-1-10"/>
    <path class="art-eq" d="M23 45h18M32 45v8M29 50l3-3 3 3"/>
  `,
  machine_chest_press: `
    <path class="art-prop" d="M12 54h40M22 18v36M22 40h12"/>
    <circle class="art-body" cx="28" cy="22" r="4"/>
    <path class="art-body" d="M27 27v13h10l3 12M28 30h16"/>
    <path class="art-eq" d="M44 22v16M40 30h8M48 26l4 4-4 4"/>
  `,
  seated_db_shoulder_press: `
    <path class="art-prop" d="M14 54h36M24 26v28M24 42h16M40 42v12"/>
    <circle class="art-body" cx="32" cy="26" r="4"/>
    <path class="art-body" d="M32 31v11M32 42l-7 2v8M32 42l7 2v8M32 33l-10-4v-9M32 33l10-4v-9"/>
    <path class="art-eq" d="M18 18h8M38 18h8M22 12l-2 2m2-2l2 2M42 12l-2 2m2-2l2 2"/>
  `,
  seated_db_lateral_raise: `
    <path class="art-prop" d="M14 54h36M24 42h16M26 42v12M38 42v12"/>
    <circle class="art-body" cx="32" cy="21" r="4"/>
    <path class="art-body" d="M32 26v16M32 42l-6 2v8M32 42l6 2v8M32 29L15 26M32 29l17-3"/>
    <path class="art-eq" d="M12 24v5M52 24v5M14 20l2-2M50 20l-2-2"/>
  `,
  reverse_pec_deck: `
    <path class="art-prop" d="M14 54h36M32 16v38"/>
    <circle class="art-body" cx="32" cy="20" r="4"/>
    <path class="art-body" d="M32 25v17M32 42l-5 10M32 42l5 10M32 28l-14 4M32 28l14 4"/>
    <path class="art-eq" d="M15 27v9M49 27v9M13 38l4-3M51 38l-4-3"/>
  `,
  hammer_curl: `
    <path class="art-prop" d="M14 54h36"/>
    <circle class="art-body" cx="30" cy="16" r="4"/>
    <path class="art-body" d="M30 21v17M30 38l-5 14M30 38l5 14M30 25v9l10-4"/>
    <path class="art-eq" d="M41 25v10M38 26h6M38 34h6"/>
  `,
  triceps_pushdown_b: `
    <path class="art-prop" d="M48 10v44M12 54h42M38 10h12"/>
    <circle class="art-body" cx="26" cy="18" r="4"/>
    <path class="art-body" d="M26 23v15M26 38l-4 14M26 38l5 14M26 26l4 7 7 6"/>
    <path class="art-eq" d="M40 10v28M34 39h10M40 45l-3-3m3 3l3-3"/>
  `,
  cable_shrugs: `
    <path class="art-prop" d="M14 54h36"/>
    <circle class="art-body" cx="32" cy="16" r="4"/>
    <path class="art-body" d="M32 21v17M32 38l-5 14M32 38l5 14M24 23l-2 15M40 23l2 15M24 23h16"/>
    <path class="art-eq" d="M19 39h26M23 18l2-3 2 3M37 18l2-3 2 3"/>
  `,
  free_barbell_squat: `
    <path class="art-prop" d="M10 54h44"/>
    <circle class="art-body" cx="30" cy="18" r="4"/>
    <path class="art-body" d="M29 23l-5 12 12 3-4 14M24 35l-2 17M29 25l8-1"/>
    <path class="art-eq" d="M14 22h32M16 17v10M44 17v10"/>
  `,
  romanian_deadlift: `
    <path class="art-prop" d="M10 54h44"/>
    <circle class="art-body" cx="44" cy="24" r="4"/>
    <path class="art-body" d="M40 26l-16 6 4 20M24 32l-4 20M36 28l-2 13"/>
    <path class="art-eq" d="M24 42h20M26 37v10M42 37v10"/>
  `,
  bulgarian_split_squat: `
    <path class="art-prop" d="M10 54h44M10 38h12v16"/>
    <circle class="art-body" cx="36" cy="18" r="4"/>
    <path class="art-body" d="M36 23v14M36 37l10 3-2 12M36 37l-12 4-7-3M36 27l-3 11M36 27l5 11"/>
    <path class="art-eq" d="M30 40h6M39 40h6"/>
  `,
  seated_leg_curl: `
    <path class="art-prop" d="M12 54h40M20 20v34M20 38h16"/>
    <circle class="art-body" cx="26" cy="21" r="4"/>
    <path class="art-body" d="M25 26v12h15l-4 13M26 30l9 2"/>
    <path class="art-eq" d="M31 34h10M32 49h8M31 46l-3 3 3 3"/>
  `,
  leg_extension: `
    <path class="art-prop" d="M12 54h40M18 20v34M18 38h16"/>
    <circle class="art-body" cx="24" cy="21" r="4"/>
    <path class="art-body" d="M23 26v12h14l13-3M24 30l8 4"/>
    <path class="art-eq" d="M49 32v7M46 28l4-2 2 4"/>
  `,
  seated_calf_raise: `
    <path class="art-prop" d="M12 54h40M20 24v30M20 38h14M36 50h10v4"/>
    <circle class="art-body" cx="25" cy="21" r="4"/>
    <path class="art-body" d="M25 26v12h15l1 12M25 30l12 4"/>
    <path class="art-eq" d="M35 33h10M41 44l3-4 3 4"/>
  `,
  hanging_knee_raise: `
    <path class="art-prop" d="M16 10h32M22 10v4M42 10v4"/>
    <circle class="art-body" cx="32" cy="24" r="4"/>
    <path class="art-body" d="M32 29v12M32 41l10-5-2 10M32 30l-7-10-3-10M32 30l7-10 3-10"/>
    <path class="art-eq" d="M44 33l3-3 3 3"/>
  `,
  wall_tibialis_raise: `
    <path class="art-prop" d="M18 10v44M12 54h40"/>
    <circle class="art-body" cx="25" cy="17" r="4"/>
    <path class="art-body" d="M24 22l-1 14 14 16M24 26l6 10"/>
    <path class="art-eq" d="M37 52l9-4M43 43l3-3 3 3"/>
  `,
  hc_pullups: `
    <path class="art-prop" d="M14 12h36"/>
    <circle class="art-body" cx="32" cy="22" r="4"/>
    <path class="art-body" d="M32 27v14M32 41l-4 11M32 41l4 11M32 29l-10-7 2-10M32 29l10-7-2-10"/>
    <path class="art-eq" d="M24 12h16M32 16l-3 3m3-3l3 3"/>
  `,
  hc_pushups: `
    <path class="art-prop" d="M10 50h44"/>
    <circle class="art-body" cx="46" cy="30" r="4"/>
    <path class="art-body" d="M42 33l-26 11M40 35l2 14"/>
    <path class="art-eq" d="M38 22l3-3 3 3"/>
  `,
  hc_row: `
    <path class="art-prop" d="M10 54h44"/>
    <circle class="art-body" cx="44" cy="22" r="4"/>
    <path class="art-body" d="M40 25l-15 8-6 19M25 33l10 19M35 28l-2 10"/>
    <path class="art-eq" d="M28 40h10M33 35l3-3 3 3"/>
  `,
  hc_lunge: `
    <path class="art-prop" d="M10 50h44"/>
    <circle class="art-body" cx="18" cy="45" r="4"/>
    <path class="art-body" d="M22 46l13-11 10 14"/>
    <path class="art-eq" d="M31 31h8M35 23l-3 3m3-3l3 3"/>
  `,
  hc_plank: `
    <path class="art-prop" d="M10 50h44"/>
    <circle class="art-body" cx="46" cy="35" r="4"/>
    <path class="art-body" d="M42 37l-26 7M41 38l-1 10h6"/>
    <path class="art-eq" d="M24 34h12"/>
  `,
  hc_jumps: `
    <path class="art-prop" d="M10 54h44"/>
    <circle class="art-body" cx="28" cy="18" r="4"/>
    <path class="art-body" d="M27 23l-2 14-5 15M25 37l7 15M27 26l16 2"/>
    <path class="art-eq" d="M44 25h7v6h-7zM46 19l4 2"/>
  `,
};

const FALLBACK_BY_EQUIPMENT = {
  barbell: ART_SVGS.free_barbell_squat,
  dumbbell: ART_SVGS.hammer_curl,
  cable: ART_SVGS.triceps_pushdown_b,
  machine: ART_SVGS.machine_chest_press,
  assisted: ART_SVGS.assisted_pullup,
  bodyweight: ART_SVGS.hc_pushups,
};

const IMAGE_EXERCISES = new Set([
  // Upper A
  "incline_barbell_press",
  "machine_row_neutral",
  "flat_db_press",
  "lat_pulldown_wide",
  "cable_lateral_raise",
  "bayesian_cable_curl",
  "overhead_triceps_ext_a",
  // Upper B
  "assisted_pullup",
  "machine_chest_press",
  "seated_db_shoulder_press",
  "seated_db_lateral_raise",
  "reverse_pec_deck",
  "hammer_curl",
  "triceps_pushdown_b",
  "cable_shrugs",
  // Lower
  "free_barbell_squat",
  "romanian_deadlift",
  "bulgarian_split_squat",
  "seated_leg_curl",
  "leg_extension",
  "seated_calf_raise",
  "hanging_knee_raise",
  "wall_tibialis_raise",
  // Home circuit
  "hc_pullups",
  "hc_pushups",
  "hc_row",
  "hc_lunge",
  "hc_plank",
  "hc_jumps",
]);

const SHORT_LABELS = {
  incline_barbell_press: "Incline",
  machine_row_neutral: "Row",
  flat_db_press: "Flat DB",
  lat_pulldown_wide: "Pulldown",
  cable_lateral_raise: "Lat Raise",
  bayesian_cable_curl: "Bayesian",
  overhead_triceps_ext_a: "OH Triceps",
  assisted_pullup: "Pull-Up",
  machine_chest_press: "Chest",
  seated_db_shoulder_press: "Shoulder",
  seated_db_lateral_raise: "Lat Raise",
  reverse_pec_deck: "Rev Fly",
  hammer_curl: "Hammer",
  triceps_pushdown_b: "Pushdown",
  cable_shrugs: "Shrugs",
  free_barbell_squat: "Squat",
  romanian_deadlift: "RDL",
  bulgarian_split_squat: "Bulgarian",
  seated_leg_curl: "Leg Curl",
  leg_extension: "Leg Ext",
  seated_calf_raise: "Calves",
  hanging_knee_raise: "Knee Raise",
  wall_tibialis_raise: "Tibialis",
  hc_pullups: "Pull-Ups",
  hc_pushups: "Push-Ups",
  hc_row: "DB Row",
  hc_lunge: "Glute Br.",
  hc_plank: "Plank",
  hc_jumps: "Swings",
};

export function getShortExerciseLabel(exerciseId, fallbackName = "") {
  if (SHORT_LABELS[exerciseId]) return SHORT_LABELS[exerciseId];
  return String(fallbackName)
    .split(/\s+/)
    .slice(0, 2)
    .join(" ");
}

export function renderExerciseArt(exerciseId, equipment = "bodyweight", size = "sm") {
  const meta = getEquipmentMeta(equipment);
  const hasImg = IMAGE_EXERCISES.has(exerciseId);
  const sizeCls =
    size === "lg" ? "ex-art-lg" : size === "md" ? "ex-art-md" : "ex-art-sm";
  const cls = `ex-art-box ${sizeCls}${hasImg ? " has-img" : ""}`;

  if (hasImg) {
    return `
      <div class="${cls}" style="--eq-color:${meta.color};--eq-bg:${meta.bg};--eq-border:${meta.border}" aria-hidden="true">
        <img class="ex-art-img" src="./img/exercises/${exerciseId}.jpg" alt="" loading="lazy" decoding="async" />
        <span class="ex-art-corner-dot" title="${meta.fullLabel}"></span>
      </div>
    `;
  }

  const inner = ART_SVGS[exerciseId] ?? FALLBACK_BY_EQUIPMENT[equipment] ?? ART_SVGS.hc_pushups;
  return `
    <div class="${cls}" style="--eq-color:${meta.color};--eq-bg:${meta.bg};--eq-border:${meta.border}" aria-hidden="true">
      <svg viewBox="0 0 64 64" class="ex-art-svg" fill="none" stroke-linecap="round" stroke-linejoin="round">
        ${inner}
      </svg>
      <span class="ex-art-corner-dot" title="${meta.fullLabel}"></span>
    </div>
  `;
}

export function renderExerciseCircleThumb(exerciseId, equipment = "bodyweight") {
  const meta = getEquipmentMeta(equipment);
  if (IMAGE_EXERCISES.has(exerciseId)) {
    return `<img class="rail-img" src="./img/exercises/${exerciseId}.jpg" alt="" loading="lazy" decoding="async" />`;
  }
  const inner = ART_SVGS[exerciseId] ?? FALLBACK_BY_EQUIPMENT[equipment] ?? ART_SVGS.hc_pushups;
  return `
    <svg viewBox="0 0 64 64" class="ex-art-svg rail-svg" style="--eq-color:${meta.color}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      ${inner}
    </svg>
  `;
}

export function renderEquipmentLegend() {
  const keys = ["barbell", "dumbbell", "cable", "machine", "bodyweight"];
  return `
    <div class="eq-legend" aria-label="Leyenda de equipos">
      ${keys
        .map((k) => {
          const meta = getEquipmentMeta(k);
          return `<span class="eq-legend-item"><i class="eq-dot" style="background:${meta.color}"></i>${meta.label}</span>`;
        })
        .join("")}
    </div>
  `;
}
