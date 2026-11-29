import Image from "next/image";
import LetterGrid from "./letter-grid";
import { ShipImg, ShipSvg } from "./ship";
import Voyage from "./voyage";
import ScrollFx from "./scroll-fx";
import { PhoMembersSection } from "./components/PhoMembersSection";
import NameConverter from "./name-converter";
import { TEAM_NAME } from "./data";

/* ---------- แผนที่เมดิเตอร์เรเนียน (ลองจิจูด/ละติจูดโดยประมาณ → พิกัด SVG) ---------- */
const px = (lon: number) => (lon + 6) * 14;
const py = (lat: number) => (46.5 - lat) * 18;
const poly = (pts: [number, number][]) => pts.map(([lon, lat]) => `${px(lon).toFixed(1)},${py(lat).toFixed(1)}`).join(" ");

const SEA: [number, number][] = [
  [-5.6, 36], [-2, 36.7], [0.5, 38.5], [3, 41.5], [5, 43.3], [6, 43.1], [9, 44.4], [10.5, 43.5], [12.5, 41.7],
  [15.6, 40], [16, 38.2], [17, 39], [18.5, 40.2], [16, 41.5], [13, 43.6], [12.3, 45.4], [13.8, 45.6], [15, 44.5],
  [19, 42], [20, 39.6], [21.5, 37], [23, 36.5], [24, 38.2], [23, 40.6], [26, 40.9], [26.5, 40.3], [26.2, 39],
  [27, 37.5], [28, 36.8], [30.5, 36.6], [32, 36.1], [34.5, 36.8], [36, 36.7], [35.9, 35.3], [35.5, 34], [35, 33],
  [34.5, 31.5], [32.3, 31.2], [30, 31.4], [29, 30.9], [25, 31.6], [20, 30.4], [19.8, 32], [20.1, 32.9], [15, 32.3],
  [11.2, 33.2], [10, 34.3], [11, 35.6], [11, 37], [9.8, 37.3], [8, 36.9], [3, 36.8], [-1, 35.5], [-5.3, 35.8],
];
const ISLANDS: [number, number][][] = [
  [[12.4, 38.1], [15.6, 38.3], [15.1, 36.7]], // ซิซิลี
  [[8.4, 41.1], [9.8, 41], [9.6, 39], [8.4, 39]], // ซาร์ดิเนีย
  [[8.6, 43], [9.5, 43], [9.3, 41.4], [8.8, 41.6]], // คอร์ซิกา
  [[23.5, 35.6], [26.3, 35.3], [26, 35], [23.6, 35.2]], // ครีต
  [[32.3, 34.9], [34.6, 35.7], [34, 34.6], [32.8, 34.6]], // ไซปรัส
];
const CITIES = [
  { name: "บิบลอส", lon: 35.65, lat: 34.12, dx: -10, dy: -10, anchor: "end" as const },
  { name: "ไซดอน", lon: 35.37, lat: 33.56, dx: -10, dy: 4, anchor: "end" as const },
  { name: "ไทร์", lon: 35.2, lat: 33.27, dx: -10, dy: 18, anchor: "end" as const },
  { name: "คาร์เธจ", lon: 10.32, lat: 36.85, dx: 0, dy: 22, anchor: "middle" as const },
];

