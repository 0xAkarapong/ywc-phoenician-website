const SOURCES = [
  {
    href: "https://oracc2.museum.upenn.edu/saao/aebp/essentials/countries/phoenicians/index.html",
    label: "UCL / ORACC · นครรัฐฟินิเชียน",
  },
  {
    href: "https://mnamon.sns.it/index.php?id=23&lang=en&page=Scrittura",
    label: "Mnamon · ระบบการเขียน",
  },
  {
    href: "https://www.metmuseum.org/essays/the-phoenicians-1500-300-b-c",
    label: "The Met · ศิลปะและอารยธรรม",
  },
];

export function Sources() {
  return (
    <section className="sources">
      <h2>อ่านต่อจากหลักฐาน</h2>
      <p>
        เรื่องราวนี้เป็นบทนำสู่โลกฟินิเชียน
        สำรวจรายละเอียดเพิ่มเติมจากแหล่งข้อมูลเหล่านี้
      </p>
      <div>
        {SOURCES.map((source) => (
          <a
            key={source.href}
            href={source.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {source.label}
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
    <footer>
      <a className="brand" href="#home">
        PHOENICIAN
      </a>
      <span>อักษรที่ออกเดินทาง และยังเดินทางอยู่</span>
      <a href="#home">กลับสู่จุดเริ่มต้น</a>
    </footer>
  );
}
