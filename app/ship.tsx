/** เรือฟินิเชียน (gaulos): ลำเรือโค้ง หัวเรือรูปม้า ใบสี่เหลี่ยมลายม่วงไทเรียน */
export default function Ship({ className, width = 120, label }: { className?: string; width?: number; label?: string }) {
  return (
    <svg className={className} width={width} viewBox="0 0 120 90" aria-hidden="true">
      {/* เสาและใบเรือ */}
      <line x1="58" y1="8" x2="58" y2="62" stroke="#4a3048" strokeWidth="2.5" />
      <line x1="36" y1="12" x2="80" y2="12" stroke="#4a3048" strokeWidth="2" />
      <path d="M38 13 H78 Q80 34 76 52 H40 Q36 34 38 13 Z" fill="#f1ede3" stroke="#4a3048" strokeWidth="1.5" />
      {label ? (
        <text x="58" y="38" textAnchor="middle" fontSize={label.length > 5 ? 9 : 13} fill="#6d1349" className="phn" style={{ direction: "rtl" }}>
          {label}
        </text>
      ) : (
        <path d="M38.6 22 H78.6 M38.3 31 H79 M38.6 40 H78.4" stroke="#6d1349" strokeWidth="4" />
      )}
      {/* ลำเรือ + หัวม้า (หัวเรือ) + หางโค้ง (ท้ายเรือ) */}
      <path d="M10 60 Q60 82 104 60 L98 70 Q60 86 18 70 Z" fill="#8e3527" stroke="#4a3048" strokeWidth="1.5" />
      <path d="M104 60 Q112 50 108 40 Q116 38 116 46 Q118 52 110 54 Q108 58 104 60 Z" fill="#a3472a" stroke="#4a3048" strokeWidth="1.5" />
      <circle cx="112" cy="44" r="1.3" fill="#1e1e24" />
      <path d="M10 60 Q2 52 6 40 Q12 46 14 58 Z" fill="#a3472a" stroke="#4a3048" strokeWidth="1.5" />
      {/* แถบโล่ + พาย */}
      <path d="M18 64 Q60 78 98 64" fill="none" stroke="#e0be77" strokeWidth="2" strokeDasharray="5 4" />
      {[30, 44, 58, 72, 86].map((x) => (
        <line key={x} x1={x} y1="70" x2={x - 8} y2="86" stroke="#4a3048" strokeWidth="1.6" />
      ))}
    </svg>
  );
}
