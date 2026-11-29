import type { Metadata } from "next";
import { Geist_Mono, Jost, Noto_Sans_Thai } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Gimmick font: type Latin letters, renders Phoenician glyphs.
// Built from Noto Sans Phoenician (OFL, see app/fonts/OFL.txt).
const phoenician = localFont({
  src: "./fonts/YWCPhoenician-Regular.woff2",
  variable: "--font-ywc-phoenician",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Phoenician (PHO) — YWC21",
  description:
    "Young Webmaster Camp 21 — House Phoenician members.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${jost.variable} ${notoSansThai.variable} ${geistMono.variable} ${phoenician.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-pho-cream text-pho-indigo selection:bg-pho-tyrian selection:text-pho-cream">
        {children}
      </body>
    </html>
  );
}
