# 👥 สมาชิกบ้าน Phoenician — Standardized Character Portraits

> **สำหรับผู้รับช่วงเจนภาพ (เช่น ElevenLabs / Gemini / Flux):** อ่านคู่มือแบบละเอียด (สรุปงานที่ทำไปแล้ว, สเปค output, และขั้นตอนทีละขั้น) ได้ที่ [`INSTRUCTIONS.md`](INSTRUCTIONS.md)

สเปคมาตรฐานสำหรับสร้างภาพเต็มตัวของสมาชิกทั้ง 8 คน (`portrait_full.png`) โดยใส่เสื้อมหาวิทยาลัยมาตรฐานของตัวเอง ปรับแสง/สี/มุมหน้าให้เท่ากันทั้งชุด พร้อมยังคงโครงหน้า ทรงผม และแว่นตาของแต่ละคนไว้ครบ

---

## มาตรฐานกลาง (เหมือนกันทั้ง 8 คน)

| หัวข้อ | มาตรฐาน |
|---|---|
| **ชื่อไฟล์เป้าหมาย** | `assets/members/<ลำดับ>_<ชื่อ>_<รหัส>_<มหาลัย>/portrait_full.png` |
| **สัดส่วน & ท่าทาง** | `3:4` แนวตั้ง เต็มตัวตั้งแต่หัวจรดเท้า ยืนตรงหันหน้าตรงเข้ากล้อง แขนปล่อยข้างลำตัว |
| **พื้นหลัง & แสง** | พื้นหลังขาวล้วน (`#FFFFFF`) ไม่มีฉาก/prop/กรอบ แสงสตูดิโอ `5500K` สีผิวเป็นธรรมชาติเท่ากัน |
| **กางเกง & รองเท้า** | กางเกงขายาวสีเทาเข้ม/ดำทรงตรง + รองเท้าผ้าใบมินิมอลสีขาว (คุมโทนทั้งทีม) |

---

## สเปครายคน & Prompt (ใช้คู่กับ `photo_from_resumo.png` + เสื้อใน `uni-shirts/sheets/`)

### 01 · อธิ (Athi) — `01_athi_DS31_KU`
- **ไฟล์อ้างอิง:** `photo_from_resumo.png` + `../../uni-shirts/sheets/01-ku-jersey-84/turnaround.png`
- **สิ่งที่ต้องแก้จากภาพเดิม:** ลบโทนแสงสีส้มจัดให้เป็นแสงขาวกลาง, ให้หันหน้าตรงและเอามือลงข้างลำตัว (ไม่จับแว่น)
- **Prompt:**
  > Clean 3:4 full-body studio portrait on pure white `#FFFFFF` background, `5500K` soft neutral daylight. Keep Athi's exact face, joyful smile, short black hair, and thin clear/silver-rimmed glasses from the face ref; remove the heavy orange lighting cast; upright front-facing standing pose with arms relaxed at sides. Wearing the KU 84 white-to-emerald-green gradient sports polo shirt from the shirt ref, dark charcoal straight-leg casual pants, and clean minimalist white sneakers.

### 02 · เจส (Jess) — `02_jess_DS22_KMITL`
- **ไฟล์อ้างอิง:** `photo_from_resumo.png` + `../../uni-shirts/sheets/02-kmitl-football/turnaround.png`
- **สิ่งที่ต้องแก้จากภาพเดิม:** เปลี่ยนจากชุดเชิ้ตผูกไทด์+กระเป๋าสะพาย เป็นเสื้อฟุตบอล KMITL และตั้งหน้าตรง
- **Prompt:**
  > Clean 3:4 full-body studio portrait on pure white `#FFFFFF` background, `5500K` soft neutral daylight. Keep Jess's exact face, calm confident expression, and dark side-swept hair from the face ref; upright front-facing standing pose with arms relaxed at sides (no dress shirt, tie, or backpack). Wearing the KMITL white-and-red football polo jersey from the shirt ref, dark charcoal straight-leg casual pants, and clean minimalist white sneakers.

### 03 · เฟ้นเฟ้น (Fenfen) — `03_fenfen_CT30_TU`
- **ไฟล์อ้างอิง:** `photo_from_resumo.png` + `../../uni-shirts/sheets/03-tu-jersey/turnaround.png`
- **สิ่งที่ต้องแก้จากภาพเดิม:** ตัดผ้ากันเปื้อนและฉากหลังร้านออก ตั้งศีรษะตรง
- **Prompt:**
  > Clean 3:4 full-body studio portrait on pure white `#FFFFFF` background, `5500K` soft neutral daylight. Keep Fenfen's exact face, warm smile, and long straight black hair with wispy bangs from the face ref; upright front-facing standing pose with arms relaxed at sides (no apron or background). Wearing the Thammasat crimson-to-orange gradient sports polo jersey from the shirt ref, dark charcoal casual trousers, and clean minimalist white sneakers.

