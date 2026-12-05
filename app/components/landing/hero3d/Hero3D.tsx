"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// three.js โหลดเฉพาะฝั่ง client และหลังหน้าแสดงแล้ว (ไม่ถ่วง first paint)
const SeaScene = dynamic(() => import("./SeaScene"), { ssr: false });

const MARQUEE_TEXT = "𐤀   SEA CONNECTS US   𐤌   LETTERS LIVE ON   𐤁   THE PHOENICIAN STORY   ";

/** Hero ใหม่: ฉาก 3D ทะเลยามเย็น + เรือ + ตัวอักษร 22 ตัวลอยวน (กดเพื่อไปดูตัวอักษรนั้น) */
export function Hero3D() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(true);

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
          <p className="hero3d-kicker">THE MEDITERRANEAN · 1050 BCE</p>
          <h1 className="hero3d-title">
            Small letters.
            <br />
            <span>Endless horizons.</span>
          </h1>
          <p className="hero3d-thai">
            รู้จัก <strong>ฟินิเชียน</strong> อารยธรรมนักเดินเรือ ผู้พาตัวอักษร 22 ตัวข้ามทะเล
            และฝากร่องรอยไว้ในภาษาที่เราใช้จนถึงวันนี้ รวมถึงอักษรไทย
          </p>
          <div className="hero3d-actions">
            <a className="button primary" href="#civilization">
              เริ่มออกเดินทาง <span className="button-line" />
            </a>
            <span className="hero3d-hint">แตะตัวอักษรที่ลอยอยู่เพื่อดูความหมาย</span>
          </div>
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
