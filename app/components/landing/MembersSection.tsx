"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  LuArrowUpRight,
  LuChevronLeft,
  LuChevronRight,
  LuFlame,
  LuMountain,
  LuPlus,
  LuWaves,
  LuX,
} from "react-icons/lu";
import {
  HOUSE_META,
  PHO_MEMBERS,
  type ElementId,
  type PhoMember,
  type TrackId,
} from "../../data/pho-members";
import { TitleSection } from "./TitleSection";

type FilterValue = "All" | TrackId;
type LightboxMode = "portrait" | "resumo";

const TRACKS: Record<TrackId, { color: string; ink: string }> = {
  Content: { color: "#a43523", ink: "#fff5e5" },
  Design: { color: "#204e60", ink: "#f8ead1" },
  Marketing: { color: "#bf861e", ink: "#292b28" },
  Programming: { color: "#5f6b3a", ink: "#f8ead1" },
};

const ELEMENTS: Record<ElementId, { label: string; Icon: typeof LuFlame }> = {
  Fire: { label: "ธาตุไฟ", Icon: LuFlame },
  Water: { label: "ธาตุน้ำ", Icon: LuWaves },
  Earth: { label: "ธาตุดิน", Icon: LuMountain },
};

const FILTERS: FilterValue[] = ["All", "Content", "Design", "Marketing", "Programming"];

const CUTOUT_TILTS = [-1.6, 1.3, -0.9, 1.7, -1.4, 1.1, -1.5, 1.4];

