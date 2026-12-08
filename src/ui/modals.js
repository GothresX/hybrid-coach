import { getExerciseHistory } from "../logic/progression.js";
import { getSessionTitle } from "../logic/schedule.js";
import { escapeHtml } from "../utils/format.js";
import { renderEquipmentPill, renderExerciseArt } from "./exerciseArt.js";
import { icon } from "./icons.js";

export function renderModal(modal, state, photos, canInstallPwa, confirmKey = "") {
  if (!modal) return "";
  let title = "";
  let body = "";

  if (modal.type === "session_picker") {
    title = "Cambiar sesión de hoy";
    const options = [
      ["upper_b", "Dominadas, pecho y hombros · ~60 min"],
      ["lower", "Sentadilla, RDL, pierna y tibial · ~60 min"],
      ["upper_a", "Press inclinado, remo y brazos · ~55 min"],
      ["cardio_easy", `Bloque ${state.cardioBlock} · intervalos o caminata`],
      ["cardio_long", `Bloque ${state.cardioBlock} · sesión larga o fútbol`],
      ["home_hybrid", "4 rondas en casa (barra, mancuernas 10 kg)"],
      ["rest", "Recuperación y pasos diarios"],
    ];
    body = `
      <div class="exercise-preview-list">
        ${options
          .map(
            ([id, desc]) => `
          <button class="strength-list-item" style="${modal.current === id ? "border-color:var(--accent-primary)" : ""}" data-action="pick-session" data-session="${id}">
            <div style="min-width:0">
              <div class="exercise-preview-name">${escapeHtml(getSessionTitle(id))}</div>
              <div class="muted">${escapeHtml(desc)}</div>
            </div>
            ${modal.current === id ? `<span class="tag tag-green">${icon("check", 13)} Actual</span>` : icon("chevronRight", 18)}
          </button>
        `,
          )
          .join("")}
      </div>
      <div class="divider"></div>
      <div class="toggle-row">
        <div>
          <div style="font-weight:600;font-size:14px">Modo práctica</div>
          <div class="muted">No afecta tu racha ni modifica tus pesos</div>
        </div>
        <button class="switch ${modal.isPractice ? "on" : ""}" data-action="toggle-practice-mode" aria-label="Modo práctica"></button>
      </div>
      <button class="btn btn-ghost btn-sm" data-action="clear-today-override">Restaurar sesión del calendario</button>
    `;
  } else if (modal.type === "guide") {
    const ex = state.exercises.find((e) => e.id === modal.exerciseId);
    if (!ex) return "";
    title = ex.name;
    const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(ex.guide.youtubeQuery)}`;
    body = `
      <div class="guide-hero">
        ${renderExerciseArt(ex.id, ex.equipment, "lg")}
        <div class="guide-hero-meta">
          ${renderEquipmentPill(ex.equipment, true)}
          <span class="tag tag-neutral">${escapeHtml(ex.muscleGroup)}</span>
          <span class="muted">${ex.sets} × ${ex.repMin}–${ex.repMax} reps · descanso ${Math.floor(ex.restSec / 60)}:${String(ex.restSec % 60).padStart(2, "0")}</span>
        </div>
      </div>
      <div class="card card-compact">
        <div class="warmup-title">Por qué está en tu plan</div>
        <div class="secondary">${escapeHtml(ex.guide.why)}</div>
      </div>
      <div class="card card-compact">
        <div class="warmup-title">Ejecución paso a paso</div>
        <ol style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px" class="secondary">
          ${ex.guide.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
        </ol>
      </div>
      <div class="card card-compact">
        <div class="warmup-title">Errores comunes a evitar</div>
        <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:5px" class="secondary">
          ${ex.guide.mistakes.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}
        </ul>
      </div>
      <a class="btn btn-primary btn-block" href="${ytUrl}" target="_blank" rel="noopener noreferrer">
        ${icon("external", 18)} Ver técnica en YouTube
      </a>
    `;
  } else if (modal.type === "problem") {
    const ex = state.exercises.find((e) => e.id === modal.exerciseId);
    if (!ex) return "";
    title = "Problema o cambio de máquina";
    const activeProfile = ex.machineProfiles.find((m) => m.id === ex.machineProfileId);
    body = `
      <div class="muted">${escapeHtml(ex.name)} · Actual: <strong>${escapeHtml(activeProfile?.label ?? ex.unit)}</strong></div>

      <div class="card card-compact" style="display:flex;flex-direction:column;gap:10px">
        <div class="warmup-title">1. Reportar dolor o molestia</div>
        <input id="prob-pain-input" class="input" placeholder="Ej: tirón en codo derecho o molestia lumbar" />
        <button class="btn btn-danger-soft btn-sm" data-action="save-pain" data-ex="${ex.id}">
          ${icon("alert", 16)} Registrar molestia en libreta
        </button>
      </div>

      <div class="card card-compact" style="display:flex;flex-direction:column;gap:8px">
        <div class="warmup-title">2. Máquina ocupada — Alternativas</div>
        ${
          ex.alternatives.length
            ? ex.alternatives
                .map(
                  (alt, idx) => `
                <div class="exercise-preview-row" style="flex-direction:column;align-items:stretch;gap:8px">
                  <div>
                    <div class="exercise-preview-name">${escapeHtml(alt.name)}</div>
                    <div class="muted">${escapeHtml(alt.reason)} · ${alt.unit.toUpperCase()} (salto ${alt.step})</div>
                  </div>
                  <div class="btn-row">
                    <button class="btn btn-secondary btn-sm btn-grow" data-action="swap-today" data-ex="${ex.id}" data-alt="${idx}">
                      ${icon("swap", 15)} Solo hoy
                    </button>
                    <button class="btn btn-primary btn-sm btn-grow" data-action="swap-plan" data-ex="${ex.id}" data-alt="${idx}">
                      Cambiar en el plan
                    </button>
                  </div>
                </div>
              `,
                )
                .join("")
            : '<div class="muted">Sin alternativas predefinidas; puedes editar el ejercicio en Progreso → Fuerza.</div>'
        }
      </div>

      <div class="card card-compact" style="display:flex;flex-direction:column;gap:10px">
        <div class="warmup-title">3. Unidad, salto o nueva máquina (sin mezclar historial)</div>
        <div class="form-grid-2">
          <div class="field">
            <label for="prob-unit">Unidad</label>
            <select id="prob-unit" class="select">
              <option value="kg" ${ex.unit === "kg" ? "selected" : ""}>kg</option>
              <option value="lb" ${ex.unit === "lb" ? "selected" : ""}>lb</option>
              <option value="bw" ${ex.unit === "bw" ? "selected" : ""}>Peso corporal</option>
            </select>
          </div>
          <div class="field">
            <label for="prob-step">Salto de placa/peso</label>
            <input id="prob-step" class="input" type="number" step="0.5" min="0.5" value="${ex.step}" />
          </div>
        </div>
        <div class="field">
          <label for="prob-machine-label">Etiqueta de máquina (opcional si cambiaste de sede/polea)</label>
          <input id="prob-machine-label" class="input" placeholder="Ej: Polea Smart Fit piso 2 (2:1)" />
        </div>
        <div class="btn-row">
          <button class="btn btn-secondary btn-sm btn-grow" data-action="update-ex-unit" data-ex="${ex.id}">Guardar unidad</button>
          <button class="btn btn-primary btn-sm btn-grow" data-action="new-machine-profile" data-ex="${ex.id}">Nueva máquina</button>
        </div>
      </div>
    `;
  } else if (modal.type === "exercise_edit") {
    const ex = state.exercises.find((e) => e.id === modal.exerciseId);
    if (!ex) return "";
    title = ex.name;
    const history = getExerciseHistory(state, ex.id, false).reverse();
    body = `
      <div class="form-grid-2">
        <div class="field">
          <label for="edit-ex-weight">Peso actual (${ex.unit})</label>
          <input id="edit-ex-weight" class="input" type="number" step="${ex.step}" value="${ex.currentWeight}" />
        </div>
        <div class="field">
          <label for="edit-ex-rest">Descanso (seg)</label>
          <input id="edit-ex-rest" class="input" type="number" step="15" min="45" value="${ex.restSec}" />
        </div>
      </div>
      <div class="field">
        <label for="edit-ex-note">Nota en tarjeta</label>
        <input id="edit-ex-note" class="input" value="${escapeHtml(ex.watchNote ?? "")}" placeholder="Ej: Mantener 1 RIR por codo" />
      </div>
      <button class="btn btn-primary btn-block" data-action="save-exercise-edit" data-ex="${ex.id}">
        ${icon("check", 18)} Guardar ajuste manual
      </button>
      <div class="divider"></div>
      <div class="warmup-title">Historial guardado (${history.length})</div>
      ${
        history.length
          ? `<div class="exercise-preview-list">${history
              .slice(0, 8)
              .map(
                (entry) => `
              <div class="exercise-preview-row">
                <div>
                  <div class="exercise-preview-name">${escapeHtml(entry.date)}</div>
                  <div class="muted">${escapeHtml(ex.machineProfiles.find((m) => m.id === entry.log.machineProfileId)?.label ?? entry.log.machineProfileId)}</div>
                </div>
                <div class="exercise-preview-target num">
                  ${entry.log.sets.map((s) => `${s.weight}${s.unit === "bw" ? "" : s.unit}×${s.reps}`).join(" · ")}
                </div>
              </div>
            `,
              )
              .join("")}</div>`
          : '<div class="empty-inline">Sin sesiones registradas en este ejercicio.</div>'
      }
    `;
  } else if (modal.type === "body_checkin") {
    const latest = [...state.bodyCheckIns].sort((a, b) => b.date.localeCompare(a.date))[0];
    title = "Check-in de peso y cintura";
    body = `
      <div class="muted">Meta: bajar 0,3–0,5 kg/sem con proteína alta (~170–190 g/día) para proteger tu fuerza. Último: ${latest ? `${latest.weightKg} kg / ${latest.waistCm ?? "—"} cm (${latest.date})` : "sin datos"}.</div>
      <div class="form-grid-2">
        <div class="field">
          <label for="ci-weight">Peso en ayunas (kg)</label>
          <input id="ci-weight" class="input" type="number" step="0.1" value="${latest?.weightKg ?? 97.5}" />
        </div>
        <div class="field">
          <label for="ci-waist">Cintura ombligo (cm)</label>
          <input id="ci-waist" class="input" type="number" step="0.5" value="${latest?.waistCm ?? 101}" />
        </div>
      </div>
      <button class="btn btn-primary btn-block" data-action="save-body-checkin">
        ${icon("check", 18)} Guardar check-in
      </button>
    `;
  } else if (modal.type === "tape_checkin") {
    const latest = [...state.tapeMeasurements].sort((a, b) => b.date.localeCompare(a.date))[0];
    title = "Medidas con cinta (cm)";
    body = `
      <div class="form-grid-2">
        <div class="field"><label for="tape-chest">Pecho</label><input id="tape-chest" class="input" type="number" step="0.5" value="${latest?.chestCm ?? 110}" /></div>
        <div class="field"><label for="tape-arm">Brazo</label><input id="tape-arm" class="input" type="number" step="0.5" value="${latest?.armCm ?? 36}" /></div>
        <div class="field"><label for="tape-thigh">Muslo</label><input id="tape-thigh" class="input" type="number" step="0.5" value="${latest?.thighCm ?? 62}" /></div>
        <div class="field"><label for="tape-hip">Cadera</label><input id="tape-hip" class="input" type="number" step="0.5" value="${latest?.hipCm ?? 105}" /></div>
        <div class="field"><label for="tape-neck">Cuello</label><input id="tape-neck" class="input" type="number" step="0.5" value="${latest?.neckCm ?? 43}" /></div>
      </div>
      <button class="btn btn-primary btn-block" data-action="save-tape">
        ${icon("check", 18)} Guardar medidas
      </button>
    `;
  } else if (modal.type === "farmers_walk") {
    title = "Farmer's Walk";
    body = `
      <div class="muted">Casa: mancuernas 10 kg + chaleco (45–90 s) · Smart Fit: ≥24 kg por mano (30–45 s).</div>
      <div class="form-grid-2">
        <div class="field">
          <label for="fw-loc">Lugar</label>
          <select id="fw-loc" class="select">
            <option value="gym">Smart Fit</option>
            <option value="home">Casa</option>
          </select>
        </div>
        <div class="field">
          <label for="fw-weight">Peso por mano (kg)</label>
          <input id="fw-weight" class="input" type="number" step="2" value="24" />
        </div>
      </div>
      <div class="field">
        <label for="fw-sec">Duración (segundos)</label>
        <input id="fw-sec" class="input" type="number" step="5" value="40" />
      </div>
      <button class="btn btn-primary btn-block" data-action="save-farmers">
        ${icon("check", 18)} Guardar Farmer's Walk
      </button>
    `;
  } else if (modal.type === "monthly_test") {
    const open = state.monthlyTests.find((t) => t.status === "in_progress");
    title = open ? `Reanudar pruebas (${open.date})` : "Pruebas mensuales";
    body = `
      <div class="muted">Guarda parcial como <strong>En curso</strong> o marca <strong>Completar</strong> cuando termines todas.</div>
      <div class="form-grid-2">
        <div class="field"><label for="mt-pullups">Dominadas estrictas</label><input id="mt-pullups" class="input" type="number" min="0" value="${open?.pullups ?? ""}" placeholder="Meta: 8" /></div>
        <div class="field"><label for="mt-assisted">Asistida equiv. (lb)</label><input id="mt-assisted" class="input" type="number" min="0" step="5" value="${open?.assistedPullupLb ?? ""}" /></div>
        <div class="field"><label for="mt-pushups">Flexiones máximas</label><input id="mt-pushups" class="input" type="number" min="0" value="${open?.pushups ?? ""}" placeholder="Última: 17" /></div>
        <div class="field"><label for="mt-plank">Plancha máxima (seg)</label><input id="mt-plank" class="input" type="number" min="0" value="${open?.plankSec ?? ""}" placeholder="Última: 60" /></div>
        <div class="field"><label for="mt-bench-kg">Test banca plana (kg)</label><input id="mt-bench-kg" class="input" type="number" step="2.5" min="20" value="${open?.flatBenchTestKg ?? ""}" placeholder="Meta: 100" /></div>
        <div class="field"><label for="mt-bench-reps">Reps banca plana</label><input id="mt-bench-reps" class="input" type="number" min="1" value="${open?.flatBenchTestReps ?? ""}" placeholder="1–5" /></div>
      </div>
      ${state.cardioBlock >= 4 ? `<div class="field"><label for="mt-2k">Test 2 km (segundos)</label><input id="mt-2k" class="input" type="number" value="${open?.run2kmSec ?? ""}" placeholder="Ej: 720" /></div>` : `<div class="muted">El test de 2 km se desbloquea en el Bloque 4 de carrera (actual: Bloque ${state.cardioBlock}).</div>`}
      <div class="btn-row">
        <button class="btn btn-secondary btn-grow" data-action="save-monthly-test" data-status="in_progress">Guardar parcial</button>
        <button class="btn btn-primary btn-grow" data-action="save-monthly-test" data-status="completed">${icon("check", 18)} Completar</button>
      </div>
    `;
  } else if (modal.type === "photos") {
    title = "Fotos de progreso (offline)";
    const renderAngle = (viewKey, label) => {
      const list = photos.filter((p) => p.view === viewKey);
      if (list.length === 0) return `<div class="muted">${label}: sin fotos guardadas.</div>`;
      const first = list[0];
      const latest = list[list.length - 1];
      return `
        <div>
          <div class="warmup-title">${label} (${list.length})</div>
          <div class="photo-grid">
            <div class="photo-card">
              <img src="${first.dataUrl}" alt="${label} primera (${first.date})" />
              <div class="photo-meta"><span>1ª · ${first.date}</span><button class="btn-ghost" data-action="delete-photo" data-id="${first.id}" aria-label="Borrar foto">${icon("trash", 14)}</button></div>
            </div>
            ${
              list.length > 1
                ? `<div class="photo-card">
                    <img src="${latest.dataUrl}" alt="${label} última (${latest.date})" />
                    <div class="photo-meta"><span>Últ. · ${latest.date}</span><button class="btn-ghost" data-action="delete-photo" data-id="${latest.id}" aria-label="Borrar foto">${icon("trash", 14)}</button></div>
                  </div>`
                : '<div class="photo-card empty-inline" style="display:grid;place-items:center">Sube otra luego para comparar</div>'
            }
          </div>
        </div>
      `;
    };
    body = `
      <div class="muted">Se comprimen (~120 KB) y viven solo en tu teléfono (IndexedDB).</div>
      <div class="form-grid-2">
        <div class="field">
          <label for="photo-view">Ángulo</label>
          <select id="photo-view" class="select">
            <option value="front">Frente</option>
            <option value="side">Perfil</option>
            <option value="back">Espalda</option>
          </select>
        </div>
        <div class="field">
          <label for="photo-file">Tomar o elegir foto</label>
          <input id="photo-file" class="input" type="file" accept="image/*" style="padding:7px" />
        </div>
      </div>
      <div class="divider"></div>
      ${renderAngle("front", "Frente")}
      ${renderAngle("side", "Perfil")}
      ${renderAngle("back", "Espalda")}
    `;
  } else if (modal.type === "share_prompt") {
    title = "Resumen listo para copiar";
    body = `
      <textarea class="textarea" id="share-prompt-ta" style="min-height:220px;font-size:12px" readonly>${escapeHtml(modal.text)}</textarea>
      <button class="btn btn-primary btn-block" data-action="select-share">${icon("copy", 18)} Seleccionar todo</button>
    `;
  } else if (modal.type === "summary") {
    title = "Sesión completada";
    body = `
      <div style="font-size:20px;font-weight:700;color:var(--accent-success)">${escapeHtml(modal.title)}</div>
      <div class="kpi-grid">
        <div class="kpi-card"><span class="kpi-label">Duración</span><span class="kpi-value">${modal.durationMin} min</span></div>
        <div class="kpi-card"><span class="kpi-label">Series efectivas</span><span class="kpi-value">${modal.setsCount}</span></div>
        <div class="kpi-card" style="grid-column:1/-1"><span class="kpi-label">Volumen equivalente</span><span class="kpi-value">${Math.round(modal.volumeKg).toLocaleString("es-CO")} kg</span></div>
      </div>
      ${modal.prs.length ? `<div class="card card-compact"><div class="warmup-title" style="color:var(--accent-success)">Récords</div><ul style="margin:0;padding-left:18px" class="secondary">${modal.prs.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul></div>` : ""}
      ${modal.nextChanges.length ? `<div class="card card-compact"><div class="warmup-title">Calibración próxima vez</div><ul style="margin:0;padding-left:18px" class="secondary">${modal.nextChanges.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul></div>` : ""}
      <button class="btn btn-primary btn-block" data-action="close-modal">Listo</button>
    `;
  } else if (modal.type === "settings") {
    title = "Ajustes";
    const days = [
      [1, "Lunes"],
      [2, "Martes"],
      [3, "Miércoles"],
      [4, "Jueves"],
      [5, "Viernes"],
      [6, "Sábado"],
      [0, "Domingo"],
    ];
    const sessionOptions = [
      ["upper_b", "Upper B"],
      ["upper_a", "Upper A"],
      ["lower", "Lower"],
      ["cardio_easy", "Cardio suave"],
      ["cardio_long", "Cardio largo"],
      ["home_hybrid", "Híbrido casa"],
      ["rest", "Descanso"],
    ];
    const scheduledList = Object.values(state.settings.schedule);
    const hasDuplicateStrength = ["upper_a", "upper_b", "lower"].some(
      (key) => scheduledList.filter((v) => v === key).length > 1,
    );
    body = `
      ${canInstallPwa ? `<button class="btn btn-primary btn-block" data-action="install-pwa">${icon("download", 18)} Instalar Hybrid Coach en inicio</button>` : ""}
      <div class="card card-compact">
        <div class="warmup-title">Apariencia y gimnasio</div>
        <div class="toggle-row">
          <span>Tema oscuro OLED</span>
          <button class="switch ${state.settings.theme === "dark" ? "on" : ""}" data-action="toggle-setting" data-key="theme" aria-label="Alternar tema"></button>
        </div>
        <div class="toggle-row">
          <span>Sonido en temporizadores</span>
          <button class="switch ${state.settings.soundEnabled ? "on" : ""}" data-action="toggle-setting" data-key="soundEnabled" aria-label="Sonido"></button>
        </div>
        <div class="toggle-row">
          <span>Vibración</span>
          <button class="switch ${state.settings.vibrateEnabled ? "on" : ""}" data-action="toggle-setting" data-key="vibrateEnabled" aria-label="Vibración"></button>
        </div>
        <div class="toggle-row">
          <span>Pantalla encendida (Wake Lock)</span>
          <button class="switch ${state.settings.wakeLockEnabled ? "on" : ""}" data-action="toggle-setting" data-key="wakeLockEnabled" aria-label="Wake Lock"></button>
        </div>
        <div class="form-grid-2" style="margin-top:10px">
          <div class="field">
            <label for="set-rest-scale">Descansos</label>
            <select id="set-rest-scale" class="select" data-action="change-setting-select" data-key="restScale">
              <option value="short" ${state.settings.restScale === "short" ? "selected" : ""}>Más corto (−25%)</option>
              <option value="normal" ${state.settings.restScale === "normal" ? "selected" : ""}>Normal</option>
              <option value="long" ${state.settings.restScale === "long" ? "selected" : ""}>Más largo (+25%)</option>
            </select>
          </div>
          <div class="field">
            <label for="set-start-date">Inicio del plan</label>
            <input id="set-start-date" class="input" type="date" value="${state.settings.planStartDate}" data-action="change-plan-start" />
          </div>
        </div>
        <div class="form-grid-2" style="margin-top:10px">
          <div class="field">
            <label for="set-bar-kg">Peso de barra (kg)</label>
            <input id="set-bar-kg" class="input" type="number" step="2.5" value="${state.settings.barWeightKg}" data-action="change-bar-kg" />
          </div>
          <div class="field">
            <label for="set-plates">Discos (kg)</label>
            <input id="set-plates" class="input" value="${state.settings.availablePlatesKg.join(", ")}" data-action="change-plates" />
          </div>
        </div>
      </div>

      <div class="card card-compact">
        <div class="warmup-title">Días de entrenamiento</div>
        ${hasDuplicateStrength ? '<div class="tag tag-warn" style="margin-bottom:8px">Aviso: sesión de fuerza repetida</div>' : ""}
        <div style="display:flex;flex-direction:column;gap:6px">
          ${days
            .map(
              ([dow, label]) => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
              <span class="secondary" style="font-weight:600;width:85px">${label}</span>
              <select class="select" style="min-height:38px" data-action="change-schedule" data-dow="${dow}">
                ${sessionOptions.map(([val, text]) => `<option value="${val}" ${state.settings.schedule[dow] === val ? "selected" : ""}>${text}</option>`).join("")}
              </select>
            </div>
          `,
            )
            .join("")}
        </div>
      </div>

      <div class="card card-compact" style="display:flex;flex-direction:column;gap:8px">
        <div class="warmup-title">Coach IA opcional (BYOK — solo en tu dispositivo)</div>
        <div class="form-grid-2">
          <div class="field">
            <label for="set-ai-provider">Proveedor</label>
            <select id="set-ai-provider" class="select" data-action="change-setting-select" data-key="aiProvider">
              <option value="local" ${state.settings.aiProvider === "local" ? "selected" : ""}>Solo local (offline)</option>
              <option value="gemini" ${state.settings.aiProvider === "gemini" ? "selected" : ""}>Google Gemini</option>
              <option value="openai" ${state.settings.aiProvider === "openai" ? "selected" : ""}>OpenAI</option>
              <option value="claude" ${state.settings.aiProvider === "claude" ? "selected" : ""}>Anthropic Claude</option>
            </select>
          </div>
          <div class="field">
            <label for="set-verbosity">Detalle</label>
            <select id="set-verbosity" class="select" data-action="change-setting-select" data-key="coachVerbosity">
              <option value="short" ${state.settings.coachVerbosity === "short" ? "selected" : ""}>Corto</option>
              <option value="detailed" ${state.settings.coachVerbosity === "detailed" ? "selected" : ""}>Detallado</option>
            </select>
          </div>
        </div>
        ${
          state.settings.aiProvider !== "local"
            ? `<div class="field">
                <label for="set-ai-key">API Key</label>
                <input id="set-ai-key" class="input" type="password" value="${escapeHtml(state.settings.aiApiKey)}" placeholder="Pega tu API key" data-action="change-ai-key" />
              </div>`
            : ""
        }
      </div>

      <div class="card card-compact" style="display:flex;flex-direction:column;gap:8px">
        <div class="warmup-title">Versión y datos (v2.4.0)</div>
        <button class="btn btn-primary btn-sm btn-block" data-action="check-update">
          ${icon("refresh", 16)} Buscar actualización de la app
        </button>
        <div class="muted">Descarga mejoras nuevas sin borrar tus entrenamientos.</div>
        <div class="divider"></div>
        <div class="btn-row">
          <button class="btn btn-secondary btn-sm btn-grow" data-action="export-json">${icon("download", 16)} Exportar JSON</button>
          <label class="btn btn-secondary btn-sm btn-grow" style="cursor:pointer">
            ${icon("upload", 16)} Importar JSON
            <input type="file" accept="application/json" id="import-json-file" style="display:none" />
          </label>
        </div>
        <div class="btn-row">
          <button class="btn btn-ghost btn-sm" data-action="clear-practice">Borrar prácticas</button>
          <button class="btn btn-danger-soft btn-sm" data-action="reset-seed">${confirmKey === "reset_seed" ? "¿Confirmar restaurar 7 dic?" : "Restaurar base 7 dic"}</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="modal-backdrop" data-action="backdrop-close" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
      <div class="modal-sheet">
        <div class="modal-handle"></div>
        <div class="modal-head">
          <h2 class="section-title">${escapeHtml(title)}</h2>
          <button class="icon-btn" data-action="close-modal" aria-label="Cerrar">${icon("x", 20)}</button>
        </div>
        ${body}
      </div>
    </div>
  `;
}
