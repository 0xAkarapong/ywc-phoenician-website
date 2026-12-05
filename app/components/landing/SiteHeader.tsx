const NAV_LINKS = [
  { href: "#civilization", label: "อารยธรรม" },
  { href: "#alphabet", label: "ตัวอักษร" },
  { href: "#legacy", label: "มรดกสู่โลก" },
  { href: "#facts", label: "เกร็ดน่ารู้" },
  { href: "#try", label: "เขียนชื่อ" },
  { href: "#members", label: "สมาชิกบ้าน" },
];

export function SiteHeader() {
  return (
    <header className="navigation">
      <a className="brand" href="#home" aria-label="Phoenician หน้าแรก">
        <span className="brand-symbol glyph" aria-hidden="true">
          𐤀
        </span>{" "}
        PHOENICIAN
        <span className="brand-sub">A STORY OF LETTERS</span>
      </a>
      <nav aria-label="เมนูหลัก">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="nav-action" href="#alphabet">
        สำรวจตัวอักษร{" "}
        <span className="glyph" aria-hidden="true">
          𐤁
        </span>
      </a>
    </header>
  );
}
