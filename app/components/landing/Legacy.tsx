"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { LuArrowRight, LuCompass, LuVolume2 } from "react-icons/lu";
import { duckBackgroundMusic } from "../../lib/phoenician-synth";
import { TitleSection } from "./TitleSection";

const STEPS = [
  {
    glyph: "𐤀",
    phoenician: true,
    label: "PHOENICIAN",
    note: "Aleph · พยัญชนะ",
    detail: "จุดเริ่มต้นจากรูปหัววัวแบบง่ายในระบบอับจาด กดเพื่อฟังเสียงอ่าน 𐤀 (Aleph)",
    audioSrc: "/audio/letters/01.mp3",
  },
  {
    glyph: "Α",
    phoenician: false,
    label: "GREEK",
    note: "Alpha · เสียงสระ",
    detail: "ชาวกรีกปรับรูปทรงให้เขียนคล่องขึ้นและนำมาใช้แทนเสียงสระอา (Alpha)",
  },
  {
    glyph: "A",
    phoenician: false,
    label: "LATIN",
    note: "ผ่านอักษรอีทรัสคัน",
    detail: "ส่งต่อผ่านชาวอีทรัสคันสู่โรมัน จนตั้งตรงเป็นตัว A ที่เราใช้อยู่ทุกวันนี้",
  },
];

export function Legacy() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlayingAleph, setIsPlayingAleph] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
        duckBackgroundMusic(false);
      }
    };
  }, []);

  const playAleph = (src: string) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    const audio = new Audio(src);
    audioRef.current = audio;
    setIsPlayingAleph(true);
    duckBackgroundMusic(true);

    const finish = () => {
      if (audioRef.current === audio) {
        audioRef.current = null;
        setIsPlayingAleph(false);
        duckBackgroundMusic(false);
      }
    };

    audio.addEventListener("ended", finish, { once: true });
    audio.addEventListener("error", finish, { once: true });
    audio.play().catch(finish);
  };

  const handleSelectStep = (index: number) => {
    setActiveIndex(index);
    const step = STEPS[index];
    if (step?.audioSrc) {
      playAleph(step.audioSrc);
    }
  };

  const activeStep = STEPS[activeIndex] ?? STEPS[0];

  return (
    <section className="legacy section-pad" id="legacy">
      <TitleSection
        variant="terracotta"
        title={
          <>
            คุณอาจไม่เคยเขียน <span className="glyph">𐤀</span>
            <br />
            แต่คุณคุ้นเคยกับ <em>A</em>
          </>
        }
      />

      <div className="evolution" role="group" aria-label="วิวัฒนาการของตัวอักษร A">
        {STEPS.map((step, i) => {
          const isActive = i === activeIndex;
          return (
            <Fragment key={step.label}>
              {i > 0 ? (
                <span className="evo-line" aria-hidden="true">
                  <LuArrowRight size={15} strokeWidth={2.2} />
                </span>
              ) : null}
              <button
                type="button"
                className={`evolution-card${isActive ? " is-active" : ""}${
                  step.audioSrc && isPlayingAleph ? " is-playing" : ""
                }`}
                aria-pressed={isActive}
                aria-label={
                  step.audioSrc
                    ? `${step.label} ${step.note} กดเพื่อฟังเสียง Aleph`
                    : `${step.label} ${step.note}`
                }
                onClick={() => handleSelectStep(i)}
              >
                {step.audioSrc ? (
                  <span className="evolution-sound-badge" aria-hidden="true">
                    <LuVolume2 size={12} strokeWidth={2.2} />
                  </span>
                ) : null}
                <span
                  className={
                    step.phoenician ? "evolution-glyph glyph" : "evolution-glyph"
                  }
                >
                  {step.glyph}
                </span>
                <p>{step.label}</p>
                <small>{step.note}</small>
              </button>
            </Fragment>
          );
        })}
      </div>

      <p className="evolution-note" aria-live="polite">
        <span className="evolution-note-stage">{activeStep.label}</span>
        <span>{activeStep.detail}</span>
      </p>

      <p className="legacy-copy">
        ชาวกรีกปรับอักษรฟินิเชียนให้เข้ากับภาษาของตน
        และนำบางตัวมาใช้แทนเสียงสระ
        ต่อมาอักษรกรีกส่งอิทธิพลผ่านอีทรัสคันไปสู่อักษรละติน
        เส้นทางเล็ก ๆ นี้จึงยังปรากฏอยู่ในตัวอักษรที่เราเห็นทุกวัน
      </p>
      <a className="button light" href="#alphabet">
        <span>กลับไปค้นพบอีกหนึ่งตัวอักษร</span>
        <span className="button-orb" aria-hidden="true">
          <LuCompass size={17} strokeWidth={2.2} />
        </span>
      </a>
    </section>
  );
}
