"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { LuArrowRight } from "react-icons/lu";
import { PHOENICIAN_LETTERS } from "../../../data/phoenician-letters";
import { triggerHeroLetter } from "./letterVoice";

// three.js โหลดเฉพาะฝั่ง client และหลังหน้าแสดงแล้ว (ไม่ถ่วง first paint)
const SeaScene = dynamic(() => import("./SeaScene"), { ssr: false });

const MARQUEE_TEXT = "𐤀   SEA CONNECTS US   𐤌   LETTERS LIVE ON   𐤁   THE PHOENICIAN STORY   ";

/** Hero ใหม่: ฉาก 3D ทะเลยามเย็น + เรือ + ตัวอักษร 22 ตัวลอยวน (กดเพื่อไปดูตัวอักษรนั้น) */
export function Hero3D() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(true);
  const [picked, setPicked] = useState<{ i: number; key: number } | null>(null);
  const [lastIndex, setLastIndex] = useState(0);
  const [speaking, setSpeaking] = useState(false);

  // ตัวอักษรที่เพิ่งกดในฉาก 3D หรือปุ่มสุ่ม: ขึ้นชื่อ + ความหมายสั้น ๆ แล้วจางหายเอง
  useEffect(() => {
    let cardTimer: ReturnType<typeof setTimeout>;
    let speakTimer: ReturnType<typeof setTimeout>;
    const on = (e: Event) => {
      const i = (e as CustomEvent<{ index: number }>).detail?.index;
      if (typeof i !== "number") return;
      setLastIndex(i);
      setPicked({ i, key: Date.now() });
      setSpeaking(true);
      clearTimeout(cardTimer);
      clearTimeout(speakTimer);
      cardTimer = setTimeout(() => setPicked(null), 4000);
      speakTimer = setTimeout(() => setSpeaking(false), 1800);
    };
    window.addEventListener("pho:hero-letter", on);
    return () => {
      window.removeEventListener("pho:hero-letter", on);
      clearTimeout(cardTimer);
      clearTimeout(speakTimer);
    };
  }, []);

  const letter = picked ? PHOENICIAN_LETTERS[picked.i] : null;
  const samplerLetter = PHOENICIAN_LETTERS[lastIndex] ?? PHOENICIAN_LETTERS[0];

  const handleSampleLetter = () => {
    const total = PHOENICIAN_LETTERS.length;
    const offset = 1 + Math.floor(Math.random() * (total - 1));
    const nextIndex = (lastIndex + offset) % total;
    triggerHeroLetter(nextIndex, "sampler");
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section className="hero3d" id="home" ref={ref}>
        <div className="hero3d-stage">
          <SeaScene active={active} />
        </div>
        <div className="hero3d-content">
          <h1 className="hero3d-title">
            อักษร <em>22</em> ตัว
            <br />
            <span>ที่แล่นข้ามกาลเวลา</span>
          </h1>

          <p className="hero3d-thai">
            จากท่าเรือไทร์สู่ชายฝั่งเมดิเตอร์เรเนียน ชาว<strong>ฟินิเชียน</strong>
            ไม่ได้บรรทุกแค่สีย้อมม่วงและไม้ซีดาร์ แต่พกพยัญชนะ 22 ตัวออกทะเล
            จนแตกสายเป็นกรีก ละติน และอักษรไทยที่เราใช้วันนี้
          </p>

          <div className="hero3d-actions">
            <a className="hero3d-cta" href="#civilization">
              <span>เริ่มออกเดินทาง</span>
              <span className="hero3d-cta-orb" aria-hidden="true">
                <LuArrowRight size={17} strokeWidth={2.2} />
              </span>
            </a>

            <button
              type="button"
              className={`hero3d-sampler${speaking ? " is-speaking" : ""}`}
              onClick={handleSampleLetter}
            >
              <span className="hero3d-sampler-glyph glyph" aria-hidden="true">
                {samplerLetter.glyph}
              </span>
              <span className="hero3d-sampler-text">
                {picked
                  ? `${samplerLetter.thai} (${samplerLetter.name}) · ฟังตัวอื่น`
                  : "สุ่มฟังเสียงอักษร 22 ตัว"}
              </span>
              <span className="hero3d-sampler-wave" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>

          <p className="hero3d-hint">
            หรือแตะตัวอักษรที่ลอยรอบเรือในฉาก 3 มิติเพื่อฟังเสียงชื่อจริง
          </p>
        </div>

        <div className="hero3d-picked" aria-live="polite">
          {letter && (
            <div key={picked!.key} className="hero3d-card">
              <span className="hero3d-card-orb glyph" aria-hidden="true">
                {letter.glyph}
              </span>
              <div>
                <b>{letter.thai}</b> <small>{letter.name}</small>
                <p>{letter.sound}</p>
              </div>
            </div>
          )}
        </div>
        <div className="hero3d-scroll" aria-hidden="true">
          <span className="scroll-mouse" /> เลื่อนลง
        </div>
      </section>
      <div className="marquee" aria-hidden="true">
        <div>
          {MARQUEE_TEXT}
          {MARQUEE_TEXT}
        </div>
      </div>
    </>
  );
}
