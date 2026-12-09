import { CARDIO_BLOCKS } from "./data/program.js";
import { createSeedState } from "./data/seed.js";
import { detectAlerts, generateWeeklyReview } from "./logic/alerts.js";
import { askCoach, buildAiPromptContext } from "./logic/coach.js";
import {
  buildAutoWarmups,
  calculatePrescription,
  evaluateSessionOutcome,
  suggestNextWarmupSet,
  syncMatchingExercises,
  toKgEquivalent,
} from "./logic/progression.js";
import {
  addDays,
  computeStreak,
  daysSinceLastSession,
  formatClock,
  formatDate,
  getMondayOfWeek,
  getPlanWeek,
  getScheduledSession,
  getSessionShortTitle,
  getSessionTitle,
  isDeloadWeek,
  isStrengthSession,
  scaleRestSeconds,
} from "./logic/schedule.js";
import { MACROCORE_URL } from "./logic/macroSync.js";
import {
  downloadJsonFile,
  loadState,
  normalizeState,
  saveState,
} from "./storage/db.js";
import { getShortExerciseLabel } from "./ui/exerciseArt.js";
import { icon } from "./ui/icons.js";
import { renderModal } from "./ui/modals.js";
import {
  getActiveSessionType,
  renderCoachView,
  renderProgressView,
  renderRestBar,
  renderTodayView,
  renderWeekView,
} from "./ui/views.js";
import {
  WakeLockManager,
  playCountdownTick,
  playIntervalCue,
  playRestFinished,
  unlockAudio,
  vibrateTap,
} from "./utils/audio.js";
import { escapeHtml, formatShortDate } from "./utils/format.js";

const APP_VERSION = "v2.11.0";
const wakeLock = new WakeLockManager();

let state;
let activeTab = "today";
let progressSubTab = "overview";
let strengthFilter = "all";
let weekOffset = 0;
let today = formatDate();
let selectedWeekDate = today;
let todayViewOverride = null;
let practiceMode = false;
let softReturnOverride = null;
let selectedExerciseId = "";
let selectedSessionKey = "";
let shouldCenterActiveCircle = false;
const warmupDone = {};
const expandedExercises = {};
let confirmKey = "";
let activeModal = null;
let coachSending = false;
let deferredInstallPrompt = null;
const setInputs = {};

let toastText = "";
let toastUndoAction = null;
let toastTimerId = null;

// Timestamp-based timers so locking Android screen never drifts them
let cardioTimer = {
  running: false,
  sessionKind: "cardio_easy",
  stepIndex: 0,
  remainingSec: 300,
  stepEndTimeMs: null,
  totalElapsedSec: 0,
  runStartMs: null,
  elapsedBeforeRunSec: 0,
  lastBeepSec: -1,
  finished: false,
};

const homeDraft = {
  activeRound: 0,
  selectedExId: "",
  rounds: {},
  completed: {},
  plankTimerSec: 45,
  plankRunning: false,
  plankEndTimeMs: null,
  lastBeepSec: -1,
  extendedRestAlert: false,
};

let lastRestBeepSec = -1;

function showToast(message, undoCallback) {
  toastText = message;
  toastUndoAction = undoCallback ?? null;
  if (toastTimerId) window.clearTimeout(toastTimerId);
  render();
  toastTimerId = window.setTimeout(
    () => {
      toastText = "";
      toastUndoAction = null;
      render();
    },
    undoCallback ? 5200 : 2800,
  );
}

function persist() {
  saveState(state);
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.settings.theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", state.settings.theme === "dark" ? "#000000" : "#F2F2F7");
  }
}

function getCardioIntervals(kind) {
  const block = CARDIO_BLOCKS[Math.min(CARDIO_BLOCKS.length - 1, Math.max(0, state.cardioBlock - 1))];
  return kind === "cardio_easy" ? block.tuesdayIntervals : block.saturdayIntervals;
}

function resetCardioTimer(kind) {
  const intervals = getCardioIntervals(kind);
  cardioTimer = {
    running: false,
    sessionKind: kind,
    stepIndex: 0,
    remainingSec: intervals[0]?.sec ?? 300,
    stepEndTimeMs: null,
    totalElapsedSec: 0,
    runStartMs: null,
    elapsedBeforeRunSec: 0,
    lastBeepSec: -1,
    finished: false,
  };
}

function syncWakeLock() {
  const shouldKeepAwake =
    state.settings.wakeLockEnabled &&
    (Boolean(state.activeDraft) || cardioTimer.running || homeDraft.plankRunning);
  wakeLock.setActive(shouldKeepAwake);
}

function clearWarmupMarks(exerciseId) {
  for (const key of Object.keys(warmupDone)) {
    if (!exerciseId || key.startsWith(`${exerciseId}_`)) {
      delete warmupDone[key];
    }
  }
}

function ensureSelectedExerciseInitialized() {
  if (!state) return;
  const sessionType =
    state.activeDraft?.sessionType ?? todayViewOverride ?? getScheduledSession(state, today);
  if (sessionType === "home_hybrid") {
    const circuit = state.homeCircuit ?? [];
    if (circuit.length > 0 && !circuit.some((item) => item.id === homeDraft.selectedExId)) {
      homeDraft.selectedExId = circuit[0].id;
      shouldCenterActiveCircle = true;
    }
    return;
  }
  if (!isStrengthSession(sessionType)) return;
  const exercises = state.exercises.filter((ex) => ex.sessionId === sessionType);
  const key = `${today}_${sessionType}`;

  if (
    selectedSessionKey !== key ||
    (exercises.length > 0 && !exercises.some((ex) => ex.id === selectedExerciseId))
  ) {
    selectedSessionKey = key;
    const weekNum = getPlanWeek(state, today);
    const isDeload = state.activeDraft ? state.activeDraft.isDeload : isDeloadWeek(weekNum);
    const draft = state.activeDraft;
    const firstPending =
      exercises.find((ex) => {
        const req = isDeload ? 1 : ex.sets;
        return (draft?.loggedSets[ex.id]?.length ?? 0) < req;
      }) ?? exercises[0];
    selectedExerciseId = firstPending?.id ?? "";
    shouldCenterActiveCircle = true;
  }
}

function ensureCustomWarmups(exerciseId) {
  const ex = state.exercises.find((item) => item.id === exerciseId);
  if (!ex) return null;
  const draft = state.activeDraft;
  const swapped = draft?.swappedExercises[exerciseId];
  const displayEx = swapped
    ? {
        ...ex,
        name: swapped.name,
        unit: swapped.unit,
        step: swapped.step,
        currentWeight: swapped.weight,
      }
    : ex;
  const weekNum = getPlanWeek(state, today);
  const autoDeload = isDeloadWeek(weekNum);
  const isDeload = draft ? draft.isDeload : autoDeload;
  const gap = daysSinceLastSession(state, ex.sessionId, today);
  const autoSoft = gap !== null && gap >= 10 && !isDeload;
  const softActive = draft ? draft.softReturnApplied : (softReturnOverride ?? autoSoft);
  const presc = calculatePrescription(displayEx, state, { isDeload, isSoftReturn: softActive });

  if (ex.customWarmups === undefined) {
    const siblings = state.exercises.filter((item) => item.sessionId === ex.sessionId);
    const idx = siblings.findIndex((item) => item.id === exerciseId);
    const alreadyWarmed =
      siblings
        .slice(0, Math.max(0, idx))
        .map((item) => item.muscleGroup.split(" ")[0].toLowerCase())
        .includes(displayEx.muscleGroup.split(" ")[0].toLowerCase()) || idx >= 2;
    ex.customWarmups = buildAutoWarmups(
      displayEx,
      presc.targetWeight,
      alreadyWarmed,
      state.settings.barWeightKg,
    ).map((w) => ({ weight: w.weight, reps: w.reps }));
  }

  return { ex, displayEx, presc };
}

function ensureActiveDraft(sessionType) {
  if (state.activeDraft && state.activeDraft.sessionType === sessionType) return;
  const weekNum = getPlanWeek(state, today);
  const isDeload = isDeloadWeek(weekNum);
  const gap = daysSinceLastSession(state, sessionType, today);
  const autoSoft = gap !== null && gap >= 10 && !isDeload;
  const softActive = softReturnOverride ?? autoSoft;

  state.activeDraft = {
    sessionType,
    date: today,
    startedAt: new Date().toISOString(),
    isPractice: practiceMode,
    isDeload,
    softReturnApplied: softActive,
    activeExerciseIndex: 0,
    swappedExercises: {},
    loggedSets: {},
    painNotes: {},
    sessionNote: "",
  };
  syncWakeLock();
}

