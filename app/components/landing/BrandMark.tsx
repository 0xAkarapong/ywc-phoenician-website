interface BrandMarkProps {
  href?: string;
  ariaLabel?: string;
  className?: string;
  onClick?: () => void;
}

/** ตราสัญลักษณ์หลักของเว็บ (ใช้ร่วมกันทั้ง Header และ Footer) */
export function BrandMark({
  href = "#home",
  ariaLabel = "Phoenician หน้าแรก",
  className,
  onClick,
}: BrandMarkProps) {
  return (
    <a
      className={className ? `brand ${className}` : "brand"}
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <span className="brand-symbol glyph" aria-hidden="true">
        𐤀
      </span>
      <span className="brand-copy">
        <span className="brand-title">PHOENICIAN</span>
        <span className="brand-sub">A STORY OF LETTERS</span>
      </span>
    </a>
  );
}
