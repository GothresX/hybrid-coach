import {
  calculatePrescription,
  estimateFlatBench1RM,
  formatWeight,
  getExerciseHistory,
  roundToStep,
} from "./progression.js";
import {
  daysSinceAnyStrength,
  daysSinceLastSession,
  diffDays,
  getPlanWeek,
  getScheduledSession,
  isDeloadWeek,
  isStrengthSession,
} from "./schedule.js";

export function detectAlerts(state, today) {
  const alerts = [];
  const isDismissed = (id) => {
    const until = state.dismissedAlerts[id];
    return Boolean(until && until >= today);
  };

  // 1. Soft return after 10+ days without this strength session
  const scheduled = getScheduledSession(state, today);
  if (isStrengthSession(scheduled)) {
    const gap = daysSinceLastSession(state, scheduled, today);
    const id = `soft_return_${scheduled}`;
    if (gap !== null && gap >= 10 && !isDismissed(id)) {
      alerts.push({
        id,
        severity: "info",
        title: `Vuelta suave recomendada (${gap} días sin esta sesión)`,
        body: "Llevas 10 días o más sin hacer este bloque de fuerza. Retomar hoy al −10 % reactiva técnica y articulaciones sin agujetas excesivas.",
        actionLabel: "Aplicar −10 % hoy",
        actionType: "soft_return",
      });
    }
  }

  // 2. Accumulated fatigue check across last 3 strength sessions
  const recentStrength = [...state.strengthSessions]
    .filter((s) => !s.isPractice && !s.isDeload)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  if (recentStrength.length >= 2 && !isDismissed("fatigue_deload")) {
    let roughSessions = 0;
    for (const sess of recentStrength) {
      let failedExercises = 0;
      for (const logged of sess.exercises) {
        const ex = state.exercises.find((e) => e.id === logged.exerciseId);
        if (ex && logged.sets.some((s) => s.reps < ex.repMin)) {
          failedExercises++;
        }
      }
      if (failedExercises >= 3) roughSessions++;
    }
    if (roughSessions >= 2) {
      alerts.push({
        id: "fatigue_deload",
        severity: "danger",
        title: "Posible fatiga acumulada",
        body: "En 2 de tus últimas 3 sesiones de fuerza fallaron 3 o más ejercicios bajo el rango mínimo. Conviene adelantar una semana de descarga.",
        actionLabel: "Activar descarga hoy",
        actionType: "deload",
      });
    }
  }

  // 3. Per-exercise plateau detection (3 sessions at same weight without rep progress)
  for (const ex of state.exercises) {
    if (ex.unit === "bw") continue;
    const history = getExerciseHistory(state, ex.id, true);
    if (history.length < 3) continue;
    const last3 = history.slice(-3);
    const weights = last3.map((h) => h.log.sets[0]?.weight ?? 0);
    const totalReps = last3.map((h) => h.log.sets.reduce((acc, s) => acc + s.reps, 0));
    const sameWeight =
      Math.abs(weights[0] - weights[1]) < 0.01 && Math.abs(weights[1] - weights[2]) < 0.01;
    const stagnantReps = totalReps[2] <= totalReps[1] && totalReps[1] <= totalReps[0];
    const id = `stall_${ex.id}`;

    if (sameWeight && stagnantReps && !isDismissed(id)) {
      const suggestedWeight = ex.isAssisted
        ? roundToStep(ex.currentWeight + ex.step * 2, ex.step, 0)
        : roundToStep(ex.currentWeight * 0.9, ex.step, ex.step);
      alerts.push({
        id,
        severity: "warn",
        title: `Estancamiento en ${ex.name}`,
        body: `Llevas 3 sesiones con ${ex.currentWeight} ${ex.unit} sin sumar repeticiones. Bajar 10 % (${suggestedWeight} ${ex.unit}) rompe el techo.`,
        actionLabel: `Bajar a ${suggestedWeight} ${ex.unit}`,
        actionType: "drop_weight",
        exerciseId: ex.id,
        suggestedWeight,
      });
    }
  }

  // 4. Repeated pain signals in last 21 days
  const painCounts = new Map();
  const windowDays = 21;
  for (const sess of state.strengthSessions) {
    if (diffDays(sess.date, today) > windowDays) continue;
    for (const ex of sess.exercises) {
      if (ex.pain && ex.pain.trim()) {
        const key = `${ex.exerciseName}: ${ex.pain.trim().toLowerCase()}`;
        painCounts.set(key, (painCounts.get(key) ?? 0) + 1);
      }
    }
  }

  let cardioPainCount = 0;
  for (const cSess of state.cardioSessions) {
    if (diffDays(cSess.date, today) <= windowDays && cSess.pain && cSess.pain.trim()) {
      cardioPainCount++;
    }
  }
  if (cardioPainCount >= 2 && !isDismissed("pain_cardio")) {
    alerts.push({
      id: "pain_cardio",
      severity: "danger",
      title: "Dolor repetido en cardio",
      body: "Reportaste molestia en 2 sesiones de cardio en las últimas 3 semanas. Cambia temporalmente a elíptica sin impacto una semana.",
      actionLabel: "Anotar semana en elíptica",
      actionType: "elliptical",
    });
  }

  for (const [label, count] of painCounts.entries()) {
    const id = `pain_${label.slice(0, 24)}`;
    if (count >= 2 && !isDismissed(id)) {
      alerts.push({
        id,
        severity: "danger",
        title: "Dolor repetido detectado",
        body: `Apareció 2 veces en 3 semanas: "${label}". Conviene rotar a una alternativa sin molestia.`,
        actionLabel: "Guardar alerta en libreta",
        actionType: "elliptical",
      });
    }
  }

  // 5. Two hard cardio runs in a row
  const recentCardio = [...state.cardioSessions]
    .filter((c) => c.countsForBlock)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 2);

  if (
    recentCardio.length === 2 &&
    recentCardio.every((c) => c.effort === "hard") &&
    state.cardioBlock > 1 &&
    !isDismissed("cardio_hard")
  ) {
    alerts.push({
      id: "cardio_hard",
      severity: "warn",
      title: "Dos salidas de cardio muy duras seguidas",
      body: `Tus últimas 2 salidas del Bloque ${state.cardioBlock} se sintieron duras. Bajar al Bloque ${state.cardioBlock - 1} consolida base aeróbica.`,
      actionLabel: `Bajar a Bloque ${state.cardioBlock - 1}`,
      actionType: "drop_cardio",
    });
  }

  // 6. Body weight rate checks
  const sortedCheckIns = [...state.bodyCheckIns].sort((a, b) => a.date.localeCompare(b.date));
  if (sortedCheckIns.length >= 2) {
    const latest = sortedCheckIns[sortedCheckIns.length - 1];
    const prev = sortedCheckIns[sortedCheckIns.length - 2];
    const days = Math.max(1, diffDays(prev.date, latest.date));
    const weeklyDelta = ((latest.weightKg - prev.weightKg) / days) * 7;
    if (weeklyDelta < -1 && !isDismissed("fast_loss")) {
      alerts.push({
        id: "fast_loss",
        severity: "warn",
        title: `Bajada rápida de peso (${weeklyDelta.toFixed(1)} kg/sem)`,
        body: "Estás bajando más de 1 kg por semana. Para proteger tu fuerza hacia los 100 kg en banca, sube un poco la proteína y carbohidratos alrededor del entreno.",
        actionLabel: "Entendido",
        actionType: "nutrition",
      });
    }
  }

  if (sortedCheckIns.length >= 3 && !isDismissed("weight_waist_up")) {
    const last3 = sortedCheckIns.slice(-3);
    const weightUp =
      last3[2].weightKg > last3[1].weightKg && last3[1].weightKg > last3[0].weightKg;
    const waistUp =
      last3[0].waistCm !== undefined &&
      last3[1].waistCm !== undefined &&
      last3[2].waistCm !== undefined &&
      last3[2].waistCm > last3[1].waistCm &&
      last3[1].waistCm > last3[0].waistCm;
    if (weightUp && waistUp) {
      alerts.push({
        id: "weight_waist_up",
        severity: "warn",
        title: "Peso y cintura subiendo 3 registros seguidos",
        body: "Revisa calorías líquidas, snacks entre comidas y porciones para volver a la meta de −0,3 a −0,7 kg/sem.",
        actionLabel: "Anotar en libreta",
        actionType: "nutrition",
      });
    }
  }

  // 7. In-progress monthly test reminder
  const openTest = state.monthlyTests.find((t) => t.status === "in_progress");
  if (openTest && !isDismissed("resume_monthly_test")) {
    alerts.push({
      id: "resume_monthly_test",
      severity: "info",
      title: `Prueba mensual sin terminar (${openTest.date})`,
      body: "Quedó guardada de forma parcial antes de la boda. Puedes reanudarla o repetirla cuando te sientas fresco sin afectar tu racha.",
      actionLabel: "Abrir pruebas",
      actionType: "resume_test",
    });
  }

  return alerts;
}

