import type { Metadata } from "next";
import {
  Geist_Mono,
  Inter,
  Noto_Sans_Phoenician,
  Noto_Sans_Thai,
  Playfair_Display,
} from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
});

const notoPhoenician = Noto_Sans_Phoenician({
  variable: "--font-phoenician",
  subsets: ["phoenician", "latin"],
  weight: ["400"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Gimmick font: type Latin letters, renders Phoenician glyphs.
// Built from Noto Sans Phoenician (OFL, see app/fonts/OFL.txt).
const phoLatin = localFont({
  src: "./fonts/YWCPhoenician-Regular.woff2",
  variable: "--font-ywc-phoenician",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Phoenician: The Mother of Modern Alphabets | ภาษาฟินิเชีย มารดาแห่งระบบอักษรโลก",
  description:
    "นิทรรศการดิจิทัลเพื่อการศึกษาทางประวัติศาสตร์ ภาษาศาสตร์ และจารึกวิทยา โดยมุ่งสำรวจวิวัฒนาการจากระบบบันทึกเสียงแห่งชายฝั่งลิแวนต์ สู่อักขรวิธีสากลของมนุษยชาติ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${notoSansThai.variable} ${inter.variable} ${playfairDisplay.variable} ${notoPhoenician.variable} ${geistMono.variable} ${phoLatin.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface font-body-md text-body-md text-on-surface antialiased min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
