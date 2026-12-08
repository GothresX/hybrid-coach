export function formatDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, (month || 1) - 1, day || 1, 12, 0, 0);
}

export function addDays(isoDate, deltaDays) {
  const d = parseDate(isoDate);
  d.setDate(d.getDate() + deltaDays);
  return formatDate(d);
}

export function diffDays(startIso, endIso) {
  const startMs = parseDate(startIso).getTime();
  const endMs = parseDate(endIso).getTime();
  return Math.round((endMs - startMs) / 864e5);
}

export function getDayOfWeek(isoDate) {
  return parseDate(isoDate).getDay();
}

export function getMondayOfWeek(isoDate) {
  const dow = getDayOfWeek(isoDate);
  const delta = dow === 0 ? -6 : 1 - dow;
  return addDays(isoDate, delta);
}

export function getPlanWeek(state, isoDate) {
  const startMon = getMondayOfWeek(state.settings.planStartDate);
  const curMon = getMondayOfWeek(isoDate);
  const weekNum = Math.floor(diffDays(startMon, curMon) / 7) + 1;
  return Math.max(1, weekNum);
}

export function isDeloadWeek(weekNum) {
  return weekNum > 0 && weekNum % 6 === 0;
}

export function isMonthlyTestWeek(weekNum) {
  return weekNum === 1 || (weekNum > 1 && (weekNum - 1) % 4 === 0);
}

export function nextDeloadWeek(weekNum) {
  return Math.ceil(weekNum / 6) * 6 + (weekNum % 6 === 0 ? 6 : 0);
}

export function nextMonthlyTestWeek(weekNum) {
  let w = weekNum + 1;
  while (!isMonthlyTestWeek(w)) w++;
  return w;
}

export function getScheduledSession(state, isoDate) {
  const override = state.weekOverrides.find((item) => item.date === isoDate);
  return override ? override.sessionType : state.settings.schedule[getDayOfWeek(isoDate)];
}

export function isStrengthSession(sessionType) {
  return sessionType === "upper_a" || sessionType === "upper_b" || sessionType === "lower";
}

export function daysSinceLastSession(state, sessionType, isoDate) {
  const sameType = state.strengthSessions
    .filter((s) => !s.isPractice && s.sessionType === sessionType && s.date <= isoDate)
    .sort((a, b) => b.date.localeCompare(a.date));
  if (sameType.length > 0) return diffDays(sameType[0].date, isoDate);

  const anyStrength = state.strengthSessions
    .filter((s) => !s.isPractice && s.date <= isoDate)
    .sort((a, b) => b.date.localeCompare(a.date));
  return anyStrength.length > 0 ? diffDays(anyStrength[0].date, isoDate) : null;
}

export function daysSinceAnyStrength(state, isoDate) {
  const anyStrength = state.strengthSessions
    .filter((s) => !s.isPractice && s.date <= isoDate)
    .sort((a, b) => b.date.localeCompare(a.date));
  return anyStrength.length === 0 ? null : diffDays(anyStrength[0].date, isoDate);
}

export function isDayCompleted(state, isoDate) {
  return Boolean(
    state.strengthSessions.some((s) => !s.isPractice && s.date === isoDate) ||
      state.cardioSessions.some((s) => s.date === isoDate) ||
      state.homeSessions.some((s) => s.date === isoDate) ||
      state.monthlyTests.some((t) => t.status === "completed" && t.date === isoDate) ||
      state.restDaysChecked.includes(isoDate),
  );
}

export function getDayCompletionSummary(state, isoDate) {
  const strength = state.strengthSessions.find((s) => !s.isPractice && s.date === isoDate);
  if (strength) return `${getSessionTitle(strength.sessionType)} (${strength.durationMin} min)`;

  const cardio = state.cardioSessions.find((s) => s.date === isoDate);
  if (cardio) return `${getActivityLabel(cardio.activity)} ${cardio.durationMin} min`;

  const home = state.homeSessions.find((s) => s.date === isoDate);
  if (home) return `Híbrido en casa (${home.roundsCompleted} rondas)`;

  const test = state.monthlyTests.find((t) => t.date === isoDate);
  if (test) {
    return test.status === "completed"
      ? "Pruebas mensuales (completa)"
      : "Pruebas mensuales (sin terminar)";
  }

  return state.restDaysChecked.includes(isoDate) ? "Descanso activo cumplido" : null;
}

