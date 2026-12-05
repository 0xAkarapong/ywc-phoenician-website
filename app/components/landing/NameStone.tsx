"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LuCheck, LuCopy, LuEye, LuHammer } from "react-icons/lu";
import { toPhoenician } from "@/app/lib/to-phoenician";
import { TitleSection } from "./TitleSection";

// Ported from branch noom (app/name-converter.tsx) into the ati layout.

const SAMPLE_NAMES = ["Noom", "Athi", "Phoenician", "Tyre"] as const;

/**
 * ลองเขียนชื่อ: พิมพ์ชื่อภาษาอังกฤษ → ดูตัวอย่างแบบ real-time → กด Enter = สลักลงแผ่นหิน
 * แล้วเอาเมาส์/นิ้วขูดฝุ่นออกเพื่อเผยชื่อที่สลักเป็นอักษรฟินิเชียน
 */
function NameConverter() {
  const [name, setName] = useState("");
  const [noVowels, setNoVowels] = useState(false);
  const [carved, setCarved] = useState<{ latin: string; phn: string; key: number } | null>(null);
  const [copied, setCopied] = useState<"" | "ok" | "fail">("");
  const inputId = useId();
  const preview = toPhoenician(name, noVowels).trim();

  function carve(e?: React.FormEvent) {
    e?.preventDefault();
    if (!preview) return;
    setCarved({ latin: name.trim(), phn: preview, key: Date.now() });
  }

  function selectSample(sample: string) {
    setName(sample);
    const phn = toPhoenician(sample, noVowels).trim();
    if (phn) {
      setCarved({ latin: sample, phn, key: Date.now() });
    }
  }

  async function copy() {
    const text = carved?.phn ?? preview;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    setTimeout(() => setCopied(""), 2000);
  }

  return (
    <div className="converter">
      <form onSubmit={carve}>
        <label className="field" htmlFor={inputId}>
          พิมพ์ชื่อภาษาอังกฤษของคุณ แล้วกด Enter เพื่อสลักลงแผ่นหิน
        </label>
        <div className="input-row">
          <input
            id={inputId}
            type="text"
            value={name}
            maxLength={24}
            placeholder="เช่น Noom"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="go"
            onChange={(e) => setName(e.target.value)}
          />
          <button type="submit" className="ns-btn btn-carve" disabled={!preview}>
            <LuHammer aria-hidden="true" />
            <span>สลักลงหิน</span>
          </button>
        </div>
      </form>

      <div className="sample-row" role="group" aria-label="ลองชื่อตัวอย่าง">
        <span className="sample-label">ลองชื่อตัวอย่าง</span>
        <div className="sample-chips">
          {SAMPLE_NAMES.map((sample) => {
            const isActive = name.trim().toLowerCase() === sample.toLowerCase();
            return (
              <button
                key={sample}
                type="button"
                className={`sample-chip${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => selectSample(sample)}
              >
                {sample}
              </button>
            );
          })}
        </div>
      </div>

      <div className="preview" aria-live="polite">
        <span className="preview-label">ตัวอย่าง:</span>
        {preview ? <span className="glyph preview-text">{preview}</span> : <span className="preview-empty">พิมพ์ชื่อเพื่อดูตัวอย่าง (อ่านจากขวาไปซ้าย)</span>}
      </div>

      {carved && <ScratchStone key={carved.key} latin={carved.latin} phn={carved.phn} />}

      <div className="controls">
        <label className="toggle">
          <input type="checkbox" checked={noVowels} onChange={(e) => setNoVowels(e.target.checked)} />
          โหมดดั้งเดิม (ตัดสระ a e i o u)
        </label>
        <button type="button" className="ns-btn btn-copy" onClick={copy} disabled={!(carved?.phn ?? preview)}>
          {copied === "ok" ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
          <span>{copied === "ok" ? "คัดลอกแล้ว" : copied === "fail" ? "คัดลอกไม่สำเร็จ" : "คัดลอก"}</span>
        </button>
      </div>
      <p className="note">เป็นการแปลงเสียงแบบประมาณ เพื่อความสนุกเท่านั้น</p>
    </div>
  );
}

/** แผ่นหินที่มีฝุ่นปิดอยู่ — ขูดด้วย pointer (เมาส์/นิ้ว/ปากกา) เพื่อเผยจารึก · ขูดเกิน ~55% = เผยทั้งหมดเอง */
function ScratchStone({ latin, phn }: { latin: string; phn: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [started, setStarted] = useState(false);


  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = wrap.getBoundingClientRect();
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.scale(dpr, dpr);

    // ฝุ่นทับแผ่นหินจริง (public/img/stone.webp): วาดหินลง canvas แล้วทาฝุ่นเฉพาะบนเนื้อหิน (source-atop)
    // ใต้ canvas คือหินเดียวกันที่สลักชื่อไว้แล้ว (CSS background + .stone-carving) — ขูดฝุ่นออก = เห็นจารึก
    let ready = false;
    let initialOpaque = 0;
    const opaqueCount = () => {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let n = 0;
      for (let i = 3; i < data.length; i += 4 * 24) if (data[i] > 200) n++;
      return n;
    };
    const img = new window.Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, width, height);
      ctx.globalCompositeOperation = "source-atop";
      ctx.fillStyle = "rgba(205,186,150,0.62)";
      ctx.fillRect(0, 0, width, height);
      for (let i = 0; i < (width * height) / 22; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,248,235,${0.1 + Math.random() * 0.15})` : `rgba(90,70,45,${0.08 + Math.random() * 0.14})`;
        ctx.fillRect(Math.random() * width, Math.random() * height, 1 + Math.random() * 2.4, 1 + Math.random() * 2.4);
      }
      ctx.fillStyle = "rgba(60,45,28,0.7)";
      ctx.font = `600 ${Math.max(14, Math.min(19, width / 26))}px ${getComputedStyle(document.body).fontFamily}`;
      ctx.textAlign = "center";
      ctx.fillText("ใช้เมาส์หรือนิ้วขูดฝุ่นออก", width / 2, height / 2 + 6);

      ctx.globalCompositeOperation = "destination-out";
      // ต้องทึบ 100% — ไม่งั้นลบออกได้แค่บางส่วน
      ctx.strokeStyle = "#000";
      ctx.fillStyle = "#000";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = Math.max(26, width / 16);
      initialOpaque = opaqueCount();
      ready = true;
    };
    img.src = "/img/stone.webp";

    let last: { x: number; y: number } | null = null;
    let moves = 0;
    const pos = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    /** สัดส่วนเนื้อหินที่ขูดฝุ่นออกแล้ว (ไม่นับขอบรูปที่โปร่งใสอยู่แล้ว) */
    const clearedRatio = () => (initialOpaque ? 1 - opaqueCount() / initialOpaque : 0);
    const down = (e: PointerEvent) => {
      if (!ready) return;
      canvas.setPointerCapture(e.pointerId);
      last = pos(e);
      setStarted(true);
      ctx.beginPath();
      ctx.arc(last.x, last.y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
    };
    const move = (e: PointerEvent) => {
      if (!last) return;
      const p = pos(e);
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      last = p;
      if (++moves % 12 === 0 && clearedRatio() > 0.55) setRevealed(true);
    };
    const up = () => {
      last = null;
      if (ready && clearedRatio() > 0.55) setRevealed(true);
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    return () => {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div className="stone-area">
      <div ref={wrapRef} className={`stone${revealed ? " revealed" : ""}`}>
        <span className="shine" aria-hidden="true" />
        <div className="stone-carving">
          <svg
            className="carved-emblem"
            viewBox="0 0 192 114"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M188.144 12.7919C189.458 13.4346 190.655 14.333 191.678 15.4437C191.776 15.8138 190.374 15.1662 188.551 14.087C181.504 9.98232 174.038 6.81482 166.311 4.65141C162.552 3.5876 152.077 2.5392 158.822 3.97304C167.236 5.5148 170.391 7.39575 179.394 11.3272C179.688 11.4515 179.966 11.6174 180.221 11.8206C180.333 11.9285 180.123 11.8206 179.758 11.7127C173.541 8.83879 167.07 6.67913 160.449 5.26812C161.483 5.58142 162.491 5.98883 163.464 6.48611H163.632C164.44 6.73876 165.196 7.15727 165.862 7.71952C165.862 7.82744 163.899 7.88911 157.827 6.62487C155.022 6.02358 154.882 6.43986 157.448 6.94864C161.327 7.60985 165.13 8.7263 168.793 10.2788C169.744 10.6185 170.68 11.0095 171.597 11.4506C173.588 12.2831 175.019 13.2082 174.893 13.4549C173.614 13.3045 172.365 12.9351 171.191 12.3602H170.952C168.148 11.3118 168.905 11.8977 176.099 15.4437C176.561 15.6111 176.987 15.8843 177.347 16.2455C177.347 16.3534 176.73 16.1375 176.028 15.7984C169.753 12.8239 163.154 10.7511 156.396 9.6313C155.47 9.44171 154.533 9.32322 153.592 9.2767C153.592 9.2767 153.858 9.2767 157.799 10.2018C160.548 10.7303 163.224 11.6422 165.764 12.9153C166.03 13.0849 166.212 13.239 166.269 13.2699C166.325 13.3007 166.269 13.3624 165.848 13.2699C164.263 12.7919 160.491 12.0827 159.678 11.9285H159.594C154.667 11.2191 149.689 11.028 144.729 11.3581C139.57 11.6555 134.467 12.6762 129.543 14.3953C124.373 16.2705 119.396 18.7354 114.693 21.7496C108.552 25.7055 102.897 30.5085 97.8652 36.0417C92.6701 41.7081 87.9749 47.9028 83.8424 54.5428C82.8608 56.0846 79.0747 62.2516 79.0747 62.2516C78.2193 63.7934 77.3919 65.3352 76.5786 66.8769C75.7653 68.4187 74.98 70.053 74.2087 71.7643L71.8529 77.1142L67.2113 87.9066C67.2113 87.9066 45.0693 52.9702 44.9712 52.8469C44.9712 53.1861 22.6188 110.971 21.4269 113.947C18.2016 107.78 15.3129 101.983 13.2375 97.5117C11.9195 94.8449 10.7761 92.0781 9.81597 89.2325C9.75912 89.0466 9.7169 88.8558 9.68976 88.662C9.54954 87.7678 9.9562 88.0145 10.8537 89.0012C11.2603 89.3712 11.653 89.7721 12.0316 90.1884L11.3585 88.5078C8.98862 82.68 1.27608 63.5005 0.813323 61.1262C0.466166 59.737 0.194577 58.3264 0 56.9017H0.420684C1.36849 57.4139 2.26201 58.0396 3.08502 58.7673L3.58984 59.0602C3.33743 57.688 4.13673 56.9017 4.68362 57.7343L2.43997 52.446C2.01094 51.6421 1.66298 50.7891 1.40228 49.9021C1.01209 48.4425 0.749143 46.9454 0.617004 45.431C0.617004 45.3231 0.617004 45.1997 0.785278 45.2306C1.01591 45.3805 1.21251 45.5861 1.36021 45.8319C1.52639 46.0387 1.67649 46.2604 1.80894 46.4948L2.46802 47.497L3.11306 48.6841L2.98686 47.9441C2.98686 47.5895 2.63629 46.4794 2.49606 45.9706C2.35583 45.4618 2.7064 45.2614 3.23927 45.8319C4.66479 47.5919 5.92833 49.5027 7.01141 51.5364L6.68888 50.7809C4.37512 45.5081 4.44523 43.7967 6.85716 46.9419C8.75024 49.4088 20.3191 69.8988 20.3191 69.8988L41.4935 15.1354C42.5592 16.8159 65.9072 57.1484 65.9072 57.1484C65.9072 57.1484 67.4778 54.3887 68.5575 52.6465L69.8617 50.5497C70.4646 49.5784 71.0816 48.607 71.7407 47.6357C73.0215 45.7034 74.349 43.7916 75.7232 41.9004C76.5085 40.7903 77.3078 39.6802 78.1071 38.601C78.9064 37.5218 79.7758 36.458 80.6452 35.5175C84.8912 30.2444 89.5353 25.3756 94.5278 20.9633C99.6278 16.3929 105.15 12.4242 111.005 9.12252C115.967 6.33778 121.191 4.15615 126.584 2.61629C132.011 1.06137 137.581 0.192366 143.187 0.0261288C151.111 -0.185072 159.02 0.885034 166.661 3.20216C174.134 5.47733 181.343 8.6953 188.144 12.7919Z"
              fill="currentColor"
            />
          </svg>
          <span className="glyph carved">{phn}</span>
          <span className="carved-latin">{latin}</span>
        </div>
        <canvas ref={canvasRef} className="stone-dust" aria-hidden="true" />
      </div>
      <div className="stone-actions">
        <span className="stone-status" aria-live="polite">
          {revealed ? `เผยจารึกแล้ว: ${latin}` : started ? "ขูดต่ออีกนิด..." : "แผ่นหินพร้อมแล้ว ลองขูดดู"}
        </span>
        {!revealed && (
          <button type="button" className="ns-btn btn-ghost-light" onClick={() => setRevealed(true)}>
            <LuEye aria-hidden="true" />
            <span>เผยทั้งหมด</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function NameStone() {
  return (
    <section className="name-stone section-pad" id="try">
      <TitleSection
        variant="dark"
        title="ลองเขียนชื่อตัวเอง"
        description="พิมพ์ชื่อภาษาอังกฤษ แล้วดูว่าถ้าเขียนด้วยอักษรฟินิเชียนจะเป็นอย่างไร"
      />
      <NameConverter />
    </section>
  );
}