function startTicker() {
  window.setInterval(() => {
    let needsRender = false;
    const now = Date.now();

    // 1. Strength rest timer (timestamp-based, in-place DOM update)
    if (state?.activeRestTimer) {
      const remainingMs = state.activeRestTimer.endTimeMs - now;
      const remainingSec = Math.max(0, Math.ceil(remainingMs / 1000));
      const digitsEl = document.getElementById("rest-timer-digits");
      const fillEl = document.getElementById("rest-progress-fill");

      if (remainingSec > 0 && remainingSec <= 3 && remainingSec !== lastRestBeepSec) {
        lastRestBeepSec = remainingSec;
        playCountdownTick(state.settings.soundEnabled);
      }

      if (remainingMs <= 0) {
        state.activeRestTimer = null;
        lastRestBeepSec = -1;
        persist();
        playRestFinished(state.settings.soundEnabled, state.settings.vibrateEnabled);
        showToast("Descanso terminado — siguiente serie");
        needsRender = true;
      } else if (digitsEl && fillEl) {
        digitsEl.textContent = formatClock(remainingSec);
        const pct = Math.min(
          100,
          Math.max(0, (remainingSec / Math.max(1, state.activeRestTimer.totalSec)) * 100),
        );
        fillEl.style.width = `${pct}%`;
      }
    }

    // 2. Cardio interval timer (timestamp-based, in-place clock update unless phase transitions)
    if (cardioTimer.running && !cardioTimer.finished && cardioTimer.stepEndTimeMs) {
      const intervals = getCardioIntervals(cardioTimer.sessionKind);
      cardioTimer.totalElapsedSec =
        cardioTimer.elapsedBeforeRunSec +
        Math.max(0, Math.floor((now - (cardioTimer.runStartMs ?? now)) / 1000));

      let remainingMs = cardioTimer.stepEndTimeMs - now;
      let phaseChanged = false;

      // Advance across 1+ phases cleanly if phone screen was locked
      while (remainingMs <= 0 && !cardioTimer.finished) {
        if (cardioTimer.stepIndex + 1 < intervals.length) {
          cardioTimer.stepIndex += 1;
          const nextStep = intervals[cardioTimer.stepIndex];
          cardioTimer.stepEndTimeMs += nextStep.sec * 1000;
          remainingMs = cardioTimer.stepEndTimeMs - now;
          cardioTimer.lastBeepSec = -1;
          phaseChanged = true;
          playIntervalCue(
            nextStep.kind === "run" ? "run" : nextStep.kind === "cooldown" ? "cooldown" : "walk",
            state.settings.soundEnabled,
            state.settings.vibrateEnabled,
          );
        } else {
          cardioTimer.running = false;
          cardioTimer.finished = true;
          cardioTimer.remainingSec = 0;
          cardioTimer.stepEndTimeMs = null;
          phaseChanged = true;
          playIntervalCue("done", state.settings.soundEnabled, state.settings.vibrateEnabled);
          syncWakeLock();
        }
      }

      if (!cardioTimer.finished) {
        const remSec = Math.max(0, Math.ceil(remainingMs / 1000));
        cardioTimer.remainingSec = remSec;
        if (remSec > 0 && remSec <= 3 && remSec !== cardioTimer.lastBeepSec) {
          cardioTimer.lastBeepSec = remSec;
          playCountdownTick(state.settings.soundEnabled, true);
        }
        const clockEl = document.getElementById("cardio-clock");
        if (clockEl && !phaseChanged) {
          clockEl.textContent = formatClock(remSec);
        }
      }

      if (phaseChanged) needsRender = true;
    }

    // 3. Home circuit / plank timer (timestamp-based, in-place clock update unless finished)
    if (homeDraft.plankRunning && homeDraft.plankEndTimeMs) {
      const remainingMs = homeDraft.plankEndTimeMs - now;
      const remSec = Math.max(0, Math.ceil(remainingMs / 1000));
      homeDraft.plankTimerSec = remSec;

      if (remSec > 0 && remSec <= 3 && remSec !== homeDraft.lastBeepSec) {
        homeDraft.lastBeepSec = remSec;
        playCountdownTick(state.settings.soundEnabled);
      }

      if (remainingMs <= 0) {
        homeDraft.plankRunning = false;
        homeDraft.plankTimerSec = 0;
        homeDraft.plankEndTimeMs = null;
        homeDraft.lastBeepSec = -1;
        playRestFinished(state.settings.soundEnabled, state.settings.vibrateEnabled);
        syncWakeLock();
        needsRender = true;
      } else {
        const plankEl = document.getElementById("plank-timer-digits");
        if (plankEl) plankEl.textContent = formatClock(remSec);
      }
    }

    if (needsRender) render();
  }, 500);
}

