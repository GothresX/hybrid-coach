import { DEFAULT_EXERCISES, DEFAULT_HOME_CIRCUIT } from "../data/program.js";
import { createSeedState } from "../data/seed.js";

const DB_NAME = "hybrid_coach_sergio_v2";
const DB_VERSION = 1;
const STORE_STATE = "state";
const STORE_PHOTOS = "photos";
const LS_KEY = "hybrid_coach_state_v2";

let cachedState = null;
let cachedPhotos = [];

function openDb() {
  return new Promise((resolve) => {
    try {
      if (typeof indexedDB === "undefined") {
        resolve(null);
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_STATE)) {
          db.createObjectStore(STORE_STATE);
        }
        if (!db.objectStoreNames.contains(STORE_PHOTOS)) {
          db.createObjectStore(STORE_PHOTOS, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export function migrateState(state) {
  let migrated = false;
  const version = Number(state.schemaVersion ?? 1);

  if (version < 3) {
    // 1. Optimize weekly deficit goal to protect strength (0.3 - 0.5 kg/wk)
    if (state.profile.weeklyLossMaxKg === 0.7) {
      state.profile.weeklyLossMaxKg = 0.5;
    }

    // 2. Replace duplicate Monday overhead triceps with Pushdown for variety & elbow care
    const pushdownTemplate = DEFAULT_EXERCISES.find((e) => e.id === "triceps_pushdown_b");
    const oldTriIdx = state.exercises.findIndex((e) => e.id === "overhead_triceps_ext_b");
    if (pushdownTemplate && oldTriIdx >= 0) {
      state.exercises[oldTriIdx] = structuredClone(pushdownTemplate);
    }

    // 3. Upgrade Thursday home circuit to low-interference / low-impact version
    const hasLegacyHome = state.homeCircuit.some(
      (item) =>
        (item.id === "hc_jumps" && /saltos|lazo/i.test(item.name)) ||
        (item.id === "hc_pullups" && /5\s*s/i.test(item.name)),
    );
    if (hasLegacyHome) {
      state.homeCircuit = structuredClone(DEFAULT_HOME_CIRCUIT);
    }

    // 4. Record adjustment in notebook once
    if (!state.notebook.some((n) => n.id === "nb_mig_v3")) {
      state.notebook.push({
        id: "nb_mig_v3",
        date: new Date().toISOString().slice(0, 10),
        category: "decision",
        text: "Plan optimizado (v2.3): lunes cambia tríceps a pushdown en polea, jueves ajustado a circuito técnico sin saltos (protege Lower y Upper A) y meta de déficit ajustada a 0,3–0,5 kg/sem.",
      });
    }

    state.schemaVersion = 3;
    migrated = true;
  }

  if (Number(state.schemaVersion ?? 1) < 4) {
    // Update default exercise & home circuit names to English (preserving custom swaps & all history)
    const defaultExMap = new Map(DEFAULT_EXERCISES.map((e) => [e.id, e.name]));
    for (const ex of state.exercises) {
      const enName = defaultExMap.get(ex.id);
      if (enName && !String(ex.machineProfileId ?? "").startsWith("swap_")) {
        ex.name = enName;
      }
    }
    const defaultHomeMap = new Map(DEFAULT_HOME_CIRCUIT.map((h) => [h.id, h.name]));
    for (const item of state.homeCircuit) {
      const enName = defaultHomeMap.get(item.id);
      if (enName) item.name = enName;
    }
    for (const sess of state.strengthSessions) {
      for (const logged of sess.exercises ?? []) {
        const enName = defaultExMap.get(logged.exerciseId);
        if (enName && !logged.swappedName) {
          logged.exerciseName = enName;
        }
      }
    }
    state.schemaVersion = 4;
    migrated = true;
  }

  return { state, migrated };
}

export function normalizeState(raw) {
  const base = createSeedState();
  if (!raw || typeof raw !== "object") return base;
  const merged = {
    ...base,
    ...raw,
    profile: { ...base.profile, ...(raw.profile ?? {}) },
    settings: {
      ...base.settings,
      ...(raw.settings ?? {}),
      schedule: { ...base.settings.schedule, ...(raw.settings?.schedule ?? {}) },
    },
    dismissedAlerts: { ...(raw.dismissedAlerts ?? {}) },
    weekOverrides: Array.isArray(raw.weekOverrides) ? raw.weekOverrides : [],
    restDaysChecked: Array.isArray(raw.restDaysChecked) ? raw.restDaysChecked : [],
    exercises: Array.isArray(raw.exercises) && raw.exercises.length ? raw.exercises : base.exercises,
    homeCircuit:
      Array.isArray(raw.homeCircuit) && raw.homeCircuit.length ? raw.homeCircuit : base.homeCircuit,
    strengthSessions: Array.isArray(raw.strengthSessions) ? raw.strengthSessions : [],
    cardioSessions: Array.isArray(raw.cardioSessions) ? raw.cardioSessions : [],
    homeSessions: Array.isArray(raw.homeSessions) ? raw.homeSessions : [],
    monthlyTests: Array.isArray(raw.monthlyTests) ? raw.monthlyTests : [],
    bodyCheckIns: Array.isArray(raw.bodyCheckIns) ? raw.bodyCheckIns : [],
    tapeMeasurements: Array.isArray(raw.tapeMeasurements) ? raw.tapeMeasurements : [],
    farmersWalks: Array.isArray(raw.farmersWalks) ? raw.farmersWalks : [],
    notebook: Array.isArray(raw.notebook) ? raw.notebook : [],
    weeklyReviews: Array.isArray(raw.weeklyReviews) ? raw.weeklyReviews : [],
    chatHistory: Array.isArray(raw.chatHistory) ? raw.chatHistory : [],
  };
  return migrateState(merged).state;
}

export async function loadState() {
  const db = await openDb();
  if (db) {
    try {
      const stored = await new Promise((resolve) => {
        const req = db.transaction(STORE_STATE, "readonly").objectStore(STORE_STATE).get("root");
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(undefined);
      });
      if (stored && stored.schemaVersion) {
        const prevVer = stored.schemaVersion;
        cachedState = normalizeState(stored);
        if (cachedState.schemaVersion !== prevVer) {
          await saveState(cachedState);
        }
        return cachedState;
      }
    } catch {}
  }

  try {
    const raw = window.localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.schemaVersion) {
        const prevVer = parsed.schemaVersion;
        cachedState = normalizeState(parsed);
        if (cachedState.schemaVersion !== prevVer) {
          await saveState(cachedState);
        }
        return cachedState;
      }
    }
  } catch {}

  const seed = cachedState ?? createSeedState();
  cachedState = seed;
  await saveState(seed);
  return seed;
}

export async function saveState(state) {
  state.lastUpdatedAt = new Date().toISOString();
  cachedState = state;
  try {
    window.localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch {}

  const db = await openDb();
  if (db) {
    try {
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_STATE, "readwrite");
        tx.objectStore(STORE_STATE).put(state, "root");
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {}
  }
}

export async function loadPhotos() {
  const db = await openDb();
  if (db) {
    try {
      const all = await new Promise((resolve) => {
        const req = db.transaction(STORE_PHOTOS, "readonly").objectStore(STORE_PHOTOS).getAll();
        req.onsuccess = () => resolve(req.result ?? []);
        req.onerror = () => resolve([]);
      });
      cachedPhotos = all.sort((a, b) => a.date.localeCompare(b.date));
      return cachedPhotos;
    } catch {}
  }
  return cachedPhotos;
}

export async function savePhoto(photo) {
  cachedPhotos = [...cachedPhotos.filter((p) => p.id !== photo.id), photo].sort((a, b) =>
    a.date.localeCompare(b.date),
  );
  const db = await openDb();
  if (db) {
    try {
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_PHOTOS, "readwrite");
        tx.objectStore(STORE_PHOTOS).put(photo);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {}
  }
}

export async function deletePhoto(photoId) {
  cachedPhotos = cachedPhotos.filter((p) => p.id !== photoId);
  const db = await openDb();
  if (db) {
    try {
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_PHOTOS, "readwrite");
        tx.objectStore(STORE_PHOTOS).delete(photoId);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {}
  }
}

export async function compressImageFile(file, maxDimension = 960, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("No se pudo leer la imagen"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Imagen no válida"));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Sin contexto canvas"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        let dataUrl = canvas.toDataURL("image/webp", quality);
        if (!dataUrl.startsWith("data:image/webp")) {
          dataUrl = canvas.toDataURL("image/jpeg", quality);
        }
        const sizeKb = Math.round((dataUrl.length * 3) / 4 / 1024);
        resolve({ dataUrl, sizeKb });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function downloadJsonFile(payload, filename) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
