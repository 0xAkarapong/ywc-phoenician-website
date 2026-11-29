"use client";

import { useMemo, useState } from "react";
import { PHOENICIAN_LETTERS, type PhoenicianLetter } from "@/lib/phoenician-data";

export function AlphabetExplorer() {
  const [selected, setSelected] = useState<PhoenicianLetter>(PHOENICIAN_LETTERS[0]);
  const [query, setQuery] = useState("");

  const filteredLetters = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PHOENICIAN_LETTERS;
    return PHOENICIAN_LETTERS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.nameTh.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.meaningTh.toLowerCase().includes(q) ||
        item.latin.toLowerCase().includes(q) ||
        item.soundTh.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section id="alphabet" className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-block rounded-full bg-tyrian-purple/10 px-3 py-1 text-xs font-semibold tracking-wider text-tyrian-purple uppercase">
            22 พยัญชนะ (Abjad)
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-indigo md:text-4xl">
            สำรวจอักษรฟินิเชียนทั้ง 22 ตัว
          </h2>
          <p className="mt-2 max-w-2xl text-base text-indigo/80">
            คลิกเลือกตัวอักษรเพื่อดูความหมายดั้งเดิม การออกเสียง และวิวัฒนาการสู่อักษรกรีก ละติน ฮีบรู และอาหรับ
          </p>
        </div>

        <div className="w-full md:w-72">
          <label htmlFor="letter-search" className="sr-only">
            ค้นหาตัวอักษร
          </label>
          <input
            id="letter-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหา เช่น Aleph, A, น้ำ, บ้าน..."
            className="w-full rounded-xl border border-indigo/20 bg-parchment-light px-4 py-2.5 text-sm text-indigo placeholder:text-indigo/45 focus:border-tyrian-purple focus:outline-none focus:ring-2 focus:ring-tyrian-purple/20"
          />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* 22-Letter Grid */}
        <div className="lg:col-span-7">
          {filteredLetters.length === 0 ? (
            <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-indigo/25 bg-parchment-light/60 p-8 text-center text-indigo/70">
              ไม่พบตัวอักษรที่ตรงกับ &ldquo;{query}&rdquo;
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
              {filteredLetters.map((letter) => {
                const isActive = selected.order === letter.order;
                return (
                  <button
                    key={letter.order}
                    type="button"
                    onClick={() => setSelected(letter)}
                    className={`group relative flex flex-col items-center justify-between rounded-2xl border p-3.5 text-center transition-all cursor-pointer ${
                      isActive
                        ? "border-tyrian-purple bg-tyrian-purple text-parchment shadow-lg shadow-tyrian-purple/20 -translate-y-0.5"
                        : "border-indigo/15 bg-parchment-light text-indigo hover:border-burlywood hover:bg-burlywood/20 hover:-translate-y-0.5"
                    }`}
                  >
                    <span
                      className={`self-start font-mono text-[11px] ${
                        isActive ? "text-burlywood" : "text-indigo/50"
                      }`}
                    >
                      {String(letter.order).padStart(2, "0")}
                    </span>

                    <span
                      className="my-2 font-phoenician text-4xl leading-none"
                      aria-hidden="true"
                    >
                      {letter.glyph}
                    </span>

                    <div className="w-full">
                      <p className="truncate text-xs font-semibold">{letter.name}</p>
                      <p
                        className={`truncate text-[11px] ${
                          isActive ? "text-parchment/80" : "text-indigo/60"
                        }`}
                      >
                        {letter.nameTh}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Inspector Panel */}
        <div className="lg:col-span-5">
          <div className="sticky top-6 overflow-hidden rounded-3xl border border-indigo/15 bg-parchment-light shadow-xl shadow-indigo/5">
            <div className="flex items-center justify-between bg-indigo px-6 py-5 text-parchment">
              <div>
                <p className="font-mono text-xs tracking-widest text-burlywood uppercase">
                  ลำดับที่ {selected.order} · {selected.unicode}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold">
                  {selected.name}{" "}
                  <span className="font-sans text-lg font-normal text-parchment/85">
                    ({selected.nameTh})
                  </span>
                </h3>
              </div>
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-tyrian-purple text-5xl text-burlywood shadow-inner font-phoenician">
                {selected.glyph}
              </div>
            </div>

            <div className="space-y-6 p-6">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-parchment p-4">
                  <p className="text-xs font-medium text-indigo/60">ความหมายดั้งเดิม</p>
                  <p className="mt-1 text-base font-semibold text-indigo">
                    {selected.meaningTh}
                  </p>
                  <p className="text-xs text-indigo/65">{selected.meaning}</p>
                </div>
                <div className="rounded-2xl bg-parchment p-4">
                  <p className="text-xs font-medium text-indigo/60">ค่าเสียง (IPA)</p>
                  <p className="mt-1 font-mono text-base font-semibold text-tyrian-purple">
                    {selected.ipa}
                  </p>
                  <p className="text-xs text-indigo/75">{selected.soundTh}</p>
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs font-semibold tracking-wider text-indigo/60 uppercase">
                  อักษรลูกหลานในระบบอื่น
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-indigo/10 bg-white/70 px-3.5 py-2.5">
                    <span className="block text-[11px] text-indigo/55">กรีก (Greek)</span>
                    <span className="text-sm font-semibold text-indigo">{selected.greek}</span>
                  </div>
                  <div className="rounded-xl border border-indigo/10 bg-white/70 px-3.5 py-2.5">
                    <span className="block text-[11px] text-indigo/55">ละติน (Latin)</span>
                    <span className="text-sm font-semibold text-indigo">{selected.latin}</span>
                  </div>
                  <div className="rounded-xl border border-indigo/10 bg-white/70 px-3.5 py-2.5">
                    <span className="block text-[11px] text-indigo/55">ฮีบรู (Hebrew)</span>
                    <span className="text-base font-semibold text-indigo">{selected.hebrew}</span>
                  </div>
                  <div className="rounded-xl border border-indigo/10 bg-white/70 px-3.5 py-2.5">
                    <span className="block text-[11px] text-indigo/55">อาหรับ (Arabic)</span>
                    <span className="text-base font-semibold text-indigo">{selected.arabic}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border-l-4 border-moss-green bg-moss-green/10 p-4">
                <p className="text-xs font-semibold text-moss-green uppercase">
                  เกร็ดประวัติศาสตร์
                </p>
                <p className="mt-1 text-sm leading-relaxed text-indigo/90">
                  {selected.noteTh}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
