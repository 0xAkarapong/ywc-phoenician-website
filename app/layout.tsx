import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai, Outfit } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import "./phoenician.css";
import "./members.css";
import "./noom-features.css";
import "./landing-3d.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  // ไม่ใช้ fallback แบบ local(Arial) ที่ next/font สร้างให้: บน iOS Safari ฟอนต์นี้
  // ไม่มี unicode-range จึงแย่งข้อความไทยไป แล้วสระบน/วรรณยุกต์หายไป
  adjustFontFallback: false,
});

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  // เหตุผลเดียวกัน: ระหว่างรอฟอนต์โหลด ให้ใช้ฟอนต์ไทยของระบบแทน local(Arial)
  adjustFontFallback: false,
});

// Noto Sans Phoenician (OFL, see app/fonts/OFL.txt). Renders the Phoenician
// Unicode block, and also maps Latin A-Z to Phoenician letters.
const phoenicianGlyph = localFont({
  src: "./fonts/YWCPhoenician-Regular.woff2",
  variable: "--font-pho-glyph",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Phoenician | อักษรที่ออกเดินทาง",
  description:
    "ออกเดินทางสู่โลกของชาวฟินิเชียน สำรวจอารยธรรมนักเดินเรือและพยัญชนะ 22 ตัวที่ส่งต่อมรดกให้โลก",
};

export const viewport: Viewport = {
  themeColor: "#f2e8d5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${outfit.variable} ${notoSansThai.variable} ${phoenicianGlyph.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
