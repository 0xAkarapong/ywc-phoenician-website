"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  PHO_MEMBERS,
  type ElementId,
  type PhoMember,
  type TrackId,
} from "../../data/pho-members";

type FilterValue = "All" | TrackId;

const TRACKS: Record<TrackId, { color: string; ink: string }> = {
  Content: { color: "#a43523", ink: "#fff5e5" },
  Design: { color: "#204e60", ink: "#f8ead1" },
  Marketing: { color: "#bf861e", ink: "#292b28" },
  Programming: { color: "#5f6b3a", ink: "#f8ead1" },
};

const ELEMENTS: Record<ElementId, string> = {
  Fire: "▲ ธาตุไฟ",
  Water: "≈ ธาตุน้ำ",
  Earth: "◆ ธาตุดิน",
};

const FILTERS: FilterValue[] = ["All", "Content", "Design", "Marketing", "Programming"];

// Latin letter -> Phoenician letter (by historical descent)
const TO_PHOENICIAN: Record<string, number> = {
  a: 0x10900, b: 0x10901, c: 0x10902, g: 0x10902, d: 0x10903, e: 0x10904,
  f: 0x10905, u: 0x10905, v: 0x10905, w: 0x10905, y: 0x10905, z: 0x10906,
  h: 0x10907, i: 0x10909, j: 0x10909, k: 0x1090a, l: 0x1090b, m: 0x1090c,
  n: 0x1090d, x: 0x1090e, o: 0x1090f, p: 0x10910, q: 0x10912, r: 0x10913,
  s: 0x10914, t: 0x10915,
};

const toPhoenician = (text: string) =>
  [...text.toLowerCase()]
    .map((ch) => (TO_PHOENICIAN[ch] ? String.fromCodePoint(TO_PHOENICIAN[ch]) : ""))
    .join("");

const PHO_SEAL = toPhoenician("pho");