function MedMap() {
  const tyre = CITIES[2];
  const carthage = CITIES[3];
  return (
    <svg viewBox="0 0 600 300" role="img" aria-labelledby="map-title">
      <title id="map-title">แผนที่ทะเลเมดิเตอร์เรเนียน แสดงเมืองไทร์ ไซดอน บิบลอส และคาร์เธจ</title>
      <rect width="600" height="300" fill="#d9c49a" />
      <polygon points={poly(SEA)} fill="#2e5a7e" />
      {ISLANDS.map((p, i) => (
        <polygon key={i} points={poly(p)} fill="#d9c49a" />
      ))}
      {/* เส้นทางการค้าทางเรือ */}
      <path
        d={`M${px(tyre.lon)},${py(tyre.lat)} C ${px(28)},${py(33)} ${px(18)},${py(34)} ${px(carthage.lon)},${py(carthage.lat)}`}
        fill="none"
        stroke="#e0be77"
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      {/* เรือแล่นตามเส้นทางการค้า ไทร์ → คาร์เธจ */}
      <g className="map-ship">
        {/* หันหัวเรือไปทางตะวันตก */}
        <ShipSvg width={40} west />
        <animateMotion
          dur="14s"
          repeatCount="indefinite"
          path={`M${px(tyre.lon)},${py(tyre.lat)} C ${px(28)},${py(33)} ${px(18)},${py(34)} ${px(carthage.lon)},${py(carthage.lat)}`}
        />
      </g>
      <text x={px(17)} y={py(34.2)} fill="#e0be77" fontSize="12" textAnchor="middle">
        เส้นทางการค้า
      </text>
      {CITIES.map((c) => (
        <g key={c.name}>
          <circle cx={px(c.lon)} cy={py(c.lat)} r="5" fill="#6d1349" stroke="#f1ede3" strokeWidth="2" />
          <text
            x={px(c.lon) + c.dx}
            y={py(c.lat) + c.dy}
            fontSize="13"
            fontWeight="700"
            fill="#1e1e24"
            textAnchor={c.anchor}
            paintOrder="stroke"
            stroke="#f1ede3"
            strokeWidth="3"
          >
            {c.name}
          </text>
        </g>
      ))}
      <text x={px(17)} y={py(38.8)} fill="#f1ede3" fontSize="15" textAnchor="middle" opacity="0.85" fontStyle="italic">
        Mediterranean Sea
      </text>
    </svg>
  );
}

/* ---------- ผังวิวัฒนาการ ---------- */
type Node = { id: string; label: string; sub?: string; col: number; y: number; thai?: boolean; root?: boolean };
const COL = (c: number) => 10 + c * 180;
const W = 136;
const H = 50;
const NODES: Node[] = [
  { id: "phn", label: "ฟินิเชียน", sub: "~1050 BCE", col: 0, y: 175, root: true, thai: true },
  { id: "greek", label: "กรีก", sub: "~800 BCE · เพิ่มสระ", col: 1, y: 70 },
  { id: "aram", label: "อราเมอิก", col: 1, y: 255, thai: true },
  { id: "latin", label: "ละติน", col: 2, y: 25 },
  { id: "abc", label: "ABC อังกฤษ", col: 3, y: 25 },
  { id: "cyr", label: "ซีริลลิก", sub: "รัสเซีย", col: 2, y: 105 },
  { id: "heb", label: "ฮีบรู", col: 2, y: 185 },
  { id: "arab", label: "อาหรับ", col: 2, y: 250 },
  { id: "brahmi", label: "พราหมี*", sub: "อินเดีย", col: 2, y: 330, thai: true },
  { id: "pallava", label: "ปัลลวะ", col: 3, y: 330, thai: true },
  { id: "khmer", label: "ขอมโบราณ", col: 4, y: 330, thai: true },
  { id: "skt", label: "สุโขทัย", col: 5, y: 330, thai: true },
  { id: "thai", label: "อักษรไทย", sub: "ปลายทางของเรา", col: 6, y: 330, thai: true },
];
const EDGES: [string, string][] = [
  ["phn", "greek"], ["phn", "aram"], ["greek", "latin"], ["latin", "abc"], ["greek", "cyr"],
  ["aram", "heb"], ["aram", "arab"], ["aram", "brahmi"], ["brahmi", "pallava"], ["pallava", "khmer"],
  ["khmer", "skt"], ["skt", "thai"],
];

