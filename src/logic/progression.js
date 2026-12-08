export function estimateOneRepMax(weight, reps) {
  if (weight <= 0 || reps <= 0) return 0;
  return reps === 1 ? weight : weight * (1 + reps / 30);
}

export function epleyTargetRepsForWeight(currentWeight, nextWeight, minReps) {
  if (currentWeight <= 0 || nextWeight <= currentWeight) return minReps;
  const needed = 30 * (estimateOneRepMax(nextWeight, minReps) / currentWeight - 1);
  return Math.max(minReps, Math.ceil(needed));
}

export function roundToStep(value, step, minValue = 0) {
  if (step <= 0) return Math.max(minValue, Math.round(value * 10) / 10);
  const rounded = Math.round(value / step) * step;
  return Math.max(minValue, Math.round(rounded * 100) / 100);
}

export function toKgEquivalent(weight, unit, perHand = false) {
  if (unit === "bw") return 0;
  const kg = unit === "lb" ? weight * 0.453592 : weight;
  return perHand ? kg * 2 : kg;
}

export function formatWeight(weight, unit, opts) {
  if (unit === "bw") return "Peso corporal";
  const text = Number.isInteger(weight)
    ? String(weight)
    : weight.toFixed(1).replace(".", ",");
  if (opts?.isAssisted) return `${text} ${unit} ayuda`;
  if (opts?.perHand) return `${text} ${unit} c/u`;
  return `${text} ${unit}`;
}

