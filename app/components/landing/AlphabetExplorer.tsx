"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PHOENICIAN_LETTERS } from "../../data/phoenician-letters";
import { useLetterSound } from "./useLetterSound";

const TOTAL = PHOENICIAN_LETTERS.length;

export function AlphabetExplorer() {
  const [selected, setSelected] = useState(0);
  const letter = PHOENICIAN_LETTERS[selected];
  const sound = useLetterSound();
  // เลือกตัวอักษร = เคาะหิน + อ่านชื่อ (ถ้าเปิดเสียงอยู่)
  const select = (index: number) => {
    const i = (index + TOTAL) % TOTAL;
    setSelected(i);
    sound.play(PHOENICIAN_LETTERS[i]);
  };

  // กดตัวอักษรในฉาก 3D ของ hero → เลือกตัวนั้นที่นี่
  useEffect(() => {
    const on = (e: Event) => {
      const i = (e as CustomEvent<{ index: number }>).detail?.index;
      if (typeof i === "number") select(i);
    };
    window.addEventListener("pho:select-letter", on);
    return () => window.removeEventListener("pho:select-letter", on);
  });

  return (
    <section className="alphabet section-pad" id="alphabet">
      <div className="alphabet-heading">
        <div>
          <p className="eyebrow">A SMALL SET. A BIG CHANGE.</p>
          <h2>
            โลกกว้าง
            <br />ใน <em>22</em> ตัวอักษร
          </h2>
        </div>
        <p>
          ระบบพยัญชนะที่เรียกว่า <strong>อับจาด</strong>
          <br />
          เขียนจากขวาไปซ้าย โดยทั่วไปไม่เขียนสระ
          <br />
          ผู้อ่านเข้าใจเสียงสระจากภาษาและบริบท
        </p>
      </div>

      <div className="alphabet-lab">
        <div className="letter-detail" aria-live="polite" aria-atomic="true">
          <div className="detail-top">
            <span>PHOENICIAN LETTER</span>
            <span className="detail-top-right">
              <button
                type="button"
                className="sound-toggle"
                aria-pressed={sound.enabled}
                onClick={sound.toggle}
                title={sound.enabled ? "ปิดเสียง" : "เปิดเสียง"}
              >
                {sound.enabled ? "เสียง: เปิด" : "เสียง: ปิด"}
              </button>
              <span>
                {selected + 1} / {TOTAL}
              </span>
            </span>
          </div>
          <span id="active-glyph" className="glyph">
            {letter.glyph}
          </span>
          <div className="letter-description">
            <h3>
              {letter.name} <span>{letter.thai}</span>
            </h3>
            <p>
              เสียง {letter.sound}{" "}
              <button
                type="button"
                className="sound-replay"
                aria-label={`ฟังเสียง ${letter.thai}`}
                onClick={() => sound.play(letter, true)}
              >
                ฟังอีกครั้ง
              </button>
            </p>
            <p>{letter.meaning}</p>
          </div>
          <div className="detail-controls">
            <button
              type="button"
              aria-label="ตัวอักษรก่อนหน้า"
              onClick={() => select(selected - 1)}
            >
              ก่อนหน้า
            </button>
            <span>เลือกตัวอักษรเพื่อสำรวจ</span>
            <button
              type="button"
              aria-label="ตัวอักษรถัดไป"
              onClick={() => select(selected + 1)}
            >
              ถัดไป
            </button>
          </div>
        </div>

        <div className="letter-board">
          <div className="board-heading">
            <span>THE ALPHABET</span>
            <span>เริ่มอ่านจากด้านขวา</span>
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
                aria-label={`${item.name} ${item.thai}`}
                aria-pressed={i === selected}
                onClick={() => select(i)}
              >
                <span className="glyph" aria-hidden="true">
                  {item.glyph}
                </span>
                <small>{item.name}</small>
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

      <details className="reference-chart">
        <summary>
          ดูตารางตัวอักษรจากภาพอ้างอิงที่ให้มา <span>+</span>
        </summary>
        <Image
          src="/phoenician/assets/alphabet.png"
          alt="ตารางอักษรฟินิเชียนพร้อมชื่อและความหมายจากภาพที่ผู้ใช้ให้มา"
          width={1392}
          height={1148}
          sizes="800px"
        />
        <p>ภาพอ้างอิงประกอบ บางความหมายของชื่ออักษรยังมีข้อถกเถียง</p>
      </details>
    </section>
  );
}
