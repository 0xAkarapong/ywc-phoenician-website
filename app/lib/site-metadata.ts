export const SITE_NAME = "Phoenician: A Story of Letters";

export const SITE_TITLE = `${SITE_NAME} | อักษรที่ออกเดินทาง`;

export const SITE_DESCRIPTION =
  "ออกเดินทางสู่โลกของชาวฟินิเชียน สำรวจอารยธรรมนักเดินเรือ ฟังเสียงพยัญชนะ 22 ตัวที่ต่อยอดสู่อักษรกรีก ละติน และไทย พร้อมสลักชื่อของคุณลงแผ่นหิน";

export const SITE_KEYWORDS = [
  "Phoenician",
  "Phoenician: A Story of Letters",
  "Phoenician alphabet",
  "YWC21",
  "House Phoenician",
  "อักษรฟินิเชียน",
  "พยัญชนะ 22 ตัว",
  "ประวัติศาสตร์ตัวอักษร",
  "อารยธรรมฟินิเชียน",
];

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function getSiteUrl(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    "http://localhost:3000";

  return new URL(normalizeUrl(raw));
}