export function generateWeeklyReview(state, today) {
  const recentStrength = state.strengthSessions.filter(
    (s) => !s.isPractice && diffDays(s.date, today) <= 14,
  );
  const recentCardio = state.cardioSessions.filter((c) => diffDays(c.date, today) <= 14);
  const alerts = detectAlerts(state, today);
  const proposals = [];

  for (const alert of alerts) {
    if (proposals.length >= 4) break;
    if (
      alert.actionType === "drop_weight" &&
      alert.exerciseId &&
      alert.suggestedWeight !== undefined
    ) {
      proposals.push({
        id: `prop_${Date.now()}_${proposals.length}`,
        title: `Ajustar ${state.exercises.find((e) => e.id === alert.exerciseId)?.name ?? "ejercicio"} a ${alert.suggestedWeight}`,
        reason: alert.body,
        actionType: "weight",
        exerciseId: alert.exerciseId,
        newWeight: alert.suggestedWeight,
        status: "pending",
      });
    } else if (alert.actionType === "drop_cardio") {
      proposals.push({
        id: `prop_${Date.now()}_${proposals.length}`,
        title: `Bajar cardio a Bloque ${Math.max(1, state.cardioBlock - 1)}`,
        reason: alert.body,
        actionType: "cardio_block",
        newBlock: Math.max(1, state.cardioBlock - 1),
        status: "pending",
      });
    } else if (alert.actionType === "deload") {
      proposals.push({
        id: `prop_${Date.now()}_${proposals.length}`,
        title: "Adelantar semana de descarga (−10 %, 1 serie)",
        reason: alert.body,
        actionType: "deload",
        status: "pending",
      });
    }
  }

  for (const ex of state.exercises) {
    if (proposals.length >= 4) break;
    const history = getExerciseHistory(state, ex.id, true);
    const last = history[history.length - 1];
    if (!last) continue;

    const presc = calculatePrescription(ex, state);
    if (presc.tag === "Subir peso" && Math.abs(presc.targetWeight - ex.currentWeight) >= ex.step * 0.5) {
      proposals.push({
        id: `prop_${ex.id}_${Date.now()}`,
        title: `Subir ${ex.name} → ${formatWeight(presc.targetWeight, ex.unit, { isAssisted: ex.isAssisted, perHand: ex.perHand })}`,
        reason: presc.reason,
        actionType: "weight",
        exerciseId: ex.id,
        newWeight: presc.targetWeight,
        status: "pending",
      });
    } else if (last.log.sets.some((s) => s.reps < ex.repMin) && ex.id === "hammer_curl") {
      proposals.push({
        id: `prop_watch_${ex.id}_${Date.now()}`,
        title: `Vigilar ${ex.name} (última: ${last.log.sets.map((s) => s.reps).join("/")} reps)`,
        reason: `Quedó bajo el rango ${ex.repMin}–${ex.repMax}. Mantén ${ex.currentWeight} ${ex.unit} una sesión más; si repite <${ex.repMin}, baja a ${ex.currentWeight - ex.step} ${ex.unit}.`,
        actionType: "note",
        exerciseId: ex.id,
        status: "pending",
      });
    }
  }

  const daysGap = daysSinceAnyStrength(state, today);
  const benchEst = estimateFlatBench1RM(state);
  const latestBody = [...state.bodyCheckIns].sort((a, b) => b.date.localeCompare(a.date))[0];
  const weekNum = getPlanWeek(state, today);

  const highlights = [
    `Semana ${weekNum} del plan${isDeloadWeek(weekNum) ? " (Semana de descarga)" : ""} · ${recentStrength.length} sesiones de fuerza y ${recentCardio.length} de cardio en los últimos 14 días.`,
    `Cardio: Bloque ${state.cardioBlock} (${state.cardioGoodRunsInBlock}/4 salidas buenas para subir).`,
    `Meta 100 kg banca plana: estimado actual ~${benchEst.estimatedKg} kg (${benchEst.progressPct} %).`,
  ];
  if (latestBody) {
    highlights.push(
      `Último peso: ${latestBody.weightKg} kg${latestBody.waistCm ? ` · Cintura ${latestBody.waistCm} cm` : ""} (${latestBody.date}).`,
    );
  }

  const summary =
    daysGap !== null && daysGap >= 10
      ? `Llevas ${daysGap} días sin fuerza (última sesión antes de tu pausa). Esta semana la prioridad es reactivar los 3 días de fuerza con vuelta suave (−10 %) y retomar el ritmo de 2 salidas de cardio en Bloque ${state.cardioBlock}.`
      : recentStrength.length >= 3
        ? "Excelente constancia: completaste tus sesiones clave de fuerza y mantienes progresión limpia. Revisa las propuestas puntuales abajo y aprueba solo las que te hagan sentido."
        : "Semana en transición. Enfócate en cerrar tus 3 sesiones de fuerza con técnica limpia y completar el check-in de lunes para calibrar el déficit.";

  return {
    id: `rev_${Date.now()}`,
    date: today,
    weekRange: `Semana ${weekNum} (${today})`,
    summary,
    highlights,
    proposals: proposals.slice(0, 4),
    source: "local",
  };
}