const CREW_SEAT_ORDER = [...PHO_MEMBERS].sort((a, b) => a.logoSeat - b.logoSeat);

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
  isHighlighted,
  onOpenLightbox,
}: {
  member: PhoMember;
  isHighlighted: boolean;
  onOpenLightbox: (mode: LightboxMode) => void;
}) {
  const track = TRACKS[member.track];
  const element = ELEMENTS[member.element];
  const ElementIcon = element.Icon;
  const name = `${member.nicknameTh} (${member.nicknameEn})`;

  return (
    <article
      id={`member-${member.id}`}
      className={`member-card${isHighlighted ? " is-highlighted" : ""}`}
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
            <span>
              อายุ {member.age} ปี
              {member.ageDisplay ? ` (${member.ageDisplay})` : ""}
            </span>
            {member.social ? (
              <span className="member-social">{member.social}</span>
            ) : null}
          </div>
          <span className="member-element">
            <ElementIcon size={13} strokeWidth={2} aria-hidden="true" />
            {element.label}
          </span>
        </header>

        <div className="member-dossier">
          <div className="member-stage">
            <div className="member-swatch" aria-hidden="true">
              <span className="member-swatch-tape" />
            </div>

            <span className="member-seal" aria-hidden="true">
              <span className="glyph">{PHO_SEAL}</span>
              <small>{member.code}</small>
            </span>

            <button
              type="button"
              className="member-cutout-btn"
              aria-label={`ดูภาพเต็มตัวของ ${name}`}
              onClick={() => onOpenLightbox("portrait")}
            >
              <Image
                src={member.portraitCutout}
                alt={`ภาพเต็มตัวแบบกระดาษตัดแปะของ ${name}`}
                width={member.cutoutWidth}
                height={member.cutoutHeight}
                loading="lazy"
                sizes="(max-width: 700px) 62vw, 240px"
              />
              <span className="member-cutout-hint">
                ขยายภาพเต็มตัว <LuArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              className="member-resumo-chip"
              aria-label={`ดูการ์ด ResuMo ของ ${name}`}
              onClick={() => onOpenLightbox("resumo")}
            >
              <span>การ์ด ResuMo</span>
              <LuArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="member-identity">
            <h3 className="member-name">
              {member.nicknameTh} <span>({member.nicknameEn})</span>
            </h3>

            <div className="member-uni">
              <Image
                src={member.universityLogo}
                alt=""
                width={40}
                height={40}
                loading="lazy"
              />
              <div>
                <p>{member.university}</p>
                {member.faculty ? <small>{member.faculty}</small> : null}
              </div>
            </div>

            <blockquote className="member-quote">
              <span>ถึงเพื่อน ๆ ในบ้าน</span>“{member.message}”
            </blockquote>
          </div>
        </div>

        <dl className="member-facts">
          <Fact term="สิ่งที่ AI แทนไม่ได้" value={member.beyondAi} />
          <Fact term="เรื่องที่อยากโม้" value={member.brag} />
        </dl>

        <details className="member-more">
          <summary>
            อ่าน ResuMo เพิ่มเติม{" "}
            <LuPlus className="plus" size={15} strokeWidth={2} aria-hidden="true" />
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
  const [lightboxMode, setLightboxMode] = useState<LightboxMode>("portrait");
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const highlightTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const openLightboxFor = (memberId: string, mode: LightboxMode) => {
    setLightboxMode(mode);
    setOpenId(memberId);
  };

  const jumpToMember = (member: PhoMember) => {
    if (activeTrack !== "All" && activeTrack !== member.track) {
      setActiveTrack("All");
    }
    setHighlightedId(member.id);
    if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
    highlightTimerRef.current = setTimeout(() => setHighlightedId(null), 1600);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(`member-${member.id}`);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  };

  const step = (delta: number) => {
    if (openIndex < 0) return;
    setOpenId(visible[(openIndex + delta + visible.length) % visible.length].id);
  };

  return (
    <section
      className="members section-pad"
      id="members"
      aria-label="ลูกเรือแห่งบ้าน PHO"
    >
      <TitleSection
        variant="light"
        title={
          <>
            ลูกเรือแห่งบ้าน <em>PHO</em>{" "}
            <span className="glyph" aria-hidden="true">
              {PHO_SEAL}
            </span>
          </>
        }
      />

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
              {value === "All" ? "ทั้งหมด" : value}
              <span>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Scrapbook paper-cutout crew lineup ordered by boat seat */}
      <div className="crew-collage" aria-label="แถวลูกเรือบ้าน PHO แบบกระดาษตัดแปะ">
        <div className="crew-crest">
          <Image
            src={HOUSE_META.logo}
            alt="โลโก้บ้าน House of Phoenician ระดับหัวเรือ"
            width={640}
            height={640}
            loading="lazy"
            sizes="(max-width: 700px) 130px, 170px"
          />
          <div className="crew-crest-copy">
            <p className="crew-crest-motto">“{HOUSE_META.mottoTh}”</p>
            <p className="crew-crest-sub">{HOUSE_META.logoConceptShort}</p>
          </div>
        </div>

        <div className="crew-board">
          <div className="crew-board-bar">
            <span>เรียงตามที่นั่งบนเรือ · ซ้ายไปขวา</span>
            <span>คลิกเพื่อเลื่อนดูการ์ดลูกเรือ</span>
          </div>
          <div className="crew-lineup">
            {CREW_SEAT_ORDER.map((member, index) => {
              const track = TRACKS[member.track];
              const isDimmed = activeTrack !== "All" && activeTrack !== member.track;
              return (
                <button
                  key={member.id}
                  type="button"
                  className={`crew-cutout${isDimmed ? " is-dimmed" : ""}`}
                  style={
                    {
                      "--tilt": `${CUTOUT_TILTS[index]}deg`,
                      "--tape": track.color,
                      "--track-ink": track.ink,
                    } as CSSProperties
                  }
                  aria-label={`ไปยังการ์ดของ ${member.nicknameTh} (${member.code}) ${member.universityShort}`}
                  onClick={() => jumpToMember(member)}
                >
                  <span className="crew-cutout-fig">
                    <Image
                      src={member.portraitCutout}
                      alt=""
                      width={member.cutoutWidth}
                      height={member.cutoutHeight}
                      loading="lazy"
                      sizes="(max-width: 700px) 22vw, 120px"
                    />
                  </span>
                  <span className="crew-cutout-tag">
                    <strong>{member.nicknameTh}</strong>
                    <small>{member.code}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="member-grid">
        {visible.map((member) => (
          <MemberCard
            key={member.id}
            member={member}
            isHighlighted={highlightedId === member.id}
            onOpenLightbox={(mode) => openLightboxFor(member.id, mode)}
          />
        ))}
      </div>

      {/* Member portrait & ResuMo lightbox */}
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
              <div>
                <h2 id="resumo-title">
                  {openMember.code} · {openMember.nicknameTh} (
                  {openMember.nicknameEn})
                </h2>
                <p className="resumo-sub">{openMember.universityShort}</p>
              </div>
              <div className="resumo-controls">
                <div className="resumo-mode" role="group" aria-label="สลับมุมมองภาพ">
                  <button
                    type="button"
                    aria-pressed={lightboxMode === "portrait"}
                    onClick={() => setLightboxMode("portrait")}
                  >
                    ภาพเต็มตัว
                  </button>
                  <button
                    type="button"
                    aria-pressed={lightboxMode === "resumo"}
                    onClick={() => setLightboxMode("resumo")}
                  >
                    การ์ด ResuMo
                  </button>
                </div>
                <button
                  type="button"
                  aria-label="สมาชิกคนก่อนหน้า"
                  onClick={() => step(-1)}
                >
                  <LuChevronLeft size={15} strokeWidth={2} aria-hidden="true" /> ก่อนหน้า
                </button>
                <button
                  type="button"
                  aria-label="สมาชิกคนถัดไป"
                  onClick={() => step(1)}
                >
                  ถัดไป <LuChevronRight size={15} strokeWidth={2} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  data-close
                  onClick={() => dialogRef.current?.close()}
                >
                  ปิด <LuX size={15} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="resumo-media">
              {lightboxMode === "portrait" ? (
                <Image
                  key={`full-${openMember.id}`}
                  src={openMember.portraitFull}
                  alt={`ภาพเต็มตัวของ ${openMember.nicknameTh} (${openMember.nicknameEn})`}
                  width={openMember.fullWidth}
                  height={openMember.fullHeight}
                  sizes="90vw"
                  className="resumo-img-full"
                />
              ) : (
                <Image
                  key={`resumo-${openMember.id}`}
                  src={openMember.resumo}
                  alt={`การ์ด ResuMo ของ ${openMember.nicknameTh} (${openMember.nicknameEn})`}
                  width={1920}
                  height={1080}
                  sizes="94vw"
                />
              )}
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
