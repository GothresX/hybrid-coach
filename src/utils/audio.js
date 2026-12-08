let audioCtx = null;

function getAudioContext() {
  try {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!audioCtx) audioCtx = new AudioCtor();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  } catch {
    return null;
  }
}

export function unlockAudio() {
  getAudioContext();
}

function playTone(freq, durationSec, volume = 0.28, delaySec = 0, type = "triangle") {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const startAt = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startAt);
    gain.gain.setValueAtTime(0.001, startAt);
    gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startAt + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startAt);
    osc.stop(startAt + durationSec + 0.02);
  } catch {}
}

export function vibrate(pattern) {
  try {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(pattern);
    }
  } catch {}
}

export function playCountdownTick(soundEnabled) {
  if (soundEnabled) playTone(660, 0.09, 0.2, 0, "sine");
}

export function playRestFinished(soundEnabled, vibrateEnabled) {
  if (soundEnabled) {
    playTone(880, 0.16, 0.38, 0, "triangle");
    playTone(1174.66, 0.16, 0.4, 0.18, "triangle");
    playTone(1318.5, 0.28, 0.44, 0.36, "triangle");
  }
  if (vibrateEnabled) vibrate([180, 90, 180, 90, 260]);
}

export function playIntervalCue(kind, soundEnabled, vibrateEnabled) {
  if (soundEnabled) {
    if (kind === "run") {
      playTone(659.25, 0.14, 0.36, 0, "sawtooth");
      playTone(987.77, 0.24, 0.42, 0.16, "triangle");
    } else if (kind === "walk") {
      playTone(783.99, 0.16, 0.32, 0, "sine");
      playTone(523.25, 0.24, 0.3, 0.18, "sine");
    } else {
      playTone(523.25, 0.14, 0.34, 0, "triangle");
      playTone(659.25, 0.14, 0.36, 0.16, "triangle");
      playTone(783.99, 0.16, 0.38, 0.32, "triangle");
      playTone(1046.5, 0.34, 0.42, 0.5, "triangle");
    }
  }
  if (vibrateEnabled) {
    vibrate(
      kind === "run" ? [200, 80, 200] : kind === "walk" ? [350] : [160, 80, 160, 80, 320],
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
