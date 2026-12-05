"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { PHOENICIAN_LETTERS, type PhoenicianLetter } from "../../data/phoenician-letters";
import { duckBackgroundMusic } from "../../lib/phoenician-synth";

const STORAGE_KEY = "pho-letter-sound";
const CHANGE_EVENT = "pho-letter-sound-change";

/** ค่าเปิด/ปิดเสียง — เก็บใน localStorage · ใช้ไม่ได้ (private mode) = จำในหน่วยความจำแทน */
let memoryPref = true;
function readPref() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === null ? memoryPref : v !== "off";
  } catch {
    return memoryPref;
  }
}
function writePref(on: boolean) {
  memoryPref = on;
  try {
    localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  } catch {
    // เก็บไม่ได้ก็ใช้ค่าในหน่วยความจำ
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(CHANGE_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CHANGE_EVENT, cb);
  };
}

/** "/b/ · เสียง บ" → "เสียง บ" (ส่วนคำอธิบายภาษาไทย) */
function soundHint(sound: string) {
  const parts = sound.split("·");
  return (parts[1] ?? parts[0]).trim();
}

/**
 * เสียงตอนเลือกตัวอักษร — ไม่ใช้ไฟล์เสียง:
 * 1) เสียงสิ่วเคาะหิน (Web Audio) ดังทันที
 * 2) อ่านชื่อภาษาไทย + คำอธิบายเสียง: ไฟล์เสียง Paxa Labs (public/audio/letters/01-22.mp3, paxa-tts-flash-v2 เสียง khanomkrok)
 *    เล่นไม่ได้ = ใช้ speechSynthesis th-TH แทน · ไม่มีเสียงไทยในเครื่อง = อ่านชื่ออังกฤษ
 * ปิด/เปิดได้ (จำในเครื่อง) · เริ่มเล่นได้หลังผู้ใช้กดเท่านั้น (นโยบาย autoplay ของเบราว์เซอร์)
 */
export function useLetterSound() {
  // server render = เปิด · ฝั่ง client อ่านค่าที่จำไว้ (ไม่ setState ใน effect)
  const enabled = useSyncExternalStore(subscribe, readPref, () => true);
  const ctxRef = useRef<AudioContext | null>(null);
  // ประกาศก่อน toggle (toggle หยุดเสียงที่กำลังอ่านอยู่)
  const voiceRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // บางเบราว์เซอร์โหลดรายชื่อเสียงพูดแบบ async
    window.speechSynthesis?.getVoices();
  }, []);

  const toggle = useCallback(() => {
    const next = !readPref();
    if (!next) {
      window.speechSynthesis?.cancel();
      voiceRef.current?.pause();
      duckBackgroundMusic(false);
    }
    writePref(next);
  }, []);

  const tap = useCallback(() => {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = (ctxRef.current ??= new AC());
    if (ctx.state === "suspended") void ctx.resume();
    const t = ctx.currentTime;
    // เสียงกระทบสั้น ๆ: noise burst ผ่าน bandpass + โทนต่ำจาง ๆ (หิน)
    const len = Math.floor(ctx.sampleRate * 0.09);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 2400;
    band.Q.value = 1.2;
    const nGain = ctx.createGain();
    nGain.gain.value = 0.35;
    noise.connect(band).connect(nGain).connect(ctx.destination);
    noise.start(t);
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(190, t);
    osc.frequency.exponentialRampToValueAtTime(90, t + 0.12);
    const oGain = ctx.createGain();
    oGain.gain.setValueAtTime(0.22, t);
    oGain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(oGain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.18);
  }, []);

  const speakSynth = useCallback((letter: PhoenicianLetter) => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const voices = synth.getVoices();
    const th = voices.find((v) => v.lang.toLowerCase().startsWith("th"));
    const u = th
      ? new SpeechSynthesisUtterance(`${letter.thai}. ${soundHint(letter.sound)}`)
      : new SpeechSynthesisUtterance(letter.name);
    u.lang = th ? th.lang : "en-US";
    if (th) u.voice = th;
    u.rate = 0.9;
    duckBackgroundMusic(true);
    u.onend = () => duckBackgroundMusic(false);
    u.onerror = () => duckBackgroundMusic(false);
    synth.speak(u);
  }, []);

  const speak = useCallback(
    (letter: PhoenicianLetter) => {
      const i = PHOENICIAN_LETTERS.findIndex((l) => l.name === letter.name);
      if (i < 0) return speakSynth(letter);
      voiceRef.current?.pause();
      const a = new Audio(`/audio/letters/${String(i + 1).padStart(2, "0")}.mp3`);
      voiceRef.current = a;
      duckBackgroundMusic(true);
      const unduck = () => {
        if (voiceRef.current === a) duckBackgroundMusic(false);
      };
      a.addEventListener("ended", unduck, { once: true });
      a.addEventListener("error", unduck, { once: true });
      a.play().catch(() => speakSynth(letter));
    },
    [speakSynth],
  );

  /** เรียกตอนผู้ใช้เลือกตัวอักษร */
  const play = useCallback(
    (letter: PhoenicianLetter, force = false) => {
      if (!enabled && !force) return;
      tap();
      speak(letter);
    },
    [enabled, tap, speak],
  );

  return { enabled, toggle, play };
}