function render() {
  const root = document.getElementById("app");
  if (!root || !state) return;
  const prevRailScroll = document.getElementById("exercise-rail")?.scrollLeft ?? 0;
  ensureSelectedExerciseInitialized();

  const streak = computeStreak(state, today);
  const alerts = detectAlerts(state, today);
  const weekNum = getPlanWeek(state, today);
  const ctx = {
    state,
    today,
    progressSubTab,
    strengthFilter,
    weekOffset,
    selectedWeekDate,
    todayViewOverride,
    practiceMode,
    softReturnOverride,
    selectedExerciseId,
    warmupDone,
    expandedExercises,
    confirmKey,
    cardioTimer,
    homeDraft,
    coachSending,
    setInputs,
  };

  const sessionType = getActiveSessionType(ctx);
  const loggedSetsCount = state.activeDraft
    ? Object.values(state.activeDraft.loggedSets).reduce((sum, list) => sum + list.length, 0)
    : 0;

  let headerTitle = getSessionShortTitle(sessionType);
  let headerSub = `${formatShortDate(today)} · Semana ${weekNum}`;
  if (activeTab === "week") {
    headerTitle = "Semana";
    headerSub = `${state.profile.name} · Plan`;
  } else if (activeTab === "progress") {
    headerTitle = "Progreso";
    headerSub = `${streak.totalSessions} sesiones · S${weekNum}`;
  } else if (activeTab === "coach") {
    headerTitle = "Coach";
    headerSub =
      state.settings.aiProvider === "local"
        ? "Motor local offline"
        : `IA · ${state.settings.aiProvider}`;
  }

  let mainHtml = "";
  if (activeTab === "today") mainHtml = renderTodayView(ctx);
  else if (activeTab === "week") mainHtml = renderWeekView(ctx);
  else if (activeTab === "progress") mainHtml = renderProgressView(ctx);
  else mainHtml = renderCoachView(ctx);

  document.body.classList.toggle("modal-open", Boolean(activeModal));
  root.innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <div class="topbar-title-group">
          <h1 class="topbar-title">${escapeHtml(headerTitle)}</h1>
          <div class="topbar-sub">${escapeHtml(headerSub)}</div>
        </div>
        <div class="topbar-actions">
          ${activeTab === "today" && loggedSetsCount > 0 ? `<button class="finish-pill" data-action="finish-workout">${icon("check", 14)} Terminar</button>` : ""}
          <a class="streak-chip" href="${MACROCORE_URL}" title="Abrir MacroCore (Nutrición y Cuerpo)" style="text-decoration:none;color:var(--text-secondary)">
            Kcal ↗
          </a>
          <span class="streak-chip ${streak.current === 0 ? "zero" : ""} num" title="Racha actual">
            ${icon("flame", 14)} ${streak.current}
          </span>
          <button class="icon-btn" data-action="open-modal" data-modal="settings" aria-label="Ajustes">
            ${icon("settings", 20)}
          </button>
        </div>
      </header>

      <main class="main-content ${state.activeRestTimer ? "has-timer" : ""}">
        ${mainHtml}
      </main>

      ${renderRestBar(state)}

      <nav class="bottom-nav" aria-label="Navegación principal">
        <button class="nav-item ${activeTab === "today" ? "active" : ""}" data-action="go-tab" data-tab="today">
          ${icon("today", 20)}
          <span>Hoy</span>
        </button>
        <button class="nav-item ${activeTab === "week" ? "active" : ""}" data-action="go-tab" data-tab="week">
          ${icon("calendar", 20)}
          <span>Semana</span>
        </button>
        <button class="nav-item ${activeTab === "progress" ? "active" : ""}" data-action="go-tab" data-tab="progress">
          ${icon("progress", 20)}
          <span>Progreso</span>
        </button>
        <button class="nav-item ${activeTab === "coach" ? "active" : ""}" data-action="go-tab" data-tab="coach">
          ${icon("coach", 20)}
          <span>Coach</span>
          ${alerts.length > 0 ? `<span class="nav-badge">${alerts.length}</span>` : ""}
        </button>
      </nav>

      ${renderModal(activeModal, state, Boolean(deferredInstallPrompt), confirmKey)}

      ${
        toastText
          ? `<div class="toast ${state.activeRestTimer ? "above-timer" : ""}" role="status">
              <span>${escapeHtml(toastText)}</span>
              ${toastUndoAction ? '<button class="toast-undo" data-action="toast-undo">Deshacer</button>' : ""}
            </div>`
          : ""
      }
    </div>
  `;

  if (activeTab === "today") {
    const rail = document.getElementById("exercise-rail");
    if (rail) {
      rail.scrollLeft = prevRailScroll;
      if (shouldCenterActiveCircle) {
        shouldCenterActiveCircle = false;
        const activeBtn = rail.querySelector(".rail-item.active");
        activeBtn?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
      }
    }
  } else if (activeTab === "coach") {
    const chatBox = document.getElementById("coach-chat-box");
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
  }
}

function finishWorkout() {
  const draft = state.activeDraft;
  if (!draft) return;

  const sessionExercises = state.exercises.filter((ex) => ex.sessionId === draft.sessionType);
  const completedExercises = [];
  let totalVolumeKg = 0;
  let setsCount = 0;
  const prs = [];
  const nextChanges = [];

  for (const ex of sessionExercises) {
    const sets = draft.loggedSets[ex.id] ?? [];
    if (sets.length === 0) continue;

    const swapped = draft.swappedExercises[ex.id];
    const unit = swapped?.unit ?? ex.unit;
    const name = swapped?.name ?? ex.name;

    for (const s of sets) {
      totalVolumeKg += toKgEquivalent(s.weight, s.unit, ex.perHand) * s.reps;
      setsCount++;
    }

    completedExercises.push({
      exerciseId: ex.id,
      exerciseName: name,
      unit,
      machineProfileId: ex.machineProfileId,
      sets,
      pain: draft.painNotes[ex.id],
      softReturnApplied: draft.softReturnApplied,
      swappedName: swapped?.name,
    });

    if (!draft.isPractice && !swapped) {
      const outcome = evaluateSessionOutcome(
        ex,
        sets,
        state,
        draft.softReturnApplied || draft.isDeload,
      );
      if (outcome.isPR) {
        ex.bestWeight = sets[0].weight;
        prs.push(`${ex.name}: ${sets[0].weight}${ex.unit} × ${sets[0].reps}`);
      }
      if (!draft.softReturnApplied && !draft.isDeload) {
        ex.needsCalibration = false;
      }
      if (Math.abs(outcome.nextWeight - ex.currentWeight) >= ex.step * 0.5) {
        ex.currentWeight = outcome.nextWeight;
        nextChanges.push(`${ex.name}: ${outcome.reason}`);
      }
      syncMatchingExercises(state, ex);
    }
  }

  if (setsCount === 0) {
    state.activeDraft = null;
    state.activeRestTimer = null;
    persist();
    syncWakeLock();
    showToast("Sesión descartada");
    return;
  }

  const durationMin = Math.max(
    1,
    Math.round((Date.now() - new Date(draft.startedAt).getTime()) / 60000),
  );
  state.strengthSessions.push({
    id: `sess_${Date.now()}`,
    date: draft.date,
    sessionType: draft.sessionType,
    startedAt: draft.startedAt,
    finishedAt: new Date().toISOString(),
    durationMin,
    exercises: completedExercises,
    totalVolumeKg,
    prs,
    isPractice: draft.isPractice,
    isDeload: draft.isDeload,
  });

  state.activeDraft = null;
  state.activeRestTimer = null;
  todayViewOverride = null;
  softReturnOverride = null;
  practiceMode = false;
  confirmKey = "";
  selectedSessionKey = "";
  selectedExerciseId = "";
  for (const k of Object.keys(setInputs)) delete setInputs[k];
  clearWarmupMarks();
  persist();
  syncWakeLock();

  activeModal = {
    type: "summary",
    title: `${getSessionTitle(draft.sessionType)}${draft.isPractice ? " (Práctica)" : ""}`,
    durationMin,
    volumeKg: totalVolumeKg,
    setsCount,
    prs,
    nextChanges,
  };
  render();
}

async function sendCoachMessage(rawText) {
  const text = rawText.trim();
  if (!text || coachSending) return;
  state.chatHistory.push({
    id: `u_${Date.now()}`,
    role: "user",
    text,
    timestamp: new Date().toISOString(),
  });
  coachSending = true;
  persist();
  render();

  const reply = await askCoach(text, state, today);
  state.chatHistory.push({
    id: `a_${Date.now()}`,
    role: "assistant",
    text: reply,
    timestamp: new Date().toISOString(),
  });
  coachSending = false;
  persist();
  render();
}

function attachEventListeners() {
  document.addEventListener("click", (event) => {
    const btn = event.target?.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;

    if (action !== "cancel-workout" && action !== "reset-seed") {
      confirmKey = "";
    }

    switch (action) {
      case "go-tab":
        activeTab = btn.dataset.tab || "today";
        render();
        break;

      case "progress-subtab":
        progressSubTab = btn.dataset.sub || "overview";
        render();
        break;

      case "strength-filter":
        strengthFilter = btn.dataset.filter || "all";
        render();
        break;

      case "open-session-picker":
        activeModal = {
          type: "session_picker",
          current: state.activeDraft?.sessionType ?? todayViewOverride ?? getScheduledSession(state, today),
          isPractice: state.activeDraft?.isPractice ?? practiceMode,
        };
        render();
        break;

      case "pick-session": {
        const picked = btn.dataset.session;
        if (state.activeDraft && state.activeDraft.sessionType !== picked) {
          state.activeDraft = null;
          state.activeRestTimer = null;
          for (const k of Object.keys(setInputs)) delete setInputs[k];
        }
        todayViewOverride = picked;
        softReturnOverride = null;
        selectedSessionKey = "";
        selectedExerciseId = "";
        clearWarmupMarks();
        if (picked === "cardio_easy" || picked === "cardio_long") {
          resetCardioTimer(picked);
        }
        activeModal = null;
        persist();
        syncWakeLock();
        render();
        break;
      }

      case "toggle-practice-mode":
        practiceMode = !practiceMode;
        if (state.activeDraft) {
          state.activeDraft.isPractice = practiceMode;
          persist();
        }
        if (activeModal?.type === "session_picker") {
          activeModal.isPractice = practiceMode;
        }
        render();
        break;

      case "clear-today-override":
        todayViewOverride = null;
        softReturnOverride = null;
        selectedSessionKey = "";
        selectedExerciseId = "";
        clearWarmupMarks();
        activeModal = null;
        render();
        break;

      case "toggle-soft-return": {
        const sessionType =
          state.activeDraft?.sessionType ?? todayViewOverride ?? getScheduledSession(state, today);
        if (!isStrengthSession(sessionType)) break;
        const gap = daysSinceLastSession(state, sessionType, today);
        const autoSoft = gap !== null && gap >= 10 && !isDeloadWeek(getPlanWeek(state, today));
        const nextVal = !(state.activeDraft
          ? state.activeDraft.softReturnApplied
          : (softReturnOverride ?? autoSoft));
        softReturnOverride = nextVal;
        if (state.activeDraft) {
          state.activeDraft.softReturnApplied = nextVal;
          persist();
        }
        for (const k of Object.keys(setInputs)) delete setInputs[k];
        render();
        break;
      }

      case "select-exercise": {
        const exId = btn.dataset.ex;
        if (!exId) break;
        ensureSelectedExerciseInitialized();
        if (selectedExerciseId !== exId) {
          selectedExerciseId = exId;
          shouldCenterActiveCircle = true;
          render();
        }
        break;
      }

      case "toggle-warmup": {
        const exId = btn.dataset.ex;
        const wi = Number(btn.dataset.wi ?? 0);
        const key = `${exId}_${wi}`;
        warmupDone[key] = !warmupDone[key];
        if (state.settings.vibrateEnabled && navigator.vibrate) {
          try {
            navigator.vibrate(20);
          } catch {}
        }
        render();
        break;
      }

      case "add-warmup": {
        const exId = btn.dataset.ex;
        const info = ensureCustomWarmups(exId);
        if (!info) break;
        const nextW = suggestNextWarmupSet(
          info.displayEx,
          info.ex.customWarmups,
          info.presc.targetWeight,
          state.settings.barWeightKg,
        );
        info.ex.customWarmups.push(nextW);
        persist();
        render();
        break;
      }

      case "remove-warmup": {
        const exId = btn.dataset.ex;
        const wi = Number(btn.dataset.wi ?? 0);
        const info = ensureCustomWarmups(exId);
        if (!info || !info.ex.customWarmups || wi < 0 || wi >= info.ex.customWarmups.length) {
          break;
        }
        info.ex.customWarmups.splice(wi, 1);
        const len = info.ex.customWarmups.length;
        for (let idx = wi; idx < len; idx++) {
          if (warmupDone[`${exId}_${idx + 1}`]) warmupDone[`${exId}_${idx}`] = true;
          else delete warmupDone[`${exId}_${idx}`];
        }
        delete warmupDone[`${exId}_${len}`];
        persist();
        render();
        break;
      }

      case "reset-warmup": {
        const ex = state.exercises.find((item) => item.id === btn.dataset.ex);
        if (!ex) break;
        delete ex.customWarmups;
        clearWarmupMarks(ex.id);
        persist();
        showToast("Calentamiento automático restaurado");
        break;
      }

      case "toggle-ex-detail": {
        const exId = btn.dataset.ex;
        expandedExercises[exId] = !expandedExercises[exId];
        render();
        break;
      }

      case "open-modal": {
        const modalType = btn.dataset.modal;
        const allowed = [
          "settings",
          "farmers_walk",
          "monthly_test",
        ];
        if (allowed.includes(modalType)) {
          activeModal = { type: modalType };
          render();
        }
        break;
      }

      case "open-guide":
        if (btn.dataset.ex) {
          activeModal = { type: "guide", exerciseId: btn.dataset.ex };
          render();
        }
        break;

      case "open-problem":
        if (btn.dataset.ex) {
          activeModal = { type: "problem", exerciseId: btn.dataset.ex };
          render();
        }
        break;

      case "open-exercise-edit":
        if (btn.dataset.ex) {
          activeModal = { type: "exercise_edit", exerciseId: btn.dataset.ex };
          render();
        }
        break;

      case "close-modal":
        activeModal = null;
        render();
        break;

      case "backdrop-close":
        if (event.target === btn) {
          activeModal = null;
          render();
        }
        break;

      case "toast-undo":
        if (toastUndoAction) {
          const fn = toastUndoAction;
          toastText = "";
          toastUndoAction = null;
          fn();
        }
        break;

      case "toggle-set": {
        unlockAudio();
        const exId = btn.dataset.ex;
        const setIdx = Number(btn.dataset.set ?? 1);
        const key = btn.dataset.key;
        const ex = state.exercises.find((item) => item.id === exId);
        if (!ex) break;

        ensureSelectedExerciseInitialized();
        ensureActiveDraft(ex.sessionId);
        const draft = state.activeDraft;
        const prevSets = structuredClone(draft.loggedSets[exId] ?? []);
        const prevSelectedId = selectedExerciseId;

        if (prevSets.find((s) => s.setIndex === setIdx)) {
          const updated = prevSets.filter((s) => s.setIndex !== setIdx);
          draft.loggedSets[exId] = updated;
          if (
            !Object.values(draft.loggedSets).some((list) => list.length > 0) &&
            Object.keys(draft.swappedExercises).length === 0
          ) {
            state.activeDraft = null;
            state.activeRestTimer = null;
            syncWakeLock();
          }
          persist();
          showToast(`Serie ${setIdx} desmarcada`, () => {
            ensureActiveDraft(ex.sessionId);
            state.activeDraft.loggedSets[exId] = prevSets;
            persist();
            render();
          });
          break;
        }

        const unit = draft.swappedExercises[exId]?.unit ?? ex.unit;
        const weightInput = document.querySelector(
          `input[data-action="set-input"][data-key="${key}"][data-field="weight"]`,
        );
        const repsInput = document.querySelector(
          `input[data-action="set-input"][data-key="${key}"][data-field="reps"]`,
        );
        const weight =
          unit === "bw"
            ? 0
            : Number(weightInput?.value ?? setInputs[key]?.weight ?? ex.currentWeight);
        const reps = Math.max(
          0,
          Math.round(Number(repsInput?.value ?? setInputs[key]?.reps ?? ex.repMin)),
        );

        const newSet = {
          setIndex: setIdx,
          weight,
          reps,
          unit,
          machineProfileId: ex.machineProfileId,
          completedAt: new Date().toISOString(),
        };
        const nextSets = [...prevSets, newSet].sort((a, b) => a.setIndex - b.setIndex);
        draft.loggedSets[exId] = nextSets;

        const sessionList = state.exercises.filter((item) => item.sessionId === draft.sessionType);
        const exIdx = sessionList.findIndex((item) => item.id === exId);
        const targetSets = draft.isDeload ? 1 : ex.sets;
        const nextEx = sessionList[exIdx + 1];
        const baseRest = nextSets.length >= targetSets && nextEx ? nextEx.restSec : ex.restSec;
        const scaledRest = scaleRestSeconds(baseRest, state.settings.restScale);

        if (prevSets.length < targetSets && nextSets.length >= targetSets) {
          const nextPending =
            sessionList
              .slice(exIdx + 1)
              .find(
                (item) => (draft.loggedSets[item.id]?.length ?? 0) < (draft.isDeload ? 1 : item.sets),
              ) ??
            sessionList.find(
              (item) =>
                item.id !== exId &&
                (draft.loggedSets[item.id]?.length ?? 0) < (draft.isDeload ? 1 : item.sets),
            );
          if (nextPending) {
            selectedExerciseId = nextPending.id;
            shouldCenterActiveCircle = true;
          }
        }

        state.activeRestTimer = {
          endTimeMs: Date.now() + scaledRest * 1000,
          totalSec: scaledRest,
          label:
            nextSets.length >= targetSets && nextEx
              ? `Siguiente: ${nextEx.name.split(" ").slice(0, 2).join(" ")}`
              : ex.name.split(" ").slice(0, 3).join(" "),
        };
        lastRestBeepSec = -1;
        vibrateTap(state.settings.vibrateEnabled);
        persist();
        showToast(
          `Serie ${setIdx} · ${unit === "bw" ? `${reps} reps` : `${weight}${unit} × ${reps}`}`,
          () => {
            if (state.activeDraft) {
              state.activeDraft.loggedSets[exId] = prevSets;
              state.activeRestTimer = null;
              selectedExerciseId = prevSelectedId;
              shouldCenterActiveCircle = true;
              persist();
              render();
            }
          },
        );
        break;
      }

      case "rest-adjust":
        if (state.activeRestTimer) {
          const delta = Number(btn.dataset.delta ?? 0);
          state.activeRestTimer.endTimeMs = Math.max(
            Date.now() + 1000,
            state.activeRestTimer.endTimeMs + delta * 1000,
          );
          state.activeRestTimer.totalSec = Math.max(15, state.activeRestTimer.totalSec + delta);
          persist();
          render();
        }
        break;

      case "rest-skip":
        state.activeRestTimer = null;
        persist();
        render();
        break;

      case "cancel-workout":
        if (confirmKey === "cancel_workout") {
          state.activeDraft = null;
          state.activeRestTimer = null;
          confirmKey = "";
          selectedSessionKey = "";
          selectedExerciseId = "";
          for (const k of Object.keys(setInputs)) delete setInputs[k];
          clearWarmupMarks();
          persist();
          syncWakeLock();
          showToast("Entreno descartado");
        } else {
          confirmKey = "cancel_workout";
          render();
        }
        break;

      case "finish-workout":
        finishWorkout();
        break;

      case "save-pain": {
        const exId = btn.dataset.ex;
        const ex = state.exercises.find((item) => item.id === exId);
        const text = document.getElementById("prob-pain-input")?.value.trim();
        if (!text || !ex) {
          showToast("Escribe brevemente qué molesta");
          break;
        }
        if (state.activeDraft) state.activeDraft.painNotes[exId] = text;
        state.notebook.push({
          id: `nb_${Date.now()}`,
          date: today,
          category: "pain",
          exerciseId: exId,
          text: `${ex.name}: ${text}`,
        });
        persist();
        activeModal = null;
        showToast("Molestia guardada en libreta");
        break;
      }

      case "swap-today": {
        const exId = btn.dataset.ex;
        const altIdx = Number(btn.dataset.alt ?? 0);
        const ex = state.exercises.find((item) => item.id === exId);
        const alt = ex?.alternatives[altIdx];
        if (!ex || !alt) break;
        ensureActiveDraft(ex.sessionId);
        state.activeDraft.swappedExercises[exId] = {
          name: alt.name,
          unit: alt.unit,
          step: alt.step,
          weight:
            alt.unit === "bw"
              ? 0
              : alt.unit === ex.unit
                ? ex.currentWeight
                : alt.unit === "kg"
                  ? 20
                  : 80,
        };
        persist();
        activeModal = null;
        showToast(`Cambiado hoy a ${alt.name}`);
        break;
      }

      case "swap-plan": {
        const exId = btn.dataset.ex;
        const altIdx = Number(btn.dataset.alt ?? 0);
        const ex = state.exercises.find((item) => item.id === exId);
        const alt = ex?.alternatives[altIdx];
        if (!ex || !alt) break;
        const prevName = ex.name;
        const profileId = `swap_${Date.now()}`;
        ex.name = alt.name;
        ex.equipment = alt.equipment;
        ex.unit = alt.unit;
        ex.step = alt.step;
        ex.machineProfileId = profileId;
        ex.machineProfiles.push({
          id: profileId,
          label: alt.name,
          unit: alt.unit,
          step: alt.step,
          createdAt: today,
        });
        ex.needsCalibration = true;
        state.notebook.push({
          id: `nb_${Date.now()}`,
          date: today,
          category: "decision",
          exerciseId: exId,
          text: `Cambió en el plan ${prevName} → ${alt.name}.`,
        });
        persist();
        activeModal = null;
        showToast(`Plan actualizado: ${alt.name}`);
        break;
      }

      case "update-ex-unit": {
        const ex = state.exercises.find((item) => item.id === btn.dataset.ex);
        if (!ex) break;
        const unit = document.getElementById("prob-unit")?.value || ex.unit;
        const step = Number(document.getElementById("prob-step")?.value || ex.step);
        ex.unit = unit;
        ex.step = Math.max(0.5, step);
        syncMatchingExercises(state, ex);
        persist();
        activeModal = null;
        showToast(`Actualizado: ${ex.unit} (salto ${ex.step})`);
        break;
      }

      case "new-machine-profile": {
        const ex = state.exercises.find((item) => item.id === btn.dataset.ex);
        if (!ex) break;
        const unit = document.getElementById("prob-unit")?.value || ex.unit;
        const step = Math.max(0.5, Number(document.getElementById("prob-step")?.value || ex.step));
        const label =
          document.getElementById("prob-machine-label")?.value.trim() || `Máquina nueva (${today})`;
        const profileId = `mach_${Date.now()}`;
        ex.unit = unit;
        ex.step = step;
        ex.machineProfileId = profileId;
        ex.machineProfiles.push({ id: profileId, label, unit, step, createdAt: today });
        ex.needsCalibration = true;
        ex.watchNote = `Nueva máquina (${label}) desde ${today}: historial separado.`;
        syncMatchingExercises(state, ex);
        state.notebook.push({
          id: `nb_${Date.now()}`,
          date: today,
          category: "machine",
          exerciseId: ex.id,
          text: `${ex.name}: nueva máquina "${label}" (${unit}, salto ${step}).`,
        });
        persist();
        activeModal = null;
        showToast("Nueva máquina registrada");
        break;
      }

      case "save-exercise-edit": {
        const ex = state.exercises.find((item) => item.id === btn.dataset.ex);
        if (!ex) break;
        const weight = Number(document.getElementById("edit-ex-weight")?.value ?? ex.currentWeight);
        const rest = Number(document.getElementById("edit-ex-rest")?.value ?? ex.restSec);
        const note = document.getElementById("edit-ex-note")?.value.trim() ?? "";
        ex.currentWeight = Math.max(0, weight);
        ex.restSec = Math.max(45, rest);
        ex.watchNote = note || undefined;
        syncMatchingExercises(state, ex);
        persist();
        activeModal = null;
        showToast(`Guardado: ${ex.name}`);
        break;
      }

      case "cardio-toggle": {
        unlockAudio();
        const kind = btn.dataset.kind || "cardio_easy";
        if (cardioTimer.sessionKind !== kind || cardioTimer.finished) {
          resetCardioTimer(kind);
        }
        if (cardioTimer.running) {
          const now = Date.now();
          cardioTimer.remainingSec = Math.max(
            0,
            Math.ceil(((cardioTimer.stepEndTimeMs ?? now) - now) / 1000),
          );
          cardioTimer.elapsedBeforeRunSec = cardioTimer.totalElapsedSec;
          cardioTimer.stepEndTimeMs = null;
          cardioTimer.runStartMs = null;
          cardioTimer.running = false;
        } else {
          const now = Date.now();
          cardioTimer.stepEndTimeMs = now + cardioTimer.remainingSec * 1000;
          cardioTimer.runStartMs = now;
          cardioTimer.elapsedBeforeRunSec = cardioTimer.totalElapsedSec;
          cardioTimer.running = true;
          playCountdownTick(state.settings.soundEnabled, true);
        }
        syncWakeLock();
        render();
        break;
      }

      case "cardio-skip": {
        const kind = btn.dataset.kind || "cardio_easy";
        const intervals = getCardioIntervals(kind);
        if (cardioTimer.stepIndex + 1 < intervals.length) {
          cardioTimer.stepIndex += 1;
          cardioTimer.remainingSec = intervals[cardioTimer.stepIndex].sec;
          cardioTimer.lastBeepSec = -1;
          if (cardioTimer.running) {
            cardioTimer.stepEndTimeMs = Date.now() + cardioTimer.remainingSec * 1000;
          }
        } else {
          cardioTimer.running = false;
          cardioTimer.finished = true;
          cardioTimer.remainingSec = 0;
          cardioTimer.stepEndTimeMs = null;
          syncWakeLock();
        }
        render();
        break;
      }

      case "cardio-reset": {
        const kind = btn.dataset.kind || "cardio_easy";
        resetCardioTimer(kind);
        syncWakeLock();
        render();
        break;
      }

      case "test-cardio-sound": {
        unlockAudio();
        playIntervalCue("run", true, state.settings.vibrateEnabled);
        showToast("Probando alerta de cambio de intervalo");
        break;
      }

      case "save-cardio": {
        const kind = btn.dataset.kind || "cardio_easy";
        const activity = document.getElementById("cardio-act")?.value || "run";
        const durationMin = Math.max(1, Number(document.getElementById("cardio-min")?.value || 30));
        const effort = document.getElementById("cardio-effort")?.value || "normal";
        const impact = document.getElementById("cardio-impact")?.value || "medium";
        const pain = document.getElementById("cardio-pain")?.value.trim() || undefined;
        const countsForBlock = activity === "run" || (activity === "walk" && state.cardioBlock === 1);
        const goodRun = countsForBlock && (effort === "easy" || effort === "normal") && !pain;

        state.cardioSessions.push({
          id: `cardio_${Date.now()}`,
          date: today,
          sessionType: kind,
          activity,
          durationMin,
          effort,
          impact,
          pain,
          blockAtTime: state.cardioBlock,
          countsForBlock,
        });

        let msg = `Cardio guardado (${durationMin} min)`;
        if (goodRun) {
          state.cardioGoodRunsInBlock += 1;
          if (state.cardioGoodRunsInBlock >= 4 && state.cardioBlock < 6) {
            state.cardioBlock += 1;
            state.cardioGoodRunsInBlock = 0;
            msg = `Subiste al Bloque ${state.cardioBlock}`;
          } else {
            msg = `Cardio guardado · ${state.cardioGoodRunsInBlock}/4 en Bloque ${state.cardioBlock}`;
          }
        } else if (activity === "football") {
          msg = "Fútbol guardado (cuenta para racha)";
        }

        if (pain) {
          state.notebook.push({
            id: `nb_${Date.now()}`,
            date: today,
            category: "pain",
            text: `Cardio (${activity}): molestia — ${pain}`,
          });
        }

        resetCardioTimer(kind);
        todayViewOverride = null;
        persist();
        syncWakeLock();
        showToast(msg);
        break;
      }

      case "home-select-exercise": {
        const exId = btn.dataset.ex;
        const item = state.homeCircuit.find((c) => c.id === exId);
        if (!item) break;
        if (homeDraft.selectedExId !== exId) {
          homeDraft.selectedExId = exId;
          homeDraft.plankRunning = false;
          homeDraft.plankEndTimeMs = null;
          if (item.mode === "seconds") homeDraft.plankTimerSec = item.target;
          shouldCenterActiveCircle = true;
          syncWakeLock();
          render();
        }
        break;
      }

      case "home-select-round": {
        const rIdx = Math.max(0, Math.min(3, Number(btn.dataset.round ?? 0)));
        homeDraft.activeRound = rIdx;
        homeDraft.plankRunning = false;
        homeDraft.plankEndTimeMs = null;
        const firstPending =
          state.homeCircuit.find((it) => !homeDraft.completed[`${it.id}_${rIdx}`]) ??
          state.homeCircuit[0];
        if (firstPending) {
          homeDraft.selectedExId = firstPending.id;
          if (firstPending.mode === "seconds") homeDraft.plankTimerSec = firstPending.target;
          shouldCenterActiveCircle = true;
        }
        syncWakeLock();
        render();
        break;
      }

      case "home-toggle-round": {
        unlockAudio();
        const exId = btn.dataset.ex;
        const rIdx = Math.max(0, Math.min(3, Number(btn.dataset.round ?? 0)));
        const circuit = state.homeCircuit;
        const exIdx = circuit.findIndex((c) => c.id === exId);
        if (exIdx < 0) break;

        const key = `${exId}_${rIdx}`;
        const nowDone = !homeDraft.completed[key];
        homeDraft.completed[key] = nowDone;
        vibrateTap(state.settings.vibrateEnabled);

        if (nowDone) {
          homeDraft.plankRunning = false;
          homeDraft.plankEndTimeMs = null;

          if (exIdx < circuit.length - 1) {
            // 10s transition rest between exercises, auto-advance to next exercise in order
            const nextItem = circuit[exIdx + 1];
            const nextShort = getShortExerciseLabel(nextItem.id, nextItem.name);
            homeDraft.selectedExId = nextItem.id;
            homeDraft.activeRound = rIdx;
            if (nextItem.mode === "seconds") homeDraft.plankTimerSec = nextItem.target;
            shouldCenterActiveCircle = true;
            state.activeRestTimer = {
              endTimeMs: Date.now() + 10 * 1000,
              totalSec: 10,
              label: `Transición 10s → ${nextShort} (R${rIdx + 1})`,
            };
            lastRestBeepSec = -1;
            persist();
          } else if (rIdx < 3) {
            // End of round 1, 2, or 3 -> full round rest (60s or 90s) and advance to next round exercise 1
            const baseRest = homeDraft.extendedRestAlert ? 90 : 60;
            const restSec = scaleRestSeconds(baseRest, state.settings.restScale);
            const firstEx = circuit[0];
            homeDraft.activeRound = rIdx + 1;
            homeDraft.selectedExId = firstEx.id;
            if (firstEx.mode === "seconds") homeDraft.plankTimerSec = firstEx.target;
            shouldCenterActiveCircle = true;
            state.activeRestTimer = {
              endTimeMs: Date.now() + restSec * 1000,
              totalSec: restSec,
              label: `Fin Ronda ${rIdx + 1} · Descanso → Ronda ${rIdx + 2}`,
            };
            lastRestBeepSec = -1;
            persist();
            showToast(`Ronda ${rIdx + 1} lista · Descansa ${formatClock(restSec)}`);
          } else {
            // Finished last exercise of Round 4
            state.activeRestTimer = null;
            persist();
            showToast("¡4 rondas completadas! Toca Guardar circuito");
          }
        }
        syncWakeLock();
        render();
        break;
      }

      case "home-timer-toggle":
        unlockAudio();
        if (homeDraft.plankRunning) {
          homeDraft.plankTimerSec = Math.max(
            0,
            Math.ceil(((homeDraft.plankEndTimeMs ?? Date.now()) - Date.now()) / 1000),
          );
          homeDraft.plankEndTimeMs = null;
          homeDraft.plankRunning = false;
        } else {
          if (homeDraft.plankTimerSec <= 0) homeDraft.plankTimerSec = 60;
          homeDraft.plankEndTimeMs = Date.now() + homeDraft.plankTimerSec * 1000;
          homeDraft.lastBeepSec = -1;
          homeDraft.plankRunning = true;
        }
        syncWakeLock();
        render();
        break;

      case "home-timer-preset":
        homeDraft.plankRunning = false;
        homeDraft.plankEndTimeMs = null;
        homeDraft.plankTimerSec = Number(btn.dataset.sec ?? 60);
        homeDraft.lastBeepSec = -1;
        syncWakeLock();
        render();
        break;

      case "save-home-circuit": {
        let allHit = true;
        const logged = state.homeCircuit.map((item) => {
          const rounds = homeDraft.rounds[item.id] ?? [
            item.target,
            item.target,
            item.target,
            item.target,
          ];
          if (rounds.some((val) => val < item.target)) allHit = false;
          return {
            id: item.id,
            name: item.name,
            mode: item.mode,
            target: item.target,
            rounds: [...rounds],
          };
        });

        state.homeSessions.push({
          id: `home_${Date.now()}`,
          date: today,
          roundsCompleted: 4,
          exercises: logged,
          extendedRestUsed: homeDraft.extendedRestAlert,
        });

        if (allHit) {
          for (const item of state.homeCircuit) {
            if (item.target < item.maxTarget) {
              item.target += item.mode === "seconds" ? 5 : 1;
            } else {
              item.level += 1;
              item.levelNote = item.nextProgressionNote;
            }
          }
        }

        todayViewOverride = null;
        state.activeRestTimer = null;
        homeDraft.activeRound = 0;
        homeDraft.selectedExId = state.homeCircuit[0]?.id ?? "";
        homeDraft.completed = {};
        homeDraft.rounds = {};
        homeDraft.extendedRestAlert = false;
        persist();
        showToast(
          allHit ? "4 rondas al 100 % — metas subidas" : "Circuito en casa guardado",
        );
        break;
      }

      case "check-rest-day":
        if (!state.restDaysChecked.includes(today)) {
          state.restDaysChecked.push(today);
          persist();
          showToast("Descanso activo registrado");
        }
        break;

      case "week-shift":
        weekOffset += Number(btn.dataset.delta ?? 0);
        selectedWeekDate = addDays(getMondayOfWeek(today), weekOffset * 7);
        render();
        break;

      case "select-week-date":
        selectedWeekDate = btn.dataset.date || today;
        render();
        break;

      case "wildcard-run-today": {
        const session = btn.dataset.session;
        const fromDate = btn.dataset.from;
        if (fromDate && fromDate !== today) {
          state.weekOverrides = state.weekOverrides.filter((o) => o.date !== today);
          state.weekOverrides.push({ date: today, sessionType: session, isWildcard: fromDate < today });
          persist();
        }
        todayViewOverride = session;
        activeTab = "today";
        showToast(fromDate && fromDate < today ? "Comodín aplicado a hoy" : "Sesión lista hoy");
        break;
      }

      case "save-farmers": {
        const location = document.getElementById("fw-loc")?.value || "gym";
        const weightKg = Number(document.getElementById("fw-weight")?.value || 24);
        const durationSec = Number(document.getElementById("fw-sec")?.value || 40);
        state.farmersWalks.push({
          id: `fw_${Date.now()}`,
          date: today,
          location,
          weightKg,
          durationSec,
        });
        persist();
        activeModal = null;
        showToast(`Farmer's Walk: ${weightKg} kg × ${durationSec} s`);
        break;
      }

      case "save-monthly-test": {
        const status = btn.dataset.status || "completed";
        const readOpt = (id) => {
          const val = document.getElementById(id)?.value;
          return val !== "" && val !== undefined ? Number(val) : undefined;
        };
        const openIdx = state.monthlyTests.findIndex((t) => t.status === "in_progress");
        const entry = {
          id: openIdx >= 0 ? state.monthlyTests[openIdx].id : `mt_${Date.now()}`,
          date: today,
          status,
          pullups: readOpt("mt-pullups"),
          assistedPullupLb: readOpt("mt-assisted"),
          pushups: readOpt("mt-pushups"),
          plankSec: readOpt("mt-plank"),
          run2kmSec: readOpt("mt-2k"),
          flatBenchTestKg: readOpt("mt-bench-kg"),
          flatBenchTestReps: readOpt("mt-bench-reps"),
        };
        if (openIdx >= 0) state.monthlyTests[openIdx] = entry;
        else state.monthlyTests.push(entry);
        persist();
        activeModal = null;
        showToast(status === "completed" ? "Pruebas completadas" : "Pruebas guardadas como parciales");
        break;
      }

      case "dismiss-alert": {
        const alertId = btn.dataset.alert;
        state.dismissedAlerts[alertId] = addDays(today, 7);
        persist();
        showToast("Aviso ocultado 7 días");
        break;
      }

      case "apply-alert": {
        const alertId = btn.dataset.alert ?? btn.dataset.id;
        const alert = detectAlerts(state, today).find((item) => item.id === alertId);
        if (!alert) break;

        if (alert.actionType === "soft_return") {
          softReturnOverride = true;
          if (state.activeDraft) {
            state.activeDraft.softReturnApplied = true;
          }
          for (const k of Object.keys(setInputs)) delete setInputs[k];
          state.dismissedAlerts[alertId] = addDays(today, 1);
          activeTab = "today";
          persist();
          showToast("Vuelta suave (−10 %) activada hoy");
        } else if (alert.actionType === "deload") {
          const sessionType = todayViewOverride ?? getScheduledSession(state, today);
          if (isStrengthSession(sessionType)) {
            ensureActiveDraft(sessionType);
            state.activeDraft.isDeload = true;
            activeTab = "today";
            persist();
            showToast("Modo descarga activado hoy");
          } else {
            showToast("Abre una sesión de fuerza en Hoy para activar descarga");
          }
        } else if (
          alert.actionType === "drop_weight" &&
          alert.exerciseId &&
          alert.suggestedWeight !== undefined
        ) {
          const ex = state.exercises.find((item) => item.id === alert.exerciseId);
          if (ex) {
            ex.currentWeight = alert.suggestedWeight;
            syncMatchingExercises(state, ex);
            state.dismissedAlerts[alertId] = addDays(today, 14);
            persist();
            showToast(`${ex.name} → ${ex.currentWeight} ${ex.unit}`);
          }
        } else if (alert.actionType === "drop_cardio") {
          state.cardioBlock = Math.max(1, state.cardioBlock - 1);
          state.cardioGoodRunsInBlock = 0;
          state.dismissedAlerts[alertId] = addDays(today, 14);
          persist();
          showToast(`Bloque ${state.cardioBlock}`);
        } else if (alert.actionType === "resume_test") {
          activeModal = { type: "monthly_test" };
          render();
        } else {
          state.notebook.push({
            id: `nb_${Date.now()}`,
            date: today,
            category: "decision",
            text: `${alert.title}: ${alert.actionLabel}`,
          });
          state.dismissedAlerts[alertId] = addDays(today, 7);
          persist();
          showToast("Anotado en libreta");
        }
        break;
      }

      case "run-weekly-review": {
        const review = generateWeeklyReview(state, today);
        state.weeklyReviews.push(review);
        persist();
        showToast("Revisión semanal generada");
        break;
      }

      case "copy-ai-prompt": {
        const prompt = buildAiPromptContext(state, today);
        if (navigator.clipboard?.writeText) {
          navigator.clipboard
            .writeText(prompt)
            .then(() => showToast("Reporte semanal copiado — pégalo en el chat"))
            .catch(() => {
              activeModal = { type: "share_prompt", text: prompt };
              render();
            });
        } else {
          activeModal = { type: "share_prompt", text: prompt };
          render();
        }
        break;
      }

      case "select-share": {
        const ta = document.getElementById("share-prompt-ta");
        if (ta) {
          ta.select();
          showToast("Texto seleccionado — pulsa Copiar");
        }
        break;
      }

      case "proposal-decide": {
        const revId = btn.dataset.rev;
        const propId = btn.dataset.prop;
        const decision = btn.dataset.decision;
        const proposal = state.weeklyReviews
          .find((r) => r.id === revId)
          ?.proposals.find((p) => p.id === propId);
        if (!proposal) break;

        proposal.status = decision;
        if (decision === "approved") {
          if (
            proposal.actionType === "weight" &&
            proposal.exerciseId &&
            proposal.newWeight !== undefined
          ) {
            const ex = state.exercises.find((item) => item.id === proposal.exerciseId);
            if (ex) {
              ex.currentWeight = proposal.newWeight;
              syncMatchingExercises(state, ex);
            }
          } else if (proposal.actionType === "cardio_block" && proposal.newBlock) {
            state.cardioBlock = proposal.newBlock;
            state.cardioGoodRunsInBlock = 0;
          } else if (proposal.actionType === "deload") {
            const sessionType = todayViewOverride ?? getScheduledSession(state, today);
            if (isStrengthSession(sessionType)) {
              ensureActiveDraft(sessionType);
              state.activeDraft.isDeload = true;
            }
          }
          state.notebook.push({
            id: `nb_${Date.now()}`,
            date: today,
            category: "decision",
            exerciseId: proposal.exerciseId,
            text: `Aprobado en revisión: ${proposal.title}`,
          });
        }
        persist();
        showToast(decision === "approved" ? "Cambio aprobado" : "Propuesta rechazada");
        break;
      }

      case "quick-chat":
        if (btn.dataset.q) sendCoachMessage(btn.dataset.q);
        break;

      case "voice-dictate": {
        const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!Recognition) {
          showToast("Dictado no disponible en este navegador");
          break;
        }
        const rec = new Recognition();
        rec.lang = "es-CO";
        rec.onresult = (res) => {
          const transcript = res.results?.[0]?.[0]?.transcript;
          const input = document.getElementById("coach-chat-input");
          if (transcript && input) {
            input.value = transcript;
            input.focus();
          }
        };
        rec.start();
        showToast("Escuchando…");
        break;
      }

      case "delete-note": {
        const noteId = btn.dataset.id;
        state.notebook = state.notebook.filter((n) => n.id !== noteId);
        persist();
        render();
        break;
      }

      case "toggle-setting": {
        const key = btn.dataset.key;
        if (key === "theme") {
          state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
          applyTheme();
        } else if (key === "soundEnabled" || key === "vibrateEnabled" || key === "wakeLockEnabled") {
          state.settings[key] = !state.settings[key];
          if (key === "wakeLockEnabled") syncWakeLock();
        }
        persist();
        render();
        break;
      }

      case "install-pwa":
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt().then(async () => {
            await deferredInstallPrompt?.userChoice;
            deferredInstallPrompt = null;
            render();
          });
        }
        break;

      case "check-update":
        checkForAppUpdate();
        break;

      case "export-json": {
        // Security: strip API key from exported backup JSON
        const safeState = structuredClone(state);
        if (safeState.settings?.aiApiKey) safeState.settings.aiApiKey = "";
        const backup = {
          exportedAt: new Date().toISOString(),
          app: "hybrid-coach",
          version: state.schemaVersion,
          state: safeState,
        };
        downloadJsonFile(backup, `hybrid-coach-backup-${today}.json`);
        showToast("Copia JSON descargada (sin API Key)");
        break;
      }

      case "clear-practice":
        state.strengthSessions = state.strengthSessions.filter((s) => !s.isPractice);
        persist();
        showToast("Prácticas borradas");
        break;

      case "reset-seed":
        if (confirmKey === "reset_seed") {
          state = createSeedState();
          confirmKey = "";
          selectedSessionKey = "";
          selectedExerciseId = "";
          for (const k of Object.keys(setInputs)) delete setInputs[k];
          clearWarmupMarks();
          applyTheme();
          persist();
          activeModal = null;
          showToast("Estado base 7 dic restaurado");
        } else {
          confirmKey = "reset_seed";
          render();
        }
        break;
    }
  });

  document.addEventListener("submit", (event) => {
    const form = event.target?.closest("[data-action]");
    if (!form) return;
    event.preventDefault();
    const action = form.dataset.action;

    if (action === "chat-submit") {
      const input = document.getElementById("coach-chat-input");
      if (input && input.value.trim()) {
        const msg = input.value;
        input.value = "";
        sendCoachMessage(msg);
      }
    } else if (action === "add-note") {
      const input = document.getElementById("notebook-new-input");
      if (input && input.value.trim()) {
        state.notebook.push({
          id: `nb_${Date.now()}`,
          date: today,
          category: "general",
          text: input.value.trim(),
        });
        input.value = "";
        persist();
        showToast("Nota guardada");
      }
    }
  });

  document.addEventListener("input", (event) => {
    const el = event.target;
    if (!el) return;

    if (el.dataset.action === "set-input") {
      const key = el.dataset.key;
      const field = el.dataset.field;
      // Only store edited field so the other field never resets to 0 on re-render
      const entry = setInputs[key] ?? {};
      entry[field] = Number(el.value);
      setInputs[key] = entry;
    } else if (el.dataset.action === "warmup-input") {
      const exId = el.dataset.ex;
      const wi = Number(el.dataset.wi ?? 0);
      const field = el.dataset.field;
      const info = ensureCustomWarmups(exId);
      if (info && info.ex.customWarmups?.[wi]) {
        const num = Number(el.value);
        info.ex.customWarmups[wi][field] =
          field === "reps"
            ? Math.max(1, Math.round(Number.isFinite(num) ? num : 1))
            : Math.max(0, Number.isFinite(num) ? num : 0);
        persist();
      }
    } else if (el.dataset.action === "home-round-input") {
      const exId = el.dataset.ex;
      const roundIdx = Number(el.dataset.round ?? 0);
      const item = state.homeCircuit.find((c) => c.id === exId);
      if (item) {
        const rounds = homeDraft.rounds[exId] ?? [item.target, item.target, item.target, item.target];
        const parsed = Number(el.value);
        rounds[roundIdx] = Math.max(0, Number.isFinite(parsed) ? parsed : 0);
        homeDraft.rounds[exId] = rounds;
        homeDraft.extendedRestAlert = state.homeCircuit.some((c) => {
          const r = homeDraft.rounds[c.id];
          return Array.isArray(r) && r.some((val) => val < c.target);
        });
      }
    }
  });

  document.addEventListener("change", (event) => {
    const el = event.target;
    if (!el) return;

    if (el.id === "import-json-file") {
      const file = el.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed?.state?.exercises) throw new Error("Formato inválido");
          state = normalizeState(parsed.state);
          await saveState(state);
          selectedSessionKey = "";
          selectedExerciseId = "";
          for (const k of Object.keys(setInputs)) delete setInputs[k];
          clearWarmupMarks();
          applyTheme();
          activeModal = null;
          showToast("Copia restaurada");
        } catch {
          showToast("JSON inválido");
        }
      };
      reader.readAsText(file);
      return;
    }

    const action = el.dataset.action;
    if (action === "set-input") {
      const key = el.dataset.key;
      const field = el.dataset.field;
      const exId = el.dataset.ex;
      const setIdx = Number(el.dataset.set ?? 1);
      const entry = setInputs[key] ?? {};
      entry[field] = Number(el.value);
      setInputs[key] = entry;
      const logged = state.activeDraft?.loggedSets[exId]?.find((s) => s.setIndex === setIdx);
      if (logged) {
        logged[field] = entry[field];
        persist();
      }
      if (field === "weight" && expandedExercises[exId]) render();
    } else if (action === "warmup-input") {
      const exId = el.dataset.ex;
      const wi = Number(el.dataset.wi ?? 0);
      const field = el.dataset.field;
      const info = ensureCustomWarmups(exId);
      if (info && info.ex.customWarmups?.[wi]) {
        const num = Number(el.value);
        info.ex.customWarmups[wi][field] =
          field === "reps"
            ? Math.max(1, Math.round(Number.isFinite(num) ? num : 1))
            : Math.max(0, Number.isFinite(num) ? num : 0);
        persist();
        render();
      }
    } else if (action === "home-round-input") {
      const exId = el.dataset.ex;
      const roundIdx = Number(el.dataset.round ?? 0);
      const item = state.homeCircuit.find((c) => c.id === exId);
      if (!item) return;
      const rounds = homeDraft.rounds[exId] ?? [item.target, item.target, item.target, item.target];
      const parsed = Number(el.value);
      rounds[roundIdx] = Math.max(0, Number.isFinite(parsed) ? parsed : 0);
      homeDraft.rounds[exId] = rounds;
      homeDraft.extendedRestAlert = state.homeCircuit.some((c) => {
        const r = homeDraft.rounds[c.id];
        return Array.isArray(r) && r.some((val) => val < c.target);
      });
      render();
    } else if (action === "change-schedule") {
      const dow = Number(el.dataset.dow);
      state.settings.schedule[dow] = el.value;
      persist();
      render();
    } else if (action === "change-setting-select") {
      const key = el.dataset.key;
      if (key === "restScale" || key === "aiProvider" || key === "coachVerbosity") {
        state.settings[key] = el.value;
      }
      persist();
      render();
    } else if (action === "change-plan-start" && el.value) {
      state.settings.planStartDate = el.value;
      persist();
      render();
    } else if (action === "change-bar-kg") {
      state.settings.barWeightKg = Math.max(5, Number(el.value || 20));
      persist();
    } else if (action === "change-plates") {
      const plates = el.value
        .split(",")
        .map((v) => parseFloat(v.trim()))
        .filter((v) => !Number.isNaN(v) && v > 0);
      if (plates.length) {
        state.settings.availablePlatesKg = plates;
        persist();
      }
    } else if (action === "change-ai-key") {
      state.settings.aiApiKey = el.value.trim();
      persist();
      showToast("API Key guardada local");
    }
  });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    render();
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    showToast("Hybrid Coach instalada");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activeModal) {
      activeModal = null;
      render();
    }
  });

  // Refresh "today" if the PWA stays open past midnight
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      const currentDay = formatDate();
      if (currentDay !== today) {
        today = currentDay;
        if (weekOffset === 0) selectedWeekDate = today;
        selectedSessionKey = "";
        render();
      }
    }
  });
}

