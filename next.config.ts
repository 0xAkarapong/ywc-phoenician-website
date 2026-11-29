import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // หน้าเดียวแบบ static — build แล้วได้ out/ ไปเสิร์ฟด้วย Caddy (phoenician.kamnuantech.com)
  output: "export",
  images: { unoptimized: true },
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // cacheComponents / partialPrefetching เปิด PPR ซึ่งใช้กับ output: "export" ไม่ได้
  // (Invariant: PPR cannot be enabled in export mode) — หน้านี้ static ทั้งหน้า ไม่ต้องใช้
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
