"use client";

import { useEffect, useRef } from "react";
import { TitleSection } from "./TitleSection";

// Split each story line at Thai word boundaries by hand: cutting every N
// characters leaves Thai vowel and tone marks at the start of a chunk with
// no consonant, which iOS Safari drops.
const REVEAL_LINE_SEGMENTS: readonly (readonly string[])[] = [
  ["เมื่อผู้คน", "ต้องสื่อสาร", "ข้ามเมือง"],
  ["การเขียน", "ที่ใช้", "สัญลักษณ์", "เพียงไม่กี่ตัว"],
  ["จึงเดินทาง", "ไปกับ", "พวกเขา"],
];

// ขอบกระดาษฉีกขาดรอบนอกของแผนที่จริง (มีขอบกระดาษเปล่า physical ล้อมรอบกรอบแผนที่)
const TORN_PAPER_D =
  "M 18 22 L 62 14 L 106 21 L 154 12 L 204 19 L 254 11 L 306 20 L 358 13 L 410 21 L 464 12 L 516 19 L 568 11 L 622 20 L 674 13 L 726 21 L 778 12 L 830 20 L 882 13 L 932 21 L 976 15 L 988 48 L 979 92 L 990 142 L 980 192 L 991 244 L 979 296 L 989 348 L 978 398 L 987 444 L 972 474 L 926 467 L 876 477 L 824 468 L 772 478 L 720 469 L 666 479 L 614 470 L 560 479 L 506 469 L 454 478 L 402 469 L 348 479 L 296 470 L 244 478 L 192 469 L 140 478 L 88 468 L 36 475 L 14 442 L 23 394 L 12 344 L 24 292 L 11 240 L 22 188 L 13 136 L 24 84 L 14 42 Z";

// เส้นทางเดินเรือหลักจากไทร์ → ไซปรัส → คาร์เธจ → ช่องแคบยิบรอลตาร์ → กาดิซ
const ROUTE_D =
  "M 882 274 C 862 254, 836 238, 804 235 C 728 242, 668 278, 595 280 C 518 282, 448 276, 398 268 C 312 262, 205 262, 114 248 C 102 246, 95 240, 90 235";

const PORTS = [
  { id: "tyre", en: "TYRE", th: "ไทร์", x: 882, y: 274, labelX: 920, labelY: 271, thY: 288, at: 0 },
  { id: "cyprus", en: "CYPRUS", th: "ไซปรัส", x: 804, y: 235, labelX: 804, labelY: 264, thY: 281, at: 0.14 },
  { id: "carthage", en: "CARTHAGE", th: "คาร์เธจ", x: 398, y: 268, labelX: 374, labelY: 298, thY: 315, at: 0.61 },
  { id: "gadir", en: "GADIR", th: "กาดิซ", x: 90, y: 235, labelX: 60, labelY: 266, thY: 283, at: 0.96 },
] as const;

const ROUTE_ARROWS = [
  { x: 845, y: 250, angle: -146, at: 0.07 },
  { x: 595, y: 280, angle: 180, at: 0.37 },
  { x: 248, y: 260, angle: 176, at: 0.78 },
] as const;

const WAVE_GROUP_A = [
  { x: 702, y: 274, scale: 0.9 },
  { x: 518, y: 308, scale: 0.96 },
  { x: 288, y: 214, scale: 0.88 },
  { x: 48, y: 186, scale: 0.84 },
];

