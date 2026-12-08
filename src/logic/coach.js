import { calculatePlates } from "./plates.js";
import {
  calculatePrescription,
  estimateFlatBench1RM,
  formatWeight,
} from "./progression.js";
import {
  computeStreak,
  daysSinceLastSession,
  diffDays,
  getActivityLabel,
  getPlanWeek,
  getScheduledSession,
  getSessionShortTitle,
  getSessionTitle,
  isStrengthSession,
} from "./schedule.js";

export function buildAiPromptContext(state, today) {
  const weekNum = getPlanWeek(state, today);
  const streak = computeStreak(state, today);
  const benchEst = estimateFlatBench1RM(state);

  const bodySorted = [...state.bodyCheckIns].sort((a, b) => a.date.localeCompare(b.date));
  const recentBody = bodySorted.slice(-4);
  const latestBody = recentBody[recentBody.length - 1];
  let weeklyRateText = "";
  if (recentBody.length >= 2) {
    const prev = recentBody[recentBody.length - 2];
    const days = Math.max(1, diffDays(prev.date, latestBody.date));
    const rate = (((latestBody.weightKg - prev.weightKg) / days) * 7).toFixed(2);
    weeklyRateText = ` | Tendencia: ${Number(rate) > 0 ? "+" : ""}${rate} kg/sem`;
  }

  const latestTape = [...state.tapeMeasurements].sort((a, b) => b.date.localeCompare(a.date))[0];
  const recentStrength = [...state.strengthSessions]
    .filter((s) => !s.isPractice && diffDays(s.date, today) <= 14)
    .sort((a, b) => b.date.localeCompare(a.date));
  const fallbackStrength =
    recentStrength.length > 0
      ? recentStrength
      : [...state.strengthSessions]
          .filter((s) => !s.isPractice)
          .sort((a, b) => b.date.localeCompare(a.date))
          .slice(0, 4);

  const recentCardio = [...state.cardioSessions]
    .filter((c) => diffDays(c.date, today) <= 14)
    .sort((a, b) => b.date.localeCompare(a.date));

  const recentHome = [...state.homeSessions]
    .filter((h) => diffDays(h.date, today) <= 14)
    .sort((a, b) => b.date.localeCompare(a.date));

  const latestTest = [...state.monthlyTests].sort((a, b) => b.date.localeCompare(a.date))[0];
  const latestFarmers = state.farmersWalks[state.farmersWalks.length - 1];

  const lines = [
    `# Reporte semanal Hybrid Coach — ${state.profile.name} (${today})`,
    `- Semana del plan: S${weekNum} | Racha: ${streak.current} d (mejor ${streak.best} d) | Sesiones totales: ${streak.totalSessions}`,
    `- Gimnasio: ${state.profile.gymName} | Barra: ${state.settings.barWeightKg} kg | Discos: ${state.settings.availablePlatesKg.join(", ")} kg`,
    `- Cuerpo: ${latestBody ? `${latestBody.weightKg} kg, cintura ${latestBody.waistCm ?? "—"} cm (${latestBody.date})` : "sin registro"}${weeklyRateText} | Meta déficit: −${state.profile.weeklyLossMinKg} a −${state.profile.weeklyLossMaxKg} kg/sem`,
    `- Cardio: Bloque ${state.cardioBlock} (${state.cardioGoodRunsInBlock}/4 salidas buenas) | Dominadas meta: ${state.profile.goalPullups} | Ref. empuje: ~${benchEst.estimatedKg} kg`,
  ];

  if (latestTape) {
    lines.push(
      `- Cinta (${latestTape.date}): pecho ${latestTape.chestCm ?? "—"} | brazo ${latestTape.armCm ?? "—"} | muslo ${latestTape.thighCm ?? "—"} | cadera ${latestTape.hipCm ?? "—"} | cuello ${latestTape.neckCm ?? "—"} cm`,
    );
  }

  lines.push("", "## Fuerza (últimos 14 días / recientes)");
  if (fallbackStrength.length === 0) {
    lines.push("- Sin sesiones de fuerza registradas.");
  } else {
    for (const sess of fallbackStrength) {
      const flags = [];
      if (sess.isDeload) flags.push("descarga");
      if (sess.exercises.some((e) => e.softReturnApplied)) flags.push("vuelta suave −10%");
      const flagStr = flags.length ? ` [${flags.join(", ")}]` : "";
      lines.push(
        `- ${sess.date} · ${getSessionShortTitle(sess.sessionType)} (${sess.durationMin} min, vol ${Math.round(sess.totalVolumeKg)} kg)${flagStr}:`,
      );
      for (const ex of sess.exercises) {
        const setsStr = ex.sets
          .map((s) => `${s.weight}${ex.unit === "bw" ? "bw" : ex.unit}×${s.reps}`)
          .join(" / ");
        const painStr = ex.pain ? ` [DOLOR: ${ex.pain}]` : "";
        const swapStr = ex.swappedName ? ` (swap)` : "";
        lines.push(`  • ${ex.exerciseName}${swapStr}: ${setsStr}${painStr}`);
      }
    }
  }

  lines.push("", "## Cardio (últimos 14 días)");
  if (recentCardio.length === 0) {
    lines.push("- Sin sesiones de cardio en los últimos 14 días.");
  } else {
    for (const c of recentCardio) {
      const painStr = c.pain ? ` | DOLOR: ${c.pain}` : "";
      lines.push(
        `- ${c.date} · ${getActivityLabel(c.activity)} ${c.durationMin} min | sensación: ${c.effort} | impacto: ${c.impact} | bloque ${c.blockAtTime} (${c.countsForBlock ? "cuenta" : "no cuenta"})${painStr}`,
      );
    }
  }

  lines.push("", "## Circuito en casa (últimos 14 días)");
  if (recentHome.length === 0) {
    lines.push("- Sin sesiones en casa en los últimos 14 días.");
  } else {
    for (const h of recentHome) {
      const detail = h.exercises
        .map((e) => `${e.name}: ${e.rounds.join("/")}${e.mode === "seconds" ? "s" : ""}`)
        .join(" | ");
      lines.push(
        `- ${h.date} (${h.roundsCompleted} rondas${h.extendedRestUsed ? ", usó descanso 90s" : ""}): ${detail}`,
      );
    }
  }

  if (latestTest || latestFarmers) {
    lines.push("", "## Pruebas y extras");
    if (latestTest) {
      lines.push(
        `- Prueba mensual (${latestTest.date}, ${latestTest.status}): dom ${latestTest.pullups ?? "—"} | flex ${latestTest.pushups ?? "—"} | plancha ${latestTest.plankSec ?? "—"}s | 2km ${latestTest.run2kmSec ?? "—"}s`,
      );
    }
    if (latestFarmers) {
      lines.push(
        `- Farmer's Walk (${latestFarmers.date}, ${latestFarmers.location}): ${latestFarmers.weightKg} kg × ${latestFarmers.durationSec}s`,
      );
    }
  }

  lines.push("", "## Pesos y descansos actuales del plan");
  for (const ex of state.exercises) {
    const tags = [];
    if (ex.needsCalibration) tags.push("calibrar");
    if (ex.watchNote) tags.push(ex.watchNote);
    lines.push(
      `- [${getSessionShortTitle(ex.sessionId)}] ${ex.name}: ${formatWeight(ex.currentWeight, ex.unit, { isAssisted: ex.isAssisted, perHand: ex.perHand })} (${ex.sets}×${ex.repMin}-${ex.repMax}, desc ${ex.restSec}s)${tags.length ? ` — ${tags.join(" | ")}` : ""}`,
    );
  }

  lines.push("", "## Libreta reciente");
  for (const note of state.notebook.slice(-10)) {
    lines.push(`- [${note.date} · ${note.category}] ${note.text}`);
  }

  lines.push(
    "",
    "Revisa mi semana completa (fuerza, cardio, casa, dolores y peso corporal) y dime qué ajustes concretos hacemos en la app para la próxima semana.",
  );

  return lines.join("\n");
}

