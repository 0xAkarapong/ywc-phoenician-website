"use client";

import { useState } from "react";

interface FeaturedGlyph {
  glyph: string;
  latin: string;
  name: string;
  meaning: string;
  origin: string;
  detail: string;
}

const FEATURED_GLYPHS: FeaturedGlyph[] = [
  {
    glyph: "𐤀",
    latin: "A",
    name: "Aleph (อัลฟ์)",
    meaning: "หัวโค / ความแข็งแกร่ง (Bull)",
    origin: "ต้นกำเนิด Alpha, A",
    detail: "เดิมเป็นรูปหัววัวมีเขา เมื่อชาวกรีกรับไปใช้จึงหมุนรูปและเปลี่ยนเป็นสระเสียง /a/ (Alpha)",
  },
  {
    glyph: "𐤁",
    latin: "B",
    name: "Bet (เบ็ต)",
    meaning: "บ้าน / ภายใน (House)",
    origin: "ต้นกำเนิด Beta, B",
    detail: "มาจากรูปผังบ้านสี่เหลี่ยม เป็นที่มาของคำว่า Alphabet (Aleph + Beth)",
  },
  {
    glyph: "𐤂",
    latin: "G / C",
    name: "Gimel (กิเมล)",
    meaning: "อูฐ / การก้าวไปข้างหน้า (Camel)",
    origin: "ต้นกำเนิด Gamma, C, G",
    detail: "ชาวโรมันดัดแปลงตัว C จาก Gamma ของกรีก และต่อมาเพิ่มขีดเป็น G เพื่อแยกเสียง",
  },
  {
    glyph: "𐤃",
    latin: "D",
    name: "Dalet (ดาเล็ต)",
    meaning: "ประตูทางเข้า (Door)",
    origin: "ต้นกำเนิด Delta, D",
    detail: "รูปสามเหลี่ยมคล้ายทางเข้ากระโจม กลายเป็นอักษร Delta (Δ) ในภาษากรีก",
  },
  {
    glyph: "𐤊",
    latin: "K",
    name: "Kaf (คาฟ)",
    meaning: "ฝ่ามือ / การแลกเปลี่ยน (Palm)",
    origin: "ต้นกำเนิด Kappa, K",
    detail: "มีรูปร่างคล้ายฝ่ามือที่กางนิ้วออก กลายเป็น Kappa และอักษร K",
  },
  {
    glyph: "𐤋",
    latin: "L",
    name: "Lamed (ลาเมด)",
    meaning: "ปฏักต้อนสัตว์ / นำพา (Goad)",
    origin: "ต้นกำเนิด Lambda, L",
    detail: "รูปขอเกี่ยวหรือไม้ต้อนสัตว์ เมื่อกลับทิศทางการเขียนจากซ้ายไปขวาจึงกลายเป็น L",
  },
  {
    glyph: "𐤌",
    latin: "M",
    name: "Mem (เมม)",
    meaning: "คลื่นน้ำ / กระแสธาร (Water)",
    origin: "ต้นกำเนิด Mu, M",
    detail: "เส้นหยักด้านบนแทนระลอกคลื่นน้ำ เป็นที่มาของตัวอักษร M",
  },
  {
    glyph: "𐤍",
    latin: "N",
    name: "Nun (นูน)",
    meaning: "งู / สิ่งซ่อนเร้น (Snake / Fish)",
    origin: "ต้นกำเนิด Nu, N",
    detail: "มาจากภาพงูหรือปลาเลื้อย กลายเป็นตัว Nu (Ν) และ N",
  },
  {
    glyph: "𐤏",
    latin: "O",
    name: "Ayin (อัยน์)",
    meaning: "ดวงตา / แหล่งกำเนิด (Eye)",
    origin: "ต้นกำเนิด Omicron, O",
    detail: "รูปวงกลมแทนดวงตา ชาวกรีกไม่มีเสียงนี้ในภาษาจึงนำมาใช้แทนสระ /o/ (Omicron)",
  },
  {
    glyph: "𐤓",
    latin: "R",
    name: "Resh (เรช)",
    meaning: "ศีรษะ / จุดเริ่มต้น (Head)",
    origin: "ต้นกำเนิด Rho, R",
    detail: "รูปศีรษะด้านข้าง คล้ายกับอักษร Rho (Ρ) ของกรีก ก่อนชาวโรมันเติมขาเป็น R",
  },
  {
    glyph: "𐤔",
    latin: "Sh / S",
    name: "Shin (ชิน)",
    meaning: "ฟัน / พลังบดขยี้ (Tooth)",
    origin: "ต้นกำเนิด Sigma, S",
    detail: "รูปฟันหรือคันธนู เมื่อหมุน 90 องศาในภาษากรีกจึงกลายเป็น Sigma (Σ) และ S",
  },
  {
    glyph: "𐤕",
    latin: "T",
    name: "Taw (ทัฟ)",
    meaning: "รอยเครื่องหมาย / พันธสัญญา (Mark)",
    origin: "ต้นกำเนิด Tau, T",
    detail: "ตัวอักษรสุดท้ายของชุดฟินิเชียน เดิมเป็นเครื่องหมายกากบาท กลายเป็น Tau และ T",
  },
];

export function GlyphGrid() {
  const [selected, setSelected] = useState<FeaturedGlyph>(FEATURED_GLYPHS[0]);

  return (
    <div className="flex flex-col gap-space-md">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-space-sm" id="glyph-grid">
        {FEATURED_GLYPHS.map((item) => {
          const isActive = selected.glyph === item.glyph;
          return (
            <button
              key={item.glyph}
              type="button"
              onClick={() => setSelected(item)}
              className={`p-space-md rounded-xl text-left cursor-pointer transition-all shadow-sm flex flex-col gap-space-xs ${
                isActive
                  ? "bg-primary-container text-on-primary ring-2 ring-tertiary-fixed-dim"
                  : "bg-surface hover:bg-surface-variant text-on-surface"
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`font-phoenician text-headline-lg ${
                    isActive ? "text-tertiary-fixed" : "text-primary"
                  }`}
                >
                  {item.glyph}
                </span>
                <span
                  className={`font-label-sm text-label-sm px-space-xs py-0.5 rounded font-bold ${
                    isActive
                      ? "bg-tertiary-fixed text-on-tertiary-fixed"
                      : "bg-surface-container text-secondary"
                  }`}
                >
                  {item.latin}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-title-md text-title-md">{item.name}</span>
                <span
                  className={`font-body-sm text-body-sm ${
                    isActive ? "text-surface-container-high/90" : "text-on-surface-variant"
                  }`}
                >
                  {item.meaning}
                </span>
              </div>
              <span
                className={`font-label-sm text-label-sm font-medium ${
                  isActive ? "text-tertiary-fixed-dim" : "text-secondary"
                }`}
              >
                {item.origin}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected glyph detail banner */}
      <div className="p-space-md rounded-xl bg-surface border border-outline-variant/40 flex items-start gap-space-md shadow-sm">
        <div className="w-12 h-12 rounded-lg bg-primary-container text-tertiary-fixed flex items-center justify-center font-phoenician text-2xl flex-shrink-0">
          {selected.glyph}
        </div>
        <div className="flex flex-col gap-space-xs">
          <div className="flex flex-wrap items-center gap-space-xs">
            <span className="font-title-md text-title-md text-primary">{selected.name}</span>
            <span className="font-label-sm text-label-sm text-secondary">· {selected.origin}</span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">{selected.detail}</p>
        </div>
      </div>
    </div>
  );
}
