// "From Phoenician to Thai" family tree. Ported from branch noom (app/page.tsx FamilyTree) into the ati layout.
import type { CSSProperties } from "react";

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
            className={`tree-line${p.thai && c.thai ? " thai" : ""}`}
            d={`M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`}
          />
        );
      })}
      {NODES.map((n) => (
        <g
          key={n.id}
          className={`tree-node${n.root ? " root" : n.id === "thai" ? " thai" : n.thai ? " path" : ""}`}
          style={{ "--d": `${n.col * 160}ms` } as CSSProperties}
        >
          <rect x={COL(n.col)} y={n.y} width={W} height={H} rx="4" />
          <text x={COL(n.col) + W / 2} y={n.y + (n.sub ? 21 : 30)} textAnchor="middle" fontWeight="600">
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

export function ThaiLineage() {
  return (
    <section className="thai-lineage section-pad" id="lineage">
      <div className="section-heading">
        <p className="eyebrow">FROM 𐤀 TO ก</p>
        <h2>จากฟินิเชียนสู่อักษรไทย</h2>
        <p>
          อักษรฟินิเชียนแตกออกเป็นสองสายใหญ่ สายกรีกกลายเป็นอักษรของยุโรป ส่วนสายอราเมอิกเดินทางไปตะวันออก
          และ (อาจ) ไปไกลถึงอักษรไทย
        </p>
      </div>
      <div className="tree-card">
        <FamilyTree />
      </div>
      <p className="swipe-hint">ปัดซ้าย-ขวาเพื่อดูแผนผังทั้งหมด</p>
      <div className="lineage-legend">
        <span className="l-thai">เส้นทางสู่อักษรไทย</span>
        <span>สายอื่น ๆ</span>
      </div>
      <p className="lineage-footnote">
        * นักวิชาการหลายท่านเชื่อว่าอักษรพราหมีพัฒนามาจากอักษรอราเมอิก แต่ยังไม่ได้ข้อสรุปเด็ดขาด
      </p>
    </section>
  );
}
