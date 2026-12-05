"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { LuArrowDown, LuArrowLeft, LuArrowRight, LuCompass } from "react-icons/lu";
import { TitleSection } from "./TitleSection";

interface StoryChapter {
  id: string;
  step: string;
  tabLabel: string;
  glyph: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  highlights: string[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    captionLeft: string;
    captionRight: string;
  };
}

const CHAPTERS: StoryChapter[] = [
  {
    id: "tyre",
    step: "01",
    tabLabel: "ท่าเรือไทร์",
    glyph: "𐤌",
    eyebrow: "PEOPLE OF THE SEA",
    title: "ทะเลไม่ได้กั้น แต่เชื่อมถึงกัน",
    paragraphs: [
      "ชาวฟินิเชียนอาศัยอยู่บริเวณเลบานอนและชายฝั่งใกล้เคียงในปัจจุบัน เมืองสำคัญอย่างไทร์ ไซดอน และบิบลอส ต่างมีการปกครองของตนเอง",
      "เครือข่ายการค้าทางทะเลพาสินค้า ช่างฝีมือ และรูปแบบการเขียนไปยังชายฝั่งอื่นของเมดิเตอร์เรเนียน",
    ],
    highlights: ["ไทร์ (Tyre)", "ไซดอน (Sidon)", "บิบลอส (Byblos)"],
    image: {
      src: "/phoenician/assets/tyre.png",
      alt: "ภาพจำลองเมืองไทร์บนเกาะ ล้อมด้วยกำแพงและท่าเรือ",
      width: 1024,
      height: 768,
      captionLeft: "TYRE / ไทร์",
      captionRight: "ภาพจำลองเมืองท่าในโลกโบราณ",
    },
  },
  {
    id: "trade",
    step: "02",
    tabLabel: "โลกของการค้า",
    glyph: "𐤀",
    eyebrow: "TRADE & CONNECTION",
    title: "โลกของการค้า",
    paragraphs: [
      "ไม้ซีดาร์ งานโลหะ และเครื่องแก้ว คือส่วนหนึ่งของโลกการค้าที่เชื่อมเมืองท่าฟินิเชียนกับดินแดนรอบทะเล",
    ],
    highlights: ["ไม้ซีดาร์", "งานโลหะ", "เครื่องแก้ว"],
    image: {
      src: "/phoenician/assets/harbor.png",
      alt: "ภาพจำลองท่าเรือการค้าฟินิเชียนที่คึกคักริมทะเลเมดิเตอร์เรเนียน",
      width: 681,
      height: 450,
      captionLeft: "TRADE & CONNECTION",
      captionRight: "ท่าเรือการค้าและกองเรือสินค้า",
    },
  },
  {
    id: "purple",
    step: "03",
    tabLabel: "สีม่วงแห่งไทร์",
    glyph: "𐤑",
    eyebrow: "THE COLOUR OF PRESTIGE",
    title: "สีม่วงแห่งไทร์",
    paragraphs: [
      "สีย้อมม่วงจากหอยทะเลเป็นสินค้าที่มีชื่อเสียงของฟินิเชียน กระบวนการผลิตที่ใช้แรงงานมากทำให้เป็นของมีค่า",
    ],
    highlights: ["หอยทะเลมูเร็กซ์", "ม่วงไทเรียน", "สินค้าทรงคุณค่า"],
    image: {
      src: "/img/murex.webp",
      alt: "ภาพประกอบหอยทะเลมูเร็กซ์และสีย้อมม่วงไทเรียน",
      width: 900,
      height: 507,
      captionLeft: "TYRIAN PURPLE",
      captionRight: "สีย้อมม่วงจากหอยทะเลเมดิเตอร์เรเนียน",
    },
  },
  {
    id: "craft",
    step: "04",
    tabLabel: "ศิลปะข้ามพรมแดน",
    glyph: "𐤁",
    eyebrow: "ART WITHOUT BORDERS",
    title: "ศิลปะที่ข้ามพรมแดน",
    paragraphs: [
      "งานงาช้างและศิลปวัตถุสะท้อนการแลกเปลี่ยนรูปแบบกับอียิปต์และเอเชียตะวันตก — ดังเช่นประติมากรรมสฟิงซ์มีปีกในภาพนี้",
    ],
    highlights: ["งานงาช้าง", "อิทธิพลอียิปต์", "เอเชียตะวันตก"],
    image: {
      src: "/phoenician/assets/sphinx.png",
      alt: "ภาพจำลองประติมากรรมสฟิงซ์มีปีก ศิลปวัตถุของชาวฟินิเชียน",
      width: 900,
      height: 777,
      captionLeft: "WINGED SPHINX",
      captionRight: "ศิลปวัตถุที่ผสานวัฒนธรรมข้ามทะเล",
    },
  },
];

