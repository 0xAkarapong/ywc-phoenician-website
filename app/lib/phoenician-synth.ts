/**
 * Synthesized Phoenician-inspired background music (Web Audio API, zero dependencies).
 * Scale: D Hijaz (Phrygian Dominant: D, Eb, F#, G, A, Bb, C)
 * Layers: plucked kinnor (Levantine lyre) melody + sparse bass plucks + soft D2/A2 drone + warm echo.
 */

const SEMITONES: Record<string, number> = {
  C: 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  F: 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11,
};

/** Convert a real musical note name (e.g. "F#4", "Eb3") to frequency in Hz (A4 = 440). */
export function noteToFreq(note: string): number {
  const match = /^([A-G][#b]?)(-?\d)$/.exec(note);
  if (!match) throw new Error(`Invalid note: ${note}`);
  const semi = SEMITONES[match[1]];
  if (semi === undefined) throw new Error(`Unknown pitch class: ${match[1]}`);
  const octave = Number(match[2]);
  const midi = (octave + 1) * 12 + semi;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const BPM = 76;
const STEP_SEC = 60 / BPM / 2; // 8th-note grid (~0.395s)
const LOOKAHEAD_MS = 100;
const SCHEDULE_AHEAD_SEC = 0.22;

/** 32-step (8-bar) D Hijaz kinnor melody with breathing rests. */
export const PHOENICIAN_MELODY: readonly (string | null)[] = [
  "D4", null, "F#4", "G4", "A4", null, "G4", "F#4",
  "Eb4", null, "F#4", "Eb4", "D4", null, null, "A3",
  "A4", null, "Bb4", "A4", "G4", "F#4", "Eb4", null,
  "F#4", "Eb4", "D4", null, "C4", "Eb4", "D4", null,
];

/** Sparse lower-register kinnor bass plucks aligned to the 32-step cycle. */
export const PHOENICIAN_BASS: readonly (string | null)[] = [
  "D3", null, null, null, null, null, "A2", null,
  "Eb3", null, null, null, "D3", null, null, null,
  "A2", null, null, null, "G2", null, null, null,
  "Eb3", null, null, null, "D3", null, null, null,
];

export const DRONE_NOTES = ["D2", "A2"] as const;

let ctx: AudioContext | null = null;
let mixBus: GainNode | null = null;
let delayIn: GainNode | null = null;
let masterGain: GainNode | null = null;
let duckGain: GainNode | null = null;

let playing = false;
let volume = 0.35;
let step = 0;
let nextNoteTime = 0;
let timerId: number | null = null;
let duckTimerId: number | null = null;
let visibilityBound = false;

function getAudioContextCtor(): typeof AudioContext | undefined {
  if (typeof window === "undefined") return undefined;
  return (
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  );
}

function ensureGraph(): AudioContext | null {
  if (ctx) return ctx;
  const AC = getAudioContextCtor();
  if (!AC) return null;

  ctx = new AC();
  mixBus = ctx.createGain();
  mixBus.gain.value = 1;

  masterGain = ctx.createGain();
  masterGain.gain.value = 0.0001;

  duckGain = ctx.createGain();
  duckGain.gain.value = 1;

  // Warm stone-harbor echo (low-passed feedback delay)
  delayIn = ctx.createGain();
  delayIn.gain.value = 0.28;
  const delay = ctx.createDelay(1.0);
  delay.delayTime.value = 0.38;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.26;
  const echoFilter = ctx.createBiquadFilter();
  echoFilter.type = "lowpass";
  echoFilter.frequency.value = 1600;

  delayIn.connect(delay);
  delay.connect(echoFilter);
  echoFilter.connect(feedback);
  feedback.connect(delay);
  echoFilter.connect(mixBus);

  mixBus.connect(masterGain);
  masterGain.connect(duckGain);
  duckGain.connect(ctx.destination);

  startDrone(ctx, mixBus);
  bindVisibility();
  return ctx;
}

function startDrone(ac: AudioContext, dest: AudioNode) {
  const droneBus = ac.createGain();
  droneBus.gain.value = 0.075;

  const droneFilter = ac.createBiquadFilter();
  droneFilter.type = "lowpass";
  droneFilter.frequency.value = 260;

  // Slow breathing modulation on the drone
  const lfo = ac.createOscillator();
  lfo.type = "sine";
  lfo.frequency.value = 0.08;
  const lfoGain = ac.createGain();
  lfoGain.gain.value = 0.025;
  lfo.connect(lfoGain).connect(droneBus.gain);
  lfo.start();

  const oscs = DRONE_NOTES.map((n, idx) => {
    const o = ac.createOscillator();
    o.type = "sine";
    o.frequency.value = noteToFreq(n);
    const g = ac.createGain();
    g.gain.value = idx === 0 ? 0.65 : 0.35;
    o.connect(g).connect(droneFilter);
    o.start();
    return o;
  });

  droneFilter.connect(droneBus).connect(dest);
}

function triggerPluck(
  ac: AudioContext,
  note: string,
  time: number,
  gainLevel: number,
  decaySec: number,
  brightHz: number,
) {
  if (!mixBus || !delayIn) return;
  const freq = noteToFreq(note);
  // Subtle humanization in pitch (+/- 4 cents)
  const detune = (Math.random() - 0.5) * 8;

  const body = ac.createOscillator();
  body.type = "triangle";
  body.frequency.setValueAtTime(freq, time);
  body.detune.setValueAtTime(detune, time);

  const overtone = ac.createOscillator();
  overtone.type = "sawtooth";
  overtone.frequency.setValueAtTime(freq, time);
  overtone.detune.setValueAtTime(detune + 3, time);

  const overtoneGain = ac.createGain();
  overtoneGain.gain.setValueAtTime(0.16, time);

  const filter = ac.createBiquadFilter();
  filter.type = "lowpass";
  filter.Q.value = 1.4;
  filter.frequency.setValueAtTime(brightHz, time);
  filter.frequency.exponentialRampToValueAtTime(480, time + Math.min(0.45, decaySec * 0.4));

  const env = ac.createGain();
  env.gain.setValueAtTime(0.0001, time);
  env.gain.linearRampToValueAtTime(gainLevel, time + 0.009);
  env.gain.exponentialRampToValueAtTime(0.0001, time + decaySec);

  body.connect(filter);
  overtone.connect(overtoneGain).connect(filter);
  filter.connect(env);
  env.connect(mixBus);
  env.connect(delayIn);

  body.start(time);
  overtone.start(time);
  const stopAt = time + decaySec + 0.05;
  body.stop(stopAt);
  overtone.stop(stopAt);
}

function schedule() {
  if (!ctx || !playing) return;
  while (nextNoteTime < ctx.currentTime + SCHEDULE_AHEAD_SEC) {
    const mel = PHOENICIAN_MELODY[step];
    if (mel) {
      const vel = 0.24 + (Math.random() - 0.5) * 0.04;
      triggerPluck(ctx, mel, nextNoteTime, vel, 1.45, 2500);
    }
    const bass = PHOENICIAN_BASS[step];
    if (bass) {
      triggerPluck(ctx, bass, nextNoteTime, 0.2, 2.1, 1100);
    }
    nextNoteTime += STEP_SEC;
    step = (step + 1) % PHOENICIAN_MELODY.length;
  }
}

function startScheduler() {
  if (timerId !== null || !ctx) return;
  nextNoteTime = ctx.currentTime + 0.06;
  schedule();
  timerId = window.setInterval(schedule, LOOKAHEAD_MS);
}

function stopScheduler() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

function handleVisibility() {
  if (!ctx || !playing) return;
  if (document.hidden) {
    stopScheduler();
    void ctx.suspend();
  } else {
    void ctx.resume().then(() => {
      if (playing && !document.hidden) startScheduler();
    });
  }
}

function bindVisibility() {
  if (visibilityBound || typeof document === "undefined") return;
  visibilityBound = true;
  document.addEventListener("visibilitychange", handleVisibility);
}

export function startBackgroundMusic(): boolean {
  const ac = ensureGraph();
  if (!ac || !masterGain) return false;
  playing = true;
  if (ac.state === "suspended") void ac.resume();
  const now = ac.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setTargetAtTime(Math.max(0.0001, volume), now, 0.12);
  startScheduler();
  return true;
}

export function stopBackgroundMusic() {
  playing = false;
  stopScheduler();
  if (!ctx || !masterGain) return;
  const ac = ctx;
  const now = ac.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
  window.setTimeout(() => {
    if (!playing && ac.state === "running") void ac.suspend();
  }, 280);
}

export function setBackgroundVolume(next: number) {
  volume = Math.min(1, Math.max(0, next));
  if (!ctx || !masterGain || !playing) return;
  masterGain.gain.setTargetAtTime(Math.max(0.0001, volume), ctx.currentTime, 0.04);
}

export function getBackgroundVolume(): number {
  return volume;
}

export function isBackgroundPlaying(): boolean {
  return playing;
}

/** Smoothly duck BGM while Phoenician letter pronunciation plays. */
export function duckBackgroundMusic(duck: boolean) {
  if (duckTimerId !== null) {
    window.clearTimeout(duckTimerId);
    duckTimerId = null;
  }
  if (!ctx || !duckGain) return;
  const target = duck ? 0.22 : 1;
  const tau = duck ? 0.05 : 0.25;
  duckGain.gain.setTargetAtTime(target, ctx.currentTime, tau);
  if (duck) {
    // Safety auto-restore in case an audio end event never fires
    duckTimerId = window.setTimeout(() => duckBackgroundMusic(false), 6000);
  }
}

export function disposeBackgroundMusic() {
  stopBackgroundMusic();
  if (duckTimerId !== null) {
    window.clearTimeout(duckTimerId);
    duckTimerId = null;
  }
  if (visibilityBound && typeof document !== "undefined") {
    document.removeEventListener("visibilitychange", handleVisibility);
    visibilityBound = false;
  }
  if (ctx) {
    void ctx.close();
    ctx = null;
  }
  mixBus = null;
  delayIn = null;
  masterGain = null;
  duckGain = null;
  step = 0;
}
