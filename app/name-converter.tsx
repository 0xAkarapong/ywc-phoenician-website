"use client";

import { useEffect, useId, useRef, useState } from "react";
import { toPhoenician } from "./data";

/**
 * ลองเขียนชื่อ: พิมพ์ชื่อภาษาอังกฤษ → ดูตัวอย่างแบบ real-time → กด Enter = สลักลงแผ่นหิน
 * แล้วเอาเมาส์/นิ้วขูดฝุ่นออกเพื่อเผยชื่อที่สลักเป็นอักษรฟินิเชียน
 */
export default function NameConverter() {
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
          <button type="submit" className="btn btn-primary btn-carve" disabled={!preview}>
            สลักลงหิน
          </button>
        </div>
      </form>

      <div className="preview" aria-live="polite">
        <span className="preview-label">ตัวอย่าง:</span>
        {preview ? <span className="phn preview-text">{preview}</span> : <span className="preview-empty">พิมพ์ชื่อเพื่อดูตัวอย่าง (อ่านจากขวาไปซ้าย)</span>}
      </div>

      {carved && <ScratchStone key={carved.key} latin={carved.latin} phn={carved.phn} />}

      <div className="controls">
        <label className="toggle">
          <input type="checkbox" checked={noVowels} onChange={(e) => setNoVowels(e.target.checked)} />
          โหมดดั้งเดิม (ตัดสระ a e i o u)
        </label>
        <button type="button" className="btn btn-copy" onClick={copy} disabled={!(carved?.phn ?? preview)}>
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

  // ขูดเสร็จ → ส่งชื่อให้แผนที่เดินเรือ (voyage.tsx) แล้วหน้าเลื่อนไปที่แผนที่
  useEffect(() => {
    if (revealed) window.dispatchEvent(new CustomEvent("phn:revealed", { detail: { latin, phn } }));
  }, [revealed, latin, phn]);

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

    // ผิวหินหยาบ: ไล่สี + จุดกรวด + รอยแตก
    const g = ctx.createLinearGradient(0, 0, width, height);
    g.addColorStop(0, "#b9ab95");
    g.addColorStop(0.5, "#a89880");
    g.addColorStop(1, "#968670");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < (width * height) / 18; i++) {
      const shade = Math.random();
      ctx.fillStyle = shade > 0.5 ? `rgba(255,248,235,${0.08 + Math.random() * 0.12})` : `rgba(60,48,36,${0.06 + Math.random() * 0.12})`;
      ctx.fillRect(Math.random() * width, Math.random() * height, 1 + Math.random() * 2.4, 1 + Math.random() * 2.4);
    }
    ctx.strokeStyle = "rgba(70,56,42,0.35)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      let x = Math.random() * width;
      let y = Math.random() * height;
      ctx.moveTo(x, y);
      for (let j = 0; j < 6; j++) {
        x += (Math.random() - 0.5) * 60;
        y += (Math.random() - 0.5) * 30;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(40,32,24,0.55)";
    ctx.font = `600 ${Math.max(14, Math.min(18, width / 28))}px ${getComputedStyle(document.body).fontFamily}`;
    ctx.textAlign = "center";
    ctx.fillText("ใช้เมาส์หรือนิ้วขูดตรงนี้", width / 2, height / 2 + 6);

    ctx.globalCompositeOperation = "destination-out";
    // ต้องทึบ 100% — ไม่งั้นลบออกได้แค่บางส่วน (ค่าโปร่งใสจากรอยแตกด้านบนค้างอยู่)
    ctx.strokeStyle = "#000";
    ctx.fillStyle = "#000";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(26, width / 18);

    let last: { x: number; y: number } | null = null;
    let moves = 0;
    const pos = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const clearedRatio = () => {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let clear = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += 4 * 24) {
        total++;
        if (data[i] < 40) clear++;
      }
      return clear / total;
    };
    const down = (e: PointerEvent) => {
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
      if (clearedRatio() > 0.55) setRevealed(true);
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
          <span className="phn carved">{phn}</span>
          <span className="carved-latin">{latin}</span>
        </div>
        <canvas ref={canvasRef} className="stone-dust" aria-hidden="true" />
      </div>
      <div className="stone-actions">
        <span className="stone-status" aria-live="polite">
          {revealed ? `เผยจารึกแล้ว: ${latin}` : started ? "ขูดต่ออีกนิด..." : "แผ่นหินพร้อมแล้ว ลองขูดดู"}
        </span>
        {!revealed && (
          <button type="button" className="btn btn-ghost-light" onClick={() => setRevealed(true)}>
            เผยทั้งหมด
          </button>
        )}
      </div>
    </div>
  );
}
