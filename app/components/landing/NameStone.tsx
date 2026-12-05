"use client";

import { useEffect, useId, useRef, useState } from "react";
import { toPhoenician } from "@/app/lib/to-phoenician";

// Ported from branch noom (app/name-converter.tsx) into the ati layout.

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
            สลักลงหิน
          </button>
        </div>
      </form>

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
          {copied === "ok" ? "คัดลอกแล้ว" : copied === "fail" ? "คัดลอกไม่สำเร็จ" : "คัดลอก"}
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
            เผยทั้งหมด
          </button>
        )}
      </div>
    </div>
  );
}

export function NameStone() {
  return (
    <section className="name-stone section-pad" id="try">
      <div className="section-heading">
        <p className="eyebrow">WRITE YOUR NAME</p>
        <h2>ลองเขียนชื่อตัวเอง</h2>
        <p>พิมพ์ชื่อภาษาอังกฤษ แล้วดูว่าถ้าเขียนด้วยอักษรฟินิเชียนจะเป็นอย่างไร</p>
      </div>
      <NameConverter />
    </section>
  );
}
