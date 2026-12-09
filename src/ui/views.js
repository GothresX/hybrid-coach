import { CARDIO_BLOCKS } from "../data/program.js";
import { detectAlerts } from "../logic/alerts.js";
import { calculatePlates, renderPlateVisual } from "../logic/plates.js";
import {
  calculatePrescription,
  estimateFlatBench1RM,
  formatWeight,
  getExerciseHistory,
  getWarmupSets,
} from "../logic/progression.js";
import {
  addDays,
  computeStreak,
  daysSinceLastSession,
  formatClock,
  getDayCompletionSummary,
  getMondayOfWeek,
  getPlanWeek,
  getScheduledSession,
  getSessionShortTitle,
  getSessionTitle,
  isDayCompleted,
  isDeloadWeek,
  isMonthlyTestWeek,
  isStrengthSession,
  nextDeloadWeek,
  nextMonthlyTestWeek,
  scaleRestSeconds,
} from "../logic/schedule.js";
import { escapeHtml, formatShortDate, renderMarkdownSimple } from "../utils/format.js";
import { renderActivityHeatmap, renderSparkline } from "./charts.js";
import {
  getEquipmentMeta,
  getShortExerciseLabel,
  renderEquipmentPill,
  renderExerciseArt,
  renderExerciseCircleThumb,
} from "./exerciseArt.js";
import { icon } from "./icons.js";

export function getActiveSessionType(ctx) {
  if (ctx.state.activeDraft) return ctx.state.activeDraft.sessionType;
  return ctx.todayViewOverride ?? getScheduledSession(ctx.state, ctx.today);
}

