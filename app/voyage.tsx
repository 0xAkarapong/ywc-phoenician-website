"use client";

import { useEffect, useRef, useState } from "react";
import Ship from "./ship";

/**
 * ออกเดินเรือ: แผนที่เครือข่ายการค้าของชาวฟินิเชียน (ตาม "The Commercial Network of the Phoenicians")
 * ขูดแผ่นหินเสร็จ → หน้าเลื่อนมาที่นี่ (event "phn:revealed") → เรือที่มีชื่อผู้ใช้บนใบเรือแล่นจากไทร์ไปทิงกิส
 */

// ลองจิจูด/ละติจูดโดยประมาณ → พิกัด SVG (viewBox 1000 × 400 — เผื่อขอบขวาให้ชื่อเมืองฟินิเชีย)
const X = (lon: number) => (lon + 10) * 20;
const Y = (lat: number) => (46.5 - lat) * 24;
type P = [number, number];
const pts = (a: P[]) => a.map(([lo, la]) => `${X(lo).toFixed(1)},${Y(la).toFixed(1)}`).join(" ");
/** เส้นโค้งผ่านทุกจุด (Catmull-Rom → Bézier) */
function smooth(a: P[]) {
  const p = a.map(([lo, la]) => [X(lo), Y(la)]);
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

const MED: P[] = [
  [-5.6, 36], [-2, 36.7], [0.5, 38.5], [3, 41.5], [5, 43.3], [6, 43.1], [9, 44.4], [10.5, 43.5], [12.5, 41.7],
  [15.6, 40], [16, 38.2], [17, 39], [18.5, 40.2], [16, 41.5], [13, 43.6], [12.3, 45.4], [13.8, 45.6], [15, 44.5],
  [19, 42], [20, 39.6], [21.5, 37], [23, 36.5], [24, 38.2], [23, 40.6], [26, 40.9], [26.5, 40.3], [26.2, 39],
  [27, 37.5], [28, 36.8], [30.5, 36.6], [32, 36.1], [34.5, 36.8], [36, 36.7], [35.9, 35.3], [35.5, 34], [35, 33],
  [34.5, 31.5], [32.3, 31.2], [30, 31.4], [29, 30.9], [25, 31.6], [20, 30.4], [19.8, 32], [20.1, 32.9], [15, 32.3],
  [11.2, 33.2], [10, 34.3], [11, 35.6], [11, 37], [9.8, 37.3], [8, 36.9], [3, 36.8], [-1, 35.5], [-5.3, 35.8],
];
const ATLANTIC: P[] = [[-10, 46.5], [-1.5, 46.5], [-1.5, 43.4], [-8.9, 43.3], [-9.4, 38.7], [-8.9, 37], [-6.3, 36.8], [-5.6, 36], [-6.2, 35.6], [-6.9, 34], [-9.6, 30.5], [-10, 30.5]];
const BLACK_SEA: P[] = [[28, 41.4], [28.6, 43.5], [29.8, 45.3], [33, 46], [37, 46.5], [41.5, 46.5], [41.5, 41.5], [36, 41.7], [31, 41.1]];
const ISLANDS: { name?: string; at?: P; p: P[] }[] = [
  { name: "SICILY", at: [14.2, 37.6], p: [[12.4, 38.1], [15.6, 38.3], [15.1, 36.7]] },
  { name: "SARDINIA", at: [9, 40.2], p: [[8.4, 41.1], [9.8, 41], [9.6, 39], [8.4, 39]] },
  { p: [[8.6, 43], [9.5, 43], [9.3, 41.4], [8.8, 41.6]] },
  { name: "CRETE", at: [24.9, 35.25], p: [[23.5, 35.6], [26.3, 35.3], [26, 35], [23.6, 35.2]] },
  { name: "CYPRUS", at: [33.3, 35.1], p: [[32.3, 34.9], [34.6, 35.7], [34, 34.6], [32.8, 34.6]] },
];

// เส้นทางการค้า (ตามภาพ The Commercial Network of the Phoenicians)
const MAIN: P[] = [
  [35.2, 33.27], [34.3, 34.6], [32.5, 35.9], [29, 36.2], [26.5, 35.6], [24, 34.9], [21, 35.6], [17.5, 36.4],
  [14.6, 36.5], [12, 37.4], [10.32, 36.85], [8, 37.3], [3, 37.1], [-1, 35.9], [-4.4, 35.8], [-5.8, 35.78],
];
const ROUTES: P[][] = [
  MAIN,
  [[35.2, 33.27], [34.1, 31.8], [31.5, 31.7], [28, 31.4], [25, 32], [21.86, 32.9], [20.3, 31.6], [18, 30.8], [16, 31.4], [14.28, 32.64], [11.6, 33.6], [10.8, 35.5], [10.32, 36.85]],
  [[14.28, 32.64], [14.3, 34.7], [14.5, 36.6]],
  [[10.32, 36.85], [9.6, 38.3], [9.9, 39.5], [9.8, 41.2], [9.6, 42.2]],
  [[10.32, 36.85], [8.9, 38.2], [8.2, 39], [8, 40.6]],
  [[-5.8, 35.78], [-4, 36.4], [-1.6, 37.2], [0.8, 39], [3.5, 40.2], [6, 40.6], [8, 40.6]],
  [[-5.8, 35.78], [-6.6, 36.6], [-8, 37.2]],
  [[10.32, 36.85], [11.4, 37.9], [12.6, 38.6], [14.5, 38.9]],
];
const CITIES: { n: string; at: P; dx: number; dy: number; a: "start" | "end" | "middle" }[] = [
  { n: "Byblos", at: [35.65, 34.12], dx: 9, dy: 0, a: "start" },
  { n: "Sidon", at: [35.37, 33.56], dx: 9, dy: 4, a: "start" },
  { n: "Tyre", at: [35.2, 33.27], dx: 9, dy: 14, a: "start" },
  { n: "Carthage", at: [10.32, 36.85], dx: -8, dy: -8, a: "end" },
  { n: "Cyrene", at: [21.86, 32.82], dx: 6, dy: 16, a: "start" },
  { n: "Lepcis", at: [14.28, 32.64], dx: -6, dy: 16, a: "end" },
  { n: "Tingis", at: [-5.8, 35.78], dx: 0, dy: 18, a: "middle" },
];
const LABELS: { t: string; at: P; size: number; sea?: boolean }[] = [
  { t: "ATLANTIC OCEAN", at: [-8, 41.5], size: 13, sea: true },
  { t: "EUROPE", at: [5, 45.5], size: 15 },
  { t: "AFRICA", at: [5, 31.5], size: 15 },
  { t: "ASIA", at: [33, 39.5], size: 15 },
  { t: "IBERIA", at: [-5, 39.5], size: 12 },
  { t: "Mediterranean Sea", at: [19, 34.4], size: 15, sea: true },
  { t: "Black Sea", at: [34, 43.6], size: 12, sea: true },
];

export default function Voyage() {
  const [sailor, setSailor] = useState<{ latin: string; phn: string } | null>(null);
  const [run, setRun] = useState(0);
  const motionRef = useRef<SVGAnimateMotionElement>(null);
  const mapRef = useRef<HTMLElement>(null);

  // จอแคบ: แผนที่เลื่อนแนวนอนได้ — เริ่มที่ฝั่งตะวันออก (ไทร์ จุดออกเรือ)
  useEffect(() => {
    const m = mapRef.current;
    if (m) m.scrollLeft = m.scrollWidth;
  }, [run]);

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ latin: string; phn: string }>).detail;
      setSailor(d);
      setRun((n) => n + 1);
      setTimeout(() => document.getElementById("voyage")?.scrollIntoView({ behavior: "smooth" }), 900);
    };
    window.addEventListener("phn:revealed", on);
    return () => window.removeEventListener("phn:revealed", on);
  }, []);

  // ชื่อใหม่ = เริ่มเดินเรือจากไทร์ใหม่
  useEffect(() => {
    if (run > 0) motionRef.current?.beginElement();
  }, [run]);

  const label = sailor?.phn.slice(0, 16);

  return (
    <section id="voyage" className="voyage" aria-labelledby="voyage-title">
      <div className="wrap">
        <span className="eyebrow">Set Sail</span>
        <h2 id="voyage-title" className="section-title">
          {sailor ? `ออกเดินเรือไปกับ ${sailor.latin}` : "ออกเดินเรือไปกับชาวฟินิเชียน"}
        </h2>
        <p className="lead">
          เครือข่ายการค้าทางทะเลของชาวฟินิเชียน จากไทร์ ไซดอน และบิบลอส ผ่านไซปรัส ครีต ซิซิลี ไปจนถึงคาร์เธจ
          และช่องแคบยิบรอลตาร์ ตัวอักษรเดินทางไปพร้อมกับสินค้าบนเรือเหล่านี้
        </p>
        <figure className="voyage-map" ref={mapRef} data-reveal="map">
          <svg viewBox="0 0 1000 400" role="img" aria-labelledby="voyage-svg-title">
            <title id="voyage-svg-title">
              แผนที่เส้นทางการค้าของชาวฟินิเชียนทั่วทะเลเมดิเตอร์เรเนียน จากไทร์ ไซดอน บิบลอส ไปยังไซปรัส ครีต ซิซิลี ซาร์ดิเนีย
              คาร์เธจ เลปซิส ไซรีน และทิงกิส
            </title>
            <rect width="1000" height="400" fill="#f3e6cf" />
            <polygon points={pts(ATLANTIC)} fill="#cfe3ef" />
            <polygon points={pts(MED)} fill="#cfe3ef" />
            <polygon points={pts(BLACK_SEA)} fill="#cfe3ef" />
            {ISLANDS.map((i, k) => (
              <polygon key={k} points={pts(i.p)} fill="#f3e6cf" stroke="#c9b48c" strokeWidth="0.8" />
            ))}
            {/* ฟินิเชีย */}
            <path d={smooth([[35.75, 34.4], [35.6, 33.9], [35.3, 33.3], [35.15, 32.9]])} stroke="#e8822c" strokeWidth="9" strokeLinecap="round" fill="none" />
            {ROUTES.map((r, k) => (
              <path
                key={k}
                className="route"
                pathLength={1}
                style={{ "--d": `${k * 180}ms` } as React.CSSProperties}
                d={smooth(r)}
                fill="none"
                stroke="#b0202f"
                strokeWidth={k === 0 ? 2.4 : 1.8}
                strokeLinecap="round"
                opacity="0.9"
              />
            ))}
            {LABELS.map((l) => (
              <text
                key={l.t}
                x={X(l.at[0])}
                y={Y(l.at[1])}
                textAnchor="middle"
                fontSize={l.size}
                fontStyle={l.sea ? "italic" : "normal"}
                fontWeight="700"
                fill={l.sea ? "#2e5a7e" : "#4a3c2e"}
                letterSpacing={l.sea ? 0 : 1.5}
              >
                {l.t}
              </text>
            ))}
            {ISLANDS.filter((i) => i.name).map((i) => (
              <text key={i.name} x={X(i.at![0])} y={Y(i.at![1]) - 10} textAnchor="middle" fontSize="10" fontStyle="italic" fontWeight="700" fill="#4a3c2e">
                {i.name}
              </text>
            ))}
            {CITIES.map((c) => (
              <g key={c.n}>
                <circle className="city-pulse" cx={X(c.at[0])} cy={Y(c.at[1])} r="3.2" fill="none" stroke="#b0202f" strokeWidth="1.5" />
                <circle cx={X(c.at[0])} cy={Y(c.at[1])} r="3.2" fill="#1e1e24" />
                <text x={X(c.at[0]) + c.dx} y={Y(c.at[1]) + c.dy} textAnchor={c.a} fontSize="12" fill="#1e1e24" paintOrder="stroke" stroke="#f3e6cf" strokeWidth="3">
                  {c.n}
                </text>
              </g>
            ))}
            {/* เรือ: ไทร์ → ทิงกิส · หันหัวไปทางตะวันตก */}
            <g>
              <g className="voyage-ship" transform="translate(30,-42) scale(-0.5,0.5)">
                <Ship width={120} label={label} />
              </g>
              <animateMotion ref={motionRef} dur="22s" repeatCount="indefinite" path={smooth(MAIN)} />
            </g>
          </svg>
          <figcaption className="voyage-legend">
            <span className="lg-phoenicia">ฟินิเชีย (Phoenicia)</span>
            <span className="lg-route">เส้นทางการค้า (Trade routes)</span>
          </figcaption>
        </figure>
        <p className="swipe-hint">ปัดซ้าย-ขวาเพื่อดูแผนที่ทั้งหมด</p>
      </div>
    </section>
  );
}
