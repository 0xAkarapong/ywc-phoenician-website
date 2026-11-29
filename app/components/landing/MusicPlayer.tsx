"use client";

import { useState } from "react";

/**
 * เพลงประกอบ: Adoon — "Iqna (Purple)" (Official Lyric Video)
 * ใช้ตัวเล่นที่ฝังของ YouTube เท่านั้น (ศิลปินเปิดให้ฝังได้) — ไม่ดาวน์โหลด/โฮสต์ไฟล์เพลงเอง เพลงมีลิขสิทธิ์
 * สร้าง iframe ตอนผู้ใช้กดเท่านั้น (เบราว์เซอร์บล็อกเสียงอัตโนมัติ และไม่โหลด YouTube จนกว่าจะอยากฟัง)
 */
const VIDEO_ID = "1OtpseX8rVQ";
const WATCH_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}`;

export function MusicPlayer() {
  const [open, setOpen] = useState(false);
  // ย่อ = กล่องเล็กสุดที่ YouTube อนุญาต (200×200) · iframe ตัวเดิม เพลงไม่สะดุด
  const [mini, setMini] = useState(false);

  return (
    <div className={`music-player${open ? " is-open" : ""}${mini ? " is-mini" : ""}`}>
      {open && (
        <div className="music-panel" role="dialog" aria-label="เพลงประกอบ">
          <div className="music-head">
            <span className="music-title">
              {mini ? "เพลงประกอบ" : "เพลงประกอบ · "}
              {!mini && (
                <a href={WATCH_URL} target="_blank" rel="noopener noreferrer">
                  Adoon — Iqna (Purple)
                </a>
              )}
            </span>
            <span className="music-actions">
              <button
                type="button"
                className="music-close"
                onClick={() => setMini((m) => !m)}
                aria-label={mini ? "ขยายตัวเล่นเพลง" : "ย่อตัวเล่นเพลง"}
              >
                {mini ? "ขยาย" : "ย่อ"}
              </button>
              <button
                type="button"
                className="music-close"
                onClick={() => {
                  setOpen(false);
                  setMini(false);
                }}
                aria-label="ปิดเพลง"
              >
                ปิด
              </button>
            </span>
          </div>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
            title="Adoon — Iqna (Purple) — Official Lyric Video"
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      )}
      {!open && (
        <button type="button" className="music-fab" onClick={() => setOpen(true)} aria-label="เปิดเพลงประกอบ Adoon — Iqna (Purple)">
          <span className="music-note" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path fill="currentColor" d="M9 3v10.55A4 4 0 1 0 11 17V7h6V3H9Z" />
            </svg>
          </span>
          เพลงประกอบ
        </button>
      )}
    </div>
  );
}
