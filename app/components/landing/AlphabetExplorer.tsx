"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  LuArrowLeft,
  LuChevronDown,
  LuChevronLeft,
  LuChevronRight,
  LuVolume2,
} from "react-icons/lu";
import { PHOENICIAN_LETTERS } from "../../data/phoenician-letters";
import { TitleSection } from "./TitleSection";
import { useLetterSound } from "./useLetterSound";

const TOTAL = PHOENICIAN_LETTERS.length;

export function AlphabetExplorer() {
  const [selected, setSelected] = useState(0);
  const [chartOpen, setChartOpen] = useState(false);
  const [replaying, setReplaying] = useState(false);
  const replayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const letter = PHOENICIAN_LETTERS[selected];
  const sound = useLetterSound();

  const triggerReplayPulse = useCallback(() => {
    setReplaying(true);
    if (replayTimerRef.current) clearTimeout(replayTimerRef.current);
    replayTimerRef.current = setTimeout(() => setReplaying(false), 1400);
  }, []);

  useEffect(() => {
    return () => {
      if (replayTimerRef.current) clearTimeout(replayTimerRef.current);
    };
  }, []);

  // เลือกตัวอักษร = เคาะหิน + อ่านชื่อ (ถ้าเปิดเสียงอยู่)
  const select = useCallback(
    (index: number) => {
      const i = (index + TOTAL) % TOTAL;
      setSelected(i);
      if (sound.enabled) triggerReplayPulse();
      sound.play(PHOENICIAN_LETTERS[i]);
    },
    [sound, triggerReplayPulse],
  );

  // กดตัวอักษรในฉาก 3D ของ hero → เลือกตัวนั้นที่นี่
  useEffect(() => {
    const on = (e: Event) => {
      const i = (e as CustomEvent<{ index: number }>).detail?.index;
      if (typeof i === "number") select(i);
    };
    window.addEventListener("pho:select-letter", on);
    return () => window.removeEventListener("pho:select-letter", on);
  }, [select]);

  const handleReplay = () => {
    triggerReplayPulse();
    sound.play(letter, true);
  };

  return (
    <section className="alphabet section-pad" id="alphabet">
      <TitleSection
        title={
          <>
            โลกกว้างใน <span className="alphabet-count">22</span> ตัวอักษร
          </>
        }
        description={
          <p className="alphabet-lead">
            ระบบพยัญชนะที่เรียกว่า <strong>อับจาด</strong> เขียนจากขวาไปซ้าย
            <br className="desktop-br" />
            โดยทั่วไปไม่เขียนสระ ผู้อ่านเข้าใจเสียงสระจากภาษาและบริบท
          </p>
        }
      >
        <div className="alphabet-intro-chips" aria-label="ลักษณะของอักษรอับจาด">
          <span className="alphabet-chip">
            <LuArrowLeft size={14} strokeWidth={2} aria-hidden="true" /> เขียนขวาไปซ้าย
          </span>
          <span className="alphabet-chip">ไม่มีรูปสระกำกับ</span>
        </div>
      </TitleSection>

      <div className="alphabet-notebook">
        <div className="notebook-bookmark" aria-hidden="true">
          <span>22 อักษร</span>
        </div>

        <div className="alphabet-lab">
          {/* หน้าซ้าย: แผ่นบันทึกอักษร (Specimen & Field Note) */}
          <div className="letter-detail">
            <div className="detail-top">
              <span className="folio-tag">
                บันทึกที่ {String(selected + 1).padStart(2, "0")} / {TOTAL}
              </span>

              <button
                type="button"
                role="switch"
                aria-checked={sound.enabled}
                className="sound-switch"
                onClick={sound.toggle}
              >
                <span className="sound-switch-label">เสียงอ่าน</span>
                <span className="sound-switch-track" aria-hidden="true">
                  <span className="sound-switch-thumb">
                    {sound.enabled ? (
                      <span className="sound-switch-bars">
                        <i />
                        <i />
                        <i />
                      </span>
                    ) : (
                      <span className="sound-switch-off-dot" />
                    )}
                  </span>
                </span>
                <span className="sound-switch-state">
                  {sound.enabled ? "เปิด" : "ปิด"}
                </span>
              </button>
            </div>

            <div className="glyph-stage">
              <div className="glyph-seal" aria-hidden="true" />
              <span
                key={letter.name}
                id="active-glyph"
                className="glyph"
                aria-label={`อักษร ${letter.thai}`}
              >
                {letter.glyph}
              </span>
            </div>

            {/* กระดาษโน้ตเส้นตารางสำหรับคำอธิบายตัวอักษร */}
            <div className="letter-notebook-card">
              <div className="notebook-clip" aria-hidden="true" />

              <div className="notebook-card-head">
                <div className="notebook-card-title" aria-live="polite">
                  <h3>{letter.thai}</h3>
                </div>

                <button
                  type="button"
                  className={`sound-replay-cta${replaying ? " is-playing" : ""}`}
                  aria-label={`ฟังเสียง ${letter.thai}`}
                  onClick={handleReplay}
                >
                  <span className="replay-orb" aria-hidden="true">
                    {replaying ? (
                      <span className="replay-wave">
                        <i />
                        <i />
                        <i />
                      </span>
                    ) : (
                      <LuVolume2 size={15} strokeWidth={2} aria-hidden="true" />
                    )}
                  </span>
                  <span>ฟังเสียง</span>
                </button>
              </div>

              <p className="letter-sound-row">
                <span className="letter-sound-text">เสียง {letter.sound}</span>
              </p>

              <div className="letter-meaning-note" aria-live="polite">
                <span className="note-kicker">บันทึกที่มาและความเชื่อมโยง</span>
                <p>{letter.meaning}</p>
              </div>
            </div>

            <div className="detail-controls">
              <button
                type="button"
                className="notebook-cta-btn"
                aria-label="ตัวอักษรก่อนหน้า"
                onClick={() => select(selected - 1)}
              >
                <LuChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
                <span>ก่อนหน้า</span>
              </button>

              <span className="controls-progress">
                ตัวที่ {selected + 1} จาก {TOTAL}
              </span>

              <button
                type="button"
                className="notebook-cta-btn"
                aria-label="ตัวอักษรถัดไป"
                onClick={() => select(selected + 1)}
              >
                <span>ถัดไป</span>
                <LuChevronRight size={16} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* สันสมุดตรงกลาง (แสดงบนเดสก์ท็อป) */}
          <div className="notebook-spine" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>

          {/* หน้าขวา: หน้ากระดาษตารางสารบัญ 22 พยัญชนะ */}
          <div className="letter-board">
            <div className="board-heading">
              <span className="board-title">สารบัญตัวอักษร</span>
              <span className="board-rtl-pill">
                เริ่มอ่านจากขวา <LuArrowLeft size={13} strokeWidth={2} aria-hidden="true" />
              </span>
            </div>

            <div
              className="letter-grid"
              role="group"
              aria-label="พยัญชนะฟินิเชียน 22 ตัว"
            >
              {PHOENICIAN_LETTERS.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  className="letter-button"
                  aria-label={item.thai}
                  aria-pressed={i === selected}
                  onClick={() => select(i)}
                >
                  <span className="letter-index" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="glyph" aria-hidden="true">
                    {item.glyph}
                  </span>
                  <small>{item.thai}</small>
                </button>
              ))}
            </div>

            <p className="board-note">
              รูปอักษรอาจแตกต่างกันตามยุคและจารึก
              <br />
              การออกเสียงแสดงด้วยสัทอักษรและคำอธิบายโดยประมาณ
            </p>
          </div>
        </div>
      </div>

      {/* ปุ่มตรงกลางพร้อมลูกศรชี้ลง สำหรับเปิด/ปิดตารางอ้างอิง */}
      <div className="reference-chart-wrap">
        <button
          type="button"
          className="chart-toggle-btn"
          aria-expanded={chartOpen}
          aria-controls="reference-chart-panel"
          onClick={() => setChartOpen((prev) => !prev)}
        >
          <span className="chart-toggle-glyph glyph" aria-hidden="true">
            𐤀
          </span>
          <span>
            {chartOpen
              ? "ซ่อนตารางตัวอักษรจากภาพอ้างอิง"
              : "ดูตารางตัวอักษรจากภาพอ้างอิง"}
          </span>
          <span className="chart-toggle-arrow" aria-hidden="true">
            <LuChevronDown size={16} strokeWidth={2.2} />
          </span>
        </button>

        <div
          id="reference-chart-panel"
          className={`reference-chart-panel${chartOpen ? " is-open" : ""}`}
          inert={!chartOpen}
        >
          <div className="reference-chart-inner">
            <figure className="reference-chart-card">
              <Image
                src="/phoenician/assets/alphabet.png"
                alt="ตารางอักษรฟินิเชียนพร้อมชื่อและความหมายจากภาพที่ผู้ใช้ให้มา"
                width={1392}
                height={1148}
                sizes="(max-width: 700px) 92vw, 800px"
              />
              <figcaption>
                ภาพอ้างอิงประกอบ บางความหมายของชื่ออักษรยังมีข้อถกเถียง
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