export function computeStreak(state, today) {
  const totalSessions =
    state.strengthSessions.filter((s) => !s.isPractice).length +
    state.cardioSessions.length +
    state.homeSessions.length +
    state.monthlyTests.filter((t) => t.status === "completed").length;

  const weekStart = getMondayOfWeek(today);
  const wildcardsUsed = state.weekOverrides.filter(
    (item) => item.isWildcard && item.date >= weekStart && item.date <= addDays(weekStart, 6),
  ).length;

  let current = 0;
  let cursor = isDayCompleted(state, today) ? today : addDays(today, -1);
  const missedPerWeek = new Map();

  for (let i = 0; i < 365; i++) {
    const scheduled = getScheduledSession(state, cursor);
    if (isDayCompleted(state, cursor) || scheduled === "rest") {
      current++;
    } else {
      const wk = getMondayOfWeek(cursor);
      const count = (missedPerWeek.get(wk) ?? 0) + 1;
      if (count > 1 || cursor === addDays(today, -1)) break;
      missedPerWeek.set(wk, count);
    }
    cursor = addDays(cursor, -1);
    if (cursor < state.settings.planStartDate) break;
  }

  let best = 0;
  let run = 0;
  const spanDays = Math.max(0, diffDays(state.settings.planStartDate, today));
  for (let i = 0; i <= spanDays; i++) {
    const date = addDays(state.settings.planStartDate, i);
    const scheduled = getScheduledSession(state, date);
    if (isDayCompleted(state, date) || (scheduled === "rest" && run > 0 && date < today)) {
      run++;
      if (run > best) best = run;
    } else if (date < today) {
      run = 0;
    }
  }

  return {
    current,
    best: Math.max(best, current),
    totalSessions,
    wildcardAvailableThisWeek: wildcardsUsed === 0,
  };
}

export function getSessionTitle(sessionType) {
  switch (sessionType) {
    case "upper_a":
      return "Upper A — Pecho y Espalda";
    case "upper_b":
      return "Upper B — Dominadas y Hombros";
    case "lower":
      return "Lower — Tren Inferior";
    case "cardio_easy":
      return "Cardio Suave";
    case "cardio_long":
      return "Cardio Largo / Fútbol";
    case "home_hybrid":
      return "Híbrido en Casa";
    case "rest":
      return "Descanso Activo";
    default:
      return String(sessionType ?? "");
  }
}

export function getSessionShortTitle(sessionType) {
  switch (sessionType) {
    case "upper_a":
      return "Upper A";
    case "upper_b":
      return "Upper B";
    case "lower":
      return "Lower";
    case "cardio_easy":
      return "Cardio";
    case "cardio_long":
      return "Cardio L.";
    case "home_hybrid":
      return "Casa";
    case "rest":
      return "Descanso";
    default:
      return String(sessionType ?? "");
  }
}

export function getActivityLabel(activity) {
  return (
    {
      run: "Trote / Intervalos",
      walk: "Caminata inclinada",
      elliptical: "Elíptica",
      bike: "Bicicleta",
      football: "Fútbol",
    }[activity] ?? activity
  );
}

export function formatClock(totalSeconds) {
  const safeSec = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safeSec / 60);
  const secs = safeSec % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function scaleRestSeconds(baseSec, restScale) {
  if (restScale === "short") return Math.max(45, Math.round((baseSec * 0.75) / 15) * 15);
  if (restScale === "long") return Math.round((baseSec * 1.25) / 15) * 15;
  return baseSec;
}