export function renderTodayView(ctx) {
  const { state, today } = ctx;
  const weekNum = getPlanWeek(state, today);
  const autoDeload = isDeloadWeek(weekNum);
  const testWeek = isMonthlyTestWeek(weekNum);
  const sessionType = getActiveSessionType(ctx);
  const doneToday = isDayCompleted(state, today);
  const alerts = detectAlerts(state, today);
  const draft = state.activeDraft;
  const isPractice = draft ? draft.isPractice : ctx.practiceMode;
  const isDeload = draft ? draft.isDeload : autoDeload;

  let daysGap = null;
  let autoSoft = false;
  if (isStrengthSession(sessionType)) {
    daysGap = daysSinceLastSession(state, sessionType, today);
    autoSoft = daysGap !== null && daysGap >= 10 && !isDeload;
  }

  const softReturnActive = draft ? draft.softReturnApplied : (ctx.softReturnOverride ?? autoSoft);
  const exercises = isStrengthSession(sessionType)
    ? state.exercises.filter((ex) => ex.sessionId === sessionType)
    : [];
  const completedCount = exercises.filter((ex) => {
    const reqSets = isDeload ? 1 : ex.sets;
    return (draft?.loggedSets[ex.id]?.length ?? 0) >= reqSets;
  }).length;

  const subbarHtml = `
    <div class="today-subbar">
      <div class="muted" style="min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
        ${isPractice ? '<span style="color:var(--accent-warn);font-weight:600">Práctica · </span>' : ""}
        ${doneToday && !draft ? '<span style="color:var(--accent-success);font-weight:600">Hecho hoy · </span>' : ""}
        ${
          isStrengthSession(sessionType)
            ? `<span class="num">${completedCount}/${exercises.length}</span> ejercicios`
            : sessionType === "home_hybrid"
              ? `Ronda <span class="num">${ctx.homeDraft.activeRound + 1}/4</span> · <span class="num">${state.homeCircuit.filter((it) => ctx.homeDraft.completed[`${it.id}_${ctx.homeDraft.activeRound}`]).length}/${state.homeCircuit.length}</span> ej.`
              : escapeHtml(getSessionTitle(sessionType))
        }
      </div>
      <div class="today-subbar-actions">
        <button class="picker-btn" data-action="open-session-picker">
          <span>Cambiar</span>
          ${icon("chevronDown", 14)}
        </button>
      </div>
    </div>
  `;

  let bannerHtml = "";
  if (isStrengthSession(sessionType) && (autoSoft || softReturnActive)) {
    bannerHtml = `
      <div class="slim-banner ${softReturnActive ? "active-soft" : ""}">
        <span class="slim-banner-text">
          ${softReturnActive ? `Vuelta suave −10 % activa${daysGap ? ` (${daysGap} d sin esta sesión)` : ""}` : `Pausa larga (${daysGap} d) · vuelta suave −10 % disponible`}
        </span>
        <button class="slim-banner-action" data-action="toggle-soft-return">
          ${softReturnActive ? "Usar normales" : "Activar −10 %"}
        </button>
      </div>
    `;
  } else if (isDeload) {
    bannerHtml = `
      <div class="slim-banner active-soft">
        <span class="slim-banner-text">Semana de descarga · 1 serie, −10 % peso, 3 RIR</span>
      </div>
    `;
  } else if (alerts.length > 0 && alerts[0].actionType !== "soft_return") {
    const top = alerts[0];
    bannerHtml = `
      <div class="slim-banner">
        <span class="slim-banner-text">${escapeHtml(top.title)}</span>
        <button class="slim-banner-action" data-action="apply-alert" data-id="${escapeHtml(top.id)}">${escapeHtml(top.actionLabel)}</button>
      </div>
    `;
  }

  let bodyHtml = "";
  if (isStrengthSession(sessionType) && exercises.length > 0) {
    const totalLoggedSets = draft
      ? Object.values(draft.loggedSets).reduce((sum, list) => sum + list.length, 0)
      : 0;

    const activeIdx = Math.max(
      0,
      exercises.findIndex((item) => item.id === ctx.selectedExerciseId),
    );
    const activeEx = exercises[activeIdx];
    const prevEx = activeIdx > 0 ? exercises[activeIdx - 1] : null;
    const nextEx = activeIdx + 1 < exercises.length ? exercises[activeIdx + 1] : null;

    // 1. Horizontal circular exercise story rail
    const railHtml = `
      <div class="exercise-rail" id="exercise-rail" role="tablist" aria-label="Ejercicios de la sesión">
        ${exercises
          .map((ex, idx) => {
            const swapped = draft?.swappedExercises[ex.id];
            const eq = ex.equipment;
            const meta = getEquipmentMeta(eq);
            const reqSets = isDeload ? 1 : ex.sets;
            const loggedCount = draft?.loggedSets[ex.id]?.length ?? 0;
            const isDone = loggedCount >= reqSets;
            const isSelected = idx === activeIdx;
            const shortName = getShortExerciseLabel(ex.id, swapped?.name ?? ex.name);

            return `
              <button
                class="rail-item ${isSelected ? "active" : ""} ${isDone ? "done" : ""}"
                style="--eq-color:${meta.color};--eq-bg:${meta.bg}"
                data-action="select-exercise"
                data-ex="${ex.id}"
                role="tab"
                aria-selected="${isSelected}"
                aria-label="${escapeHtml(swapped?.name ?? ex.name)}${isDone ? " (completado)" : ""}"
              >
                <span class="rail-ring">
                  <span class="rail-avatar">
                    ${renderExerciseCircleThumb(ex.id, eq)}
                  </span>
                  ${
                    isDone
                      ? `<span class="rail-check-badge">${icon("check", 11)}</span>`
                      : loggedCount > 0
                        ? `<span class="rail-partial-badge num">${loggedCount}/${reqSets}</span>`
                        : ""
                  }
                </span>
                <span class="rail-label">${escapeHtml(shortName)}</span>
              </button>
            `;
          })
          .join("")}
      </div>
    `;

    // 2. Single clean focused exercise card for the selected exercise
    const swapped = draft?.swappedExercises[activeEx.id];
    const displayEx = swapped
      ? {
          ...activeEx,
          name: swapped.name,
          unit: swapped.unit,
          step: swapped.step,
          currentWeight: swapped.weight,
        }
      : activeEx;
    const presc = calculatePrescription(displayEx, state, {
      isDeload,
      isSoftReturn: softReturnActive,
    });
    const logged = draft?.loggedSets[activeEx.id] ?? [];
    const isAllDone = logged.length >= presc.targetSets;
    const alreadyWarmed =
      exercises
        .slice(0, activeIdx)
        .map((item) => item.muscleGroup.split(" ")[0].toLowerCase())
        .includes(displayEx.muscleGroup.split(" ")[0].toLowerCase()) || activeIdx >= 2;
    const warmups = getWarmupSets(
      displayEx,
      presc.targetWeight,
      alreadyWarmed,
      state.settings.barWeightKg,
    );
    const hasCustomWarmups = activeEx.customWarmups !== undefined;
    const tagCls =
      presc.tag === "Subir peso" ? "up" : presc.tag === "Bajar peso" ? "warn" : "";

    const firstKey = `${activeEx.id}_1`;
    const previewWeight =
      logged[0]?.weight ?? ctx.setInputs[firstKey]?.weight ?? presc.targetWeight;
    const plateLoad =
      displayEx.equipment === "barbell" && displayEx.unit === "kg"
        ? calculatePlates(
            previewWeight,
            state.settings.barWeightKg,
            state.settings.availablePlatesKg,
          )
        : null;
    const hasDisclosure = plateLoad !== null || Boolean(displayEx.watchNote);
    const isDetailOpen = Boolean(ctx.expandedExercises[activeEx.id]);
    const disclosureParts = [];
    if (plateLoad) {
      disclosureParts.push(
        plateLoad.perSide.length > 0
          ? `Barra ${plateLoad.barWeightKg} + ${plateLoad.perSide.join("+")}`
          : "Solo barra",
      );
    }
    if (displayEx.watchNote) disclosureParts.push("Nota");

    const restLabel = formatClock(scaleRestSeconds(displayEx.restSec, state.settings.restScale));
    const weightColLabel =
      displayEx.unit === "bw"
        ? "PESO"
        : displayEx.isAssisted
          ? `AYUDA (${displayEx.unit.toUpperCase()})`
          : displayEx.perHand
            ? `${displayEx.unit.toUpperCase()} C/U`
            : displayEx.unit.toUpperCase();

    const warmupRowsHtml = warmups
      .map((w, wi) => {
        const checked = Boolean(ctx.warmupDone[`${activeEx.id}_${wi}`]);
        return `
          <div class="set-table-row warmup-row ${checked ? "checked" : ""}">
            <span class="set-idx warmup-badge">W</span>
            <div class="warmup-prev-cell">
              <span class="muted" style="font-size:12px;font-weight:600">Aprox.</span>
              <button class="warmup-del-btn" data-action="remove-warmup" data-ex="${activeEx.id}" data-wi="${wi}" aria-label="Quitar aproximación ${wi + 1}">✕</button>
            </div>
            ${displayEx.unit === "bw" ? '<span class="set-bw-pill">BW</span>' : `<input class="set-input num" type="number" inputmode="decimal" step="${displayEx.step}" min="0" value="${w.weight}" data-action="warmup-input" data-ex="${activeEx.id}" data-wi="${wi}" data-field="weight" aria-label="Peso aprox ${wi + 1}" />`}
            <input class="set-input num" type="number" inputmode="numeric" step="1" min="1" value="${w.reps}" data-action="warmup-input" data-ex="${activeEx.id}" data-wi="${wi}" data-field="reps" aria-label="Reps aprox ${wi + 1}" />
            <button class="set-check-btn ${checked ? "checked" : ""}" data-action="toggle-warmup" data-ex="${activeEx.id}" data-wi="${wi}" aria-label="${checked ? `Desmarcar aproximación ${wi + 1}` : `Completar aproximación ${wi + 1}`}">
              ${icon("check", 18)}
            </button>
          </div>
        `;
      })
      .join("");

    const workRows = [];
    for (let setIdx = 1; setIdx <= presc.targetSets; setIdx++) {
      const doneSet = logged.find((item) => item.setIndex === setIdx);
      const inputKey = `${activeEx.id}_${setIdx}`;
      const prevSet = presc.lastSets[setIdx - 1] ?? presc.lastSets[0];
      const suggestedReps = prevSet
        ? Math.min(
            presc.repMax,
            Math.max(
              presc.repMin,
              prevSet.reps + (presc.tag === "+1 rep/serie" ? 1 : 0),
            ),
          )
        : presc.repMin;
      const weightVal = doneSet
        ? doneSet.weight
        : (ctx.setInputs[inputKey]?.weight ?? presc.targetWeight);
      const repsVal = doneSet
        ? doneSet.reps
        : (ctx.setInputs[inputKey]?.reps ?? suggestedReps);
      const prevText = prevSet
        ? `${prevSet.weight}${prevSet.unit === "bw" ? "" : prevSet.unit}×${prevSet.reps}`
        : "—";

      workRows.push(`
        <div class="set-table-row ${doneSet ? "checked" : ""}">
          <span class="set-idx num">${setIdx}</span>
          <span class="set-prev-cell num">${escapeHtml(prevText)}</span>
          ${displayEx.unit === "bw" ? '<span class="set-bw-pill">BW</span>' : `<input class="set-input num" type="number" inputmode="decimal" step="${displayEx.step}" min="0" value="${weightVal}" data-action="set-input" data-ex="${activeEx.id}" data-set="${setIdx}" data-key="${inputKey}" data-field="weight" aria-label="Peso serie ${setIdx}" />`}
          <input class="set-input num" type="number" inputmode="numeric" step="1" min="0" value="${repsVal}" data-action="set-input" data-ex="${activeEx.id}" data-set="${setIdx}" data-key="${inputKey}" data-field="reps" aria-label="Reps serie ${setIdx}" />
          <button class="set-check-btn ${doneSet ? "checked" : ""}" data-action="toggle-set" data-ex="${activeEx.id}" data-set="${setIdx}" data-key="${inputKey}" aria-label="${doneSet ? `Desmarcar serie ${setIdx}` : `Completar serie ${setIdx}`}">
            ${icon("check", 18)}
          </button>
        </div>
      `);
    }

    const activeCardHtml = `
      <section class="exercise-card focused-card ${isAllDone ? "all-done" : ""}" aria-label="${escapeHtml(displayEx.name)}">
        <div class="focused-hero">
          <button class="focused-art-btn" data-action="open-guide" data-ex="${activeEx.id}" aria-label="Ver guía de técnica de ${escapeHtml(displayEx.name)}">
            ${renderExerciseArt(activeEx.id, displayEx.equipment, "md")}
          </button>
          <div class="focused-hero-info">
            <div class="focused-title-row">
              <h2 class="ex-name focused-ex-name">${escapeHtml(displayEx.name)}${swapped ? ' <span class="muted">(hoy)</span>' : ""}</h2>
              <div class="ex-head-btns">
                <button class="ex-icon-btn" data-action="open-guide" data-ex="${activeEx.id}" aria-label="Guía de técnica">${icon("info", 18)}</button>
                <button class="ex-icon-btn" data-action="open-problem" data-ex="${activeEx.id}" aria-label="Opciones o problema">${icon("more", 18)}</button>
              </div>
            </div>
            <div class="ex-meta-line">
              ${renderEquipmentPill(displayEx.equipment)}
              <span class="ex-meta-tag ${tagCls}">${escapeHtml(presc.tag)}</span>
            </div>
            <div class="ex-meta-line focused-submeta">
              <span>${escapeHtml(presc.effortLabel)}</span>
              <span>·</span>
              <span class="num">${presc.targetSets} × ${presc.repMin}–${presc.repMax}</span>
              <span>·</span>
              <span class="num">⏱ ${restLabel}</span>
              ${displayEx.perLeg ? "<span>· c/pierna</span>" : ""}
            </div>
          </div>
        </div>

        ${
          hasDisclosure
            ? `
              <button class="disclosure-btn" data-action="toggle-ex-detail" data-ex="${activeEx.id}" aria-expanded="${isDetailOpen}">
                <span class="num">${escapeHtml(disclosureParts.join(" · "))}</span>
                ${icon(isDetailOpen ? "chevronUp" : "chevronDown", 15)}
              </button>
              ${
                isDetailOpen
                  ? `
                    <div class="disclosure-panel">
                      ${plateLoad ? renderPlateVisual(plateLoad) : ""}
                      ${displayEx.watchNote ? `<div class="muted">${escapeHtml(displayEx.watchNote)}</div>` : ""}
                    </div>
                  `
                  : ""
              }
            `
            : ""
        }

        <div class="set-table">
          <div class="set-table-head">
            <span>Set</span>
            <span>Ant</span>
            <span>${weightColLabel}</span>
            <span>Reps</span>
            <span></span>
          </div>
          ${warmupRowsHtml}
          ${workRows.join("")}
        </div>

        <div class="warmup-toolbar">
          <button class="mini-pill-btn" data-action="add-warmup" data-ex="${activeEx.id}">
            ${icon("plus", 14)} Aprox.
          </button>
          ${hasCustomWarmups ? `<button class="mini-pill-btn" data-action="reset-warmup" data-ex="${activeEx.id}">Restaurar auto</button>` : ""}
        </div>

        <div class="focused-pager">
          <button class="pager-btn" data-action="select-exercise" data-ex="${prevEx ? prevEx.id : ""}" ${prevEx ? "" : "disabled"}>
            ${icon("chevronLeft", 16)} Anterior
          </button>
          <span class="muted num" style="font-size:12px;font-weight:600">${activeIdx + 1} / ${exercises.length}</span>
          <button class="pager-btn" data-action="select-exercise" data-ex="${nextEx ? nextEx.id : ""}" ${nextEx ? "" : "disabled"}>
            Siguiente ${icon("chevronRight", 16)}
          </button>
        </div>
      </section>
    `;

    bodyHtml = `
      ${railHtml}
      ${activeCardHtml}
      ${
        totalLoggedSets > 0
          ? `
            <div class="today-footer-actions">
              <button class="btn btn-primary btn-block" data-action="finish-workout">
                ${icon("check", 18)} Terminar sesión (${totalLoggedSets} ${totalLoggedSets === 1 ? "serie" : "series"})
              </button>
              <button class="btn ${ctx.confirmKey === "cancel_workout" ? "btn-danger-soft" : "btn-ghost"} btn-sm" data-action="cancel-workout">
                ${ctx.confirmKey === "cancel_workout" ? "¿Confirmar descartar entreno?" : "Descartar entreno"}
              </button>
            </div>
          `
          : ""
      }
    `;
  } else if (sessionType === "cardio_easy" || sessionType === "cardio_long") {
    bodyHtml = renderCardioView(ctx, sessionType, doneToday);
  } else if (sessionType === "home_hybrid") {
    bodyHtml = renderHomeCircuitView(ctx, testWeek, doneToday);
  } else {
    bodyHtml = `
      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <div>
          <h2 class="section-title">Descanso Activo</h2>
          <p class="muted" style="margin:4px 0 0">Hoy recuperas sistema nervioso y articulaciones. Contabilizar el descanso protege tu racha.</p>
        </div>
        <div class="exercise-preview-list">
          <div class="exercise-preview-row"><span>Caminata ligera (pasos diarios)</span><span class="tag tag-neutral">10–12k</span></div>
          <div class="exercise-preview-row"><span>Movilidad + sueño</span><span class="tag tag-neutral">7–8 h</span></div>
        </div>
        ${doneToday ? '<div class="tag tag-green" style="justify-content:center;padding:10px">Descanso registrado</div>' : `<button class="btn btn-primary btn-block" data-action="check-rest-day">${icon("check", 18)} Marcar descanso cumplido</button>`}
      </div>
    `;
  }

  const utilityRowHtml = `
    <div class="utility-links-row">
      <button class="btn btn-ghost btn-sm" data-action="open-modal" data-modal="monthly_test">Pruebas</button>
      ${state.settings.showFarmersWalk ? `<button class="btn btn-ghost btn-sm" data-action="open-modal" data-modal="farmers_walk">Farmer's Walk</button>` : ""}
    </div>
  `;

  return `${subbarHtml}${bannerHtml}${bodyHtml}${utilityRowHtml}`;
}

function renderCardioView(ctx, sessionKind, doneToday) {
  const { state, cardioTimer } = ctx;
  const block = CARDIO_BLOCKS[Math.min(CARDIO_BLOCKS.length - 1, Math.max(0, state.cardioBlock - 1))];
  const intervals = sessionKind === "cardio_easy" ? block.tuesdayIntervals : block.saturdayIntervals;
  const step = intervals[Math.min(cardioTimer.stepIndex, intervals.length - 1)];
  const totalSec = intervals.reduce((acc, item) => acc + item.sec, 0);
  const desc = sessionKind === "cardio_easy" ? block.tuesdayDesc : block.saturdayDesc;
  const totalMin = Math.round(totalSec / 60);
  const defaultAct = sessionKind === "cardio_easy" ? "run" : "walk";

  return `
    <div class="card" style="display:flex;flex-direction:column;gap:12px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
        <span class="tag tag-neutral">Bloque ${state.cardioBlock} (${state.cardioGoodRunsInBlock}/4)</span>
        ${doneToday ? `<span class="tag tag-green">${icon("check", 13)} Hecho</span>` : ""}
      </div>
      <div class="secondary">${escapeHtml(desc)} (+ 10 min cal/enf)</div>

      <div class="interval-display">
        <div class="interval-phase ${step.kind}" id="cardio-phase-label">
          ${cardioTimer.finished ? "Terminaste" : escapeHtml(step.label)}
        </div>
        <div class="interval-clock" id="cardio-clock">${formatClock(cardioTimer.remainingSec)}</div>
        <div class="muted num">Fase ${Math.min(cardioTimer.stepIndex + 1, intervals.length)} de ${intervals.length} · ~${totalMin} min</div>
        <div class="btn-row" style="width:100%;margin-top:4px">
          <button class="btn btn-primary btn-grow" data-action="cardio-toggle" data-kind="${sessionKind}">
            ${cardioTimer.running ? `${icon("pause", 18)} Pausar` : `${icon("play", 18)} ${cardioTimer.totalElapsedSec > 0 ? "Reanudar" : "Iniciar"}`}
          </button>
          <button class="btn btn-secondary" data-action="cardio-skip" data-kind="${sessionKind}" aria-label="Siguiente">${icon("skip", 18)}</button>
          <button class="btn btn-secondary" data-action="cardio-reset" data-kind="${sessionKind}" aria-label="Reiniciar">${icon("refresh", 18)}</button>
        </div>
        <button class="btn btn-ghost btn-sm" data-action="test-cardio-sound">Probar volumen de alerta</button>
      </div>

      <div class="divider"></div>
      <div class="form-grid-2">
        <div class="field">
          <label for="cardio-act">Actividad</label>
          <select id="cardio-act" class="select">
            <option value="run" ${defaultAct === "run" ? "selected" : ""}>Trote / Intervalos</option>
            <option value="walk" ${defaultAct === "walk" ? "selected" : ""}>Caminata inclinada</option>
            <option value="elliptical">Elíptica (bajo impacto)</option>
            <option value="bike">Bicicleta</option>
            <option value="football">Fútbol (no sube bloque)</option>
          </select>
        </div>
        <div class="field">
          <label for="cardio-min">Duración (min)</label>
          <input id="cardio-min" class="input" type="number" min="5" value="${cardioTimer.totalElapsedSec > 60 ? Math.round(cardioTimer.totalElapsedSec / 60) : totalMin}" />
        </div>
        <div class="field">
          <label for="cardio-effort">Sensación</label>
          <select id="cardio-effort" class="select">
            <option value="easy">Fácil</option>
            <option value="normal" selected>Normal</option>
            <option value="hard">Dura</option>
          </select>
        </div>
        <div class="field">
          <label for="cardio-impact">Impacto</label>
          <select id="cardio-impact" class="select">
            <option value="low">Bajo</option>
            <option value="medium" selected>Medio</option>
            <option value="high">Alto (fútbol)</option>
          </select>
        </div>
      </div>
      <div class="field">
        <label for="cardio-pain">¿Algún dolor? (vacío si todo bien)</label>
        <input id="cardio-pain" class="input" placeholder="Ej: tibia o rodilla" />
      </div>
      <button class="btn btn-success btn-block" data-action="save-cardio" data-kind="${sessionKind}">
        ${icon("check", 18)} Guardar cardio
      </button>
    </div>
  `;
}

function renderHomeCircuitView(ctx, isTestWeek, doneToday) {
  const { state, homeDraft } = ctx;
  const circuit = state.homeCircuit;
  if (!circuit || circuit.length === 0) return "";

  const bestPullups = Math.max(
    state.profile.baselinePullups,
    ...state.monthlyTests.filter((t) => t.status === "completed").map((t) => t.pullups ?? 0),
  );

  const activeRound = Math.max(0, Math.min(3, homeDraft.activeRound ?? 0));
  const activeIdx = Math.max(
    0,
    circuit.findIndex((item) => item.id === homeDraft.selectedExId),
  );
  const activeItem = circuit[activeIdx] ?? circuit[0];
  const prevItem = activeIdx > 0 ? circuit[activeIdx - 1] : null;
  const nextItem = activeIdx + 1 < circuit.length ? circuit[activeIdx + 1] : null;

  const getHomeEquipment = (id) =>
    id === "hc_row" || id === "hc_lunge" || id === "hc_jumps" ? "dumbbell" : "bodyweight";
  const getHomeLabel = (item) =>
    item.id === "hc_pullups" && bestPullups >= 5 ? "Strict Pull-Ups (≥5)" : item.name;

  const totalDoneChecks = Object.values(homeDraft.completed ?? {}).filter(Boolean).length;
  const totalRequiredChecks = circuit.length * 4;
  const baseRoundRestSec = homeDraft.extendedRestAlert ? 90 : 60;
  const roundRestLabel = formatClock(scaleRestSeconds(baseRoundRestSec, state.settings.restScale));

  // Round selector pills (R1 .. R4)
  const roundPillsHtml = `
    <div class="home-round-strip" role="tablist" aria-label="Rondas del circuito">
      ${[0, 1, 2, 3]
        .map((rIdx) => {
          const doneInR = circuit.filter((it) => homeDraft.completed[`${it.id}_${rIdx}`]).length;
          const fullDone = doneInR >= circuit.length;
          const isCur = rIdx === activeRound;
          return `
            <button
              class="home-round-pill ${isCur ? "active" : ""} ${fullDone ? "done" : ""}"
              data-action="home-select-round"
              data-round="${rIdx}"
              role="tab"
              aria-selected="${isCur}"
            >
              <span>R${rIdx + 1}</span>
              ${fullDone ? icon("check", 12) : `<span class="num" style="opacity:0.7;font-size:10px">${doneInR}/${circuit.length}</span>`}
            </button>
          `;
        })
        .join("")}
    </div>
  `;

  // 1. Same horizontal circular exercise story rail as Upper A / Upper B / Lower
  const railHtml = `
    <div class="exercise-rail" id="exercise-rail" role="tablist" aria-label="Ejercicios del circuito en casa">
      ${circuit
        .map((item, idx) => {
          const eq = getHomeEquipment(item.id);
          const meta = getEquipmentMeta(eq);
          const roundsDoneForEx = [0, 1, 2, 3].filter((r) => homeDraft.completed[`${item.id}_${r}`]).length;
          const doneThisRound = Boolean(homeDraft.completed[`${item.id}_${activeRound}`]);
          const allFourDone = roundsDoneForEx >= 4;
          const isSelected = idx === activeIdx;
          const shortName = getShortExerciseLabel(item.id, getHomeLabel(item));

          return `
            <button
              class="rail-item ${isSelected ? "active" : ""} ${doneThisRound || allFourDone ? "done" : ""}"
              style="--eq-color:${meta.color};--eq-bg:${meta.bg}"
              data-action="home-select-exercise"
              data-ex="${item.id}"
              role="tab"
              aria-selected="${isSelected}"
              aria-label="${idx + 1}. ${escapeHtml(getHomeLabel(item))}"
            >
              <span class="rail-ring">
                <span class="rail-avatar">
                  ${renderExerciseCircleThumb(item.id, eq)}
                </span>
                ${
                  doneThisRound || allFourDone
                    ? `<span class="rail-check-badge">${icon("check", 11)}</span>`
                    : roundsDoneForEx > 0
                      ? `<span class="rail-partial-badge num">${roundsDoneForEx}/4</span>`
                      : `<span class="rail-partial-badge num">${idx + 1}</span>`
                }
              </span>
              <span class="rail-label">${escapeHtml(shortName)}</span>
            </button>
          `;
        })
        .join("")}
    </div>
  `;

  // 2. Single clean focused exercise card (identical design to Upper A / Upper B / Lower)
  const activeEq = getHomeEquipment(activeItem.id);
  const activeLabel = getHomeLabel(activeItem);
  const activeRounds = homeDraft.rounds[activeItem.id] ?? [
    activeItem.target,
    activeItem.target,
    activeItem.target,
    activeItem.target,
  ];
  const allRoundsDoneForActive = [0, 1, 2, 3].every(
    (r) => homeDraft.completed[`${activeItem.id}_${r}`],
  );
  const unitLabel = activeItem.mode === "seconds" ? "SEG" : "REPS";
  const targetBadge = `${activeItem.target}${activeItem.mode === "seconds" ? " s" : " reps"}`;

  const roundRowsHtml = [0, 1, 2, 3]
    .map((rIdx) => {
      const checked = Boolean(homeDraft.completed[`${activeItem.id}_${rIdx}`]);
      const isActiveRow = rIdx === activeRound && !checked;
      return `
        <div class="set-table-row home-set-row ${checked ? "checked" : ""} ${isActiveRow ? "home-active-row" : ""}">
          <span class="set-idx num">R${rIdx + 1}</span>
          <span class="set-prev-cell num">Meta ${targetBadge}</span>
          <input
            class="set-input num"
            type="number"
            inputmode="numeric"
            min="0"
            value="${activeRounds[rIdx]}"
            data-action="home-round-input"
            data-ex="${activeItem.id}"
            data-round="${rIdx}"
            aria-label="${escapeHtml(activeLabel)} ronda ${rIdx + 1}"
          />
          <button
            class="set-check-btn ${checked ? "checked" : ""}"
            data-action="home-toggle-round"
            data-ex="${activeItem.id}"
            data-round="${rIdx}"
            aria-label="${checked ? `Desmarcar ronda ${rIdx + 1}` : `Completar ronda ${rIdx + 1}`}"
          >
            ${icon("check", 18)}
          </button>
        </div>
      `;
    })
    .join("");

  const timedBoxHtml =
    activeItem.mode === "seconds"
      ? `
        <div class="card card-compact" style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--bg-input);margin:0">
          <div>
            <div class="warmup-title" style="margin:0">Cronómetro ejercicio (${activeItem.target} s)</div>
            <div class="timer-digits" id="plank-timer-digits">${formatClock(homeDraft.plankTimerSec)}</div>
          </div>
          <div class="btn-row">
            <button class="btn btn-primary btn-sm" data-action="home-timer-toggle" aria-label="Iniciar o pausar cronómetro">${homeDraft.plankRunning ? icon("pause", 16) : icon("play", 16)}</button>
            <button class="btn btn-secondary btn-sm" data-action="home-timer-preset" data-sec="${activeItem.target}">${activeItem.target}s</button>
            <button class="btn btn-secondary btn-sm" data-action="home-timer-preset" data-sec="60">60s</button>
          </div>
        </div>
      `
      : "";

  const focusedCardHtml = `
    <section class="exercise-card focused-card ${allRoundsDoneForActive ? "all-done" : ""}" aria-label="${escapeHtml(activeLabel)}">
      <div class="focused-hero">
        <div class="focused-art-btn" style="cursor:default">
          ${renderExerciseArt(activeItem.id, activeEq, "md")}
        </div>
        <div class="focused-hero-info">
          <div class="focused-title-row">
            <h2 class="ex-name focused-ex-name">${activeIdx + 1}. ${escapeHtml(activeLabel)}</h2>
          </div>
          <div class="ex-meta-line">
            ${renderEquipmentPill(activeEq)}
            <span class="ex-meta-tag">Ronda ${activeRound + 1} de 4</span>
          </div>
          <div class="ex-meta-line focused-submeta">
            <span class="num">4 × ${targetBadge}</span>
            <span>·</span>
            <span class="num">⏱ 10s entre ej. · ${roundRestLabel} fin ronda</span>
          </div>
        </div>
      </div>

      ${activeItem.levelNote ? `<div class="muted" style="font-size:12px;line-height:1.45">${escapeHtml(activeItem.levelNote)}</div>` : ""}

      ${timedBoxHtml}

      <div class="set-table">
        <div class="set-table-head home-set-head">
          <span>Rnd</span>
          <span>Meta</span>
          <span>${unitLabel}</span>
          <span></span>
        </div>
        ${roundRowsHtml}
      </div>

      <div class="focused-pager">
        <button class="pager-btn" data-action="home-select-exercise" data-ex="${prevItem ? prevItem.id : ""}" ${prevItem ? "" : "disabled"}>
          ${icon("chevronLeft", 16)} Anterior
        </button>
        <span class="muted num" style="font-size:12px;font-weight:600">${activeIdx + 1} / ${circuit.length}</span>
        <button class="pager-btn" data-action="home-select-exercise" data-ex="${nextItem ? nextItem.id : ""}" ${nextItem ? "" : "disabled"}>
          Siguiente ${icon("chevronRight", 16)}
        </button>
      </div>
    </section>
  `;

  return `
    ${isTestWeek ? `<button class="btn btn-primary btn-block" data-action="open-modal" data-modal="monthly_test">${icon("award", 18)} Registrar pruebas mensuales</button>` : ""}
    ${homeDraft.extendedRestAlert ? '<div class="tag tag-warn" style="padding:8px 10px">Una ronda bajó de la meta → descanso al fin de ronda subido a 90 s</div>' : ""}
    ${roundPillsHtml}
    ${railHtml}
    ${focusedCardHtml}
    <div class="today-footer-actions">
      <button class="btn ${totalDoneChecks >= totalRequiredChecks ? "btn-success" : "btn-primary"} btn-block" data-action="save-home-circuit">
        ${icon("check", 18)} ${doneToday ? "Actualizar circuito en casa" : `Guardar circuito (${totalDoneChecks}/${totalRequiredChecks} checks)`}
      </button>
    </div>
  `;
}

export function renderWeekView(ctx) {
  const { state, today, weekOffset, selectedWeekDate } = ctx;
  const monday = addDays(getMondayOfWeek(today), weekOffset * 7);
  const weekNum = getPlanWeek(state, monday);
  const streak = computeStreak(state, today);
  const dowNames = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
  const dayButtons = [];

  for (let i = 0; i < 7; i++) {
    const date = addDays(monday, i);
    const scheduled = getScheduledSession(state, date);
    const done = isDayCompleted(state, date);
    const isPast = date < today;
    const isToday = date === today;

    let dotCls = "dot-future";
    if (done) dotCls = "dot-done";
    else if (scheduled === "rest") dotCls = "dot-rest";
    else if (isPast && date >= state.settings.planStartDate) dotCls = "dot-missed";

    dayButtons.push(`
      <button class="week-day-btn ${date === selectedWeekDate ? "selected" : ""} ${isToday ? "today" : ""}" data-action="select-week-date" data-date="${date}">
        <span class="day-dow">${dowNames[i]}</span>
        <span class="day-num num">${date.slice(8)}</span>
        <span class="status-dot ${dotCls}"></span>
      </button>
    `);
  }

  const selSession = getScheduledSession(state, selectedWeekDate);
  const selSummary = getDayCompletionSummary(state, selectedWeekDate);
  const selDone = isDayCompleted(state, selectedWeekDate);
  const isCurrentWeek = weekOffset === 0;

  return `
    <div class="card" style="display:flex;flex-direction:column;gap:12px">
      <div class="week-nav">
        <button class="icon-btn" data-action="week-shift" data-delta="-1" aria-label="Semana anterior">${icon("chevronLeft", 20)}</button>
        <div style="text-align:center">
          <div class="section-title">Semana ${weekNum}</div>
          <div class="muted">${formatShortDate(monday)} — ${formatShortDate(addDays(monday, 6))}</div>
        </div>
        <button class="icon-btn" data-action="week-shift" data-delta="1" aria-label="Semana siguiente">${icon("chevronRight", 20)}</button>
      </div>

      <div class="week-days-grid">${dayButtons.join("")}</div>

      <div class="divider"></div>

      <div style="display:flex;flex-direction:column;gap:8px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
          <div>
            <div style="font-weight:600;font-size:15px">${formatShortDate(selectedWeekDate)} · ${escapeHtml(getSessionTitle(selSession))}</div>
            <div class="muted">${selSummary ? escapeHtml(selSummary) : selDone ? "Cumplido" : "Pendiente según calendario"}</div>
          </div>
          <span class="tag ${selDone ? "tag-green" : selSession === "rest" ? "tag-info" : "tag-neutral"}">
            ${selDone ? "Hecho" : selSession === "rest" ? "Descanso" : "Programado"}
          </span>
        </div>

        ${
          isCurrentWeek && !selDone && selSession !== "rest"
            ? `
              <button class="btn btn-primary btn-sm btn-block" data-action="wildcard-run-today" data-session="${selSession}" data-from="${selectedWeekDate}">
                ${icon("play", 15)} ${selectedWeekDate < today ? "Recuperar hoy (Comodín)" : selectedWeekDate > today ? "Adelantar a hoy" : "Ir a entrenar"}
              </button>
              <div class="muted">${streak.wildcardAvailableThisWeek ? "1 comodín disponible esta semana." : "Comodín semanal ya usado."}</div>
            `
            : ""
        }
      </div>
    </div>

    <div class="card" style="display:flex;flex-direction:column;gap:10px">
      <h3 class="section-title">Programa completo</h3>

      ${["upper_b", "lower", "upper_a"]
        .map((sessKey) => {
          const list = state.exercises.filter((ex) => ex.sessionId === sessKey);
          return `
            <details ${sessKey === "upper_b" ? "open" : ""}>
              <summary style="cursor:pointer;font-weight:600;padding:5px 0">${escapeHtml(getSessionTitle(sessKey))} (${list.length})</summary>
              <div class="exercise-preview-list" style="margin-top:8px">
                ${list
                  .map(
                    (ex) => `
                  <div class="exercise-preview-row">
                    <div class="ex-title-with-art">
                      ${renderExerciseArt(ex.id, ex.equipment, "sm")}
                      <div style="min-width:0">
                        <div class="exercise-preview-name">${escapeHtml(ex.name)}</div>
                        <div class="ex-meta-line">${renderEquipmentPill(ex.equipment)} <span class="muted">${ex.sets} × ${ex.repMin}–${ex.repMax} · ${ex.effort === "rir1" ? "1 RIR" : "Fallo"} · ${formatClock(ex.restSec)}</span></div>
                      </div>
                    </div>
                    <div class="exercise-preview-target num">${escapeHtml(formatWeight(ex.currentWeight, ex.unit, { isAssisted: ex.isAssisted, perHand: ex.perHand }))}</div>
                  </div>
                `,
                  )
                  .join("")}
              </div>
            </details>
          `;
        })
        .join("")}

      <div class="divider"></div>

      <details>
        <summary style="cursor:pointer;font-weight:600;padding:5px 0">6 Bloques de Cardio (Actual: Bloque ${state.cardioBlock} · ${state.cardioGoodRunsInBlock}/4)</summary>
        <div class="exercise-preview-list" style="margin-top:8px">
          ${CARDIO_BLOCKS.map(
            (blk) => `
            <div class="exercise-preview-row" style="${blk.block === state.cardioBlock ? "border-color:var(--accent-primary)" : ""}">
              <div>
                <div class="exercise-preview-name">Bloque ${blk.block} ${blk.block === state.cardioBlock ? "· ACTUAL" : ""}</div>
                <div class="muted">Mar: ${escapeHtml(blk.tuesdayDesc)}</div>
                <div class="muted">Sáb: ${escapeHtml(blk.saturdayDesc)}</div>
              </div>
            </div>
          `,
          ).join("")}
        </div>
      </details>

      <details>
        <summary style="cursor:pointer;font-weight:600;padding:5px 0">Circuito Híbrido en Casa (Jueves · 4 rondas)</summary>
        <div class="exercise-preview-list" style="margin-top:8px">
          ${state.homeCircuit
            .map(
              (item) => `
            <div class="exercise-preview-row">
              <div>
                <div class="exercise-preview-name">${escapeHtml(item.name)}</div>
                <div class="muted">${escapeHtml(item.nextProgressionNote)}</div>
              </div>
              <div class="exercise-preview-target num">${item.target}${item.mode === "seconds" ? " s" : " reps"}</div>
            </div>
          `,
            )
            .join("")}
        </div>
      </details>
    </div>
  `;
}

export function renderProgressView(ctx) {
  const { state, today, progressSubTab, strengthFilter } = ctx;
  const streak = computeStreak(state, today);
  const weekNum = getPlanWeek(state, today);
  const upcomingDeload = nextDeloadWeek(weekNum);
  const upcomingTest = nextMonthlyTestWeek(weekNum);
  const benchEst = estimateFlatBench1RM(state);

  const activeSubTab = progressSubTab === "strength" ? "strength" : "overview";
  const subtabsHtml = `
    <div class="pill-tabs" role="tablist">
      <button class="pill-tab ${activeSubTab === "overview" ? "active" : ""}" data-action="progress-subtab" data-sub="overview">Resumen</button>
      <button class="pill-tab ${activeSubTab === "strength" ? "active" : ""}" data-action="progress-subtab" data-sub="strength">Fuerza</button>
    </div>
  `;

  if (activeSubTab === "strength") {
    const filtered = state.exercises.filter(
      (ex) => strengthFilter === "all" || ex.sessionId === strengthFilter,
    );
    return `
      ${subtabsHtml}
      <div class="btn-row">
        <button class="btn btn-sm ${strengthFilter === "all" ? "btn-primary" : "btn-secondary"}" data-action="strength-filter" data-filter="all">Todos (${state.exercises.length})</button>
        <button class="btn btn-sm ${strengthFilter === "upper_b" ? "btn-primary" : "btn-secondary"}" data-action="strength-filter" data-filter="upper_b">Upper B</button>
        <button class="btn btn-sm ${strengthFilter === "lower" ? "btn-primary" : "btn-secondary"}" data-action="strength-filter" data-filter="lower">Lower</button>
        <button class="btn btn-sm ${strengthFilter === "upper_a" ? "btn-primary" : "btn-secondary"}" data-action="strength-filter" data-filter="upper_a">Upper A</button>
      </div>
      <div class="muted">Toca cualquier ejercicio para ajustar su peso o ver historial por máquina.</div>
      <div style="display:flex;flex-direction:column;gap:8px">
        ${filtered
          .map((ex) => {
            const weights = getExerciseHistory(state, ex.id, true).map(
              (h) => h.log.sets[0]?.weight ?? 0,
            );
            const activeMachine = ex.machineProfiles.find((m) => m.id === ex.machineProfileId);
            return `
              <button class="strength-list-item" data-action="open-exercise-edit" data-ex="${ex.id}">
                <div class="ex-title-with-art">
                  ${renderExerciseArt(ex.id, ex.equipment, "sm")}
                  <div style="min-width:0">
                    <div class="exercise-preview-name">${escapeHtml(ex.name)}</div>
                    <div class="ex-meta-line">${renderEquipmentPill(ex.equipment)} <span class="muted">${escapeHtml(getSessionShortTitle(ex.sessionId))}</span></div>
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
                  ${renderSparkline(weights, "var(--accent-primary-bright)", Boolean(ex.isAssisted))}
                  <div style="text-align:right">
                    <div style="font-weight:700" class="num">${escapeHtml(formatWeight(ex.currentWeight, ex.unit, { isAssisted: ex.isAssisted, perHand: ex.perHand }))}</div>
                    <div class="muted num" style="font-size:11px">Mejor: ${ex.unit === "bw" ? "BW" : `${ex.bestWeight}${ex.unit}`}</div>
                  </div>
                </div>
              </button>
            `;
          })
          .join("")}
      </div>
    `;
  }

  const assistedPullup = state.exercises.find((ex) => ex.id === "assisted_pullup");
  const latestTest = [...state.monthlyTests].sort((a, b) => b.date.localeCompare(a.date))[0];
  const bestPullups = Math.max(
    state.profile.baselinePullups,
    ...state.monthlyTests.filter((t) => t.status === "completed").map((t) => t.pullups ?? 0),
  );
  const pullupPct = Math.min(100, Math.round((bestPullups / state.profile.goalPullups) * 100));

  return `
    ${subtabsHtml}
    <div class="kpi-grid">
      <div class="kpi-card">
        <span class="kpi-label">Racha actual</span>
        <span class="kpi-value" style="color:var(--accent-primary-bright)">${streak.current} d</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Mejor racha</span>
        <span class="kpi-value">${streak.best} d</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Sesiones totales</span>
        <span class="kpi-value">${streak.totalSessions}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Semana del plan</span>
        <span class="kpi-value">S${weekNum}</span>
      </div>
    </div>

    <div class="card" style="display:flex;flex-direction:column;gap:10px">
      <div class="card-header" style="margin:0">
        <h3 class="section-title">Últimas 8 semanas</h3>
        <div class="muted">Pruebas S${upcomingTest} · Descarga S${upcomingDeload}</div>
      </div>
      ${renderActivityHeatmap(state, today)}
    </div>

    <div class="card" style="display:flex;flex-direction:column;gap:14px">
      <div class="card-header" style="margin:0">
        <h3 class="section-title">Metas híbridas</h3>
        <button class="btn btn-secondary btn-sm" data-action="open-modal" data-modal="monthly_test">${icon("award", 15)} Pruebas</button>
      </div>

      <div>
        <div style="display:flex;justify-content:space-between;align-items:baseline">
          <strong>Fuerza de empuje (Ref. 100 kg banca)</strong>
          <strong class="num">~${benchEst.estimatedKg} / 100 kg</strong>
        </div>
        <div class="goal-bar-track"><div class="goal-bar-fill" style="width:${benchEst.progressPct}%"></div></div>
        <div class="muted">${escapeHtml(benchEst.source)}</div>
      </div>

      <div>
        <div style="display:flex;justify-content:space-between;align-items:baseline">
          <strong>Dominadas estrictas (Meta ${state.profile.goalPullups})</strong>
          <strong class="num" style="color:var(--accent-primary-bright)">${bestPullups} / ${state.profile.goalPullups}</strong>
        </div>
        <div class="goal-bar-track"><div class="goal-bar-fill" style="width:${pullupPct}%"></div></div>
        <div class="muted">Dominada asistida actual: ${assistedPullup ? formatWeight(assistedPullup.currentWeight, assistedPullup.unit, { isAssisted: true }) : "40 lb ayuda"}</div>
      </div>

      <div>
        <div style="display:flex;justify-content:space-between;align-items:baseline">
          <strong>Carrera progresiva (Bloque ${state.cardioBlock} de 6)</strong>
          <strong class="num">${state.cardioGoodRunsInBlock}/4 salidas</strong>
        </div>
        <div class="goal-bar-track"><div class="goal-bar-fill muted" style="width:${Math.round(((state.cardioBlock - 1 + state.cardioGoodRunsInBlock / 4) / 6) * 100)}%"></div></div>
        <div class="muted">Subes de bloque cada 4 salidas fáciles o normales sin dolor.</div>
      </div>

      <div class="divider"></div>

      <div class="exercise-preview-row">
        <div>
          <div class="exercise-preview-name">Última prueba (${latestTest ? latestTest.date : "—"})</div>
          <div class="muted">
            ${latestTest ? `${latestTest.status === "in_progress" ? "Parcial: " : ""}Dom ${latestTest.pullups ?? "—"} · Flex ${latestTest.pushups ?? "—"} · Plancha ${latestTest.plankSec ?? "—"} s` : "Sin pruebas aún"}
          </div>
        </div>
        <span class="tag ${latestTest?.status === "completed" ? "tag-green" : "tag-warn"}">${latestTest?.status === "completed" ? "Completa" : "Pendiente"}</span>
      </div>

      <div class="exercise-preview-row">
        <div>
          <div class="exercise-preview-name">Farmer's Walk</div>
          <div class="muted">${state.farmersWalks.length ? `Último: ${state.farmersWalks[state.farmersWalks.length - 1].weightKg} kg × ${state.farmersWalks[state.farmersWalks.length - 1].durationSec} s` : "Aún no registrado"}</div>
        </div>
        <button class="btn btn-secondary btn-sm" data-action="open-modal" data-modal="farmers_walk">${icon("plus", 15)}</button>
      </div>
    </div>
  `;
}

export function renderCoachView(ctx) {
  const { state, today, coachSending } = ctx;
  const alerts = detectAlerts(state, today);
  const latestReview = state.weeklyReviews[state.weeklyReviews.length - 1];

  return `
    <div class="card" style="display:flex;flex-direction:column;gap:12px">
      <div class="card-header" style="margin:0">
        <div>
          <h3 class="section-title">Revisión semanal</h3>
          <div class="muted">Propone hasta 4 cambios concretos que tú apruebas.</div>
        </div>
        <span class="tag tag-neutral">
          ${state.settings.aiProvider === "local" ? "Local" : state.settings.aiProvider.toUpperCase()}
        </span>
      </div>

      <div class="btn-row">
        <button class="btn btn-primary btn-sm btn-grow" data-action="copy-ai-prompt" title="Copiar reporte semanal completo">
          ${icon("copy", 16)} Copiar reporte semanal
        </button>
        <button class="btn btn-secondary btn-sm" data-action="run-weekly-review">
          ${icon("refresh", 16)} Revisión local
        </button>
      </div>

      ${
        latestReview
          ? `
            <div class="prescription-banner">
              <div style="font-weight:600;font-size:14px">${escapeHtml(latestReview.weekRange)}</div>
              <div class="secondary">${escapeHtml(latestReview.summary)}</div>
              <ul style="margin:4px 0 0;padding-left:18px" class="muted">
                ${latestReview.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
              </ul>
            </div>

            ${
              latestReview.proposals.length
                ? `
                  <div style="display:flex;flex-direction:column;gap:8px">
                    <div class="warmup-title" style="margin:0">Cambios propuestos (${latestReview.proposals.length})</div>
                    ${latestReview.proposals
                      .map(
                        (prop) => `
                      <div class="exercise-preview-row" style="flex-direction:column;align-items:stretch;gap:8px">
                        <div>
                          <div class="exercise-preview-name">${escapeHtml(prop.title)}</div>
                          <div class="muted">${escapeHtml(prop.reason)}</div>
                        </div>
                        ${
                          prop.status === "pending"
                            ? `
                              <div class="btn-row">
                                <button class="btn btn-success btn-sm btn-grow" data-action="proposal-decide" data-rev="${latestReview.id}" data-prop="${prop.id}" data-decision="approved">${icon("check", 15)} Aprobar</button>
                                <button class="btn btn-secondary btn-sm btn-grow" data-action="proposal-decide" data-rev="${latestReview.id}" data-prop="${prop.id}" data-decision="rejected">Rechazar</button>
                              </div>
                            `
                            : `<span class="tag ${prop.status === "approved" ? "tag-green" : "tag-neutral"}" style="align-self:flex-start">${prop.status === "approved" ? "Aprobado" : "Rechazado"}</span>`
                        }
                      </div>
                    `,
                      )
                      .join("")}
                  </div>
                `
                : '<div class="muted">Sin cambios pendientes en esta revisión.</div>'
            }
          `
          : ""
      }
    </div>

    ${
      alerts.length
        ? `
          <div class="card" style="display:flex;flex-direction:column;gap:8px">
            <h3 class="section-title">Señales detectadas (${alerts.length})</h3>
            ${alerts
              .map(
                (alert) => `
              <div class="alert-card severity-${alert.severity}">
                <div class="alert-head">${icon("alert", 16)} <span>${escapeHtml(alert.title)}</span></div>
                <p class="alert-body">${escapeHtml(alert.body)}</p>
                <div class="btn-row">
                  <button class="btn btn-primary btn-sm" data-action="apply-alert" data-alert="${escapeHtml(alert.id)}">${escapeHtml(alert.actionLabel)}</button>
                  <button class="btn btn-ghost btn-sm" data-action="dismiss-alert" data-alert="${escapeHtml(alert.id)}">Ahora no</button>
                </div>
              </div>
            `,
              )
              .join("")}
          </div>
        `
        : ""
    }

    <div class="card" style="display:flex;flex-direction:column;gap:10px">
      <h3 class="section-title">Chat del Coach</h3>
      <div class="btn-row">
        <button class="btn btn-secondary btn-sm" data-action="quick-chat" data-q="¿Qué me toca hoy?">¿Qué toca hoy?</button>
        <button class="btn btn-secondary btn-sm" data-action="quick-chat" data-q="¿Qué discos pongo para 70 kg?">Discos 70 kg</button>
        <button class="btn btn-secondary btn-sm" data-action="quick-chat" data-q="¿Cómo voy hacia los 100 kg en banca?">Meta 100 kg</button>
      </div>
      <div class="chat-box" id="coach-chat-box">
        ${state.chatHistory
          .slice(-14)
          .map((msg) => `<div class="chat-msg ${msg.role}">${renderMarkdownSimple(msg.text)}</div>`)
          .join("")}
        ${coachSending ? '<div class="chat-msg assistant muted">Pensando…</div>' : ""}
      </div>
      <form class="chat-input-bar" data-action="chat-submit">
        <input id="coach-chat-input" class="input" placeholder="Pregunta pesos, discos, dolor o cardio…" autocomplete="off" />
        <button type="button" class="icon-btn" data-action="voice-dictate" aria-label="Dictar por voz">${icon("mic", 20)}</button>
        <button type="submit" class="btn btn-primary" style="min-width:46px;padding:0 12px" aria-label="Enviar">${icon("send", 18)}</button>
      </form>
    </div>

    <div class="card" style="display:flex;flex-direction:column;gap:10px">
      <h3 class="section-title">Libreta (${state.notebook.length})</h3>
      <form class="chat-input-bar" data-action="add-note">
        <input id="notebook-new-input" class="input" placeholder="Anotar dolor, máquina o decisión…" />
        <button type="submit" class="btn btn-secondary" style="min-width:46px;padding:0 12px" aria-label="Guardar nota">${icon("plus", 18)}</button>
      </form>
      <div class="exercise-preview-list">
        ${[...state.notebook]
          .reverse()
          .slice(0, 10)
          .map(
            (note) => `
          <div class="exercise-preview-row" style="align-items:flex-start">
            <div style="min-width:0">
              <div class="muted" style="font-size:11px;font-weight:600">${escapeHtml(note.date)} · ${escapeHtml(note.category.toUpperCase())}</div>
              <div class="secondary" style="font-size:13px">${escapeHtml(note.text)}</div>
            </div>
            <button class="icon-btn" style="width:34px;height:34px" data-action="delete-note" data-id="${note.id}" aria-label="Borrar nota">${icon("trash", 15)}</button>
          </div>
        `,
          )
          .join("")}
      </div>
    </div>
  `;
}

export function renderRestBar(state) {
  const timer = state.activeRestTimer;
  if (!timer) return "";
  const remaining = Math.max(0, Math.ceil((timer.endTimeMs - Date.now()) / 1000));
  const pct = Math.min(100, Math.max(0, (remaining / Math.max(1, timer.totalSec)) * 100));

  return `
    <div class="rest-bar" role="status" aria-live="polite">
      <div class="rest-bar-top">
        <div class="rest-info">
          <div class="timer-digits" id="rest-timer-digits">${formatClock(remaining)}</div>
          <span class="rest-label">${escapeHtml(timer.label)}</span>
        </div>
        <div class="rest-bar-controls">
          <button class="rest-chip-btn" data-action="rest-adjust" data-delta="${timer.totalSec <= 20 ? -5 : -15}">${timer.totalSec <= 20 ? "−5s" : "−15s"}</button>
          <button class="rest-chip-btn" data-action="rest-adjust" data-delta="${timer.totalSec <= 20 ? 10 : 30}">${timer.totalSec <= 20 ? "+10s" : "+30s"}</button>
          <button class="rest-close-btn" data-action="rest-skip" aria-label="Saltar descanso">${icon("x", 16)}</button>
        </div>
      </div>
      <div class="rest-progress-track">
        <div class="rest-progress-fill" id="rest-progress-fill" style="width:${pct}%"></div>
      </div>
    </div>
  `;
}