export function replyLocalCoach(question, state, today) {
  const normalized = question
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const detailed = state.settings.coachVerbosity === "detailed";

  if (normalized.includes("hoy") || normalized.includes("toca") || normalized.includes("sesion")) {
    const scheduled = getScheduledSession(state, today);
    if (isStrengthSession(scheduled)) {
      const gap = daysSinceLastSession(state, scheduled, today);
      const soft = gap !== null && gap >= 10;
      const exercises = state.exercises.filter((ex) => ex.sessionId === scheduled);
      const preview = exercises
        .slice(0, detailed ? exercises.length : 4)
        .map((ex) => {
          const presc = calculatePrescription(ex, state, { isSoftReturn: soft });
          return `• ${ex.name}: ${formatWeight(presc.targetWeight, ex.unit, { isAssisted: ex.isAssisted, perHand: ex.perHand })} × ${presc.targetSets}×${presc.repMin}-${presc.repMax}`;
        })
        .join("\n");

      return `Hoy te toca **${getSessionTitle(scheduled)}**${soft ? ` (con vuelta suave −10 % por ${gap} días de pausa)` : ""}.\n${preview}${
        !detailed && exercises.length > 4
          ? `\n…y ${exercises.length - 4} ejercicios más en la pestaña Hoy.`
          : ""
      }`;
    }
    return `Hoy te toca **${getSessionTitle(scheduled)}**. Abre la pestaña Hoy para iniciarla.`;
  }

  const weightMatch = normalized.match(/(\d+(?:[.,]\d+)?)\s*(?:kg)?/);
  if (
    (normalized.includes("disco") ||
      normalized.includes("barra") ||
      normalized.includes("armo") ||
      normalized.includes("poner")) &&
    weightMatch
  ) {
    const kg = parseFloat(weightMatch[1].replace(",", "."));
    const load = calculatePlates(kg, state.settings.barWeightKg, state.settings.availablePlatesKg);
    return `Para **${kg} kg** (barra de ${load.barWeightKg} kg): pon **${load.perSide.length ? load.perSide.join(" + ") + " kg" : "solo la barra"}** en cada lado${load.remainderKg > 0 ? ` (total real: ${load.actualKg} kg)` : ""}.`;
  }

  if (
    normalized.includes("banca") ||
    normalized.includes("100") ||
    normalized.includes("pecho") ||
    normalized.includes("1rm")
  ) {
    const bench = estimateFlatBench1RM(state);
    return `Tu estimado actual de banca plana es **~${bench.estimatedKg} kg** (${bench.progressPct} % de tu meta de ${state.profile.goalFlatBenchKg} kg), basado en: ${bench.source}. Cuando te sientas fresco en una semana de pruebas puedes registrar un test directo de banca plana en la pestaña Hoy o Progreso.`;
  }

  if (
    normalized.includes("cardio") ||
    normalized.includes("correr") ||
    normalized.includes("futbol") ||
    normalized.includes("bloque")
  ) {
    return `Vas en **Bloque ${state.cardioBlock}** con **${state.cardioGoodRunsInBlock}/4 salidas buenas** sin dolor. Recuerda: el fútbol cuenta para tu racha y acondicionamiento, pero solo las salidas de trote/caminata del bloque te suben al siguiente nivel para cuidar tibiales y pantorrillas.`;
  }

  if (
    normalized.includes("dolor") ||
    normalized.includes("molest") ||
    normalized.includes("codo") ||
    normalized.includes("rodilla") ||
    normalized.includes("hombro")
  ) {
    return "Si sientes dolor agudo (>3/10), detén la serie y usa el botón **⋯ (Problema)** dentro del ejercicio: te doy una alternativa segura para hoy y lo anoto en tu libreta. Recuerda mantener 1 RIR en barra libre y en extensión de tríceps sobre la cabeza para proteger el codo.";
  }

  const matchedExercise = state.exercises.find((ex) =>
    ex.name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .split(" ")
      .some((word) => word.length >= 4 && normalized.includes(word)),
  );

  if (matchedExercise) {
    const gap = daysSinceLastSession(state, matchedExercise.sessionId, today);
    const presc = calculatePrescription(matchedExercise, state, {
      isSoftReturn: gap !== null && gap >= 10,
    });
    return `**${matchedExercise.name}** (${getSessionTitle(matchedExercise.sessionId)}):\n• Próximo objetivo: **${formatWeight(presc.targetWeight, matchedExercise.unit, { isAssisted: matchedExercise.isAssisted, perHand: matchedExercise.perHand })}** (${presc.targetSets} × ${presc.repMin}–${presc.repMax}, ${presc.effortLabel})\n• Descanso: ${Math.floor(matchedExercise.restSec / 60)}:${String(matchedExercise.restSec % 60).padStart(2, "0")} min\n• Motivo: ${presc.reason}${matchedExercise.watchNote ? `\n• Nota: ${matchedExercise.watchNote}` : ""}`;
  }

  return `Estoy operando en **modo local (offline)** con todo tu historial cargado. Puedes preguntarme cosas como:\n• "¿Qué me toca hoy?"\n• "¿Qué discos pongo para 67.5 kg?"\n• "¿Cómo voy hacia los 100 kg en banca?"\n• "¿Cuánto me toca en sentadilla / dominada / remo?"\n\nSi quieres respuestas abiertas con IA generativa, puedes conectar tu propia API key (Gemini/OpenAI/Claude) en **Ajustes → Coach IA**, o usar el botón **Copiar resumen para IA**.`;
}