export function Civilization() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);

  const selectChapter = useCallback((nextIndex: number, moveFocus = false) => {
    setActiveIndex(nextIndex);
    const tab = tabRefs.current[nextIndex];
    if (tab) {
      tab.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
      if (moveFocus) tab.focus();
    }
  }, []);

  // ซิงก์สถานะ hidden="until-found" และจับ event beforematch เมื่อผู้ใช้ใช้ Find-in-Page
  useEffect(() => {
    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      if (idx === activeIndex) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "until-found");
      }
    });
  }, [activeIndex]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onBeforeMatch = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const idx = panelRefs.current.findIndex((p) => p === target || p?.contains(target));
      if (idx >= 0) {
        selectChapter(idx, false);
      }
    };
    stage.addEventListener("beforematch", onBeforeMatch);
    return () => stage.removeEventListener("beforematch", onBeforeMatch);
  }, [selectChapter]);

  const onTabKeyDown = (idx: number) => (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = CHAPTERS.length - 1;
    let next = -1;
    if (e.key === "ArrowRight") next = idx === last ? 0 : idx + 1;
    else if (e.key === "ArrowLeft") next = idx === 0 ? last : idx - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;

    if (next >= 0) {
      e.preventDefault();
      selectChapter(next, true);
    }
  };

  return (
    <section className="civilization section-pad" id="civilization">
      <TitleSection
        variant="light"
        title={
          <>
            ก่อนตัวอักษรจะเดินทาง
            <br />
            ผู้คนออกเรือไปก่อนแล้ว
          </>
        }
        description="บนชายฝั่งตะวันออกของทะเลเมดิเตอร์เรเนียน เมืองท่าเล็ก ๆ เชื่อมโลกเข้าด้วยกันผ่านการค้า"
      />

      <div className="civil-switcher">
        <div
          className="civil-tablist"
          role="tablist"
          aria-label="เรื่องราวอารยธรรมฟินิเชียน 4 บท"
        >
          {CHAPTERS.map((chapter, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={chapter.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`civil-tab-${chapter.id}`}
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                className="civil-tab"
                onClick={() => selectChapter(idx, false)}
                onKeyDown={onTabKeyDown(idx)}
              >
                <span className="civil-tab-step">{chapter.step}</span>
                <span className="civil-tab-label">{chapter.tabLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="civil-stage" ref={stageRef}>
          {CHAPTERS.map((chapter, idx) => {
            const active = idx === activeIndex;
            const prev = idx > 0 ? CHAPTERS[idx - 1] : null;
            const next = idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;

            return (
              <article
                key={chapter.id}
                ref={(el) => {
                  panelRefs.current[idx] = el;
                }}
                role="tabpanel"
                id={`civil-panel-${chapter.id}`}
                aria-labelledby={`civil-tab-${chapter.id}`}
                className={`civil-panel${active ? " is-active" : ""}`}
                hidden={!active}
              >
                <div className="civil-panel-inner">
                  <figure className="civil-media">
                    <div className="civil-media-frame">
                      <Image
                        src={chapter.image.src}
                        alt={chapter.image.alt}
                        width={chapter.image.width}
                        height={chapter.image.height}
                        sizes="(max-width: 860px) 92vw, 46vw"
                      />
                    </div>
                    <figcaption>
                      <span>{chapter.image.captionLeft}</span>
                      <span>{chapter.image.captionRight}</span>
                    </figcaption>
                  </figure>

                  <div className="civil-story">
                    <div className="civil-story-head">
                      <span className="civil-story-glyph glyph" aria-hidden="true">
                        {chapter.glyph}
                      </span>
                      <span className="civil-story-eyebrow">{chapter.eyebrow}</span>
                    </div>

                    <h3>{chapter.title}</h3>

                    <div className="civil-story-body">
                      {chapter.paragraphs.map((text) => (
                        <p key={text}>{text}</p>
                      ))}
                    </div>

                    <ul className="civil-highlights" aria-label="หัวใจสำคัญของบทนี้">
                      {chapter.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="civil-controls">
                      <div className="civil-step-btns">
                        {prev && (
                          <button
                            type="button"
                            className="civil-btn-secondary"
                            onClick={() => selectChapter(idx - 1, false)}
                            aria-label={`กลับไปบทก่อนหน้า: ${prev.tabLabel}`}
                          >
                            <LuArrowLeft size={15} strokeWidth={2.1} aria-hidden="true" />
                            <span>ก่อนหน้า</span>
                          </button>
                        )}

                        {next ? (
                          <button
                            type="button"
                            className="civil-btn-primary"
                            onClick={() => selectChapter(idx + 1, false)}
                          >
                            <span>
                              บทถัดไป: {next.step} {next.tabLabel}
                            </span>
                            <LuArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                          </button>
                        ) : (
                          <a className="civil-btn-primary" href="#voyage">
                            <span>ออกเรือตามรอยเส้นทาง</span>
                            <LuArrowDown size={16} strokeWidth={2.2} aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      {next && (
                        <a className="civil-jump-link" href="#voyage">
                          <LuCompass size={14} strokeWidth={2} aria-hidden="true" />
                          <span>ข้ามไปดูแผนที่เดินเรือ</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
