"use client";

import { useState } from "react";
import { letters } from "./data";

/** การ์ดตัวอักษร 22 ตัว — hover (เดสก์ท็อป) หรือแตะ (มือถือ) เพื่อพลิกดูความหมายและตัวละตินที่สืบทอดมา */
export default function LetterGrid() {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="letter-grid">
      {letters.map((l, i) => (
        <button
          key={l.name}
          type="button"
          className="card"
          data-reveal="card"
          style={{ "--d": `${(i % 6) * 60 + Math.floor(i / 6) * 40}ms` } as React.CSSProperties}
          aria-pressed={flipped.has(i)}
          aria-label={`${l.name} เสียง ${l.sound} หมายถึง ${l.meaning} กลายเป็น ${l.latin === "—" ? "ไม่มีตัวละตินที่สืบทอดตรง" : `ตัวละติน ${l.latin}`}`}
          onClick={() => toggle(i)}
        >
          <span className="card-inner">
            <span className="face front" aria-hidden="true">
              <span className="glyph phn">{l.char}</span>
              <span className="lname">{l.name}</span>
              <span className="sound">/{l.sound}/</span>
            </span>
            <span className="face back" aria-hidden="true">
              <span className="meaning">{l.meaning}</span>
              <span className="arrow">ละติน</span>
              <span className="latin">{l.latin}</span>
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
