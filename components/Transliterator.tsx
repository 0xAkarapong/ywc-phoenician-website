"use client";

import { useMemo, useState } from "react";

const CONSONANT_MAP: Record<string, string> = {
  b: "𐤁",
  c: "𐤂",
  d: "𐤃",
  f: "𐤅",
  g: "𐤂",
  h: "𐤇",
  j: "𐤉",
  k: "𐤊",
  l: "𐤋",
  m: "𐤌",
  n: "𐤍",
  p: "𐤐",
  q: "𐤒",
  r: "𐤓",
  s: "𐤔",
  t: "𐤕",
  v: "𐤅",
  w: "𐤅",
  x: "𐤎",
  y: "𐤉",
  z: "𐤆",
};

const VOWEL_APPROX_MAP: Record<string, string> = {
  a: "𐤀",
  e: "𐤄",
  i: "𐤉",
  o: "𐤏",
  u: "𐤅",
};

const PRESETS = ["PHOENICIA", "BYBLOS", "TYRE", "CARTHAGE", "BANGKOK"];

export function Transliterator() {
  const [input, setInput] = useState("PHOENICIA");
  const [includeVowels, setIncludeVowels] = useState(false);
  const [copied, setCopied] = useState(false);

  const phoenicianOutput = useMemo(() => {
    const cleaned = input.toLowerCase();
    let result = "";
    for (let i = 0; i < cleaned.length; i += 1) {
      const ch = cleaned[i];
      const next = cleaned[i + 1];

      // Handle common digraphs
      if (ch === "s" && next === "h") {
        result += "𐤔";
        i += 1;
        continue;
      }
      if (ch === "t" && next === "h") {
        result += "𐤕";
        i += 1;
        continue;
      }
      if (ch === "p" && next === "h") {
        result += "𐤐";
        i += 1;
        continue;
      }

      if (CONSONANT_MAP[ch]) {
        result += CONSONANT_MAP[ch];
      } else if (VOWEL_APPROX_MAP[ch]) {
        if (includeVowels) {
          result += VOWEL_APPROX_MAP[ch];
        }
      } else if (ch === " ") {
        result += " ";
      }
    }
    return result.trim();
  }, [input, includeVowels]);

  const handleCopy = async () => {
    if (!phoenicianOutput) return;
    try {
      await navigator.clipboard.writeText(phoenicianOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="transliterator"
      className="bg-indigo py-16 text-parchment md:py-24"
    >
      <div className="mx-auto w-full max-w-5xl px-6">
        <div className="mb-10 text-center">
          <span className="inline-block rounded-full bg-burlywood/20 px-3 py-1 text-xs font-semibold tracking-wider text-burlywood uppercase">
            ทดลองเขียนอักษรฟินิเชียน
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            แปลงคำเป็นอักษรฟินิเชียน (ขวาไปซ้าย)
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-parchment/80 md:text-base">
            ระบบอักษรฟินิเชียนเป็น <strong>Abjad</strong> ที่เขียนเฉพาะพยัญชนะและอ่านจากขวาไปซ้าย
            ลองพิมพ์ชื่อเมืองโบราณหรือชื่อของคุณด้วยตัวอักษรภาษาอังกฤษ
          </p>
        </div>

        <div className="rounded-3xl border border-parchment/15 bg-parchment-light/5 p-6 backdrop-blur-sm md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-parchment/65">ตัวอย่าง:</span>
              {PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setInput(preset)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                    input.toUpperCase() === preset
                      ? "bg-burlywood text-indigo"
                      : "bg-parchment/10 text-parchment/85 hover:bg-parchment/20"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-2 text-xs text-parchment/85 cursor-pointer">
              <input
                type="checkbox"
                checked={includeVowels}
                onChange={(e) => setIncludeVowels(e.target.checked)}
                className="h-4 w-4 rounded accent-burlywood"
              />
              เทียบสระใกล้เคียง (Matres Lectionis)
            </label>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="latin-input"
                className="mb-2 block text-xs font-medium text-parchment/70"
              >
                ข้อความภาษาอังกฤษ (Latin)
              </label>
              <input
                id="latin-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="พิมพ์คำภาษาอังกฤษ..."
                className="w-full rounded-2xl border border-parchment/20 bg-indigo/80 px-4 py-4 font-mono text-lg text-parchment placeholder:text-parchment/40 focus:border-burlywood focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-parchment/70">
                  ผลลัพธ์อักษรฟินิเชียน (RTL ←)
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!phoenicianOutput}
                  className="rounded-lg bg-parchment/10 px-2.5 py-1 text-xs font-medium text-burlywood transition hover:bg-parchment/20 disabled:opacity-40 cursor-pointer"
                >
                  {copied ? "คัดลอกแล้ว ✓" : "คัดลอก"}
                </button>
              </div>
              <div
                dir="rtl"
                className="flex min-h-[62px] items-center justify-start overflow-x-auto rounded-2xl border border-burlywood/35 bg-tyrian-purple/35 px-5 py-3 font-phoenician text-3xl tracking-widest text-burlywood"
              >
                {phoenicianOutput || (
                  <span dir="ltr" className="font-sans text-sm text-parchment/45">
                    พิมพ์ตัวอักษรเพื่อดูผลลัพธ์...
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
