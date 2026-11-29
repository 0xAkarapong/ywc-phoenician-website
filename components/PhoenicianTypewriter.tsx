"use client";

import { useMemo, useState } from "react";

const PUNC_MAP: Record<string, string> = {
  a: "𐤀",
  b: "𐤁",
  g: "𐤂",
  d: "𐤃",
  h: "𐤄",
  w: "𐤅",
  v: "𐤅",
  z: "𐤆",
  e: "𐤄",
  c: "𐤊",
  k: "𐤊",
  l: "𐤋",
  m: "𐤌",
  n: "𐤍",
  s: "𐤎",
  o: "𐤏",
  p: "𐤐",
  f: "𐤐",
  q: "𐤒",
  r: "𐤓",
  t: "𐤕",
  y: "𐤉",
  i: "𐤉",
  u: "𐤅",
  j: "𐤉",
  x: "𐤎",
};

function transliterate(str: string): string {
  if (!str) return "𐤀";
  let res = "";
  const lower = str.toLowerCase();
  for (let i = 0; i < lower.length; i += 1) {
    const char = lower[i];
    if (PUNC_MAP[char]) {
      res += PUNC_MAP[char];
    } else if (char === " ") {
      res += " 𐤟 ";
    }
  }
  return res || "𐤀𐤁𐤂";
}

export function PhoenicianTypewriter() {
  const [value, setValue] = useState("BYBLOS");
  const output = useMemo(() => transliterate(value), [value]);

  return (
    <div className="p-space-lg rounded-xl bg-surface-container shadow-sm flex flex-col gap-space-md">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-xs">
        <div>
          <h4 className="font-title-md text-title-md text-primary">
            Phoenician Typewriter Simulator
          </h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            พิมพ์ภาษาอังกฤษเพื่อแปลงเป็นอักษรฟินิเชียแบบเรียลไทม์ (RTL)
          </p>
        </div>
        <span className="font-label-sm text-label-sm px-space-sm py-1 bg-surface rounded text-secondary font-mono">
          Live Inscriber
        </span>
      </div>
      <div className="flex flex-col sm:flex-row gap-space-md items-center">
        <input
          className="w-full sm:flex-1 p-space-md bg-surface text-primary rounded-lg shadow-inner outline-none focus:ring-2 focus:ring-secondary/40 font-title-md"
          id="typewriter-input"
          placeholder="พิมพ์คำภาษาอังกฤษ เช่น BYBLOS, TYRE, PEACE..."
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <div
          dir="rtl"
          className="w-full sm:w-auto p-space-md px-space-xl bg-primary-container text-tertiary-fixed rounded-lg text-center font-phoenician text-headline-lg tracking-widest select-all min-w-[200px]"
          id="typewriter-output"
        >
          {output}
        </div>
      </div>
    </div>
  );
}
