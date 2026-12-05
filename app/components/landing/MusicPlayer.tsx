"use client";

import { useEffect, useRef, useState } from "react";

/**
 * เพลงพื้นหลัง: เล่นไฟล์เสียงของเว็บเอง (public/audio/bgm.mp3) วนซ้ำ ไม่ใช้ YouTube
 * - ใส่เฉพาะไฟล์ที่บ้านมีสิทธิ์ใช้ (แต่งเอง / ซื้อ license / royalty-free) ห้ามดึงเสียงจาก YouTube มาใส่
 * - เบราว์เซอร์ไม่ยอมให้เว็บเปิดเสียงเองก่อนผู้ใช้แตะหน้าเว็บ จึงลองเล่นทันที ถ้าถูกบล็อกจะเริ่มเล่นตอนแตะ/คลิก/กดปุ่ม/เลื่อนครั้งแรก
 * - ผู้ใช้กดปิดแล้วจำไว้ (localStorage) ครั้งหน้าจะไม่เล่นเอง
 * - ไม่มีไฟล์ = ไม่แสดงปุ่ม
 */
const SRC = "/audio/bgm.mp3";
const OFF_KEY = "pho-bgm-off";

export function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    el.volume = 0.35;
    let off = false;
    try {
      off = localStorage.getItem(OFF_KEY) === "1";
    } catch {}
    if (off || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const events = ["pointerdown", "keydown", "touchstart", "scroll"] as const;
    const start = () => {
      el.play().then(remove, () => {});
    };
    const remove = () => events.forEach((e) => window.removeEventListener(e, start));
    el.play().catch(() => events.forEach((e) => window.addEventListener(e, start, { passive: true })));
    return remove;
  }, []);

  function toggle() {
    const el = audio.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      try {
        localStorage.removeItem(OFF_KEY);
      } catch {}
    } else {
      el.pause();
      try {
        localStorage.setItem(OFF_KEY, "1");
      } catch {}
    }
  }

  return (
    <div className="music-player" hidden={missing}>
      <audio
        ref={audio}
        src={SRC}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setMissing(true)}
      />
      <button
        type="button"
        className={`music-fab${playing ? " is-playing" : ""}`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "ปิดเพลงพื้นหลัง" : "เปิดเพลงพื้นหลัง"}
      >
        <span className="music-note" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path fill="currentColor" d="M9 3v10.55A4 4 0 1 0 11 17V7h6V3H9Z" />
          </svg>
        </span>
        {playing ? "ปิดเพลง" : "เปิดเพลง"}
      </button>
    </div>
  );
}
