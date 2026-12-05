"use client";

import { useEffect, useRef } from "react";

// Short chunks that fade in one after another while scrolling. Split at word
// boundaries by hand: cutting every N characters left Thai vowel and tone marks
// at the start of a chunk with no consonant, and iOS Safari did not draw them.
const REVEAL_SEGMENTS = [
  "เมื่อผู้คน",
  "ต้องสื่อสาร",
  "ข้ามเมือง ",
  "การเขียน",
  "ที่ใช้",
  "สัญลักษณ์",
  "เพียงไม่กี่ตัว ",
  "จึงเดินทาง",
  "ไปกับ",
  "พวกเขา",
];

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/** Pinned sea-map scene: route draws, ship sails and text fades in on scroll. */
export function Voyage() {
  const sectionRef = useRef<HTMLElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const shipRef = useRef<SVGGElement>(null);
  const revealRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const route = routeRef.current;
    const ship = shipRef.current;
    const reveal = revealRef.current;
    if (!section || !route || !ship || !reveal) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const spans = [...reveal.querySelectorAll("span")];
    const routeLength = route.getTotalLength();
    route.style.strokeDasharray = String(routeLength);
    let queued = false;

    const update = () => {
      queued = false;
      if (motion.matches) {
        route.style.strokeDashoffset = "0";
        spans.forEach((span) => (span.style.opacity = "1"));
        return;
      }
      const rect = section.getBoundingClientRect();
      const progress = clamp(
        -rect.top / Math.max(1, section.offsetHeight - window.innerHeight),
      );
      route.style.strokeDashoffset = String(routeLength * (1 - progress));
      const point = route.getPointAtLength(routeLength * progress);
      ship.setAttribute("transform", `translate(${point.x} ${point.y - 25})`);
      spans.forEach((span, i) => {
        span.style.opacity = String(
          0.2 + 0.8 * clamp(progress * 2 - i / spans.length),
        );
      });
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
    <section ref={sectionRef} className="voyage" id="voyage">
      <div className="voyage-sticky">
        <div className="voyage-copy">
          <p className="eyebrow">A SEA OF POSSIBILITIES</p>
          <h2>
            สินค้าเดินทาง
            <br />
            <span>ความคิดก็เช่นกัน</span>
          </h2>
          <p>เลื่อนเพื่อแล่นผ่านเครือข่ายเมืองท่า</p>
        </div>
        <div className="sea-map">
          <svg
            viewBox="0 0 1100 500"
            role="img"
            aria-label="แผนภาพเครือข่ายฟินิเชียน ไทร์ ไซปรัส คาร์เธจ และกาดิซ ไม่ใช่แผนที่ตามมาตราส่วน"
          >
            <path
              className="coast"
              d="M30 40L250 70 300 130 420 100 460 160 510 120 620 180 700 90 850 110 900 200 1010 240 1035 340 1000 430 850 450 700 395 500 430 390 350 240 390 160 300 30 280"
            />
            <path
              ref={routeRef}
              className="route"
              d="M1000 310C900 180 840 230 810 280S560 370 410 300 250 340 120 240"
            />
            <g className="map-place">
              <circle cx="1000" cy="310" r="7" />
              <text x="1000" y="350">
                TYRE
              </text>
              <circle cx="810" cy="280" r="5" />
              <text x="810" y="250">
                CYPRUS
              </text>
              <circle cx="410" cy="300" r="6" />
              <text x="410" y="340">
                CARTHAGE
              </text>
              <circle cx="120" cy="240" r="6" />
              <text x="120" y="210">
                GADIR
              </text>
            </g>
            <g ref={shipRef} className="ship" transform="translate(980 270)">
              <path d="M-30 18H35L20 30H-15Z" />
              <path d="M0 12V-45L27 8Z" />
              <path d="M-6-38L-25 8H-6Z" />
            </g>
          </svg>
        </div>
        <p className="map-note">
          แผนภาพประกอบเรื่องราว ไม่ใช่เส้นทางเดินเรือตามมาตราส่วน
        </p>
        <p ref={revealRef} className="voyage-reveal">
          {REVEAL_SEGMENTS.map((segment, i) => (
            <span key={i}>{segment}</span>
          ))}
        </p>
      </div>
    </section>
  );
}