const WAVE_GROUP_B = [
  { x: 758, y: 296, scale: 0.86 },
  { x: 552, y: 266, scale: 0.82 },
  { x: 228, y: 238, scale: 0.9 },
  { x: 782, y: 102, scale: 0.82 },
];

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/** Pinned antique torn-paper Mediterranean map: physical paper border, route, pins, arrows, and ship. */
export function Voyage() {
  const sectionRef = useRef<HTMLElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const shipRef = useRef<SVGGElement>(null);
  const waveARef = useRef<SVGGElement>(null);
  const waveBRef = useRef<SVGGElement>(null);
  const portsRef = useRef<SVGGElement>(null);
  const arrowsRef = useRef<SVGGElement>(null);
  const revealRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const route = routeRef.current;
    const ship = shipRef.current;
    const reveal = revealRef.current;
    if (!section || !route || !ship || !reveal) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const spans = [...reveal.querySelectorAll("span")];
    const portNodes = [
      ...(portsRef.current?.querySelectorAll<SVGGElement>(".map-port") ?? []),
    ];
    const arrowNodes = [
      ...(arrowsRef.current?.querySelectorAll<SVGGElement>(".route-arrow") ?? []),
    ];
    const routeLength = route.getTotalLength();
    route.style.strokeDasharray = String(routeLength);
    let queued = false;

    const update = () => {
      queued = false;
      if (motion.matches) {
        route.style.strokeDashoffset = "0";
        spans.forEach((span) => (span.style.opacity = "1"));
        portNodes.forEach((node) => node.setAttribute("data-active", "true"));
        arrowNodes.forEach((node) => node.setAttribute("data-active", "true"));
        waveARef.current?.removeAttribute("transform");
        waveBRef.current?.removeAttribute("transform");
        return;
      }

      const rect = section.getBoundingClientRect();
      const progress = clamp(
        -rect.top / Math.max(1, section.offsetHeight - window.innerHeight),
      );

      route.style.strokeDashoffset = String(routeLength * (1 - progress));

      const dist = routeLength * progress;
      const point = route.getPointAtLength(dist);
      const bob = Math.sin(progress * Math.PI * 7) * 1.8;
      const tilt = Math.cos(progress * Math.PI * 7) * 2.2;
      ship.setAttribute(
        "transform",
        `translate(${point.x.toFixed(1)} ${(point.y + bob).toFixed(1)}) rotate(${tilt.toFixed(2)})`,
      );

      waveARef.current?.setAttribute(
        "transform",
        `translate(${(progress * 20 - 10).toFixed(1)} 0)`,
      );
      waveBRef.current?.setAttribute(
        "transform",
        `translate(${(10 - progress * 18).toFixed(1)} 0)`,
      );

      portNodes.forEach((node, idx) => {
        const threshold = PORTS[idx]?.at ?? 0;
        node.setAttribute("data-active", progress >= threshold ? "true" : "false");
      });

      arrowNodes.forEach((node, idx) => {
        const threshold = ROUTE_ARROWS[idx]?.at ?? 0;
        node.setAttribute("data-active", progress >= threshold ? "true" : "false");
      });

      const total = Math.max(1, spans.length);
      spans.forEach((span, i) => {
        span.style.opacity = String(
          0.2 + 0.8 * clamp(progress * 1.45 - (i / total) * 0.65),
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
        <TitleSection
          variant="ocean"
          eyebrowStyle="plain"
          compact
          eyebrow="A SEA OF POSSIBILITIES"
          title={
            <>
              <span className="voyage-title-lead">สินค้าเดินทาง</span>{" "}
              <span className="voyage-title-accent">ความคิดก็เช่นกัน</span>
            </>
          }
          description="เลื่อนลงเพื่อแล่นเรือผ่านเครือข่ายเมืองท่าเมดิเตอร์เรเนียน"
        />

        <div className="sea-map-stage">
          <div className="sea-map">
            <svg
              viewBox="0 0 1000 490"
              role="img"
              aria-label="แผนที่กระดาษโบราณแสดงเครือข่ายการค้าชาวฟินิเชียนในทะเลเมดิเตอร์เรเนียน จากไทร์ ผ่านไซปรัส คาร์เธจ สู่กาดิซ ไม่ใช่แผนที่ตามมาตราส่วน"
            >
              <defs>
                <clipPath id="tornPaperClip">
                  <path d={TORN_PAPER_D} />
                </clipPath>
                {/* กรอบเนื้อแผนที่ด้านใน แยกพื้นที่จากขอบกระดาษ */}
                <clipPath id="mapFrameClip">
                  <rect x="69" y="47" width="862" height="396" rx="2" />
                </clipPath>
                {/* เนื้อกระดาษขอบแผนที่ด้านนอก */}
                <linearGradient id="paperMarginGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f5e8cc" />
                  <stop offset="55%" stopColor="#ead6ae" />
                  <stop offset="100%" stopColor="#dcc08e" />
                </linearGradient>
                {/* แผ่นดินโทนสีน้ำตาล-แทนอบอุ่น */}
                <linearGradient id="parchmentLand" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e1c798" />
                  <stop offset="55%" stopColor="#d4b47e" />
                  <stop offset="100%" stopColor="#c59f67" />
                </linearGradient>
                {/* ผืนทะเลโทนกระดาษครีมสว่าง */}
                <radialGradient id="parchmentSea" cx="52%" cy="54%" r="58%">
                  <stop offset="0%" stopColor="#f8edd4" />
                  <stop offset="72%" stopColor="#efe0be" />
                  <stop offset="100%" stopColor="#e4cfa5" />
                </radialGradient>
                <radialGradient id="parchmentVignette" cx="50%" cy="50%" r="56%">
                  <stop offset="60%" stopColor="#9e6d3b" stopOpacity="0" />
                  <stop offset="100%" stopColor="#754920" stopOpacity="0.38" />
                </radialGradient>
                <filter id="paperDropShadow" x="-6%" y="-8%" width="112%" height="120%">
                  <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#0b1f29" floodOpacity="0.52" />
                </filter>
                <g id="paperWaveMotif">
                  <path
                    d="M -20 0 Q -14 -4 -9 0 T 0 0 T 9 0 T 20 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                  />
                  <path
                    d="M -12 5.5 Q -7 2.5 -2 5.5 T 7 5.5 T 16 5.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    opacity="0.62"
                  />
                </g>
              </defs>

              {/* แผ่นกระดาษรองซ้อนด้านหลังเพื่อมิติกระดาษ */}
              <path
                d={TORN_PAPER_D}
                transform="translate(6 8) rotate(0.5 500 245)"
                fill="#bf9f6e"
                opacity="0.48"
              />

              {/* ความหนาสันกระดาษที่ฉีกขาด */}
              <path
                d={TORN_PAPER_D}
                transform="translate(2.5 3.5)"
                fill="#9f7443"
                opacity="0.72"
              />

              {/* แผ่นกระดาษแผนที่หลัก */}
              <g filter="url(#paperDropShadow)">
                <path d={TORN_PAPER_D} fill="url(#paperMarginGrad)" />

                {/* รอยพับและเส้นขอบกระดาษบนเนื้อขอบกระดาษ physical */}
                <g clipPath="url(#tornPaperClip)">
                  <g className="paper-folds" aria-hidden="true">
                    <line x1="342" y1="12" x2="342" y2="478" />
                    <line x1="668" y1="12" x2="668" y2="478" />
                    <line x1="12" y1="245" x2="988" y2="245" />
                  </g>

                  {/* พื้นที่แผนที่ด้านในที่ถูกจัดวางอยู่ในกรอบขอบกระดาษ */}
                  <g clipPath="url(#mapFrameClip)">
                    <g transform="translate(69 44) scale(0.862)">
                      <rect x="0" y="0" width="1000" height="465" fill="url(#parchmentLand)" />

                      {/* น่านน้ำทะเลเมดิเตอร์เรเนียน มหาสมุทรแอตแลนติก ทะเลดำ และทะเลแดง */}
                      <g className="sea-basins" aria-hidden="true">
                        <path
                          className="sea-water"
                          d="M -10 100 L 176 112 Q 208 122 200 140 Q 174 148 134 144 Q 90 145 76 174 Q 68 206 88 232 Q 98 242 114 245 Q 146 244 176 226 Q 212 204 236 182 Q 264 162 292 158 Q 320 156 346 146 Q 368 146 384 168 Q 402 194 426 216 Q 444 234 446 248 Q 438 258 426 256 Q 438 242 448 236 Q 458 230 468 236 Q 478 226 460 206 Q 432 174 404 146 Q 388 124 398 112 Q 414 110 436 134 Q 468 168 498 206 Q 514 228 532 238 Q 542 248 552 240 Q 560 228 576 234 Q 584 222 572 206 Q 558 192 562 174 Q 584 162 612 162 Q 634 162 648 152 Q 652 166 642 186 Q 638 214 656 226 Q 686 232 724 224 Q 765 216 804 218 Q 845 220 878 208 Q 890 212 886 232 Q 882 256 882 280 Q 878 308 866 332 Q 845 342 820 338 Q 802 332 786 340 Q 748 344 714 336 Q 682 322 652 328 Q 624 342 608 358 Q 572 364 542 350 Q 512 334 484 328 Q 472 312 454 302 Q 434 294 422 276 Q 412 262 398 268 Q 372 268 332 274 Q 282 276 232 280 Q 178 282 140 264 Q 124 254 114 252 Q 94 254 78 278 Q 60 308 42 342 L -10 342 Z"
                        />
                        <path
                          className="sea-water"
                          d="M 664 138 Q 656 110 676 86 Q 704 62 746 56 Q 782 54 810 68 Q 832 58 854 72 Q 876 88 912 108 Q 934 124 918 140 Q 882 150 832 146 Q 778 140 726 144 Q 684 148 664 138 Z"
                        />
                        <path
                          className="sea-water"
                          d="M -10 -10 L 148 -10 L 148 18 Q 124 44 96 54 Q 72 64 56 80 L -10 82 Z"
                        />
                        <path
                          className="sea-water"
                          d="M 868 378 Q 878 398 904 470 L 932 470 Q 902 402 882 376 Z"
                        />
                      </g>

                      {/* หมู่เกาะสำคัญในทะเลเมดิเตอร์เรเนียน */}
                      <g aria-hidden="true">
                        <path
                          className="coast-island"
                          d="M 786 235 Q 804 226 828 225 Q 818 238 796 241 Z"
                        />
                        <path
                          className="coast-island"
                          d="M 578 258 Q 604 252 632 257 Q 624 265 586 264 Z"
                        />
                        <path
                          className="coast-island"
                          d="M 408 254 L 434 252 L 424 272 Q 412 266 408 254 Z"
                        />
                        <path
                          className="coast-island"
                          d="M 332 194 Q 344 190 348 204 Q 348 220 336 224 Q 328 214 332 194 Z"
                        />
                        <path
                          className="coast-island"
                          d="M 338 166 Q 346 164 348 176 Q 344 186 336 184 Q 334 174 338 166 Z"
                        />
                        <ellipse className="coast-island" cx="232" cy="204" rx="5" ry="3" />
                        <ellipse className="coast-island" cx="245" cy="200" rx="3.5" ry="2.2" />
                        <ellipse className="coast-island" cx="595" cy="202" rx="4" ry="2.5" />
                        <ellipse className="coast-island" cx="614" cy="214" rx="4" ry="2.5" />
                      </g>

                      {/* แนวชายฝั่งดินแดนฟินิเชีย (Phoenicia Homeland Strip) */}
                      <path
                        className="phoenicia-homeland"
                        d="M 885 228 Q 882 256 882 282"
                        aria-hidden="true"
                      />

                      {/* เส้นกริดเดินเรือโบราณ */}
                      <g className="chart-grid" aria-hidden="true">
                        <line x1="0" y1="125" x2="1000" y2="125" />
                        <line x1="0" y1="225" x2="1000" y2="225" />
                        <line x1="0" y1="325" x2="1000" y2="325" />
                        <line x1="250" y1="0" x2="250" y2="465" />
                        <line x1="500" y1="0" x2="500" y2="465" />
                        <line x1="750" y1="0" x2="750" y2="465" />
                      </g>

                      {/* ชื่อภูมิภาคบนแผนที่จาง ๆ */}
                      <g className="map-region-labels" aria-hidden="true">
                        <text x="148" y="182">IBERIA</text>
                        <text x="276" y="346">AFRICA</text>
                        <text x="646" y="299" className="sea-label">
                          MEDITERRANEAN SEA
                        </text>
                        <text x="772" y="114" className="sea-label">
                          BLACK SEA
                        </text>
                        <text x="920" y="236" className="phoenicia-label">
                          PHOENICIA
                        </text>
                      </g>

                      {/* เข็มทิศโบราณ */}
                      <g className="map-compass" transform="translate(544 394)" aria-hidden="true">
                        <circle r="21" className="compass-ring" />
                        <circle r="14.5" className="compass-ring-inner" />
                        <path
                          className="compass-star"
                          d="M0 -18 L3 -4 L17 0 L3 4 L0 18 L-3 4 L-17 0 L-3 -4 Z"
                        />
                        <path className="compass-north" d="M0 -18 L3 -4 L0 0 L-3 -4 Z" />
                        <text y="-24" className="compass-label">
                          N
                        </text>
                      </g>

                      {/* คลื่นน้ำทะเลสีน้ำตาลจางแบบพารัลแลกซ์ */}
                      <g ref={waveARef} className="sea-waves sea-waves--a" aria-hidden="true">
                        {WAVE_GROUP_A.map((w, idx) => (
                          <use
                            key={idx}
                            href="#paperWaveMotif"
                            transform={`translate(${w.x} ${w.y}) scale(${w.scale})`}
                          />
                        ))}
                      </g>
                      <g ref={waveBRef} className="sea-waves sea-waves--b" aria-hidden="true">
                        {WAVE_GROUP_B.map((w, idx) => (
                          <use
                            key={idx}
                            href="#paperWaveMotif"
                            transform={`translate(${w.x} ${w.y}) scale(${w.scale})`}
                          />
                        ))}
                      </g>

                      {/* เส้นทางการค้ารอง */}
                      <g className="route-branches" aria-hidden="true">
                        <path d="M 882 274 Q 885 246 884 224" />
                        <path d="M 882 274 Q 872 315 845 332 Q 775 335 712 326 Q 665 314 612 346 Q 558 346 498 318 Q 442 296 398 268" />
                        <path d="M 398 268 Q 368 238 352 214 Q 350 188 352 172" />
                        <path d="M 398 268 Q 414 252 436 260" />
                      </g>

                      {/* เส้นทางเดินเรือหลักประ + เส้นทางสีแดงดินเผาที่วาดตาม scroll */}
                      <path className="route-ghost" d={ROUTE_D} aria-hidden="true" />
                      <path ref={routeRef} className="route" d={ROUTE_D} />

                      {/* ลูกศรชี้ทิศทางการเดินเรือ */}
                      <g ref={arrowsRef} className="route-arrows" aria-hidden="true">
                        {ROUTE_ARROWS.map((arrow, idx) => (
                          <g
                            key={idx}
                            className="route-arrow"
                            data-active="false"
                            transform={`translate(${arrow.x} ${arrow.y}) rotate(${arrow.angle})`}
                          >
                            <circle r="8.5" className="route-arrow-bg" />
                            <path
                              className="route-arrow-head"
                              d="M -3.5 -4 L 4.5 0 L -3.5 4 L -1.2 0 Z"
                            />
                          </g>
                        ))}
                      </g>

                      {/* พินแมพเมืองท่าทั้ง 4 จุด */}
                      <g ref={portsRef} className="map-places">
                        {PORTS.map((port) => (
                          <g
                            key={port.id}
                            className="map-port"
                            data-active={port.at === 0 ? "true" : "false"}
                          >
                            <circle className="port-ring" cx={port.x} cy={port.y} r="9.5" />
                            <ellipse
                              className="port-pin-shadow"
                              cx={port.x}
                              cy={port.y + 1}
                              rx="4.8"
                              ry="2"
                            />
                            <g transform={`translate(${port.x} ${port.y})`}>
                              <path
                                className="port-pin-body"
                                d="M 0 0 C -4.8 -6.5 -8.5 -11.5 -8.5 -16 A 8.5 8.5 0 1 1 8.5 -16 C 8.5 -11.5 4.8 -6.5 0 0 Z"
                              />
                              <circle className="port-pin-core" cx="0" cy="-16" r="3.2" />
                            </g>
                            <text className="port-en" x={port.labelX} y={port.labelY}>
                              {port.en}
                            </text>
                            <text className="port-th" x={port.labelX} y={port.thY}>
                              {port.th}
                            </text>
                          </g>
                        ))}
                      </g>

                      {/* เรือสำเภาฟินิเชียนโบราณแล่นตามเส้นทาง */}
                      <g
                        ref={shipRef}
                        className="ship"
                        transform="translate(882 274)"
                        aria-hidden="true"
                      >
                        <path
                          className="ship-wake"
                          d="M 20 5 Q 32 2 42 6 M 18 9 Q 30 12 40 10"
                        />
                        <path
                          className="ship-hull"
                          d="M -23 -5 Q -27 -13 -20 -16 Q -17 -17 -16 -12 L -17 -4 L 19 -4 Q 24 -8 22 -13 Q 26 -7 21 3 L 13 6.5 L -14 6.5 Q -21 3.5 -23 -5 Z"
                        />
                        <line
                          x1="0"
                          y1="-4"
                          x2="0"
                          y2="-34"
                          stroke="#4a2e16"
                          strokeWidth="1.9"
                        />
                        <path
                          className="ship-sail"
                          d="M -13 -29 Q -2 -32 11 -29 Q 7 -18 11 -9 Q -2 -11 -13 -9 Q -17 -19 -13 -29 Z"
                        />
                        <path
                          className="ship-sail-stripe"
                          d="M -14 -21 Q -2 -23 9.5 -21 L 9.5 -17.5 Q -2 -19.5 -14 -17.5 Z"
                        />
                      </g>
                    </g>
                  </g>

                  {/* กรอบแผนที่แบบ double-neatline บนขอบกระดาษ */}
                  <g className="map-neatline" aria-hidden="true">
                    <rect x="63" y="41" width="874" height="408" rx="3" className="neatline-outer" />
                    <rect x="66" y="44" width="868" height="402" rx="2" className="neatline-ticks" />
                    <rect x="69" y="47" width="862" height="396" rx="2" className="neatline-inner" />
                  </g>

                  {/* เงาเก่าบริเวณขอบกระดาษฉีกขาด */}
                  <rect
                    x="10"
                    y="10"
                    width="980"
                    height="470"
                    fill="url(#parchmentVignette)"
                    pointerEvents="none"
                  />
                </g>

                {/* เส้นขอบสันกระดาษฉีกขาดด้านนอก */}
                <path
                  d={TORN_PAPER_D}
                  fill="none"
                  stroke="#fff8e6"
                  strokeWidth="1.2"
                  opacity="0.55"
                />
                <path
                  d={TORN_PAPER_D}
                  fill="none"
                  stroke="#7a512a"
                  strokeWidth="1.2"
                  opacity="0.72"
                />
              </g>
            </svg>
          </div>

          <p className="map-note">
            แผนภาพประกอบเรื่องราว · ไม่ใช่เส้นทางเดินเรือตามมาตราส่วน
          </p>
        </div>

        <div ref={revealRef} className="voyage-reveal">
          {REVEAL_LINE_SEGMENTS.map((segments, lineIdx) => (
            <p
              key={lineIdx}
              className={`voyage-reveal-line${lineIdx === REVEAL_LINE_SEGMENTS.length - 1 ? " voyage-reveal-line--accent" : ""}`}
            >
              {segments.map((segment, segIdx) => (
                <span key={segIdx}>{segment}</span>
              ))}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
