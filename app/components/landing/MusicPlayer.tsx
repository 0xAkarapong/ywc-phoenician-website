"use client";

import { useEffect, useRef, useState } from "react";
import {
  disposeBackgroundMusic,
  setBackgroundVolume,
  startBackgroundMusic,
  stopBackgroundMusic,
} from "../../lib/phoenician-synth";

/**
 * เพลงประกอบสังเคราะห์จากโน้ตจริงด้วย Web Audio API (D Hijaz — สไตล์พิณคินนอร์ฟินิเชียน)
 * ไม่พึ่งพา YouTube หรือไฟล์เสียงภายนอก · เริ่มเล่นได้ทันทีในจังหวะผู้ใช้แตะ/คลิก/กดปุ่มครั้งแรก
 */
const OFF_KEY = "pho-music-off";
const VOL_KEY = "pho-music-vol";
const DEFAULT_VOL = 35;
const IGNORED_KEYS = new Set(["Tab", "Escape", "Shift", "Control", "Alt", "Meta"]);

function readSavedVolume(): number {
  try {
    const raw = localStorage.getItem(VOL_KEY);
    if (raw === null) return DEFAULT_VOL;
    const n = Number(raw);
    if (Number.isFinite(n)) return Math.min(100, Math.max(0, Math.round(n)));
  } catch {}
  return DEFAULT_VOL;
}

function rememberOff(off: boolean) {
  try {
    if (off) localStorage.setItem(OFF_KEY, "1");
    else localStorage.removeItem(OFF_KEY);
  } catch {}
}

function rememberVolume(vol: number) {
  try {
    localStorage.setItem(VOL_KEY, String(vol));
  } catch {}
}

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOL);
  const removeGestureRef = useRef<(() => void) | null>(null);

  const startPlayback = (clearOptOut: boolean) => {
    removeGestureRef.current?.();
    removeGestureRef.current = null;
    const savedVol = readSavedVolume();
    setVolume(savedVol);
    setBackgroundVolume(savedVol / 100);
    if (startBackgroundMusic()) {
      setPlaying(true);
      if (clearOptOut) rememberOff(false);
    }
  };

  useEffect(() => {
    let off = false;
    try {
      off = localStorage.getItem(OFF_KEY) === "1";
    } catch {}

    if (!off && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const events = ["pointerdown", "keydown", "touchend"] as const;
      const remove = () => {
        events.forEach((ev) => window.removeEventListener(ev, onFirstGesture, true));
      };
      const onFirstGesture = (e: Event) => {
        if (e.target instanceof Element && e.target.closest(".music-player")) return;
        if (e instanceof KeyboardEvent && IGNORED_KEYS.has(e.key)) return;
        remove();
        removeGestureRef.current = null;
        const savedVol = readSavedVolume();
        setVolume(savedVol);
        setBackgroundVolume(savedVol / 100);
        if (startBackgroundMusic()) setPlaying(true);
      };
      removeGestureRef.current = remove;
      events.forEach((ev) => window.addEventListener(ev, onFirstGesture, true));
    }

    return () => {
      removeGestureRef.current?.();
      removeGestureRef.current = null;
      disposeBackgroundMusic();
    };
  }, []);

  const toggle = () => {
    if (playing) {
      stopBackgroundMusic();
      setPlaying(false);
      rememberOff(true);
    } else {
      startPlayback(true);
    }
  };

  const onVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(e.target.value);
    setVolume(next);
    setBackgroundVolume(next / 100);
    rememberVolume(next);
  };

  return (
    <div className={`music-player${playing ? " is-playing" : ""}`}>
      <div className="music-pill" role="region" aria-label="เพลงประกอบ">
        <button
          type="button"
          className="music-toggle"
          onClick={toggle}
          aria-pressed={playing}
          aria-label={playing ? "ปิดเพลงประกอบ" : "เปิดเพลงประกอบ"}
        >
          <span className="music-note" aria-hidden="true">
            {playing ? (
              <span className="music-bars">
                <i />
                <i />
                <i />
              </span>
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16">
                <path fill="currentColor" d="M9 3v10.55A4 4 0 1 0 11 17V7h6V3H9Z" />
              </svg>
            )}
          </span>
          <span className="music-label">{playing ? "กำลังเล่น" : "เพลงประกอบ"}</span>
        </button>
        {playing && (
          <input
            type="range"
            className="music-vol"
            min={0}
            max={100}
            value={volume}
            onChange={onVolumeChange}
            aria-label="ระดับเสียงเพลงประกอบ"
          />
        )}
      </div>
    </div>
  );
}
