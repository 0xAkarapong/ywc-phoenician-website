import Image from "next/image";
import { GlyphGrid } from "@/components/GlyphGrid";
import { PhoenicianTypewriter } from "@/components/PhoenicianTypewriter";
import { PhoMembersSection } from "./components/PhoMembersSection";

const STELE_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCztitRGOzVbf1tTVEGKb2GThZH1DN8bmmzt6HG5ybZLwUykNqgitT3cRyojR2BTpWiArV4pxffa6ZXXQJ-rCiEO53PJI2D4x2Ke-4PDOyq_9IK-qHJnO48paCmBnwQGsvmDZ_PXn-D_to13mEQ3vs8SzFY16LJput0Ml_USIb2ZvbWsCfC7A1DaxKivA45juroBknO4TqMZOoF7k_BVQGctU2zMOcnsLX9ACytbIaZAQJB3hE3fUE";

const CHART_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBEP8xlKEQDJ3uKFijqtdZrJ6XwYPcibQEgKm0EUZD5F39GRl13Yu8RBzdbfw3SJo41evJlZn2jk8EvnI-miMEmCJ5nTpj_FTnScpcasHjrTmtWvL3l_4w6fxN48JprDCMsaDFYJIdLC07BePsH7z9Vkhob9OEu39ErCqcp2kPVoQ5gsF_7vlCsS--gWPjTTllRiuMR5zBCaJo2KLbE6A_nF5pyBuU1gtQetgMXVHPpCk7DIbswv7Y";

const SHIP_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBaCiq44_khwMY02RZca9YZ_ufRZTAxcaKYlI9R0VtUw1FLZO5lO6oka7SnMxEjG2I6sZMImZacA3HxtN8KzTpEkFNZqI_En97a9rPslT1DghJZ1IY9dmXlvHdABPqUwqkMJQ4o3A_D8wu14YixBtFre74K3Wv3LA8iH_Qngdsk5y9nEK_uPfNQUv02J1zZpOgzuRC75h1hFtFCoB3qHe-fG4rASZG2kOBVMYp86Rt2NPPmN-fi5tQ";

const NUMISMATICS_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCg-zoPjIoJPKDXX8C_7GaO0y3jFsbte9OnVcrLri6i4FC1JFRy0XiSPoitQHqAQXbI8GRnxpPLklfG151cgFkRgwhOFqONAyKJsfYnmpBBwMvfkfJgQ4XmQoonpwfmFINKSDJa3hYjHhFrHzeHVxFhvICd532kWssTMpnHyRYRaHOTyEl1Yo_TS144IdK1eKwQuTD8RgHfk54k6XX10vIsD8qzOzqslSXfisaYGJQgZbyMchWBa1s";

