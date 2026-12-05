# House of Phoenician — Design System & Icon Rules

This document defines the visual, typographic, and icon standards for `ywc-phoenician-website`. All UI components and stylesheets in `app/` must follow these rules.

---

## 1. Icon System (`react-icons/lu`)

All standard UI icons (arrows, chevrons, close, menu, audio, music, accordions, element badges) **must** come from **`react-icons/lu`** (Lucide icons bundled via `react-icons`).

### Rules
1. **Single Icon Pack:** Import icons exclusively from `"react-icons/lu"` (do not mix `hi`, `fa`, `md`, raw Unicode UI arrows like `→` / `←` / `↗` / `✕` / `+`, or ad-hoc inline `<svg>` icons).
2. **Consistent Stroke & Sizing:**
   - Default stroke width: `strokeWidth={2}` (use `2.2` only on compact CTA orbs).
   - Standard sizes:
     - `13px–14px`: Inline badges, chips, and compact RTL indicators (e.g., `LuArrowUpRight`, `LuFlame`, `LuWaves`, `LuMountain`).
     - `15px–16px`: Buttons, dialogs, navigation menu, audio controls (`LuChevronLeft`, `LuChevronRight`, `LuChevronDown`, `LuPlus`, `LuX`, `LuMenu`, `LuVolume2`, `LuMusic`).
     - `17px–18px`: Primary CTAs and accordion triggers (`LuArrowRight`, `LuPlus`).
3. **Alignment:** Containers pairing an icon with text must use `display: inline-flex` (or `flex`) with `align-items: center` and an explicit `gap` (`4px–8px`).
4. **Accessibility:** Decorative icons paired with visible text labels must include `aria-hidden="true"`. Icon-only controls must have a descriptive `aria-label` on the parent `<button>` or `<a>`.
5. **Exceptions (Non-UI Graphics):**
   - Historical Phoenician specimen characters (`𐤀`, `𐤁`, `𐤌`, `𐤑`, `𐤕`, etc.) rendered with `.glyph` (`YWCPhoenician-Regular.woff2`) are typographic specimens, not UI icons.
   - Custom editorial/diagram graphics and brand reliefs (e.g., the Mediterranean route map in `Voyage.tsx`, the alphabet lineage tree in `ThaiLineage.tsx`, and the carved YWC emblem in `NameStone.tsx`) remain bespoke SVGs.

### Canonical Icon Mapping

| Purpose | Component | Usage Example |
|---|---|---|
| Section / CTA forward link | `LuArrowRight` | Hero CTA (`เริ่มออกเดินทาง`), Civilization jump link |
| RTL reading direction | `LuArrowLeft` | Abjad chip (`เขียนขวาไปซ้าย`), board pill (`เริ่มอ่านจากขวา`) |
| Open modal / external preview | `LuArrowUpRight` | Member cutout zoom hint, `การ์ด ResuMo` chip |
| Previous / Next pagination | `LuChevronLeft` / `LuChevronRight` | `AlphabetExplorer` & `MembersSection` lightbox (`ก่อนหน้า` / `ถัดไป`) |
| Expand / collapse accordion & details | `LuPlus` | `CultureAccordion`, `MembersSection` `<details>` (rotates `45deg` when open) |
| Dropdown / panel toggle | `LuChevronDown` | Reference chart toggle (rotates `180deg` when expanded) |
| Close / dismiss | `LuX` | Mobile menu close state, lightbox close button |
| Mobile menu trigger | `LuMenu` | `SiteHeader` menu button |
| Speech / letter audio | `LuVolume2` | `AlphabetExplorer` replay audio CTA |
| Background music | `LuMusic` | `MusicPlayer` idle state pill |
| Crew element badges | `LuFlame` / `LuWaves` / `LuMountain` | `MembersSection` (`ธาตุไฟ`, `ธาตุน้ำ`, `ธาตุดิน`) |

---

## 2. Typography & Tracking Rules

- **Font Stack:** `Outfit` (`--font-outfit`), `Noto Sans Thai` (`--font-noto-thai`), and `YWCPhoenician` (`--font-pho-glyph` via `.glyph`).
- **No Tracking / Letter Spacing:** Do **not** use `letter-spacing`, `word-spacing`, Tailwind `tracking-*` classes, `font-stretch`, or `scaleX`/`scaleY` transforms on text. Thai glyphs and tone marks must render at their natural font metrics without stretching or compression.

---

## 3. Elevation, Shadows & Pill Sizing

- **Shadow Scale (`sm` and `md` only):** Do not use large/heavy `lg`/`xl` shadows (e.g. `20px–60px` blur radii) on buttons, tabs, cards, or containers. Use only the two CSS tokens defined in `app/phoenician.css`:
  - `--shadow-sm`: `0 1px 2px rgb(41 43 40 / 0.08), 0 1px 3px rgb(41 43 40 / 0.06)` — for buttons (`บทถัดไป`, `ก่อนหน้า`, `ถัดไป`), active tabs, pills, stamps, and subtle resting cards.
  - `--shadow-md`: `0 4px 10px -2px rgb(41 43 40 / 0.12), 0 2px 4px -2px rgb(41 43 40 / 0.08)` — for floating navigation, major cards/stages, open notebooks, dialogs, and hover elevation.
- **Fit-to-Text Pills & Cards:**
  - Tab bars (such as `.civil-tablist`) and pill controls must hug their label content (`width: fit-content` where appropriate, compact `3px–6px` vertical and `10px–14px` horizontal padding, matching the inner font size) rather than stretching wide or adding oversized whitespace.
  - Keep headings and photo frames clean without unnecessary overlay badges or inline image pills.

---

## 4. Color Palette & Surfaces

| Token / Role | Hex | Usage |
|---|---|---|
| Parchment Base | `#f2e8d5` | Primary page background |
| Parchment Sheet | `#f8f0dd` / `#efe2c6` | Paper cards, boards, dialog media backing |
| Terracotta (Content) | `#a43523` | Primary accents, seals, Content track tape |
| Indigo (Design) | `#204e60` | Active filters/states, Design track tape, Voyage ocean |
| Burlywood Gold (Marketing) | `#bf861e` | Focus outlines, highlights, Marketing track tape |
| Moss Green (Programming) | `#5f6b3a` | Programming track tape |
| Ink | `#292b28` | Primary body copy |

---

## 5. Paper-Cutout & Scrapbook Components

- **Crew Cutouts:** Full-body member portraits (`public/members/*-cutout.webp`) are transparent WebP cutouts with an organic warm-cream paper edge (`#FCF7EB`) and subtle elevation shadow on hover.
- **Clean House Crest:** The house logo (`public/house/house-logo.webp`) sits flat without drop shadows or extra taped/pill badges.
- **Card Discipline:** Do not add redundant shirt-description pills or seat-number stickers to member cards; keep university identity focused on the university logo, name, and faculty.
- **Accessibility & Motion:** Respect `@media (prefers-reduced-motion: reduce)` (reset card/cutout rotations and disable animations) and `@media (forced-colors: active)` (remove masks/filters and preserve system borders).
