"use client";

import Image from "next/image";
import type { CSSProperties, PointerEvent } from "react";
import { LuArrowRight } from "react-icons/lu";
import { TitleSection } from "./TitleSection";

type SpecimenKind = "alphabet" | "ahiram";

interface FunFactItem {
  icon: string;
  title: string;
  text: string;
  tilt: string;
  img?: string;
  specimen?: SpecimenKind;
}

// เกร็ดน่ารู้ (จาก branch noom) แสดงเป็นการ์ดกระดาษเอียงตามเมาส์แบบ 3D
const FUN: FunFactItem[] = [
  {
    icon: "𐤀𐤁",
    specimen: "alphabet",
    tilt: "-1.5deg",
    title: "\"Alphabet\" มาจากไหน?",
    text: "มาจาก alpha + beta ของกรีก ซึ่งมาจาก Aleph (วัว) + Beth (บ้าน) ของฟินิเชียน",
  },
  {
    icon: "𐤑",
    img: "/img/murex.webp",
    tilt: "1.2deg",
    title: "สีม่วงที่แพงกว่าทองคำ",
    text: "ชาวฟินิเชียนทำสีย้อม \"ม่วงไทเรียน\" (Tyrian Purple) จากหอยทะเล สีนี้แพงมากจนกลายเป็นสีของกษัตริย์ ชื่อ Phoinikes ในภาษากรีกก็น่าจะเกี่ยวกับสีม่วงแดงนี้",
  },
  {
    icon: "𐤁",
    img: "/img/papyrus.webp",
    tilt: "-1deg",
    title: "\"Bible\" มาจากชื่อเมือง",
    text: "บิบลอสเป็นท่าค้ากระดาษปาปิรัส ชาวกรีกจึงเรียกหนังสือว่า biblion",
  },
  {
    icon: "𐤕",
    specimen: "ahiram",
    tilt: "1.4deg",
    title: "จารึกที่เก่าที่สุดชิ้นหนึ่ง",
    text: "อยู่บนโลงศพกษัตริย์อาหิราม (Ahiram) แห่งบิบลอส อายุราว 1000 ปีก่อน ค.ศ. ปัจจุบันจัดแสดงที่พิพิธภัณฑ์แห่งชาติเบรุต",
  },
];

function SpecimenGraphic({ kind }: { kind: SpecimenKind }) {
  if (kind === "alphabet") {
    return (
      <div className="fun-specimen fun-specimen--alphabet" aria-hidden="true">
        <span className="fun-specimen-kicker">
          PHOENICIAN <LuArrowRight size={10} strokeWidth={2.2} /> GREEK
        </span>
        <div className="fun-specimen-row">
          <span className="fun-specimen-glyph glyph">𐤀 𐤁</span>
          <span className="fun-specimen-arrow">
            <LuArrowRight size={18} strokeWidth={2} />
          </span>
          <span className="fun-specimen-greek">Α Β</span>
        </div>
        <span className="fun-specimen-tag">ALEPH · BETH</span>
      </div>
    );
  }

  return (
    <div className="fun-specimen fun-specimen--ahiram" aria-hidden="true">
      <span className="fun-specimen-kicker">BYBLOS EPIGRAPHY</span>
      <div className="fun-specimen-row">
        <span className="fun-specimen-glyph fun-specimen-glyph--carved glyph">𐤀 𐤇 𐤓 𐤌</span>
      </div>
      <span className="fun-specimen-stamp">~1000 BCE</span>
    </div>
  );
}

function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
  el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
  el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
}

function reset(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

export function FunFacts() {
  return (
    <section className="fun-facts section-pad" id="facts">
      <TitleSection
        variant="light"
        title="เกร็ดน่ารู้"
        description="เรื่องเล็ก ๆ จากชายฝั่งฟินิเชียนที่ยังอยู่รอบตัวเรา"
      />
      <div className="fun-grid">
        {FUN.map((f) => (
          <article
            key={f.title}
            className="fun-card"
            style={{ "--tilt": f.tilt } as CSSProperties}
            onPointerMove={tilt}
            onPointerLeave={reset}
          >
            <span className="fun-tape" aria-hidden="true" />
            <div className="fun-media">
              {f.img ? (
                <Image className="fun-img" src={f.img} alt="" width={900} height={507} />
              ) : f.specimen ? (
                <SpecimenGraphic kind={f.specimen} />
              ) : null}
            </div>
            <div className="fun-body">
              <span className="fun-icon glyph" aria-hidden="true">
                {f.icon}
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
