"use client";

import Image from "next/image";
import type { PointerEvent } from "react";

// เกร็ดน่ารู้ (จาก branch noom) แสดงเป็นการ์ดเอียงตามเมาส์แบบ 3D
const FUN: { icon: string; title: string; text: string; img?: string }[] = [
  {
    icon: "𐤀𐤁",
    title: "\"Alphabet\" มาจากไหน?",
    text: "มาจาก alpha + beta ของกรีก ซึ่งมาจาก Aleph (วัว) + Beth (บ้าน) ของฟินิเชียน",
  },
  {
    icon: "𐤑",
    img: "/img/murex.webp",
    title: "สีม่วงที่แพงกว่าทองคำ",
    text: "ชาวฟินิเชียนทำสีย้อม \"ม่วงไทเรียน\" (Tyrian Purple) จากหอยทะเล สีนี้แพงมากจนกลายเป็นสีของกษัตริย์ ชื่อ Phoinikes ในภาษากรีกก็น่าจะเกี่ยวกับสีม่วงแดงนี้",
  },
  {
    icon: "𐤁",
    img: "/img/papyrus.webp",
    title: "\"Bible\" มาจากชื่อเมือง",
    text: "บิบลอสเป็นท่าค้ากระดาษปาปิรัส ชาวกรีกจึงเรียกหนังสือว่า biblion",
  },
  {
    icon: "𐤕",
    title: "จารึกที่เก่าที่สุดชิ้นหนึ่ง",
    text: "อยู่บนโลงศพกษัตริย์อาหิราม (Ahiram) แห่งบิบลอส อายุราว 1000 ปีก่อน ค.ศ. ปัจจุบันจัดแสดงที่พิพิธภัณฑ์แห่งชาติเบรุต",
  },
];

function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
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
      <div className="section-heading">
        <p className="eyebrow">DID YOU KNOW</p>
        <h2>เกร็ดน่ารู้</h2>
        <p>เรื่องเล็ก ๆ จากชายฝั่งฟินิเชียนที่ยังอยู่รอบตัวเรา</p>
      </div>
      <div className="fun-grid">
        {FUN.map((f) => (
          <article key={f.title} className="fun-card" onPointerMove={tilt} onPointerLeave={reset}>
            {f.img && <Image className="fun-img" src={f.img} alt="" width={900} height={507} />}
            <span className="fun-icon glyph" aria-hidden="true">
              {f.icon}
            </span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
