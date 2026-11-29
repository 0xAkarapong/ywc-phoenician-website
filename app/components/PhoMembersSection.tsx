"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  PHO_MEMBERS,
  type ElementId,
  type PhoMember,
  type TrackId,
} from "../data/pho-members";

type FilterValue = "All" | TrackId;

const TRACK_META: Record<
  TrackId,
  {
    badgeStyle: string;
    symbol: string;
    /** Washi-tape colour on the paper card */
    tape: string;
  }
> = {
  Content: {
    badgeStyle: "bg-pho-tyrian text-pho-cream",
    symbol: "CT",
    tape: "#6d1349",
  },
  Design: {
    badgeStyle: "bg-pho-indigo text-pho-cream",
    symbol: "DS",
    tape: "#22405f",
  },
  Marketing: {
    badgeStyle: "bg-pho-burlywood text-pho-indigo",
    symbol: "MK",
    tape: "#e0be77",
  },
  Programming: {
    badgeStyle: "bg-pho-moss-ink text-pho-cream",
    symbol: "PG",
    tape: "#83905b",
  },
};

const ELEMENT_LABEL: Record<ElementId, { th: string; icon: string }> = {
  Fire: { th: "ธาตุไฟ", icon: "▲" },
  Water: { th: "ธาตุน้ำ", icon: "≈" },
  Earth: { th: "ธาตุดิน", icon: "◆" },
};

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "All", label: "All Tracks" },
  { value: "Content", label: "Content" },
  { value: "Design", label: "Design" },
  { value: "Marketing", label: "Marketing" },
  { value: "Programming", label: "Programming" },
];

function TrackIcon({ track }: { track: TrackId }) {
  switch (track) {
    case "Content":
      return (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            fill="currentColor"
            d="M3 2.5A1.5 1.5 0 0 1 4.5 1h7A1.5 1.5 0 0 1 13 2.5v11a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 13.5v-11Zm2.25 2a.75.75 0 0 0 0 1.5h5.5a.75.75 0 0 0 0-1.5h-5.5Zm0 3a.75.75 0 0 0 0 1.5h5.5a.75.75 0 0 0 0-1.5h-5.5Zm0 3a.75.75 0 0 0 0 1.5h3.5a.75.75 0 0 0 0-1.5h-3.5Z"
          />
        </svg>
      );
    case "Design":
      return (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            fill="currentColor"
            d="M8 1.5a6.5 6.5 0 1 0 0 13 1.5 1.5 0 0 0 1.38-2.08c-.28-.67.21-1.42.93-1.42H11.5A3 3 0 0 0 14.5 8c0-3.59-2.91-6.5-6.5-6.5Zm-3 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm2-2.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm3.5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm-4 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
          />
        </svg>
      );
    case "Marketing":
      return (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            fill="currentColor"
            d="M2.5 13.25a.75.75 0 0 1-.75-.75V3.5a.75.75 0 0 1 1.5 0v8.25h10.25a.75.75 0 0 1 0 1.5h-11Zm2.72-3.47a.75.75 0 0 1 0-1.06l2.5-2.5a.75.75 0 0 1 1.06 0l1.47 1.47 2.47-2.47a.75.75 0 1 1 1.06 1.06l-3 3a.75.75 0 0 1-1.06 0L8.25 7.81l-1.97 1.97a.75.75 0 0 1-1.06 0Z"
          />
        </svg>
      );
    case "Programming":
      return (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path
            fill="currentColor"
            d="M5.78 4.22a.75.75 0 0 1 0 1.06L3.06 8l2.72 2.72a.75.75 0 1 1-1.06 1.06L1.47 8.53a.75.75 0 0 1 0-1.06l3.25-3.25a.75.75 0 0 1 1.06 0Zm4.44 0a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 1 1-1.06-1.06L12.94 8l-2.72-2.72a.75.75 0 0 1 0-1.06Z"
          />
        </svg>
      );
  }
}

function ExpandIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
      <path
        fill="currentColor"
        d="M9.5 2a.75.75 0 0 0 0 1.5h1.94L8.22 6.72a.75.75 0 1 0 1.06 1.06L12.5 4.56V6.5a.75.75 0 0 0 1.5 0V2.75A.75.75 0 0 0 13.25 2H9.5Zm-3 12a.75.75 0 0 0 0-1.5H4.56l3.22-3.22a.75.75 0 0 0-1.06-1.06L3.5 11.44V9.5a.75.75 0 0 0-1.5 0v3.75c0 .414.336.75.75.75H6.5Z"
      />
    </svg>
  );
}

function MemberCard({
  member,
  onOpenResumo,
}: {
  member: PhoMember;
  onOpenResumo: (member: PhoMember) => void;
}) {
  const trackMeta = TRACK_META[member.track];
  const elMeta = ELEMENT_LABEL[member.element];

  return (
    <div
      className="pho-paper-wrap"
      style={{ "--pho-tape": trackMeta.tape } as CSSProperties}
    >
      <span className="pho-tape" aria-hidden="true" />
      <article className="pho-card pho-paper group relative flex h-full flex-col">
      {/* Gimmick: English nickname rendered in the Phoenician font */}
      <span
        className="pho-paper-watermark font-pho-latin"
        aria-hidden="true"
      >
        {member.nicknameEn}
      </span>

      <div className="relative flex flex-1 flex-col gap-4 p-5 pb-7 sm:p-6 sm:pb-8">
        <header className="pho-card-header flex flex-col gap-3">
          <div className="min-w-0 flex-1 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide ${trackMeta.badgeStyle}`}
              >
                <TrackIcon track={member.track} />
                <span>{member.track}</span>
              </span>
              <span className="rounded-md border border-pho-border bg-pho-surface-strong px-2 py-0.5 font-mono text-xs font-semibold text-pho-indigo">
                {member.code}
              </span>
              <span className="text-xs font-medium text-pho-ink-muted">
                อายุ {member.age} ปี
              </span>
              {member.social ? (
                <span className="font-mono text-xs text-pho-tyrian">
                  {member.social}
                </span>
              ) : null}
            </div>

            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-pho-indigo">
              {member.nicknameTh}{" "}
              <span className="text-base font-medium text-pho-ink-muted">
                ({member.nicknameEn})
              </span>
            </h3>
          </div>

          <span className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-pho-border bg-pho-cream px-2.5 py-1 text-xs font-medium text-pho-indigo">
            <span aria-hidden="true">{elMeta.icon}</span>
            <span>{elMeta.th}</span>
          </span>
        </header>

        {/* Clickable ResuMo card thumbnail + PHO wax-seal stamp */}
        <div className="relative">
        <button
          type="button"
          onClick={() => onOpenResumo(member)}
          aria-label={`ดูการ์ด ResuMo ของ ${member.nicknameTh} (${member.nicknameEn})`}
          className="group/thumb relative aspect-video w-full overflow-hidden rounded-xl border border-pho-border bg-pho-cream text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pho-tyrian"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={member.resumo}
            alt={`การ์ด ResuMo ของ ${member.nicknameTh} (${member.nicknameEn})`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 group-hover/thumb:scale-[1.02]"
          />
          <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full border border-pho-border bg-pho-indigo/90 px-3 py-1 text-xs font-semibold text-pho-cream shadow-sm transition-colors group-hover/thumb:bg-pho-tyrian">
            <ExpandIcon />
            <span>ดู ResuMo</span>
          </span>
        </button>
        <span className="pho-seal" aria-hidden="true">
          <span className="font-pho-latin text-lg leading-none">PHO</span>
          <span className="font-mono text-[0.55rem] font-semibold tracking-widest">
            {member.code}
          </span>
        </span>
        </div>

        {/* Standardized University & Faculty badge with crest */}
        <div className="flex items-center gap-3 rounded-xl border border-pho-border bg-pho-cream/65 px-3 py-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-pho-border bg-pho-surface-strong p-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={member.universityLogo}
              alt=""
              width={32}
              height={32}
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold leading-snug text-pho-indigo">
              {member.university}
            </p>
            {member.faculty ? (
              <p className="mt-0.5 text-xs leading-snug text-pho-ink-muted">
                {member.faculty}
              </p>
            ) : null}
          </div>
        </div>

        <blockquote className="rounded-xl border border-dashed border-pho-border bg-pho-surface-strong/55 px-4 py-3 text-sm leading-relaxed text-pho-indigo">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-pho-tyrian">
            ถึงเพื่อน ๆ ในบ้าน
          </span>
          “{member.message}”
        </blockquote>

        <dl className="grid gap-3 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-pho-moss-ink">
              สิ่งที่ AI แทนไม่ได้
            </dt>
            <dd className="mt-0.5 leading-relaxed text-pho-indigo">
              {member.beyondAi}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-pho-moss-ink">
              เรื่องที่อยากโม้
            </dt>
            <dd className="mt-0.5 leading-relaxed text-pho-indigo">
              {member.brag}
            </dd>
          </div>
        </dl>

        <details className="group/details mt-auto pt-1">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-lg border border-pho-border bg-pho-cream px-3 py-1.5 text-xs font-semibold text-pho-indigo transition-colors hover:bg-pho-burlywood focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pho-tyrian [&::-webkit-details-marker]:hidden">
            <span className="group-open/details:hidden">
              อ่านข้อมูล ResuMo เพิ่มเติม
            </span>
            <span className="hidden group-open/details:inline">
              ซ่อนรายละเอียดเพิ่มเติม
            </span>
            <span className="group-open/details:hidden" aria-hidden="true">
              ↓
            </span>
            <span className="hidden group-open/details:inline" aria-hidden="true">
              ↑
            </span>
          </summary>

          <dl className="mt-3 grid gap-3 border-t border-pho-border pt-3 text-sm">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-pho-ink-muted">
                เปรียบตัวเองเป็นธาตุทั้ง 4
              </dt>
              <dd className="mt-0.5 leading-relaxed text-pho-indigo">
                {member.elementNote}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-pho-ink-muted">
                คาดหวังจากค่าย
              </dt>
              <dd className="mt-0.5 leading-relaxed text-pho-indigo">
                {member.expectation}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-pho-ink-muted">
                บรรยากาศบ้านที่อยากให้เป็น
              </dt>
              <dd className="mt-0.5 leading-relaxed text-pho-indigo">
                {member.houseVibe}
              </dd>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-pho-ink-muted">
                  สิ่งที่ชอบ
                </dt>
                <dd className="mt-0.5 leading-relaxed text-pho-indigo">
                  {member.likes}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-pho-ink-muted">
                  สิ่งที่ไม่ชอบ
                </dt>
                <dd className="mt-0.5 leading-relaxed text-pho-indigo">
                  {member.dislikes}
                </dd>
              </div>
            </div>
          </dl>
        </details>
      </div>
      </article>
    </div>
  );
}

export function PhoMembersSection() {
  const [activeTrack, setActiveTrack] = useState<FilterValue>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const filtered =
    activeTrack === "All"
      ? PHO_MEMBERS
      : PHO_MEMBERS.filter((m) => m.track === activeTrack);

  const selectedIndex =
    selectedId !== null
      ? filtered.findIndex((m) => m.id === selectedId)
      : -1;
  const selectedMember =
    selectedIndex >= 0 ? filtered[selectedIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedMember && !dialog.open) {
      dialog.showModal();
    } else if (!selectedMember && dialog.open) {
      dialog.close();
    }
  }, [selectedMember]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const stepMember = (delta: number) => {
    if (selectedIndex < 0 || filtered.length === 0) return;
    const nextIdx = (selectedIndex + delta + filtered.length) % filtered.length;
    setSelectedId(filtered[nextIdx].id);
  };

  return (
    <section
      id="members"
      aria-labelledby="members-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-pho-border pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-pho-tyrian">
            House Roster · 8 Members
          </p>
          <h2
            id="members-heading"
            className="mt-1 font-display text-3xl font-bold tracking-tight text-pho-indigo sm:text-4xl"
          >
            Phoenician Housemates
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter members by track"
          className="pho-filter-group"
        >
          {FILTERS.map((filter) => {
            const count =
              filter.value === "All"
                ? PHO_MEMBERS.length
                : PHO_MEMBERS.filter((m) => m.track === filter.value).length;
            const isActive = activeTrack === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTrack(filter.value)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pho-tyrian ${
                  isActive
                    ? "border-pho-indigo bg-pho-indigo text-pho-cream"
                    : "border-pho-border bg-pho-surface text-pho-indigo hover:border-pho-indigo hover:bg-pho-burlywood/35"
                }`}
              >
                {filter.value !== "All" ? (
                  <TrackIcon track={filter.value} />
                ) : null}
                <span>{filter.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 font-mono text-xs ${
                    isActive
                      ? "bg-pho-cream/20 text-pho-cream"
                      : "bg-pho-cream text-pho-ink-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">
        {filtered.map((member) => (
          <MemberCard
            key={member.id}
            member={member}
            onOpenResumo={(m) => setSelectedId(m.id)}
          />
        ))}
      </div>

      {/* Native top-layer modal lightbox for viewing full-size ResuMo */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => {
          if (dialogRef.current) dialogRef.current.returnValue = "";
          setSelectedId(null);
        }}
        {...({ closedby: "any" } as Record<string, string>)}
        className="pho-dialog m-auto max-h-[92dvh] w-[min(94vw,64rem)] overflow-hidden rounded-2xl border border-pho-border bg-pho-surface p-0 text-pho-indigo shadow-2xl"
      >
        {selectedMember ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-pho-border bg-pho-cream px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${TRACK_META[selectedMember.track].badgeStyle}`}
                >
                  <TrackIcon track={selectedMember.track} />
                  <span>{selectedMember.track}</span>
                </span>
                <span className="rounded-md border border-pho-border bg-pho-surface-strong px-2 py-0.5 font-mono text-xs font-semibold text-pho-indigo">
                  {selectedMember.code}
                </span>
                <h1
                  id={titleId}
                  className="truncate font-display text-lg font-bold text-pho-indigo sm:text-xl"
                >
                  {selectedMember.nicknameTh} ({selectedMember.nicknameEn})
                </h1>
              </div>

              <div className="flex items-center gap-2">
                {filtered.length > 1 ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => stepMember(-1)}
                      aria-label="ดู ResuMo คนก่อนหน้า"
                      className="rounded-lg border border-pho-border bg-pho-surface px-2.5 py-1.5 text-xs font-semibold text-pho-indigo transition-colors hover:bg-pho-burlywood focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pho-tyrian"
                    >
                      ← ก่อนหน้า
                    </button>
                    <button
                      type="button"
                      onClick={() => stepMember(1)}
                      aria-label="ดู ResuMo คนถัดไป"
                      className="rounded-lg border border-pho-border bg-pho-surface px-2.5 py-1.5 text-xs font-semibold text-pho-indigo transition-colors hover:bg-pho-burlywood focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pho-tyrian"
                    >
                      ถัดไป →
                    </button>
                  </div>
                ) : null}

                <form method="dialog">
                  <button
                    type="submit"
                    autoFocus
                    className="inline-flex items-center gap-1 rounded-lg bg-pho-indigo px-3 py-1.5 text-xs font-semibold text-pho-cream transition-colors hover:bg-pho-tyrian focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pho-tyrian"
                  >
                    <span>ปิด</span>
                    <span aria-hidden="true">✕</span>
                  </button>
                </form>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-pho-cream/60 p-3 sm:p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedMember.resumo}
                alt={`การ์ด ResuMo ของ ${selectedMember.nicknameTh} (${selectedMember.nicknameEn})`}
                className="max-h-[75dvh] w-auto max-w-full rounded-xl border border-pho-border object-contain shadow-sm"
              />
            </div>
          </>
        ) : null}
      </dialog>
    </section>
  );
}