export async function askCoach(question, state, today) {
  const { aiProvider, aiApiKey, aiModel } = state.settings;
  if (aiProvider === "local" || !aiApiKey.trim()) {
    return replyLocalCoach(question, state, today);
  }

  const context = buildAiPromptContext(state, today);
  const systemPrompt =
    "Eres Hybrid Coach, el entrenador personal de Sergio Gómez (estilo Heavy Duty + atleta híbrido). Responde en español, directo, práctico y sin rodeos. Basa cada número en el contexto dado.";

  try {
    if (aiProvider === "gemini") {
      const model = aiModel.trim() || "gemini-2.5-flash";
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(aiApiKey.trim())}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            { parts: [{ text: `${systemPrompt}\n\n${context}\n\nPregunta de Sergio: ${question}` }] },
          ],
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = (await res.json()).candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text.trim();
    } else if (aiProvider === "openai") {
      const model = aiModel.trim() || "gpt-4o-mini";
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${aiApiKey.trim()}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: `${systemPrompt}\n\n${context}` },
            { role: "user", content: question },
          ],
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = (await res.json()).choices?.[0]?.message?.content;
      if (text) return text.trim();
    } else if (aiProvider === "claude") {
      const model = aiModel.trim() || "claude-3-5-haiku-latest";
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": aiApiKey.trim(),
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model,
          max_tokens: 700,
          system: `${systemPrompt}\n\n${context}`,
          messages: [{ role: "user", content: question }],
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = (await res.json()).content?.[0]?.text;
      if (text) return text.trim();
    }
  } catch (err) {
    return `No pude conectar con la API (${err instanceof Error ? err.message : "sin conexión"}), así que te respondo en modo local:\n\n${replyLocalCoach(question, state, today)}`;
  }

  return replyLocalCoach(question, state, today);
}