export function normalizeExerciseName(name) {
  return String(name ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function getMatchingExercises(state, exercise) {
  if (!exercise) return [];
  const key = normalizeExerciseName(exercise.name);
  return state.exercises.filter(
    (other) =>
      other.id !== exercise.id &&
      ((exercise.syncGroup && other.syncGroup === exercise.syncGroup) ||
        (key.length > 0 && normalizeExerciseName(other.name) === key)),
  );
}

export function syncMatchingExercises(state, sourceExercise) {
  const siblings = getMatchingExercises(state, sourceExercise);
  for (const sibling of siblings) {
    sibling.currentWeight = sourceExercise.currentWeight;
    sibling.bestWeight = sourceExercise.bestWeight;
    sibling.unit = sourceExercise.unit;
    sibling.step = sourceExercise.step;
    sibling.machineProfileId = sourceExercise.machineProfileId;
    sibling.needsCalibration = sourceExercise.needsCalibration;
    if (Array.isArray(sourceExercise.machineProfiles)) {
      const existingIds = new Set(sibling.machineProfiles.map((m) => m.id));
      for (const prof of sourceExercise.machineProfiles) {
        if (!existingIds.has(prof.id)) {
          sibling.machineProfiles.push({ ...prof });
        }
      }
    }
  }
  return siblings.length;
}

export function getExerciseHistory(state, exerciseId, matchMachineProfile = true) {
  const exercise = state.exercises.find((ex) => ex.id === exerciseId);
  const activeProfileId = exercise?.machineProfileId;
  const matchingIds = new Set([exerciseId]);
  if (exercise) {
    for (const sib of getMatchingExercises(state, exercise)) {
      matchingIds.add(sib.id);
    }
  }

  const history = [];
  const sessions = [...state.strengthSessions]
    .filter((s) => !s.isPractice && !s.isDeload)
    .sort((a, b) => a.date.localeCompare(b.date));

  for (const session of sessions) {
    const log = session.exercises.find(
      (item) => matchingIds.has(item.exerciseId) && item.sets.length > 0,
    );
    if (!log) continue;
    if (matchMachineProfile && activeProfileId && log.machineProfileId !== activeProfileId) {
      continue;
    }
    history.push({ date: session.date, log });
  }
  return history;
}

export function buildAutoWarmups(exercise, targetWeight, alreadyWarmedMuscle, barWeightKg = 20) {
  if (exercise.unit === "bw" || targetWeight <= 0) return [];
  if (exercise.isAssisted) {
    return alreadyWarmedMuscle
      ? []
      : [
          {
            label: "Aprox. 1",
            weight: roundToStep(targetWeight + exercise.step * 4, exercise.step, targetWeight),
            reps: 6,
            unit: exercise.unit,
          },
        ];
  }

  const minLoad = exercise.equipment === "barbell" ? barWeightKg : exercise.step;

  if (exercise.isCompound && !alreadyWarmedMuscle) {
    const sets = [];
    const w50 = roundToStep(targetWeight * 0.5, exercise.step, minLoad);
    const w75 = roundToStep(targetWeight * 0.75, exercise.step, minLoad);
    const w90 = roundToStep(targetWeight * 0.9, exercise.step, minLoad);

    if (w50 < targetWeight) {
      sets.push({ label: "Aprox. 1 (50%)", weight: w50, reps: 6, unit: exercise.unit });
    }
    if (w75 < targetWeight && w75 > w50) {
      sets.push({ label: "Aprox. 2 (75%)", weight: w75, reps: 3, unit: exercise.unit });
    }
    if (w90 < targetWeight && w90 > w75 && targetWeight >= (exercise.unit === "kg" ? 50 : 100)) {
      sets.push({ label: "Aprox. 3 (90%)", weight: w90, reps: 1, unit: exercise.unit });
    }
    return sets;
  }

  if (exercise.isCompound && alreadyWarmedMuscle) {
    const w70 = roundToStep(targetWeight * 0.7, exercise.step, minLoad);
    return w70 < targetWeight
      ? [{ label: "Aprox. rápida (70%)", weight: w70, reps: 3, unit: exercise.unit }]
      : [];
  }

  if (!exercise.isCompound && !alreadyWarmedMuscle) {
    const w60 = roundToStep(targetWeight * 0.6, exercise.step, minLoad);
    return w60 < targetWeight
      ? [{ label: "Aprox. (60%)", weight: w60, reps: 6, unit: exercise.unit }]
      : [];
  }

  return [];
}

export function getWarmupSets(exercise, targetWeight, alreadyWarmedMuscle, barWeightKg = 20) {
  if (exercise.customWarmups !== undefined) {
    return exercise.customWarmups.map((item, idx) => ({
      label: `Aprox. ${idx + 1}`,
      weight: item.weight,
      reps: item.reps,
      unit: exercise.unit,
    }));
  }
  return buildAutoWarmups(exercise, targetWeight, alreadyWarmedMuscle, barWeightKg);
}

export function suggestNextWarmupSet(exercise, existingWarmups, targetWeight, barWeightKg = 20) {
  if (exercise.unit === "bw") {
    return { weight: 0, reps: Math.max(3, Math.round(exercise.repMin / 2)) };
  }
  const minLoad = exercise.equipment === "barbell" ? barWeightKg : exercise.step;
  if (existingWarmups.length === 0) {
    return {
      weight: exercise.isAssisted
        ? roundToStep(targetWeight + exercise.step * 4, exercise.step, targetWeight)
        : roundToStep(targetWeight * 0.5, exercise.step, minLoad),
      reps: 6,
    };
  }
  const last = existingWarmups[existingWarmups.length - 1];
  const nextWeight = exercise.isAssisted
    ? Math.max(targetWeight, roundToStep(last.weight - exercise.step, exercise.step, targetWeight))
    : Math.min(targetWeight, roundToStep((last.weight + targetWeight) / 2, exercise.step, minLoad));
  return {
    weight: nextWeight > 0 ? nextWeight : last.weight,
    reps: Math.max(1, Math.min(6, last.reps)),
  };
}

export function formatEffortLabel(effort, isDeload = false) {
  if (isDeload) return "3 RIR (Descarga)";
  if (effort === "rir1") return "1 RIR";
  if (effort === "rir3") return "3 RIR";
  return "AL FALLO";
}

export function calculatePrescription(exercise, state, opts = {}) {
  const history = getExerciseHistory(state, exercise.id, true);
  const last = history[history.length - 1];
  const prev = history[history.length - 2];
  const lastSets = last?.log.sets ?? [];
  const effortLabel = formatEffortLabel(exercise.effort, opts.isDeload);

  const reducedWeight = () =>
    exercise.unit === "bw"
      ? 0
      : exercise.isAssisted
        ? roundToStep(exercise.currentWeight + exercise.step * 2, exercise.step, 0)
        : roundToStep(
            exercise.currentWeight * 0.9,
            exercise.step,
            exercise.equipment === "barbell" ? state.settings.barWeightKg : exercise.step,
          );

  if (opts.isDeload) {
    return {
      targetWeight: reducedWeight(),
      targetSets: 1,
      repMin: exercise.repMin,
      repMax: exercise.repMax,
      tag: "Descarga",
      effortLabel,
      reason: "Semana de descarga: 1 serie efectiva, −10 % de peso y 3 reps en reserva.",
      lastSets,
      lastDate: last?.date,
    };
  }

  if (opts.isSoftReturn) {
    return {
      targetWeight: reducedWeight(),
      targetSets: exercise.sets,
      repMin: exercise.repMin,
      repMax: exercise.repMax,
      tag: "Vuelta suave −10%",
      effortLabel: exercise.effort === "failure" ? "1 RIR (Vuelta suave)" : effortLabel,
      reason:
        "Más de 10 días sin esta sesión: retoma al −10 % para reactivar sin agujetas extremas.",
      lastSets,
      lastDate: last?.date,
    };
  }

  if (!last || exercise.needsCalibration) {
    return {
      targetWeight: exercise.currentWeight,
      targetSets: exercise.sets,
      repMin: exercise.repMin,
      repMax: exercise.repMax,
      tag: "Peso prueba",
      effortLabel,
      reason:
        "Sin historial previo en esta máquina: usa este peso y la app calibrará la siguiente sesión.",
      lastSets,
      lastDate: last?.date,
    };
  }

  if (exercise.unit === "bw") {
    const maxedOut =
      lastSets.length >= exercise.sets && lastSets.every((s) => s.reps >= exercise.repMax);
    return {
      targetWeight: 0,
      targetSets: exercise.sets,
      repMin: exercise.repMin,
      repMax: exercise.repMax,
      tag: maxedOut ? "Subir peso" : "+1 rep/serie",
      effortLabel,
      reason: maxedOut
        ? `Alcanzaste ${exercise.repMax} reps: hazlo más lento o añade lastre/chaleco.`
        : `Busca sumar +1 rep respecto a tu última sesión (${lastSets.map((s) => s.reps).join(" / ")}).`,
      lastSets,
      lastDate: last.date,
    };
  }

  const lastWeight = lastSets[0]?.weight ?? exercise.currentWeight;
  if (Math.abs(exercise.currentWeight - lastWeight) >= exercise.step * 0.5) {
    const isHarder = exercise.isAssisted
      ? exercise.currentWeight < lastWeight
      : exercise.currentWeight > lastWeight;
    return {
      targetWeight: exercise.currentWeight,
      targetSets: exercise.sets,
      repMin: exercise.repMin,
      repMax: exercise.repMax,
      tag: isHarder ? "Subir peso" : "Bajar peso",
      effortLabel,
      reason: isHarder
        ? `Peso actualizado de ${formatWeight(lastWeight, exercise.unit)} a ${formatWeight(exercise.currentWeight, exercise.unit)}. Busca entrar en ${exercise.repMin}–${exercise.repMax} reps.`
        : `Ajuste aplicado (${formatWeight(lastWeight, exercise.unit)} → ${formatWeight(exercise.currentWeight, exercise.unit)}) para trabajar limpio en ${exercise.repMin}–${exercise.repMax} reps.`,
      lastSets,
      lastDate: last.date,
    };
  }

  const lastBelowMin = lastSets.some((s) => s.reps < exercise.repMin);
  const prevBelowMin =
    prev &&
    prev.log.sets.length > 0 &&
    Math.abs((prev.log.sets[0]?.weight ?? 0) - lastWeight) < 0.01 &&
    prev.log.sets.some((s) => s.reps < exercise.repMin);

  if (lastBelowMin && prevBelowMin) {
    return {
      targetWeight: exercise.isAssisted
        ? roundToStep(lastWeight + exercise.step * 2, exercise.step, 0)
        : roundToStep(
            lastWeight * 0.9,
            exercise.step,
            exercise.equipment === "barbell" ? state.settings.barWeightKg : exercise.step,
          ),
      targetSets: exercise.sets,
      repMin: exercise.repMin,
      repMax: exercise.repMax,
      tag: "Bajar peso",
      effortLabel,
      reason:
        "Dos sesiones seguidas por debajo del rango mínimo: baja ~10 % para volver a construir fuerza.",
      lastSets,
      lastDate: last.date,
    };
  }

  if (lastSets.length >= exercise.sets && lastSets.every((s) => s.reps >= exercise.repMax)) {
    if (exercise.isAssisted) {
      const nextAssist = Math.max(0, roundToStep(lastWeight - exercise.step, exercise.step, 0));
      return {
        targetWeight: nextAssist,
        targetSets: exercise.sets,
        repMin: exercise.repMin,
        repMax: exercise.repMax,
        tag: "Subir peso",
        effortLabel,
        reason: `Completaste ${exercise.repMax}+ reps en todas las series: baja la ayuda a ${formatWeight(nextAssist, exercise.unit, { isAssisted: true })}.`,
        lastSets,
        lastDate: last.date,
      };
    }

    const factor = exercise.isCompound ? 1.025 : 1.05;
    let nextWeight = roundToStep(lastWeight * factor, exercise.step, exercise.step);
    if (nextWeight <= lastWeight) {
      nextWeight = Math.round((lastWeight + exercise.step) * 100) / 100;
    }
    const jumpPct = (nextWeight - lastWeight) / lastWeight;
    if (jumpPct > 0.075) {
      const epleyReps = epleyTargetRepsForWeight(lastWeight, nextWeight, exercise.repMin);
      if (Math.min(...lastSets.map((s) => s.reps)) < epleyReps) {
        return {
          targetWeight: lastWeight,
          targetSets: exercise.sets,
          repMin: exercise.repMin,
          repMax: epleyReps,
          epleyTargetReps: epleyReps,
          tag: "+1 rep/serie",
          effortLabel,
          reason: `El salto a ${formatWeight(nextWeight, exercise.unit)} es grande (+${Math.round(jumpPct * 100)} %). Por Epley, llega a ${epleyReps} reps antes de subir.`,
          lastSets,
          lastDate: last.date,
        };
      }
    }

    return {
      targetWeight: nextWeight,
      targetSets: exercise.sets,
      repMin: exercise.repMin,
      repMax: exercise.repMax,
      tag: "Subir peso",
      effortLabel,
      reason: `Llegaste al tope (${exercise.repMax} reps) en todas las series: toca subir a ${formatWeight(nextWeight, exercise.unit)}.`,
      lastSets,
      lastDate: last.date,
    };
  }

  return {
    targetWeight: lastWeight,
    targetSets: exercise.sets,
    repMin: exercise.repMin,
    repMax: exercise.repMax,
    tag: "+1 rep/serie",
    effortLabel,
    reason: `Última vez: ${lastSets.map((s) => s.reps).join(" / ")} reps. Busca sumar +1 rep por serie hasta llegar a ${exercise.repMax}.`,
    lastSets,
    lastDate: last.date,
  };
}

export function evaluateSessionOutcome(exercise, loggedSets, state, isSoftOrDeload) {
  if (exercise.unit === "bw" || loggedSets.length === 0) {
    return {
      nextWeight: exercise.currentWeight,
      reason: "Sin cambio de carga",
      isPR: false,
    };
  }

  const primaryWeight = loggedSets[0].weight;
  const isPR = exercise.isAssisted
    ? (exercise.bestWeight === 0 || primaryWeight < exercise.bestWeight) &&
      loggedSets.every((s) => s.reps >= exercise.repMin)
    : primaryWeight > exercise.bestWeight && loggedSets.every((s) => s.reps >= exercise.repMin);

  if (isSoftOrDeload) {
    return {
      nextWeight: exercise.currentWeight,
      reason: "Base conservada tras sesión suave/descarga",
      isPR: false,
    };
  }

  const minReps = Math.min(...loggedSets.map((s) => s.reps));
  if (minReps >= exercise.repMax + 3 && !exercise.isAssisted) {
    const est1RM = estimateOneRepMax(primaryWeight, minReps);
    const calibrated = roundToStep(est1RM / (1 + exercise.repMin / 30), exercise.step, exercise.step);
    return {
      nextWeight: Math.max(primaryWeight + exercise.step, calibrated),
      reason: `Sobrado (${minReps} reps): calibrado al rango ${exercise.repMin}–${exercise.repMax}.`,
      isPR,
    };
  }

  if (minReps <= 3 && exercise.repMin >= 6 && !exercise.isAssisted) {
    return {
      nextWeight: roundToStep(primaryWeight * 0.85, exercise.step, exercise.step),
      reason: `Muy pesado (${minReps} reps): bajado para entrar en ${exercise.repMin}–${exercise.repMax}.`,
      isPR: false,
    };
  }

  if (loggedSets.length >= exercise.sets && loggedSets.every((s) => s.reps >= exercise.repMax)) {
    if (exercise.isAssisted) {
      const nextAssist = Math.max(0, roundToStep(primaryWeight - exercise.step, exercise.step, 0));
      return {
        nextWeight: nextAssist,
        reason: `Subiste nivel: bajar ayuda a ${nextAssist} ${exercise.unit}`,
        isPR,
      };
    }

    const factor = exercise.isCompound ? 1.025 : 1.05;
    let nextWeight = roundToStep(primaryWeight * factor, exercise.step, exercise.step);
    if (nextWeight <= primaryWeight) {
      nextWeight = Math.round((primaryWeight + exercise.step) * 100) / 100;
    }
    const jumpPct = (nextWeight - primaryWeight) / primaryWeight;
    if (jumpPct > 0.075 && minReps < epleyTargetRepsForWeight(primaryWeight, nextWeight, exercise.repMin)) {
      return {
        nextWeight: primaryWeight,
        reason: `Salto grande (+${Math.round(jumpPct * 100)} %): mantén peso y busca más reps por Epley.`,
        isPR,
      };
    }
    return {
      nextWeight,
      reason: `Tope alcanzado → próxima vez ${nextWeight} ${exercise.unit}`,
      isPR,
    };
  }

  const history = getExerciseHistory(state, exercise.id, true);
  const last = history[history.length - 1];
  const belowMinNow = loggedSets.some((s) => s.reps < exercise.repMin);
  const belowMinLast =
    last &&
    Math.abs((last.log.sets[0]?.weight ?? 0) - primaryWeight) < 0.01 &&
    last.log.sets.some((s) => s.reps < exercise.repMin);

  if (belowMinNow && belowMinLast) {
    return {
      nextWeight: exercise.isAssisted
        ? roundToStep(primaryWeight + exercise.step * 2, exercise.step, 0)
        : roundToStep(primaryWeight * 0.9, exercise.step, exercise.step),
      reason: "Dos sesiones bajo el mínimo → retroceso de 10 %.",
      isPR: false,
    };
  }

  return {
    nextWeight: primaryWeight,
    reason: "Mantener peso y buscar +1 rep/serie",
    isPR,
  };
}

export function estimateFlatBench1RM(state) {
  const directTests = state.monthlyTests
    .filter((t) => t.flatBenchTestKg && t.flatBenchTestKg > 0)
    .sort((a, b) => b.date.localeCompare(a.date));

  if (directTests.length > 0) {
    const latest = directTests[0];
    const est = Math.round(estimateOneRepMax(latest.flatBenchTestKg, latest.flatBenchTestReps || 1));
    return {
      estimatedKg: est,
      source: `Test banca plana (${latest.flatBenchTestKg} kg × ${latest.flatBenchTestReps || 1}, ${latest.date})`,
      progressPct: Math.min(100, Math.round((est / state.profile.goalFlatBenchKg) * 100)),
    };
  }

  const inclineHistory = getExerciseHistory(state, "incline_barbell_press", true);
  const latest = inclineHistory[inclineHistory.length - 1];
  if (latest && latest.log.sets.length > 0) {
    const bestSet = latest.log.sets.reduce((best, cur) =>
      estimateOneRepMax(cur.weight, cur.reps) > estimateOneRepMax(best.weight, best.reps)
        ? cur
        : best,
    );
    const brzycki =
      bestSet.reps <= 1 ? bestSet.weight : (bestSet.weight * 36) / Math.max(1, 37 - bestSet.reps);
    const conservativeFlat = Math.min(state.profile.goalFlatBenchKg - 2, Math.round(brzycki / 0.92));
    return {
      estimatedKg: conservativeFlat,
      source: `Estimado conservador desde press inclinado (${bestSet.weight} kg × ${bestSet.reps}) — registra un test real en Pruebas`,
      progressPct: Math.min(
        100,
        Math.round((conservativeFlat / state.profile.goalFlatBenchKg) * 100),
      ),
    };
  }

  return { estimatedKg: 90, source: "Base inicial estimada", progressPct: 90 };
}
