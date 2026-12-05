"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** Artifact collage in the hero, with a light scroll parallax. */
export function HeroArt() {
  const artRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const art = artRef.current;
    if (!art) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let queued = false;

    const update = () => {
      queued = false;
      art.style.translate = motion.matches
        ? ""
        : `0 ${Math.min(window.scrollY, window.innerHeight) * 0.12}px`;
    };
    const schedule = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    update();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div
      ref={artRef}
      className="hero-art"
      aria-label="ภาพศิลปวัตถุและเมืองท่าฟินิเชียน"
    >
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <span className="art-letter glyph" aria-hidden="true">
        𐤀
      </span>
      <div className="artifact-disc">
        <Image
          src="/phoenician/assets/sphinx.png"
          alt="แผ่นงาช้างแกะสลักรูปสฟิงซ์มีปีก ศิลปะแบบฟินิเชียน"
          width={900}
          height={777}
          sizes="440px"
          preload
        />
      </div>
      <figure className="harbor-fragment">
        <Image
          src="/phoenician/assets/harbor.png"
          alt="ภาพวาดตลาดและการค้าริมท่าเรือ"
          width={681}
          height={450}
          sizes="225px"
        />
        <figcaption>TRACES OF A SEAFARING WORLD</figcaption>
      </figure>
      <span className="art-caption">แกะรอยอารยธรรมผ่านสิ่งที่หลงเหลือ</span>
    </div>
  );
}