function Fact({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt>{term}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function MemberCard({
  member,
  onOpenResumo,
}: {
  member: PhoMember;
  onOpenResumo: () => void;
}) {
  const track = TRACKS[member.track];
  const name = `${member.nicknameTh} (${member.nicknameEn})`;

  return (
    <article
      className="member-card"
      style={{ "--tape": track.color, "--track-ink": track.ink } as CSSProperties}
    >
      <span className="member-tape" aria-hidden="true" />
      <div className="member-paper">
        <span className="member-watermark glyph" aria-hidden="true">
          {toPhoenician(member.nicknameEn)}
        </span>

        <header className="member-head">
          <div className="member-tags">
            <span className="member-track">{member.track}</span>
            <span className="member-code">{member.code}</span>
            <span>อายุ {member.age} ปี</span>
            {member.social ? (
              <span className="member-social">{member.social}</span>
            ) : null}
          </div>
          <span className="member-element">{ELEMENTS[member.element]}</span>
        </header>

        <h3 className="member-name">
          {member.nicknameTh} <span>({member.nicknameEn})</span>
        </h3>

        <div className="member-photo">
          <button
            type="button"
            className="member-thumb"
            aria-label={`ดูการ์ด ResuMo ของ ${name}`}
            onClick={onOpenResumo}
          >
            <Image
              src={member.resumo}
              alt=""
              width={1920}
              height={1080}
              sizes="(max-width: 700px) 90vw, 45vw"
            />
            <span className="member-thumb-label">
              ดู ResuMo <span aria-hidden="true">↗</span>
            </span>
          </button>
          <span className="member-seal" aria-hidden="true">
            <span className="glyph">{PHO_SEAL}</span>
            <small>{member.code}</small>
          </span>
        </div>

        <div className="member-uni">
          <Image src={member.universityLogo} alt="" width={40} height={40} />
          <div>
            <p>{member.university}</p>
            {member.faculty ? <small>{member.faculty}</small> : null}
          </div>
        </div>

        <blockquote className="member-quote">
          <span>ถึงเพื่อน ๆ ในบ้าน</span>“{member.message}”
        </blockquote>

        <dl className="member-facts">
          <Fact term="สิ่งที่ AI แทนไม่ได้" value={member.beyondAi} />
          <Fact term="เรื่องที่อยากโม้" value={member.brag} />
        </dl>

        <details className="member-more">
          <summary>
            อ่าน ResuMo เพิ่มเติม{" "}
            <span className="plus" aria-hidden="true">
              +
            </span>
          </summary>
          <dl className="member-facts">
            <Fact term="เปรียบตัวเองเป็นธาตุ" value={member.elementNote} />
            <Fact term="คาดหวังจากค่าย" value={member.expectation} />
            <Fact term="บรรยากาศบ้านที่อยากให้เป็น" value={member.houseVibe} />
            <Fact term="สิ่งที่ชอบ" value={member.likes} />
            <Fact term="สิ่งที่ไม่ชอบ" value={member.dislikes} />
          </dl>
        </details>
      </div>
    </article>
  );
}

export function MembersSection() {
  const [activeTrack, setActiveTrack] = useState<FilterValue>("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible =
    activeTrack === "All"
      ? PHO_MEMBERS
      : PHO_MEMBERS.filter((m) => m.track === activeTrack);
  const openIndex = openId ? visible.findIndex((m) => m.id === openId) : -1;
  const openMember = openIndex >= 0 ? visible[openIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openMember && !dialog.open) dialog.showModal();
    if (!openMember && dialog.open) dialog.close();
  }, [openMember]);

  const step = (delta: number) => {
    if (openIndex < 0) return;
    setOpenId(visible[(openIndex + delta + visible.length) % visible.length].id);
  };

  return (
    <section
      className="members section-pad"
      id="members"
      aria-labelledby="members-title"
    >
      <div className="members-heading">
        <div>
          <p className="eyebrow">HOUSE PHOENICIAN · 8 MEMBERS</p>
          <h2 id="members-title">
            ลูกเรือแห่ง
            <br />
            บ้าน <em>PHO</em>
            <span className="glyph" aria-hidden="true">
              {PHO_SEAL}
            </span>
          </h2>
        </div>
        <div
          className="member-filters"
          role="group"
          aria-label="กรองสมาชิกตามสาขา"
        >
          {FILTERS.map((value) => {
            const count =
              value === "All"
                ? PHO_MEMBERS.length
                : PHO_MEMBERS.filter((m) => m.track === value).length;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={value === activeTrack}
                onClick={() => setActiveTrack(value)}
              >
                {value === "All" ? "ทุกสาขา" : value}
                <span>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="member-grid">
        {visible.map((member) => (
          <MemberCard
            key={member.id}
            member={member}
            onOpenResumo={() => setOpenId(member.id)}
          />
        ))}
      </div>

      {/* ResuMo lightbox. Clicking the backdrop (the dialog itself) closes it. */}
      <dialog
        ref={dialogRef}
        className="resumo-dialog"
        aria-labelledby="resumo-title"
        onClose={() => setOpenId(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
      >
        {openMember ? (
          <div className="resumo-dialog-inner">
            <div className="resumo-bar">
              <h2 id="resumo-title">
                {openMember.code} · {openMember.nicknameTh} (
                {openMember.nicknameEn})
              </h2>
              <div>
                <button
                  type="button"
                  aria-label="ResuMo คนก่อนหน้า"
                  onClick={() => step(-1)}
                >
                  ← ก่อนหน้า
                </button>
                <button
                  type="button"
                  aria-label="ResuMo คนถัดไป"
                  onClick={() => step(1)}
                >
                  ถัดไป →
                </button>
                <button
                  type="button"
                  data-close
                  onClick={() => dialogRef.current?.close()}
                >
                  ปิด ✕
                </button>
              </div>
            </div>
            <Image
              src={openMember.resumo}
              alt={`การ์ด ResuMo ของ ${openMember.nicknameTh} (${openMember.nicknameEn})`}
              width={1920}
              height={1080}
              sizes="94vw"
            />
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
