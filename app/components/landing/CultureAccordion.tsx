"use client";

import { useState } from "react";

const PANELS = [
  {
    id: "trade-copy",
    title: "โลกของการค้า",
    copy: "ไม้ซีดาร์ งานโลหะ และเครื่องแก้ว คือส่วนหนึ่งของโลกการค้าที่เชื่อมเมืองท่าฟินิเชียนกับดินแดนรอบทะเล",
    tag: "TRADE & CONNECTION",
  },
  {
    id: "purple-copy",
    title: "สีม่วงแห่งไทร์",
    copy: "สีย้อมม่วงจากหอยทะเลเป็นสินค้าที่มีชื่อเสียงของฟินิเชียน กระบวนการผลิตที่ใช้แรงงานมากทำให้เป็นของมีค่า",
    tag: "THE COLOUR OF PRESTIGE",
  },
  {
    id: "craft-copy",
    title: "ศิลปะที่ข้ามพรมแดน",
    copy: "งานงาช้างและศิลปวัตถุสะท้อนการแลกเปลี่ยนรูปแบบกับอียิปต์และเอเชียตะวันตก ดูได้จากสฟิงซ์มีปีกที่เปิดเรื่องราวของเรา",
    tag: "ART WITHOUT BORDERS",
  },
];

export function CultureAccordion() {
  // Index of the open panel, or -1 when all are closed.
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="culture-accordion" aria-label="สำรวจวัฒนธรรมฟินิเชียน">
      {PANELS.map((panel, i) => {
        const open = i === openIndex;
        return (
          <article
            key={panel.id}
            className={`culture-panel${open ? " is-open" : ""}`}
          >
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panel.id}
              onClick={() => setOpenIndex(open ? -1 : i)}
            >
              <span>{panel.title}</span>
              <span className="plus">+</span>
            </button>
            <div id={panel.id} className="panel-copy" hidden={!open}>
              <p>{panel.copy}</p>
              <span>{panel.tag}</span>
            </div>
          </article>
        );
      })}
    </div>
  );
}