export default function Home() {
  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-20 w-full px-gutter flex items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-md">
            <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-tertiary-fixed shadow-[0_2px_8px_rgba(59,18,56,0.12)]">
              <span className="font-phoenician text-headline-sm select-none">𐤀</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline-sm text-headline-sm tracking-tight text-primary leading-tight">
                PHOENICIA
              </span>
              <span className="font-label-sm text-label-sm tracking-widest text-on-surface-variant uppercase">
                อารยธรรมและมารดาแห่งอักษรโลก
              </span>
            </div>
          </div>

          <nav className="hidden xl:flex items-center gap-space-sm">
            <a
              aria-current="page"
              className="px-space-md py-space-xs transition-colors bg-primary-container text-on-primary font-title-md rounded-lg"
              href="#overview"
            >
              ภาพรวม
            </a>
            <a
              className="px-space-md py-space-xs font-body-md text-body-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded-lg transition-colors"
              href="#origins-and-classification"
            >
              ต้นกำเนิดและรากเหง้า
            </a>
            <a
              className="px-space-md py-space-xs font-body-md text-body-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded-lg transition-colors"
              href="#phoenician-alphabet"
            >
              ระบบอักษร 22 ตัว
            </a>
            <a
              className="px-space-md py-space-xs font-body-md text-body-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded-lg transition-colors"
              href="#maritime-and-colonies"
            >
              การค้าและการเดินเรือ
            </a>
            <a
              className="px-space-md py-space-xs font-body-md text-body-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded-lg transition-colors"
              href="#legacy"
            >
              มรดกสู่โลกปัจจุบัน
            </a>
            <a
              className="px-space-md py-space-xs font-body-md text-body-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded-lg transition-colors"
              href="#members"
            >
              สมาชิกบ้าน
            </a>
          </nav>

          <div className="flex items-center gap-space-md">
            <a
              className="inline-flex items-center justify-center px-space-lg py-space-xs bg-primary-container text-tertiary-fixed font-title-md text-title-md rounded-lg hover:bg-primary transition-all shadow-[0_2px_6px_rgba(59,18,56,0.18)]"
              href="#phoenician-alphabet"
            >
              สำรวจระบบอักษร
            </a>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary text-[18px]">
                person
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="w-full pt-20 bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          {/* HERO SECTION (#overview) */}
          <section
            className="relative w-full overflow-hidden bg-surface-container-low pt-space-xl pb-margin"
            id="overview"
          >
            <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary-container/10 blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 -right-40 w-[30rem] h-[30rem] rounded-full bg-secondary-container/20 blur-3xl pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface to-transparent pointer-events-none" />

            <div className="w-full px-gutter max-w-7xl mx-auto flex flex-col gap-space-xl relative z-10">
              {/* Top Heritage Pill */}
              <div className="flex items-center gap-space-sm">
                <span className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-primary-container text-tertiary-fixed font-label-sm text-label-sm tracking-widest uppercase shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim animate-pulse" />
                  มรดกอารยธรรมมนุษยชาติ • ราวศตวรรษที่ 11 ก่อนคริสตกาล
                </span>
                <span className="hidden sm:inline-block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  Levant • Mediterranean Epigraphy
                </span>
              </div>

              {/* Main Headline Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-end">
                <div className="lg:col-span-8 flex flex-col gap-space-md">
                  <h1 className="font-display-hero text-display-hero text-primary tracking-tight leading-tight">
                    ภาษาฟินิเชีย <br />
                    <span className="italic font-headline-lg text-headline-lg text-secondary">
                      The Mother of Modern Alphabets
                    </span>
                  </h1>
                  <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                    ภาษาโบราณในตระกูลแอโฟรเอชีแอติก (Afroasiatic) กลุ่มเซมิติกตะวันตกเฉียงเหนือ — จุดกำเนิดแห่งระบบอักขระบันทึกเสียง 22 ตัว ที่พลิกโฉมหน้าการค้า อารยธรรม และการสื่อสารของมวลมนุษยชาติตลอดกาล
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-space-sm sm:items-end">
                  <div className="flex items-center gap-space-sm">
                    <a
                      className="inline-flex items-center justify-center gap-space-xs px-space-lg py-space-md bg-primary-container text-on-primary font-title-md text-title-md rounded-lg hover:bg-primary transition-all shadow-md"
                      href="#phoenician-alphabet"
                    >
                      <span>สำรวจตาราง 22 อักษร</span>
                      <span className="material-symbols-outlined text-tertiary-fixed">
                        arrow_forward
                      </span>
                    </a>
                    <a
                      className="inline-flex items-center justify-center px-space-md py-space-md bg-surface-container-high text-primary font-title-md text-title-md rounded-lg hover:bg-surface-variant transition-colors"
                      href="#origins-and-classification"
                    >
                      รากเหง้า
                    </a>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    จดบันทึกจากขวาไปซ้าย (Right-to-Left: RTL)
                  </span>
                </div>
              </div>

              {/* Metrics Pedestal Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md pt-space-md">
                <div className="p-space-lg rounded-xl bg-surface shadow-sm flex flex-col gap-space-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-display-hero text-headline-lg text-primary">22</span>
                    <span className="font-phoenician text-headline-sm text-secondary-fixed-dim select-none">
                      𐤀𐤁𐤂
                    </span>
                  </div>
                  <span className="font-title-md text-title-md text-on-surface">
                    พยัญชนะ (Abjad)
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    ระบบเสียงพยัญชนะล้วน ปราศจากสระกำกับ จดจำง่ายในการค้า
                  </p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface shadow-sm flex flex-col gap-space-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-display-hero text-headline-lg text-primary">
                      11<sup>th</sup>
                    </span>
                    <span className="material-symbols-outlined text-secondary">history_edu</span>
                  </div>
                  <span className="font-title-md text-title-md text-on-surface">
                    ศตวรรษก่อน ค.ศ.
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    ยุคทองการจารึกแห่งลิแวนต์ และพัฒนาการสู่รูปแบบคลาสสิก
                  </p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface shadow-sm flex flex-col gap-space-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-display-hero text-headline-lg text-primary">3</span>
                    <span className="material-symbols-outlined text-secondary">public</span>
                  </div>
                  <span className="font-title-md text-title-md text-on-surface">
                    ทวีปเชื่อมโยง
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    เอเชียตะวันตก แอฟริกาเหนือ และตอนใต้ของยุโรปผ่านเส้นทางเรือ
                  </p>
                </div>

                <div className="p-space-lg rounded-xl bg-surface shadow-sm flex flex-col gap-space-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-display-hero text-headline-lg text-primary">RTL</span>
                    <span className="material-symbols-outlined text-secondary">sync_alt</span>
                  </div>
                  <span className="font-title-md text-title-md text-on-surface">
                    ทิศทางขวาไปซ้าย
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    สลักหินต่อเนื่องตามธรรมชาติของการถือค้อนและสิ่วในอดีต
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 1: ORIGINS & CLASSIFICATION */}
          <section className="w-full py-margin bg-surface" id="origins-and-classification">
            <div className="w-full px-gutter max-w-7xl mx-auto flex flex-col gap-space-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs max-w-3xl">
                  <span className="font-label-sm text-label-sm tracking-widest text-secondary uppercase">
                    Philological Roots &amp; Epigraphy
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-primary">
                    ต้นกำเนิดและการจัดกลุ่มภาษาฟินิเชีย
                  </h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant">
                    ภาษาฟินิเชียเป็นกิ่งก้านหลักของกลุ่มภาษาคานาอัน (Canaanite) ในตระกูลเซมิติกตะวันตกเฉียงเหนือ ซึ่งมีความสัมพันธ์ใกล้ชิดทางสัทวิทยาและไวยากรณ์กับภาษาฮีบรูโบราณและภาษาโมอับ [1, 2]
                  </p>
                </div>
                <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
                  <span className="material-symbols-outlined text-secondary text-[20px]">
                    account_tree
                  </span>
                  <span>หมวดหมู่: Afroasiatic &gt; Semitic &gt; Northwest</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
                <div className="lg:col-span-7 flex flex-col gap-space-md">
                  <div className="relative overflow-hidden rounded-xl bg-surface-container-high shadow-md group h-[480px]">
                    <Image
                      alt="Phoenician Inscription Tablet & Bas-relief Stele"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      src={STELE_IMAGE}
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent flex flex-col justify-end p-space-lg text-on-primary">
                      <span className="font-label-sm text-label-sm tracking-widest uppercase text-tertiary-fixed">
                        จารึกโบราณคดีชิ้นเอก (Lapidary Stele)
                      </span>
                      <p className="font-headline-sm text-headline-sm leading-snug">
                        ศิลาจารึกอักษรลิแวนต์พร้อมรูปสลักกษัตริย์และสัญลักษณ์สุริยะเทพ
                      </p>
                      <p className="font-body-sm text-body-sm text-surface-container-high/90 mt-space-xs">
                        หลักฐานแสดงรอยสลักแนวนอนชัดเจน อักษรฟินิเชียถูกสลักอย่างประณีตเรียงจากขวาไปซ้าย สะท้อนการบันทึกพระราชกรณียกิจ สนธิสัญญาการค้า และบทสวดบูชาเทพเจ้า [3, 5]
                      </p>
                    </div>
                  </div>

                  <div className="p-space-md rounded-lg bg-surface-container flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
                    <div className="flex items-center gap-space-sm">
                      <span className="material-symbols-outlined text-secondary">verified</span>
                      <span>รหัสตัวอย่างโบราณคดี: Byblos &amp; Karatepe Bilingual Corpus</span>
                    </div>
                    <span className="font-label-sm text-label-sm text-secondary uppercase font-semibold">
                      Deciphered Epigraphy
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-space-md">
                  <div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-sm">
                    <div className="flex items-center gap-space-sm text-primary">
                      <div className="w-8 h-8 rounded-lg bg-primary-container text-tertiary-fixed flex items-center justify-center font-bold">
                        1
                      </div>
                      <h3 className="font-title-md text-title-md">
                        รากเหง้าเซมิติก-คานาอัน (Canaanite Core)
                      </h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      จัดอยู่ในกลุ่มเดียวกับภาษาฮีบรูโบราณและภาษาโมอับ (Moabite) ทำให้โครงสร้างรากศัพท์แบบ 3 พยัญชนะ (Triconsonantal Roots) และคำศัพท์พื้นฐานทางศาสนาและชีวิตประจำวันมีความใกล้ชิดกันอย่างมาก
                    </p>
                  </div>

                  <div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-sm">
                    <div className="flex items-center gap-space-sm text-primary">
                      <div className="w-8 h-8 rounded-lg bg-primary-container text-tertiary-fixed flex items-center justify-center font-bold">
                        2
                      </div>
                      <h3 className="font-title-md text-title-md">
                        นครรัฐศูนย์กลางและเส้นทางแผ่ขยาย
                      </h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      มีจุดเริ่มต้นตามแนวชายฝั่งลิแวนต์ ณ มหานครท่าสำคัญอย่าง <strong>ไทร์ (Tyre)</strong>,{" "}
                      <strong>ซิดอน (Sidon)</strong>, และ <strong>ไบลอส (Byblos)</strong> ก่อนจะแผ่กระจายไปตามสถานีการค้าทั่วหมู่เกาะไซปรัส ซิซิลี มอลตา และซาร์ดิเนีย
                    </p>
                  </div>

                  <div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-sm">
                    <div className="flex items-center gap-space-sm text-primary">
                      <div className="w-8 h-8 rounded-lg bg-primary-container text-tertiary-fixed flex items-center justify-center font-bold">
                        3
                      </div>
                      <h3 className="font-title-md text-title-md">
                        วิวัฒนาการสู่ภาษาปูนิก (Punic Dialect)
                      </h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      เมื่ออาณานิคม <strong>คาร์เทจ (Carthage)</strong> ในแอฟริกาเหนือเรืองอำนาจ ภาษาฟินิเชียได้วิวัฒนาการสู่สำเนียงปูนิก (Punic) และนีโอ-ปูนิก (Neo-Punic) ซึ่งยังคงถูกใช้งานต่อเนื่องในชุมชนชนบทจนถึงคริสต์ศตวรรษที่ 5 [4]
                    </p>
                  </div>

                  <div className="p-space-md rounded-xl bg-secondary-container/40 text-on-secondary-fixed flex items-center gap-space-md">
                    <span className="material-symbols-outlined text-secondary text-[28px]">
                      timeline
                    </span>
                    <div className="flex flex-col">
                      <span className="font-title-md text-title-md leading-tight">
                        1200 BC – ค.ศ. 500
                      </span>
                      <span className="font-body-sm text-body-sm text-on-secondary-fixed-variant">
                        ช่วงเวลาการดำรงอยู่และการบันทึกอักขรวิธีต่อเนื่องกว่า 1,700 ปี
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: PHOENICIAN ALPHABET (22 GLYPHS) */}
          <section className="w-full py-margin bg-surface-container-low" id="phoenician-alphabet">
            <div className="w-full px-gutter max-w-7xl mx-auto flex flex-col gap-space-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs max-w-3xl">
                  <span className="font-label-sm text-label-sm tracking-widest text-secondary uppercase">
                    Acrophonic Revolution • 22 Abjad Letters
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-primary">
                    จุดเริ่มต้นของระบบตัวอักษร 22 ตัว
                  </h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant">
                    พัฒนามาจากอักษรโปรโตคานาอัน (Proto-Canaanite) ฟินิเชียได้ลดรูปสัญลักษณ์อักษรภาพอันซับซ้อนให้กลายเป็น &ldquo;ระบบบันทึกเสียงพยัญชนะล้วน&rdquo; เพื่อความคล่องตัวในการทำบัญชีขนส่งสินค้าและการค้าระหว่างประเทศ [1, 5]
                  </p>
                </div>
                <div className="p-space-sm px-space-md rounded-lg bg-surface flex items-center gap-space-xs text-primary font-label-md text-label-md shadow-sm">
                  <span className="material-symbols-outlined text-secondary">lightbulb</span>
                  <span>หลักการ อโครโฟนี (Acrophony): เสียงแรกของรูปคือเสียงพยัญชนะ</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
                <div className="lg:col-span-5 flex flex-col gap-space-md">
                  <div className="p-space-md rounded-xl bg-surface shadow-md flex flex-col gap-space-sm">
                    <div className="flex items-center justify-between pb-space-xs">
                      <span className="font-title-md text-title-md text-primary">
                        ตารางสัญลักษณ์ดั้งเดิมและความหมาย
                      </span>
                      <span className="font-label-sm text-label-sm text-secondary uppercase">
                        Original Chart
                      </span>
                    </div>
                    <div className="overflow-hidden rounded-lg bg-surface-container-high">
                      <Image
                        alt="Phoenician Alphabet Chart with symbol meanings"
                        className="w-full h-auto object-contain"
                        height={600}
                        src={CHART_IMAGE}
                        unoptimized
                        width={500}
                      />
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant pt-space-xs">
                      แผนภูมิแสดงความเชื่อมโยงระหว่างรูปสัญลักษณ์ดั้งเดิม (เช่น วัว, บ้าน, ฝ่ามือ, ประตู, คลื่นน้ำ) สู่เสียงพยัญชนะ และกลายมาเป็นอักษรละตินในปัจจุบัน
                    </p>
                  </div>

                  <div className="p-space-lg rounded-xl bg-primary text-on-primary flex flex-col gap-space-xs shadow-md">
                    <div className="flex items-center gap-space-xs text-tertiary-fixed">
                      <span className="material-symbols-outlined">auto_stories</span>
                      <span className="font-label-sm text-label-sm uppercase tracking-widest">
                        นวัตกรรมแห่งการปฏิวัติ
                      </span>
                    </div>
                    <h4 className="font-headline-sm text-headline-sm">
                      จากอักษรภาพสู่อักษรเสียง
                    </h4>
                    <p className="font-body-md text-body-md text-surface-container-high/90">
                      แทนที่จะต้องจดจำอักษรเฮียโรกลีฟิกหรือคูนิฟอร์มหลายร้อยตัว พ่อค้าชาวฟินิเชียจำเพียง{" "}
                      <strong>22 เสียง</strong> ก็สามารถสะกดและบันทึกทุกคำศัพท์ในภาษาได้อย่างแม่นยำและรวดเร็ว
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col gap-space-md">
                  <div className="flex items-center justify-between">
                    <span className="font-title-md text-title-md text-primary">
                      คลิกสำรวจอักษรเด่นและคำแปล
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      22 อักขระหลัก (Phoenician Script)
                    </span>
                  </div>

                  <GlyphGrid />

                  <div className="p-space-md rounded-xl bg-surface-container flex flex-col sm:flex-row items-center justify-between gap-space-sm">
                    <div className="flex items-center gap-space-sm">
                      <span className="material-symbols-outlined text-secondary">translate</span>
                      <span className="font-body-md text-body-md text-on-surface">
                        อยากลองถอดเสียงคำโบราณ?
                      </span>
                    </div>
                    <div className="flex items-center gap-space-xs font-label-md text-label-md text-primary font-semibold">
                      <span>ตัวอย่าง: 𐤒𐤓𐤕𐤟𐤇𐤃𐤔𐤕 (Qart-ḥadašt = คาร์เทจ &ldquo;เมืองใหม่&rdquo;)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: MARITIME & COLONIES */}
          <section className="w-full py-margin bg-surface" id="maritime-and-colonies">
            <div className="w-full px-gutter max-w-7xl mx-auto flex flex-col gap-space-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs max-w-3xl">
                  <span className="font-label-sm text-label-sm tracking-widest text-secondary uppercase">
                    Maritime Navigation &amp; Trade Empire
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-primary">
                    เส้นทางการค้าและการเดินเรือเมดิเตอร์เรเนียน
                  </h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant">
                    ชาวฟินิเชียคือนักเดินเรือผู้เชี่ยวชาญแห่งโลกโบราณ พวกเขาสร้างเรือใบกลม (Gaulos) และเรือรบสองชั้น (Bireme) นำพาตัวอักษร สีม่วงไทเรียน ไม้สนซีดาร์ และแก้วโปร่งแสง ข้ามผ่านช่องแคบยิบรอลตาร์สู่ขอบโลกที่รู้จัก
                  </p>
                </div>
                <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
                  <span className="material-symbols-outlined text-secondary">sailing</span>
                  <span>ยึดดาวเหนือ (North Star) หรือ &ldquo;ดาวฟินิเชีย&rdquo; นำทางยามค่ำคืน</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
                <div className="lg:col-span-7 flex flex-col gap-space-sm">
                  <div className="relative overflow-hidden rounded-xl bg-surface-container-high shadow-md h-[400px]">
                    <Image
                      alt="Ancient Phoenician Merchant Ship Galley sailing Mediterranean sea"
                      className="object-cover"
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      src={SHIP_IMAGE}
                      unoptimized
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary/95 via-primary/60 to-transparent p-space-lg text-on-primary">
                      <span className="font-label-sm text-label-sm tracking-widest uppercase text-tertiary-fixed">
                        นวัตกรรมนาวาสถาปัตยกรรม (Naval Prowess)
                      </span>
                      <h3 className="font-headline-sm text-headline-sm">
                        เรือสินค้าฟินิเชียและกระดูกงูไม้สนซีดาร์แห่งเลบานอน
                      </h3>
                      <p className="font-body-sm text-body-sm text-surface-container-high/90 mt-space-xs">
                        เรือขนาดใหญ่ที่มีหัวเรือและท้ายเรือโค้งเชิด ทนทานต่อคลื่นลมเมดิเตอร์เรเนียน บรรทุกเหยือกเหล้าแอมโฟรา (Amphora) เม็ดสีย้อม และทองคำขาว
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-space-md">
                  <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex items-start gap-space-md">
                    <div className="w-10 h-10 rounded-lg bg-primary-container text-tertiary-fixed flex-shrink-0 flex items-center justify-center">
                      <span className="material-symbols-outlined">palette</span>
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <h4 className="font-title-md text-title-md text-primary">
                        สีย้อมม่วงไทเรียน (Tyrian Purple)
                      </h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        สกัดจากหอยสังข์หนามมูเร็กซ์ (Murex) นับหมื่นตัว ให้เฉดสีม่วงเข้มไม่ซีดจาง สัญลักษณ์แห่งกษัตริย์และจักรพรรดิโรมันในเวลาต่อมา
                      </p>
                    </div>
                  </div>

                  <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex items-start gap-space-md">
                    <div className="w-10 h-10 rounded-lg bg-secondary text-on-secondary flex-shrink-0 flex items-center justify-center">
                      <span className="material-symbols-outlined">forest</span>
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <h4 className="font-title-md text-title-md text-primary">
                        ไม้สนซีดาร์แห่งเลบานอน (Cedars of Lebanon)
                      </h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        ไม้เนื้อแข็งกลิ่นหอมต้านปลวกมอด สินค้าส่งออกชั้นยอดที่ใช้สร้างวิหารกษัตริย์โซโลมอนและเรือรบของฟาโรห์แห่งอียิปต์
                      </p>
                    </div>
                  </div>

                  <div className="p-space-md rounded-xl bg-surface-container-low shadow-sm flex items-start gap-space-md">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-highest text-primary flex-shrink-0 flex items-center justify-center">
                      <span className="material-symbols-outlined">diamond</span>
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <h4 className="font-title-md text-title-md text-primary">
                        เครื่องแก้วโปร่งแสงและโลหะวิทยา
                      </h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        ผู้ริเริ่มเทคนิคเป่าแก้วในไซดอน และการนำเข้าดีบุกจากบริเตนโบราณเพื่อหล่อสัมฤทธิ์ทั่วทะเลอีเจียน
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Major Colony Network Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
                <div className="p-space-lg rounded-xl bg-surface-container shadow-sm flex flex-col justify-between">
                  <div className="flex flex-col gap-space-xs">
                    <div className="flex items-center justify-between text-secondary">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider">
                        Metropolis Port
                      </span>
                      <span className="material-symbols-outlined">anchor</span>
                    </div>
                    <h4 className="font-headline-sm text-headline-sm text-primary">
                      ไบลอส (Byblos)
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      ท่าเรือส่งออกม้วนกระดาษปาปิรัสที่ใหญ่ที่สุดในโลกยุคโบราณ กลายเป็นรากศัพท์ภาษากรีก{" "}
                      <em>Biblos</em> ซึ่งวิวัฒนาการสู่คำว่า <strong>Bible</strong>
                    </p>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant pt-space-md">
                    ประเทศเลบานอนปัจจุบัน
                  </span>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container shadow-sm flex flex-col justify-between">
                  <div className="flex flex-col gap-space-xs">
                    <div className="flex items-center justify-between text-secondary">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider">
                        Island Fortress
                      </span>
                      <span className="material-symbols-outlined">fort</span>
                    </div>
                    <h4 className="font-headline-sm text-headline-sm text-primary">
                      ไทร์ (Tyre)
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      เกาะป้อมปราการอันเกรียงไกร ศูนย์กลางการผลิตสีม่วงและการบูชาสุริยเทพเมลการ์ท (Melqart) ปิดล้อมยากจนแม้แต่อเล็กซานเดอร์มหาราชต้องถมทะเล
                    </p>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant pt-space-md">
                    ประเทศเลบานอนตอนใต้
                  </span>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container shadow-sm flex flex-col justify-between">
                  <div className="flex flex-col gap-space-xs">
                    <div className="flex items-center justify-between text-secondary">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider">
                        Western Empire
                      </span>
                      <span className="material-symbols-outlined">shield</span>
                    </div>
                    <h4 className="font-headline-sm text-headline-sm text-primary">
                      คาร์เทจ (Carthage)
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      ก่อตั้งโดยเจ้าหญิงเอลิสซา (Dido) ขยายเป็นจักรวรรดิการค้าที่ต่อกรกับโรมในสงครามพิวนิก นำโดยแม่ทัพฮันนิบาล บาร์กา
                    </p>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant pt-space-md">
                    ประเทศตูนิเซีย แอฟริกาเหนือ
                  </span>
                </div>

                <div className="p-space-lg rounded-xl bg-surface-container shadow-sm flex flex-col justify-between">
                  <div className="flex flex-col gap-space-xs">
                    <div className="flex items-center justify-between text-secondary">
                      <span className="font-label-sm text-label-sm uppercase tracking-wider">
                        Atlantic Outpost
                      </span>
                      <span className="material-symbols-outlined">explore</span>
                    </div>
                    <h4 className="font-headline-sm text-headline-sm text-primary">
                      กาดิซ &amp; อิบิซา (Gadir)
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      สถานีการค้าแร่เงินริมมหาสมุทรแอตแลนติกในสเปน และฐานที่มั่นเกาะอิบิซาเพื่อการขนส่งเกลือและควบคุมน่านน้ำตะวันตก
                    </p>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant pt-space-md">
                    คาบสมุทรไอบีเรีย (สเปน)
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: ARTIFACTS & NUMISMATICS (GALLERY) */}
          <section className="w-full py-margin bg-surface-container-low">
            <div className="w-full px-gutter max-w-7xl mx-auto flex flex-col gap-space-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs max-w-3xl">
                  <span className="font-label-sm text-label-sm tracking-widest text-secondary uppercase">
                    Numismatics &amp; Portraiture Corpus
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-primary">
                    แกลเลอรีเหรียญกษาปณ์ รูปปั้น และบุคคลสำคัญแห่งฟินิเชีย-ปูนิก
                  </h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant">
                    เหรียญกษาปณ์โบราณและประติมากรรมหินอ่อนคือพยานวัตถุอันทรงค่า สะท้อนความเชื่อในเทพเจ้า เทพธิดา ความภาคภูมิในสายเลือด และใบหน้าของเหล่าวีรบุรุษผู้จารึกไว้ในประวัติศาสตร์ [3, 4]
                  </p>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  คัดสรรจากพิพิธภัณฑ์คาร์เทจ, คาปัว และบริติชมิวเซียม
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
                <div className="lg:col-span-6 flex flex-col gap-space-md">
                  <div className="relative overflow-hidden rounded-xl bg-surface p-space-md shadow-md">
                    <Image
                      alt="Phoenician Coins, Busts and Numismatics collection"
                      className="w-full h-auto object-contain rounded-lg"
                      height={700}
                      src={NUMISMATICS_IMAGE}
                      unoptimized
                      width={700}
                    />
                    <div className="mt-space-md flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
                      <span className="font-label-sm text-label-sm uppercase font-semibold text-secondary">
                        Plate I: Numismatic &amp; Glyptic Archive
                      </span>
                      <span>เหรียญเงินเชเกล (Shekel) &amp; ประติมากรรมโรมัน-ปูนิก</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col gap-space-sm">
                  <div className="p-space-md rounded-xl bg-surface shadow-sm hover:shadow-md transition-shadow flex items-start gap-space-md">
                    <div className="w-12 h-12 rounded-full bg-primary-container text-tertiary-fixed flex items-center justify-center font-phoenician text-headline-sm flex-shrink-0">
                      𐤌
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <div className="flex items-center justify-between gap-space-sm">
                        <h4 className="font-title-md text-title-md text-primary">
                          ฮามิลการ์ บาร์กา ในรูปลักษณ์เทพเมลการ์ท (Cartagena)
                        </h4>
                        <span className="font-label-sm text-label-sm text-secondary">
                          เหรียญเงินสเปนโบราณ
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        บิดาของฮันนิบาล ผู้สถาปนาเมืองคาร์ตาเฮนา เหรียญแสดงพระพักตร์สวมมงกุฎลอเรล เชื่อมโยงอำนาจแม่ทัพเข้ากับเทพเจ้าผู้ปกปักรักษาเมืองไทร์
                      </p>
                    </div>
                  </div>

                  <div className="p-space-md rounded-xl bg-surface shadow-sm hover:shadow-md transition-shadow flex items-start gap-space-md">
                    <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-phoenician text-headline-sm flex-shrink-0">
                      𐤇
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <div className="flex items-center justify-between gap-space-sm">
                        <h4 className="font-title-md text-title-md text-primary">
                          ฮันนิบาล บาร์กา (Hannibal Barca of Carthage)
                        </h4>
                        <span className="font-label-sm text-label-sm text-secondary">
                          รูปปั้นหินอ่อน ณ คาปัว
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        มหาแม่ทัพคาร์เทจผู้พากองทัพและช้างศึกข้ามเทือกเขาแอลป์บุกกรุงโรม รอยจารึกบนเหรียญระบุอักษรฟินิเชียและดวงตาอันมุ่งมั่นของผู้นำทางยุทธศาสตร์
                      </p>
                    </div>
                  </div>

                  <div className="p-space-md rounded-xl bg-surface shadow-sm hover:shadow-md transition-shadow flex items-start gap-space-md">
                    <div className="w-12 h-12 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center font-phoenician text-headline-sm flex-shrink-0">
                      𐤕
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <div className="flex items-center justify-between gap-space-sm">
                        <h4 className="font-title-md text-title-md text-primary">
                          เทพธิดาทานิต (Goddess Tanit from Carthage &amp; Sicily)
                        </h4>
                        <span className="font-label-sm text-label-sm text-secondary">
                          เหรียญทองคำและดินเผา
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        เทพธิดาแห่งดวงจันทร์ ความอุดมสมบูรณ์ และพระพักตร์คุ้มครองนครคาร์เทจ มักปรากฏคู่กับสัญลักษณ์ยอดนิยมอย่าง &ldquo;Sign of Tanit&rdquo; (สามเหลี่ยมและวงแหวน)
                      </p>
                    </div>
                  </div>

                  <div className="p-space-md rounded-xl bg-surface shadow-sm hover:shadow-md transition-shadow flex items-start gap-space-md">
                    <div className="w-12 h-12 rounded-full bg-surface-container-high text-primary flex items-center justify-center font-phoenician text-headline-sm flex-shrink-0">
                      𐤀
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <div className="flex items-center justify-between gap-space-sm">
                        <h4 className="font-title-md text-title-md text-primary">
                          เทพเอชมุน (Eshmun) &amp; จักรพรรดิเซปติมิอุส เซเวรุส
                        </h4>
                        <span className="font-label-sm text-label-sm text-secondary">
                          อิบิซา &amp; โรม
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        เทพเจ้าแห่งการรักษาจากไซดอนและอิบิซา รวมถึงจักรพรรดิโรมันพระองค์แรกที่มีเชื้อสายปูนิก ประสูติ ณ เมืองเลปติส แมกนา ทรงตรัสสำเนียงปูนิกอย่างคล่องแคล่ว
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 5: LEGACY & SCRIPT EVOLUTION */}
          <section className="w-full py-margin bg-surface" id="legacy">
            <div className="w-full px-gutter max-w-7xl mx-auto flex flex-col gap-space-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs max-w-3xl">
                  <span className="font-label-sm text-label-sm tracking-widest text-secondary uppercase">
                    Evolutionary Tree of Scripts
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-primary">
                    มรดกสู่โลกปัจจุบัน: จากฟินิเชียสู่อักษรโลก
                  </h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant">
                    แทบทุกตัวอักษรที่คุณกำลังอ่านในขณะนี้ ไม่ว่าจะเป็นอักษรละติน กรีก ซีริลลิก อาหรับ หรือตระกูลอักษรพราหมี ต่างสืบทอดสายวิวัฒนาการมาจากระบบ 22 ตัวของชาวฟินิเชียทั้งสิ้น [2, 3]
                  </p>
                </div>
                <div className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary">hub</span>
                  <span>ต้นตระกูลระบบการเขียนกว่า 80% ของประชากรโลก</span>
                </div>
              </div>

              <div className="p-space-xl rounded-xl bg-surface-container-low shadow-sm flex flex-col gap-space-lg">
                <div className="flex flex-col md:flex-row items-center justify-between gap-space-md text-center md:text-left">
                  <div>
                    <span className="font-label-sm text-label-sm text-secondary uppercase font-semibold">
                      The Great Branching
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-primary">
                      แผนผังวิวัฒนาการอักษร 2 สายธารหลัก
                    </h3>
                  </div>
                  <span className="px-space-md py-space-xs bg-surface-container rounded-full font-label-sm text-label-sm text-on-surface-variant">
                    ประมาณ 800 BC สู่ปัจจุบัน
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg pt-space-xs">
                  <div className="p-space-lg rounded-xl bg-surface shadow-sm flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm text-primary">
                      <div className="w-10 h-10 rounded-lg bg-primary-container text-tertiary-fixed flex items-center justify-center font-bold">
                        W
                      </div>
                      <div className="flex flex-col">
                        <h4 className="font-title-md text-title-md">
                          สายตะวันตก: กรีก &gt; ละติน &gt; ซีริลลิก
                        </h4>
                        <span className="font-label-sm text-label-sm text-secondary">
                          European &amp; Global Alphabets
                        </span>
                      </div>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      ชาวกรีกรับอักษรฟินิเชียผ่านการติดต่อทางเรือ แล้วเพิ่มนวัตกรรมสำคัญที่สุดคือ{" "}
                      <strong>&ldquo;การแปลงพยัญชนะบางตัวเป็นสระ&rdquo;</strong> (เช่น อัลฟ์ เป็น แอลฟา / A, อัยน์ เป็น โอไมครอน / O) จากนั้นชาวอีทรัสคันและชาวโรมันได้ปรับใช้จนกลายเป็นอักษร{" "}
                      <strong>Latin (A, B, C...)</strong> ที่แพร่หลายที่สุดในปัจจุบัน
                    </p>
                    <div className="flex items-center gap-space-xs pt-space-xs text-primary font-headline-sm">
                      <span className="px-space-sm py-1 bg-surface-container rounded font-phoenician">
                        𐤀
                      </span>
                      <span className="material-symbols-outlined text-secondary">
                        arrow_forward
                      </span>
                      <span className="px-space-sm py-1 bg-surface-container rounded">Α α</span>
                      <span className="material-symbols-outlined text-secondary">
                        arrow_forward
                      </span>
                      <span className="px-space-sm py-1 bg-primary text-on-primary rounded font-bold">
                        A
                      </span>
                    </div>
                  </div>

                  <div className="p-space-lg rounded-xl bg-surface shadow-sm flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm text-primary">
                      <div className="w-10 h-10 rounded-lg bg-secondary text-on-secondary flex-shrink-0 flex items-center justify-center font-bold">
                        E
                      </div>
                      <div className="flex flex-col">
                        <h4 className="font-title-md text-title-md">
                          สายตะวันออก: อาราเมอิก &gt; ฮีบรู &gt; อาหรับ &gt; พราหมี
                        </h4>
                        <span className="font-label-sm text-label-sm text-secondary">
                          Near East &amp; South Asian Scripts
                        </span>
                      </div>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      ภาษาอาราเมอิก (Aramaic) รับอักษรฟินิเชียไปใช้เป็นภาษากลางทางการทูตแห่งจักรวรรดิเปอร์เซียโบราณ ก่อนจะพัฒนาเป็นอักษรฮีบรูสี่เหลี่ยม อักษรซีเรียค และ{" "}
                      <strong>อักษรอาหรับ</strong> รวมถึงเป็นรากฐานให้อักษรพราหมีในอินเดีย ซึ่งส่งอิทธิพลต่อตระกูลอักษรในเอเชียตะวันออกเฉียงใต้
                    </p>
                    <div className="flex items-center gap-space-xs pt-space-xs text-primary font-headline-sm">
                      <span className="px-space-sm py-1 bg-surface-container rounded font-phoenician">
                        𐤁
                      </span>
                      <span className="material-symbols-outlined text-secondary">
                        arrow_forward
                      </span>
                      <span className="px-space-sm py-1 bg-surface-container rounded">
                        ב (Bet)
                      </span>
                      <span className="material-symbols-outlined text-secondary">
                        arrow_forward
                      </span>
                      <span className="px-space-sm py-1 bg-secondary text-on-secondary rounded font-bold">
                        ب (Bāʾ)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-space-md rounded-lg bg-surface-container flex flex-col sm:flex-row items-center gap-space-md">
                  <span className="material-symbols-outlined text-primary text-[32px]">
                    menu_book
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title-md text-title-md text-primary">
                      การทำให้การรู้หนังสือกลายเป็นเรื่องของทุกคน (Democratization of Literacy)
                    </span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      ระบบตัวอักษรฟินิเชียทำลายการผูกขาดความรู้ของชนชั้นอาลักษณ์และนักบวชชั้นสูง เปิดประตูให้สามัญชน พ่อค้า และกะลาสีเรือสามารถเรียนรู้ บันทึกสัญญา และแลกเปลี่ยนภูมิปัญญาได้อย่างเสรี
                    </p>
                  </div>
                </div>
              </div>

              <PhoenicianTypewriter />
            </div>
          </section>

          {/* House members */}
          <PhoMembersSection />
        </div>
      </main>

      <footer className="w-full bg-surface-container-low text-on-surface pt-margin pb-space-xl">
        <div className="w-full px-gutter max-w-7xl mx-auto flex flex-col gap-space-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-space-xl">
            <div className="md:col-span-5 flex flex-col gap-space-sm">
              <div className="flex items-center gap-space-sm">
                <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center text-tertiary-fixed">
                  <span className="font-phoenician text-headline-sm">𐤀</span>
                </div>
                <span className="font-headline-sm text-headline-sm text-primary">
                  PHOENICIA ARCHIVAL PROJECT
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                นิทรรศการดิจิทัลเพื่อการศึกษาทางประวัติศาสตร์ ภาษาศาสตร์ และจารึกวิทยา โดยมุ่งสำรวจวิวัฒนาการจากระบบบันทึกเสียงแห่งชายฝั่งลิแวนต์ สู่อักขรวิธีสากลของมนุษยชาติ
              </p>
              <div className="pt-space-xs">
                <span className="inline-block px-space-sm py-space-xs bg-surface-container-high rounded-lg text-on-surface-variant font-label-sm text-label-sm uppercase tracking-widest">
                  Young Webmaster Camp (YWC) Heritage Initiative
                </span>
              </div>
            </div>

            <div className="md:col-span-3 flex flex-col gap-space-sm">
              <span className="font-title-md text-title-md text-primary">หมวดหมู่นิทรรศการ</span>
              <div className="flex flex-col gap-space-xs">
                <a
                  className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  href="#overview"
                >
                  ภาพรวม (Overview)
                </a>
                <a
                  className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  href="#origins-and-classification"
                >
                  ต้นกำเนิดและรากเหง้า (Origins)
                </a>
                <a
                  className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  href="#phoenician-alphabet"
                >
                  ระบบอักษร 22 ตัว (Phoenician Alphabet)
                </a>
                <a
                  className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  href="#maritime-and-colonies"
                >
                  การค้าและการเดินเรือ (Maritime &amp; Trade)
                </a>
                <a
                  className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  href="#legacy"
                >
                  มรดกสู่โลกปัจจุบัน (Alphabet Legacy)
                </a>
                <a
                  className="font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
                  href="#members"
                >
                  สมาชิกบ้าน (House Members)
                </a>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col gap-space-sm">
              <span className="font-title-md text-title-md text-primary">
                หลักฐานและแหล่งอ้างอิงทางประวัติศาสตร์
              </span>
              <ul className="flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
                <li>
                  <span className="font-label-sm text-label-sm text-secondary">[1]</span>{" "}
                  Albright, W. F. (1966).{" "}
                  <em>The Proto-Sinaitic Inscriptions and Their Decipherment</em>. Harvard
                  University Press.
                </li>
                <li>
                  <span className="font-label-sm text-label-sm text-secondary">[2]</span>{" "}
                  Daniels, P. T., &amp; Bright, W. (1996).{" "}
                  <em>The World&apos;s Writing Systems</em>. Oxford University Press.
                </li>
                <li>
                  <span className="font-label-sm text-label-sm text-secondary">[3]</span>{" "}
                  Healey, J. F. (1990). <em>The Early Alphabet</em>. University of California
                  Press / British Museum.
                </li>
                <li>
                  <span className="font-label-sm text-label-sm text-secondary">[4]</span>{" "}
                  Moscati, S. (2001). <em>The Phoenicians</em>. I.B. Tauris &amp; Co Ltd.
                </li>
                <li>
                  <span className="font-label-sm text-label-sm text-secondary">[5]</span>{" "}
                  Rollston, C. A. (2010).{" "}
                  <em>
                    Writing and Literacy in the World of Ancient Israel: Epigraphic Perspectives
                    from the Iron Age
                  </em>
                  . Society of Biblical Literature.
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-space-lg flex flex-col sm:flex-row items-center justify-between gap-space-md text-on-surface-variant font-label-md text-label-md">
            <p>© 2025 Phoenician Heritage &amp; Epigraphy Project. All rights reserved.</p>
            <div className="flex items-center gap-space-md">
              <span className="hover:text-on-surface cursor-pointer">ข้อกำหนดทางวิชาการ</span>
              <span className="hover:text-on-surface cursor-pointer">อนุสัญญาการถอดอักษร</span>
              <span className="hover:text-on-surface cursor-pointer">พิพิธภัณฑ์พันธมิตร</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
