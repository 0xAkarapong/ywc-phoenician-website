import Image from "next/image";

/** รูปเรือฟินิเชียน (public/img/ship.webp) หัวเรือหันขวา · อัตราส่วน 520 × 373 */
export const SHIP_SRC = "/img/ship.webp";
export const SHIP_RATIO = 373 / 520;
/** กึ่งกลางใบเรือ (สัดส่วนของรูป) — วางชื่อบนใบเรือ */
const SAIL = { x: 0.503, y: 0.44 };

/** เรือใน HTML (Hero) */
export function ShipImg({ className, width = 150 }: { className?: string; width?: number }) {
  return <Image className={className} src={SHIP_SRC} alt="" width={width} height={Math.round(width * SHIP_RATIO)} priority />;
}

/**
 * เรือใน SVG — จุดอ้างอิง (0,0) = กึ่งกลางท้องเรือ · west = หันหัวไปทางตะวันตก (กลับด้าน)
 * ชื่อบนใบเรือวาดแยก ไม่กลับด้านตามเรือ (ตัวอักษรไม่กลับหัว)
 */
export function ShipSvg({ width, west = false, label }: { width: number; west?: boolean; label?: string }) {
  const h = width * SHIP_RATIO;
  const sx = (west ? 1 - SAIL.x : SAIL.x) * width - width / 2;
  const sy = SAIL.y * h - h;
  const fs = Math.max(5, width / 11);
  return (
    <g aria-hidden="true">
      <image
        href={SHIP_SRC}
        width={width}
        height={h}
        transform={west ? `translate(${width / 2},${-h}) scale(-1,1)` : `translate(${-width / 2},${-h})`}
      />
      {label && (
        <g>
          <rect
            x={sx - (fs * Math.max(2, label.length) * 0.62) / 2 - 2}
            y={sy - fs * 0.85}
            width={fs * Math.max(2, label.length) * 0.62 + 4}
            height={fs * 1.35}
            rx={fs * 0.3}
            fill="#f6ecd6"
            opacity="0.92"
          />
          <text x={sx} y={sy + fs * 0.25} textAnchor="middle" fontSize={fs} fill="#6d1349" className="phn" style={{ direction: "rtl" }}>
            {label}
          </text>
        </g>
      )}
    </g>
  );
}
