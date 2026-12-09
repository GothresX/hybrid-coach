import { diffDays } from "./schedule.js";

export const MACROCORE_URL = "https://gothresx.github.io/macrocore/";
const MACROCORE_STORAGE_KEY = "macrocore_state_v2";

/**
 * Read-only same-origin bridge to MacroCore (`gothresx.github.io/macrocore/`).
 * Lets Hybrid Coach's strength Coach stay aware of calorie/protein adherence & weight trend
 * and reuse Sergio's Gemini API key without reintroducing any body-tracking UI here.
 */
export function readMacroCoreSummary(today) {
  try {
    const raw = window.localStorage.getItem(MACROCORE_STORAGE_KEY);
    if (!raw) return null;
    const mc = JSON.parse(raw);
    if (!mc || typeof mc !== "object") return null;

    const weights = Array.isArray(mc.weights)
      ? [...mc.weights].sort((a, b) => String(a.date).localeCompare(String(b.date)))
      : [];
    const latestWeight = weights.length > 0 ? weights[weights.length - 1] : null;

    let weeklyDeltaKg = null;
    if (weights.length >= 2) {
      const recent = weights.filter((w) => diffDays(w.date, today) <= 14);
      if (recent.length >= 2) {
        const first = recent[0];
        const last = recent[recent.length - 1];
        const span = Math.max(1, diffDays(first.date, last.date));
        if (span >= 5) {
          weeklyDeltaKg = Number((((last.weightKg - first.weightKg) / span) * 7).toFixed(2));
        }
      }
    }

    const entries = Array.isArray(mc.entries) ? mc.entries : [];
    const kcalByDay = new Map();
    const protByDay = new Map();
    for (const e of entries) {
      if (!e?.date || diffDays(e.date, today) > 7 || diffDays(e.date, today) < 0) continue;
      kcalByDay.set(e.date, (kcalByDay.get(e.date) ?? 0) + (Number(e.calories) || 0));
      protByDay.set(e.date, (protByDay.get(e.date) ?? 0) + (Number(e.proteinG) || 0));
    }

    const validDays = Array.from(kcalByDay.entries()).filter(([, kcal]) => kcal >= 400);
    const avgCalories7d =
      validDays.length > 0
        ? Math.round(validDays.reduce((s, [, v]) => s + v, 0) / validDays.length)
        : null;
    const avgProtein7d =
      validDays.length > 0
        ? Math.round(
            validDays.reduce((s, [d]) => s + (protByDay.get(d) ?? 0), 0) / validDays.length,
          )
        : null;

    const sharedGeminiApiKey = String(mc.aiSettings?.apiKey || "").replace(/[\s"'`]+/g, "");

    return {
      connected: true,
      latestWeightKg: latestWeight ? Number(latestWeight.weightKg) : null,
      latestWeightDate: latestWeight?.date ?? null,
      weeklyDeltaKg,
      avgCalories7d,
      avgProtein7d,
      foodDaysLogged7d: validDays.length,
      targetCalories: mc.targets?.calories ?? null,
      targetProtein: mc.targets?.proteinG ?? null,
      sharedGeminiApiKey,
    };
  } catch {
    return null;
  }
}
