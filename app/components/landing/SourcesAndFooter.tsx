import { LuArrowUp, LuBookOpen, LuExternalLink } from "react-icons/lu";
import { BrandMark } from "./BrandMark";
import { TitleSection } from "./TitleSection";

const SOURCES = [
  {
    href: "https://oracc2.museum.upenn.edu/saao/aebp/essentials/countries/phoenicians/index.html",
    label: "UCL / ORACC · นครรัฐฟินิเชียน",
    domain: "oracc2.museum.upenn.edu",
  },
  {
    href: "https://mnamon.sns.it/index.php?id=23&lang=en&page=Scrittura",
    label: "Mnamon · ระบบการเขียน",
    domain: "mnamon.sns.it",
  },
  {
    href: "https://www.metmuseum.org/essays/the-phoenicians-1500-300-b-c",
    label: "The Met · ศิลปะและอารยธรรม",
    domain: "metmuseum.org",
  },
];

export function Sources() {
  return (
    <section className="sources">
      <TitleSection
        variant="light"
        compact
        title="อ่านต่อจากหลักฐาน"
        description="เรื่องราวนี้เป็นบทนำสู่โลกฟินิเชียน สำรวจรายละเอียดเพิ่มเติมจากแหล่งข้อมูลเหล่านี้"
      />
      <div className="sources-grid">
        {SOURCES.map((source) => (
          <a
            key={source.href}
            className="source-card"
            href={source.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="source-card-badge" aria-hidden="true">
              <LuBookOpen size={17} strokeWidth={2} />
            </span>
            <span className="source-card-body">
              <span className="source-card-title">{source.label}</span>
              <span className="source-card-domain">{source.domain}</span>
            </span>
            <span className="source-card-ext" aria-hidden="true">
              <LuExternalLink size={15} strokeWidth={2} />
            </span>
          </a>
        ))}
      </div>
      <p className="image-credit">
        ภาพประกอบจากไฟล์ที่ผู้ใช้ให้มา ภาพเมืองและตลาดเป็นภาพจำลอง
        ไม่ใช่ภาพถ่ายร่วมสมัยกับอารยธรรม
      </p>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <BrandMark ariaLabel="Phoenician กลับสู่ด้านบน" />
      <p className="footer-tagline">อักษรที่ออกเดินทาง และยังเดินทางอยู่</p>
      <a className="footer-top-link" href="#home">
        <span>กลับสู่จุดเริ่มต้น</span>
        <LuArrowUp size={13} strokeWidth={2.2} aria-hidden="true" />
      </a>
    </footer>
  );
}