function registerServiceWorker() {
  if (
    "serviceWorker" in navigator &&
    (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")
  ) {
    const doRegister = () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    };
    if (document.readyState === "complete") doRegister();
    else window.addEventListener("load", doRegister);
  }
}

async function checkForAppUpdate() {
  if (!navigator.onLine) {
    showToast("Sin internet — conéctate para buscar actualizaciones");
    return;
  }

  showToast("Buscando actualización…");
  try {
    // Check remote sw.js directly bypassing HTTP cache
    const res = await fetch(`./sw.js?t=${Date.now()}`, { cache: "no-store" });
    const remoteSwText = res.ok ? await res.text() : "";
    const match = remoteSwText.match(/CACHE_VERSION\s*=\s*["']([^"']+)["']/);
    const remoteVersion = match ? match[1] : null;

    const reg =
      "serviceWorker" in navigator ? await navigator.serviceWorker.getRegistration() : null;
    if (reg) {
      await reg.update().catch(() => {});
    }

    const hasWaiting = Boolean(reg?.waiting || reg?.installing);
    if (hasWaiting || (remoteVersion && remoteVersion !== APP_VERSION)) {
      // Clear only app static/runtime caches (IndexedDB & localStorage workouts stay untouched)
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(
          keys
            .filter((k) => k.startsWith("hybrid-coach-"))
            .map((k) => caches.delete(k)),
        );
      }
      if (reg) {
        await reg.unregister().catch(() => {});
      }
      showToast(`Actualizando a ${remoteVersion ?? "nueva versión"}…`);
      window.setTimeout(() => window.location.reload(), 600);
      return;
    }

    showToast(`Ya tienes la última versión (${APP_VERSION})`);
  } catch {
    showToast("No se pudo comprobar actualización");
  }
}

async function boot() {
  state = await loadState();
  today = formatDate();
  selectedWeekDate = today;

  if (state.activeRestTimer && state.activeRestTimer.endTimeMs <= Date.now()) {
    state.activeRestTimer = null;
    persist();
  }

  const scheduled = getScheduledSession(state, today);
  if (scheduled === "cardio_easy" || scheduled === "cardio_long") {
    resetCardioTimer(scheduled);
  }

  applyTheme();
  attachEventListeners();
  startTicker();
  syncWakeLock();
  render();
  registerServiceWorker();
}

boot();