### 04 · ฟ้า (Fah) — `04_fah_MKxx_KKU`
- **ไฟล์อ้างอิง:** `photo_from_resumo.png` + `../../uni-shirts/sheets/04-kku-polo/turnaround.png`
- **สิ่งที่ต้องแก้จากภาพเดิม:** เปลี่ยนจากชุดนักศึกษาและท่ายกมือจับผม เป็นยืนตรงปล่อยแขนข้างลำตัว
- **Prompt:**
  > Clean 3:4 full-body studio portrait on pure white `#FFFFFF` background, `5500K` soft neutral daylight. Keep Fah's exact face, gentle natural expression, and long straight chestnut-brown hair parted in the middle from the face ref; upright front-facing standing pose with both arms relaxed at sides. Wearing the KKU deep maroon-red pique polo shirt with black-and-white tipped collar/cuffs from the shirt ref, dark charcoal casual trousers, and clean minimalist white sneakers.

### 05 · หนุ่ม (Noom) — `05_noom_PG19_TU`
- **ไฟล์อ้างอิง:** `photo_from_resumo.png` + `../../uni-shirts/sheets/03-tu-jersey/turnaround.png`
- **สิ่งที่ต้องแก้จากภาพเดิม:** **ลบฟิลเตอร์หูหมา จมูกหมา กากเพชร และฮู้ดขาวออกทั้งหมด** สร้างจมูกและผิวหน้าจริงให้กลมกลืนกับดวงตา/ปากเดิม
- **Prompt:**
  > Clean 3:4 full-body studio portrait on pure white `#FFFFFF` background, `5500K` soft neutral daylight. Keep Noom's exact eyes, eyebrows, lips, face shape, and messy dark curly-textured hair from the face ref, COMPLETELY REMOVING the AR dog ears, dog nose, white glitter overlay, and hoodie; reconstruct his natural human nose and clear skin tone. Upright front-facing standing pose with arms relaxed at sides, wearing the Thammasat crimson-to-orange gradient sports polo jersey from the shirt ref, dark charcoal straight-leg pants, and clean minimalist white sneakers.

### 06 · จ๋าย (Jai) — `06_jai_CT38_BU`
- **ไฟล์อ้างอิง:** `photo_from_resumo.png` + `../../uni-shirts/sheets/05-bu-polo/turnaround.png`
- **สิ่งที่ต้องแก้จากภาพเดิม:** **ลบตุ๊กตากระต่ายและหูฟังคล้องคอออก** ปรับแสงให้สว่างเท่ากัน
- **Prompt:**
  > Clean 3:4 full-body studio portrait on `#F8F8F8` / `#FFFFFF` clean studio background (with crisp edge separation for the white shirt), `5500K` soft neutral daylight. Keep Jai's exact face, gentle smile, and short black textured hair from the face ref, COMPLETELY REMOVING the plush rabbit and neck headphones; upright front-facing standing pose with arms relaxed at sides. Wearing the BU white pique polo shirt with double black collar/cuff stripes from the shirt ref, dark charcoal straight-leg pants, and clean minimalist black-and-white sneakers.

### 07 · ข้าวฟ่าง (Khaofang) — `07_khaofang_MK16_KMUTT`
- **ไฟล์อ้างอิง:** `photo_from_resumo.png` + `../../uni-shirts/sheets/06-kmutt-shop-navy/turnaround.png`
- **สิ่งที่ต้องแก้จากภาพเดิม:** **ตั้งศีรษะให้ตรง เติมทรงผมด้านบนที่โดนกรอบวงกลมตัด ลบช่อดอกไม้และกรอบเขียวออก**
- **Prompt:**
  > Clean 3:4 full-body studio portrait on pure white `#FFFFFF` background, `5500K` soft neutral daylight. Keep Khaofang's exact face, sweet smile, thin round glasses, and long warm chestnut-brown hair from the face ref; straighten her head upright facing forward, complete the top crown of her hair naturally, and remove the green frame and flower bouquet. Wearing the KMUTT deep navy-blue short-sleeve workshop ("shop") shirt with small orange-gold circular KMUTT crest from the shirt ref, dark charcoal casual trousers, and clean minimalist white sneakers.

### 08 · เติร์ก (Turk) — `08_turk_PG73_UTCC`
- **ไฟล์อ้างอิง:** `photo_from_resumo.png` + `../../uni-shirts/sheets/07-utcc-polo/turnaround.png`
- **สิ่งที่ต้องแก้จากภาพเดิม:** ลบกรอบราศีและมือชูสองนิ้วด้านซ้ายออก
- **Prompt:**
  > Clean 3:4 full-body studio portrait on pure white `#FFFFFF` background, `5500K` soft neutral daylight. Keep Turk's exact face, warm smile, dark rectangular glasses, and short black hair with bangs from the face ref; remove the zodiac ring and hand gesture. Upright front-facing standing pose with arms relaxed at sides, wearing the UTCC solid black pique polo shirt with silver origami sail chest emblem from the shirt ref, dark charcoal straight-leg pants, and clean minimalist white sneakers.
