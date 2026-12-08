import { calculatePlates } from "./plates.js";
import {
  calculatePrescription,
  estimateFlatBench1RM,
  formatWeight,
} from "./progression.js";
import {
  daysSinceLastSession,
  getPlanWeek,
  getScheduledSession,
  getSessionTitle,
  isStrengthSession,
} from "./schedule.js";

export function buildAiPromptContext(state, today) {
  const weekNum = getPlanWeek(state, today);
  const benchEst = estimateFlatBench1RM(state);
  const latestBody = [...state.bodyCheckIns].sort((a, b) => b.date.localeCompare(a.date))[0];
  const recentStrength = [...state.strengthSessions]
    .filter((s) => !s.isPractice)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  return [
    `# Contexto Hybrid Coach — ${state.profile.name} (${today})`,
    `- Semana del plan: ${weekNum} | Gimnasio: ${state.profile.gymName}`,
    `- Cuerpo: ${latestBody ? `${latestBody.weightKg} kg, cintura ${latestBody.waistCm ?? "—"} cm (${latestBody.date})` : "sin registro"} | Meta: −0,3 a −0,7 kg/sem`,
    `- Meta fuerza: 100 kg banca plana (estimado ~${benchEst.estimatedKg} kg) · ${state.profile.goalPullups} dominadas estrictas`,
    `- Cardio: Bloque ${state.cardioBlock} (${state.cardioGoodRunsInBlock}/4 salidas buenas)`,
    "",
    "## Últimas sesiones de fuerza",
    ...recentStrength.map(
      (sess) =>
        `- ${sess.date} (${getSessionTitle(sess.sessionType)}, ${sess.durationMin} min): ` +
        sess.exercises
          .map(
            (ex) =>
              `${ex.exerciseName} ${ex.sets.map((s) => `${s.weight}${ex.unit}×${s.reps}`).join("/")}`,
          )
          .join(" | "),
    ),
    "",
    "## Libreta reciente del coach",
    ...state.notebook.slice(-6).map((note) => `- [${note.date}] ${note.text}`),
    "",
    "Analiza mi semana y dame máximo 4 ajustes concretos (peso, reps, descanso o cardio) en formato corto y accionable.",
  ].join("\n");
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
