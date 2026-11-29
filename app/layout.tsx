import type { Metadata } from "next";
import { Geist_Mono, Noto_Sans_Phoenician, Noto_Sans_Thai, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const phoenician = Noto_Sans_Phoenician({
  variable: "--font-phoenician",
  weight: "400",
  subsets: ["phoenician"],
});

const display = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const thai = Noto_Sans_Thai({
  variable: "--font-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ส่วนสมาชิก (PhoMembersSection): พิมพ์ตัวละตินแล้วแสดงเป็นอักษรฟินิเชียน — สร้างจาก Noto Sans Phoenician (OFL, app/fonts/OFL.txt)
const phoLatin = localFont({
  src: "./fonts/YWCPhoenician-Regular.woff2",
  variable: "--font-ywc-phoenician",
  display: "swap",
});

export const metadata: Metadata = {
  title: "อักษรฟินิเชียน — ต้นกำเนิดของ ABC",
  description:
    "อักษร 22 ตัวของชาวเรือแห่งเมดิเตอร์เรเนียน บรรพบุรุษของอักษรกรีก ละติน ฮีบรู อาหรับ และ (อาจรวมถึง) อักษรไทย",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${phoenician.variable} ${display.variable} ${thai.variable} ${geistMono.variable} ${phoLatin.variable}`} suppressHydrationWarning>
      <head>
        {/* มี JS = ซ่อนของที่จะ animate ตอนเลื่อนมาถึง (ไม่มี JS ก็เห็นครบ) */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
