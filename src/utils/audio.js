let audioCtx = null;
let masterCompressor = null;

function getAudioEngine() {
  try {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtor();
      masterCompressor = audioCtx.createDynamicsCompressor();
      masterCompressor.threshold.setValueAtTime(-10, audioCtx.currentTime);
      masterCompressor.knee.setValueAtTime(12, audioCtx.currentTime);
      masterCompressor.ratio.setValueAtTime(8, audioCtx.currentTime);
      masterCompressor.attack.setValueAtTime(0.003, audioCtx.currentTime);
      masterCompressor.release.setValueAtTime(0.15, audioCtx.currentTime);
      masterCompressor.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return { ctx: audioCtx, out: masterCompressor ?? audioCtx.destination };
  } catch {
    return null;
  }
}

export function unlockAudio() {
  getAudioEngine();
}

function playTone(freq, durationSec, volume = 0.65, delaySec = 0, type = "sawtooth") {
  const engine = getAudioEngine();
  if (!engine) return;
  try {
    const { ctx, out } = engine;
    const startAt = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startAt);
    gain.gain.setValueAtTime(0.001, startAt);
    gain.gain.exponentialRampToValueAtTime(Math.min(1, volume), startAt + 0.012);
    gain.gain.setValueAtTime(Math.min(1, volume), Math.max(startAt + 0.015, startAt + durationSec - 0.03));
    gain.gain.exponentialRampToValueAtTime(0.001, startAt + durationSec);
    osc.connect(gain);
    gain.connect(out);
    osc.start(startAt);
    osc.stop(startAt + durationSec + 0.02);
  } catch {}
}

// Dual-harmonic sports beep: cuts clearly through gym noise and outdoor traffic
function playLoudSportsBeep(freq, durationSec, volume = 0.85, delaySec = 0) {
  playTone(freq, durationSec, volume, delaySec, "sawtooth");
  playTone(freq * 1.5, durationSec * 0.9, volume * 0.45, delaySec, "square");
}

function speakCue(text) {
  try {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "es-CO";
    utter.volume = 1;
    utter.rate = 1.05;
    window.speechSynthesis.speak(utter);
  } catch {}
}

export function vibrate(pattern) {
  try {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(pattern);
    }
  } catch {}
}

export function playCountdownTick(soundEnabled, isCardio = false) {
  if (!soundEnabled) return;
  if (isCardio) {
    playLoudSportsBeep(1318.5, 0.14, 0.72, 0);
  } else {
    playTone(1046.5, 0.11, 0.48, 0, "triangle");
  }
}

export function playRestFinished(soundEnabled, vibrateEnabled) {
  if (soundEnabled) {
    playLoudSportsBeep(1046.5, 0.16, 0.78, 0);
    playLoudSportsBeep(1318.5, 0.16, 0.82, 0.18);
    playLoudSportsBeep(1760, 0.32, 0.9, 0.36);
  }
  if (vibrateEnabled) vibrate([220, 90, 220, 90, 320]);
}

export function playIntervalCue(kind, soundEnabled, vibrateEnabled) {
  if (soundEnabled) {
    if (kind === "run") {
      // Loud piercing ascending 3-beep sports cue for RUN
      playLoudSportsBeep(1046.5, 0.16, 0.92, 0);
      playLoudSportsBeep(1396.9, 0.16, 0.95, 0.19);
      playLoudSportsBeep(1760, 0.34, 1.0, 0.38);
      window.setTimeout(() => speakCue("¡A trotar!"), 760);
    } else if (kind === "walk" || kind === "cooldown") {
      // Loud unmistakable descending double-chime for WALK / recovery / cooldown
      playLoudSportsBeep(1567.98, 0.18, 0.92, 0);
      playLoudSportsBeep(1046.5, 0.24, 0.92, 0.22);
      playLoudSportsBeep(1567.98, 0.18, 0.92, 0.54);
      playLoudSportsBeep(1046.5, 0.3, 0.92, 0.76);
      window.setTimeout(
        () => speakCue(kind === "cooldown" ? "Enfriamiento, caminata suave" : "¡A caminar!"),
        1100,
      );
    } else {
      // Loud 4-note finish fanfare
      playLoudSportsBeep(1046.5, 0.16, 0.95, 0);
      playLoudSportsBeep(1318.5, 0.16, 0.95, 0.18);
      playLoudSportsBeep(1567.98, 0.18, 0.95, 0.36);
      playLoudSportsBeep(2093, 0.42, 1.0, 0.56);
      window.setTimeout(() => speakCue("Cardio terminado"), 1020);
    }
  }
  if (vibrateEnabled) {
    vibrate(
      kind === "run"
        ? [280, 80, 280, 80, 380]
        : kind === "walk"
          ? [400, 100, 400]
          : [250, 80, 250, 80, 500],
    );
  }
}

export function vibrateTap(vibrateEnabled) {
  if (vibrateEnabled) vibrate([35]);
}

export class WakeLockManager {
  sentinel = null;
  wanted = false;
  listenerAttached = false;

  async setActive(active) {
    this.wanted = active;
    if (!this.listenerAttached && typeof document !== "undefined") {
      this.listenerAttached = true;
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible" && this.wanted) {
          this.acquire();
        }
      });
    }
    if (active) await this.acquire();
    else await this.release();
  }

  async acquire() {
    try {
      const wakeLock = navigator.wakeLock;
      if (!wakeLock || (this.sentinel && !this.sentinel.released)) return;
      this.sentinel = await wakeLock.request("screen");
    } catch {}
  }

  async release() {
    try {
      if (this.sentinel && !this.sentinel.released) {
        await this.sentinel.release();
      }
      this.sentinel = null;
    } catch {}
  }
}