function FamilyTree() {
  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
  return (
    <svg viewBox="0 0 1230 400" role="img" aria-labelledby="tree-title">
      <title id="tree-title">
        แผนผังวิวัฒนาการ: ฟินิเชียนแตกเป็นกรีก (ไปสู่ละติน ABC และซีริลลิก) และอราเมอิก (ไปสู่ฮีบรู อาหรับ และพราหมี
        ซึ่งต่อไปเป็นปัลลวะ ขอมโบราณ สุโขทัย และอักษรไทย)
      </title>
      {EDGES.map(([a, b]) => {
        const p = byId[a];
        const c = byId[b];
        const x1 = COL(p.col) + W;
        const y1 = p.y + H / 2;
        const x2 = COL(c.col);
        const y2 = c.y + H / 2;
        const mx = (x1 + x2) / 2;
        return (
          <path
            key={a + b}
            pathLength={1}
            style={{ "--d": `${p.col * 160 + 80}ms` } as React.CSSProperties}
            className={`tree-line${p.thai && c.thai ? " thai" : ""}`}
            d={`M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`}
          />
        );
      })}
      {NODES.map((n) => (
        <g
          key={n.id}
          className={`tree-node${n.root ? " root" : n.id === "thai" ? " thai" : ""}`}
          style={{ "--d": `${n.col * 160}ms` } as React.CSSProperties}
        >
          <rect x={COL(n.col)} y={n.y} width={W} height={H} rx="10" />
          <text x={COL(n.col) + W / 2} y={n.y + (n.sub ? 21 : 30)} textAnchor="middle" fontWeight="700">
            {n.label}
          </text>
          {n.sub && (
            <text className="yr" x={COL(n.col) + W / 2} y={n.y + 39} textAnchor="middle">
              {n.sub}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

function Wave() {
  return (
    <svg className="wave" viewBox="0 0 1200 36" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 18 Q 50 4 100 18 T 200 18 T 300 18 T 400 18 T 500 18 T 600 18 T 700 18 T 800 18 T 900 18 T 1000 18 T 1100 18 T 1200 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

const FACTS: { num: string; text: string; count?: number; prefix?: string; suffix?: string }[] = [
  { num: "~1050 ปีก่อน ค.ศ.", count: 1050, prefix: "~", suffix: " ปีก่อน ค.ศ.", text: "ช่วงเวลาที่อักษรถูกใช้แพร่หลาย" },
  { num: "22 ตัว", count: 22, suffix: " ตัว", text: "เป็นพยัญชนะทั้งหมด ไม่มีสระ (เรียกว่า abjad)" },
  { num: "ขวา → ซ้าย", text: "ทิศทางการเขียน" },
  { num: "2005", count: 2005, text: "ปีที่ UNESCO ขึ้นทะเบียนเป็นมรดกความทรงจำแห่งโลก" },
];

/** อักษรลอยขึ้นจาง ๆ ใน Hero (ตำแหน่ง/จังหวะตายตัว — ไม่สุ่ม ให้ server กับ client ตรงกัน) */
const FLOATERS = [
  { c: "𐤀", x: 6, d: 0, t: 14, s: 2.2 }, { c: "𐤌", x: 18, d: 4, t: 17, s: 1.6 }, { c: "𐤓", x: 29, d: 8, t: 15, s: 2.6 },
  { c: "𐤊", x: 42, d: 2, t: 19, s: 1.4 }, { c: "𐤔", x: 57, d: 6, t: 16, s: 2.0 }, { c: "𐤅", x: 68, d: 10, t: 18, s: 1.8 },
  { c: "𐤕", x: 79, d: 1, t: 15, s: 2.4 }, { c: "𐤁", x: 91, d: 7, t: 17, s: 1.6 },
];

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
    text: "ชาวฟินิเชียนทำสีย้อม \"ม่วงไทเรียน\" (Tyrian Purple) จากหอยทะเล สีนี้แพงมากจนกลายเป็นสีของกษัตริย์ ชื่อ Phoinikes ในภาษากรีกก็น่าจะเกี่ยวกับสีม่วงแดงนี้ (และเป็นที่มาของสีม่วงในเว็บนี้ด้วย)",
  },
  {
    icon: "𐤁",
    title: "\"Bible\" มาจากชื่อเมือง",
    text: "บิบลอสเป็นท่าค้ากระดาษปาปิรัส ชาวกรีกจึงเรียกหนังสือว่า biblion",
  },
  {
    icon: "𐤕",
    title: "จารึกที่เก่าที่สุดชิ้นหนึ่ง",
    text: "อยู่บนโลงศพกษัตริย์อาหิราม (Ahiram) แห่งบิบลอส อายุราว 1000 ปีก่อน ค.ศ. ปัจจุบันจัดแสดงที่พิพิธภัณฑ์แห่งชาติเบรุต",
  },
];

export default function Home() {
  return (
    <>
      <nav className="nav" aria-label="เมนูหลัก">
        <div className="wrap nav-inner">
          <a className="brand" href="#top">
            <span className="phn">𐤀𐤁</span>
            Phoenician
          </a>
          <ul className="nav-links">
            <li><a href="#history">ประวัติ</a></li>
            <li><a href="#letters">ตัวอักษร</a></li>
            <li><a href="#evolution">วิวัฒนาการ</a></li>
            <li><a href="#try">ลองเขียน</a></li>
            <li><a href="#voyage">เดินเรือ</a></li>
            <li><a href="#members">สมาชิก</a></li>
          </ul>
        </div>
      </nav>

      <main id="top">
        <header className="hero">
          <div className="hero-bg phn" aria-hidden="true">𐤀𐤁𐤂𐤃</div>
          <div className="floaters phn" aria-hidden="true">
            {FLOATERS.map((f, i) => (
              <span key={i} style={{ left: `${f.x}%`, animationDelay: `${f.d}s`, animationDuration: `${f.t}s`, fontSize: `${f.s}rem` }}>
                {f.c}
              </span>
            ))}
          </div>
          <div className="wrap hero-in">
            <span className="eyebrow">Phoenician Alphabet</span>
            <h1>อักษรฟินิเชียน</h1>
            <p className="sub">ต้นกำเนิดของ ABC และอักษรเกือบทั้งโลก</p>
            <p className="blurb">
              อักษร 22 ตัวที่ชาวเรือแห่งเมดิเตอร์เรเนียนคิดขึ้นเมื่อกว่า 3,000 ปีก่อน กลายเป็นบรรพบุรุษของอักษรกรีก ละติน ฮีบรู
              อาหรับ และ (อาจรวมถึง) อักษรไทย
            </p>
            <div className="cta">
              <a className="btn btn-primary" href="#letters">ดูตัวอักษรทั้ง 22 ตัว</a>
              <a className="btn btn-ghost" href="#try">ลองเขียนชื่อตัวเอง</a>
            </div>
          </div>
          <div className="sea" aria-hidden="true">
            <ShipImg className="ship" />
            <svg className="sea-waves" viewBox="0 0 1200 40" preserveAspectRatio="none">
              <path d="M0 14 Q 50 2 100 14 T 200 14 T 300 14 T 400 14 T 500 14 T 600 14 T 700 14 T 800 14 T 900 14 T 1000 14 T 1100 14 T 1200 14 V40 H0 Z" fill="#2e5a7e" opacity="0.85" />
              <path d="M0 22 Q 60 12 120 22 T 240 22 T 360 22 T 480 22 T 600 22 T 720 22 T 840 22 T 960 22 T 1080 22 T 1200 22 V40 H0 Z" fill="#22405f" />
            </svg>
          </div>
        </header>

        <section className="section" aria-label="ข้อมูลสำคัญ">
          <div className="wrap facts">
            {FACTS.map((f, i) => (
              <div className="fact" key={f.num} data-reveal="up" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                <div className="num">
                  {f.count ? (
                    <span data-count={f.count} data-prefix={f.prefix ?? ""} data-suffix={f.suffix ?? ""}>
                      {f.num}
                    </span>
                  ) : (
                    <span className="rtl-arrow">{f.num}</span>
                  )}
                </div>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <Wave />

        <section id="history" className="section">
          <div className="wrap history">
            <div data-reveal="left">
              <span className="eyebrow">History</span>
              <h2 className="section-title" data-reveal="up">ใครคือชาวฟินิเชียน</h2>
              <ul>
                <li>
                  ชนชาติเซมิติกที่อาศัยตามชายฝั่งเมดิเตอร์เรเนียนตะวันออก บริเวณ<strong>เลบานอน</strong>ในปัจจุบัน
                </li>
                <li>
                  นครรัฐสำคัญ: <strong>ไทร์ (Tyre), ไซดอน (Sidon), บิบลอส (Byblos)</strong> และอาณานิคมที่ใหญ่ที่สุดคือ{" "}
                  <strong>คาร์เธจ (Carthage)</strong> ในตูนิเซีย
                </li>
                <li>เป็นนักเดินเรือและพ่อค้าที่เก่งที่สุดในยุคนั้น เส้นทางการค้าช่วยพาตัวอักษรไปทั่วเมดิเตอร์เรเนียน</li>
                <li>
                  อักษรนี้เรียนง่าย เพราะตัวอักษร 1 ตัวแทนเสียง 1 เสียง ต่างจากไฮโรกลิฟิกหรือคูนิฟอร์มที่มีหลายร้อยตัว
                  พ่อค้าและคนธรรมดาจึงอ่านเขียนได้ ไม่ใช่เฉพาะอาลักษณ์
                </li>
              </ul>
            </div>
            <figure className="map-card" data-reveal="right">
              <MedMap />
              <figcaption>นครรัฐฟินิเชียนและอาณานิคมคาร์เธจ (แผนที่โดยประมาณ)</figcaption>
            </figure>
          </div>
        </section>

        <Wave />

        <section id="letters" className="section letters-section">
          <div className="wrap">
            <span className="eyebrow">The 22 Letters</span>
            <h2 className="section-title" data-reveal="up">ตัวอักษรทั้ง 22 ตัว</h2>
            <p className="hint">ชี้หรือแตะที่การ์ดเพื่อพลิกดูความหมาย และตัวอักษรละตินที่สืบทอดมา</p>
            <LetterGrid />
          </div>
        </section>

        <Wave />

        <section id="evolution" className="section">
          <div className="wrap">
            <span className="eyebrow">Evolution</span>
            <h2 className="section-title" data-reveal="up">จากฟินิเชียนสู่อักษรไทย</h2>
            <p className="lead">
              อักษรฟินิเชียนแตกออกเป็นสองสายใหญ่ สายกรีกกลายเป็นอักษรของยุโรป ส่วนสายอราเมอิกเดินทางไปตะวันออก
              และ (อาจ) ไปไกลถึงอักษรไทย
            </p>
            <div className="tree-card" data-reveal="tree">
              <FamilyTree />
            </div>
            <p className="swipe-hint">ปัดซ้าย-ขวาเพื่อดูแผนผังทั้งหมด</p>
            <div className="legend">
              <span className="l-thai">เส้นทางสู่อักษรไทย</span>
              <span>สายอื่น ๆ</span>
            </div>
            <p className="footnote">
              * นักวิชาการหลายท่านเชื่อว่าอักษรพราหมีพัฒนามาจากอักษรอราเมอิก แต่ยังไม่ได้ข้อสรุปเด็ดขาด
            </p>
          </div>
        </section>

        <Wave />

        <section className="section" aria-labelledby="fun-title">
          <div className="wrap">
            <span className="eyebrow">Fun Facts</span>
            <h2 id="fun-title" className="section-title" data-reveal="up">เกร็ดน่ารู้</h2>
            <div className="fun">
              {FUN.map((f, i) => (
                <article
                  key={f.title}
                  className={f.img ? "has-img" : undefined}
                  data-reveal="pop"
                  style={{ "--d": `${i * 110}ms` } as React.CSSProperties}
                >
                  {f.img && (
                    <Image className="fun-img" src={f.img} alt="หอยมิวเร็กซ์ ผ้าย้อมสีม่วงไทเรียน และถ้วยน้ำย้อม" width={900} height={507} />
                  )}
                  <span className="badge phn" aria-hidden="true">{f.icon}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="try" className="section try">
          <div className="wrap">
            <span className="eyebrow">Try it</span>
            <h2 className="section-title" data-reveal="up">ลองเขียนชื่อตัวเอง</h2>
            <p className="lead">พิมพ์ชื่อภาษาอังกฤษ แล้วดูว่าถ้าเขียนด้วยอักษรฟินิเชียนจะเป็นอย่างไร</p>
            <NameConverter />
          </div>
        </section>

        <Voyage />

        {/* สมาชิกบ้าน Phoenician (จาก feat/members-section) */}
        <div className="members-wrap">
          <PhoMembersSection />
        </div>
      </main>

      <ScrollFx />
      <footer className="footer">
        <span className="phn" aria-hidden="true">𐤕</span>
        จัดทำโดย {TEAM_NAME} · Workshop House · Young Webmaster Camp 21
      </footer>
    </>
  );
}
