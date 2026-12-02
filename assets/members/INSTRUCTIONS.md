# 📋 Instructions: การสร้างภาพสมาชิกมาตรฐานทั้ง 8 คน (`portrait_full.png`)

เอกสารนี้สรุปสถานะงานที่ผ่านมา, สเปคผลลัพธ์ที่ต้องการ, และขั้นตอนพร้อม Prompt สำหรับนำไปสร้างภาพเต็มตัวของสมาชิกบ้าน **Phoenician (PHO)** ทั้ง 8 คนด้วยเครื่องมือ AI ภายนอก (เช่น ElevenLabs, Gemini Web, Flux, Midjourney ฯลฯ) หรือให้ AI ตัวอื่นทำต่อได้ทันที

---

## 1. สิ่งที่ทำไปแล้ว (Completed)

1. **อัปเกรดโลโก้มหาวิทยาลัยทั้ง 7 แห่ง** → อยู่ใน `assets/universities/*.png` (PNG พื้นโปร่งใส 200×200 px / BU 400×400 px จาก MyTCAS)
2. **จัดทำแผ่นเสื้อมหาวิทยาลัยมาตรฐาน 4 มุมครบทั้ง 7 ชุด** → อยู่ใน `assets/uni-shirts/sheets/`
   - `01-ku-jersey-84/turnaround.png` (KU)
   - `02-kmitl-football/turnaround.png` (KMITL)
   - `03-tu-jersey/turnaround.png` (TU — ใช้ร่วมกัน 2 คน)
   - `04-kku-polo/turnaround.png` (KKU)
   - `05-bu-polo/turnaround.png` (BU)
   - `06-kmutt-shop-navy/turnaround.png` (KMUTT — เปลี่ยนตราจาก KMITL เป็น KMUTT แล้ว)
   - `07-utcc-polo/turnaround.png` (UTCC)
   - พร้อมสเปคสีและดีเทลใน `assets/uni-shirts/shirts.json` และ `spec.md` ของแต่ละชุด
3. **รวมรูปใบหน้าต้นฉบับของสมาชิกครบทั้ง 8 คน** → อยู่ใน `assets/members/<โฟลเดอร์สมาชิก>/photo_from_resumo.png` (ควบคู่กับ `head_sticker.png`, `head_cutout.png`, `resumo.jpg`)
4. **วางสเปคภาพสมาชิกมาตรฐาน** → เหลือเพียงขั้นตอนสร้างไฟล์ภาพ `portrait_full.png` ให้ครบทั้ง 8 คน (ก่อนหน้านี้ติดโควต้า `HTTP 429` บนเครื่องมือเดิม)

---

## 2. Output ที่ต้องการ (Target Specification)

ต้องสร้างภาพ PNG จำนวน **8 ไฟล์** วางตาม path นี้เป๊ะ:

| # | สมาชิก | โฟลเดอร์และชื่อไฟล์ Output |
|:-:|:--|:--|
| 01 | อธิ (Athi) | `assets/members/01_athi_DS31_KU/portrait_full.png` |
| 02 | เจส (Jess) | `assets/members/02_jess_DS22_KMITL/portrait_full.png` |
| 03 | เฟ้นเฟ้น (Fenfen) | `assets/members/03_fenfen_CT30_TU/portrait_full.png` |
| 04 | ฟ้า (Fah) | `assets/members/04_fah_MKxx_KKU/portrait_full.png` |
| 05 | หนุ่ม (Noom) | `assets/members/05_noom_PG19_TU/portrait_full.png` |
| 06 | จ๋าย (Jai) | `assets/members/06_jai_CT38_BU/portrait_full.png` |
| 07 | ข้าวฟ่าง (Khaofang) | `assets/members/07_khaofang_MK16_KMUTT/portrait_full.png` |
| 08 | เติร์ก (Turk) | `assets/members/08_turk_PG73_UTCC/portrait_full.png` |

### เกณฑ์มาตรฐานที่ต้องเหมือนกันทั้ง 8 ภาพ
1. **Framing & Aspect Ratio:** ภาพแนวตั้ง **`3:4`** แบบ **เต็มตัวตั้งแต่ศีรษะจรดรองเท้า** ตัวละครอยู่กึ่งกลางภาพ (ศีรษะห่างขอบบน ~10%, ปลายเท้าห่างขอบล่าง ~8%)
2. **Pose & Gaze:** ยืนตัวตรงผ่อนคลาย หันหน้าตรงเข้ากล้อง (`FRONT`), **ศีรษะตั้งตรงไม่เอียง**, แขนทั้งสองข้างปล่อยลงข้างลำตัวตามธรรมชาติ, สีหน้ายิ้ม/เป็นมิตรใกล้เคียงรูปต้นฉบับ
3. **Background & Lighting:** พื้นหลังสีขาวล้วน **`#FFFFFF`** ไม่มีฉากหลัง/prop/กรอบ/ตัวหนังสือ มีเพียงเงาตกกระทบบางๆ ใต้รองเท้า (สำหรับ **06 จ๋าย** ที่ใส่เสื้อขาว สามารถใช้ `#F8F8F8` หรือให้เงาขอบเสื้อขาวตัดกับพื้นหลังชัดเจน)
4. **Color Consistency:** แสงสตูดิโอกลาง **`5500K` soft daylight** โทนสีผิวเป็นธรรมชาติสม่ำเสมอกันทั้ง 8 คน (ล้างโทนสีส้ม/เหลือง/มืดจากรูปถ่ายเดิมออกทั้งหมด)
5. **Likeness Preservation:** **ห้ามเปลี่ยนโครงหน้า** ให้คงเอกลักษณ์ใบหน้า ดวงตา คิ้ว ปาก ทรงผม และแว่นตาของเจ้าตัวไว้ให้จำได้แม่นยำ
6. **Lower Body Uniformity:** กางเกงขายาวทรงตรงสีเทาเข้ม/ดำ (`dark charcoal straight-leg casual pants`) และรองเท้าผ้าใบมินิมอลสีขาว (`clean minimalist white sneakers`) เหมือนกันทุกคน เพื่อให้ทั้ง 8 คนดูเป็นชุดเดียวกัน
7. **Clean Reference:** ลบตัวหนังสือ สติกเกอร์ ป้ายชื่อ โลโก้ค่าย และแถบ UI ที่ทับอยู่บนรูปต้นฉบับ (Image 1) ออกทั้งหมด — ห้ามติดมาในภาพผลลัพธ์

---

## 3. ขั้นตอนการ Generate (Step-by-Step)

สำหรับแต่ละคน ให้ทำตามขั้นตอนเดียวกัน:
1. **แนบ Reference 2 รูป** เข้าไปในเครื่องมือเจนภาพ:
   - **Image 1 (ใบหน้า):** `assets/members/<โฟลเดอร์สมาชิก>/photo_from_resumo.png`
   - **Image 2 (เสื้อ):** `assets/uni-shirts/sheets/<ชุดเสื้อ>/turnaround.png` *(กำกับใน prompt ให้ใช้มุม `FRONT` ของเสื้อ)*
   - ⚠️ รูปหน้าของ **จ๋าย (326 px), ฟ้า (347 px), เฟ้นเฟ้น (429 px)** ความละเอียดต่ำ ถ้าเจนแล้วหน้าไม่เหมือน ให้ขอรูปหน้าตรงความละเอียดสูงจากเจ้าตัวมาใช้เป็น Image 1 แทน
   - *(เสริม)* ถ้าตัวอักษรหรือตรามหาลัยบนเสื้อเบลอ สามารถแนบ `assets/universities/<uni>.png` เพิ่มเป็น Image 3 หรือนำไปแปะทับทีหลังได้
2. **ตั้ง Aspect Ratio = `3:4`** และใช้ Prompt ของคนนั้นจากหัวข้อที่ 4
3. **ตรวจหลังเจนเสร็จ:**
   - หน้าตาเหมือนเจ้าตัวจริงไหม? (ถ้าเอียงหัว / ยังติดฟิลเตอร์ / มือจับแว่น / ตุ๊กตาบัง ให้เจนซ้ำหรือแก้เฉพาะจุด)
   - ลายเสื้อและสีตรงกับ `turnaround.png` ด้านหน้าไหม?
   - เห็นเต็มตัวหัวจรดเท้า และพื้นหลังขาวสะอาดไหม?
4. **บันทึกไฟล์** เป็น `portrait_full.png` ในโฟลเดอร์สมาชิกตามตารางด้านบน (ถ้าเครื่องมือได้ `.jpg` ให้แปลงเป็น `.png` เช่นบน macOS ใช้ `sips -s format png input.jpg --out portrait_full.png`)

---

## 4. Prompt และจุดที่ต้องแก้เฉพาะคน (Copy-Paste Ready)

### 01 · อธิ (`01_athi_DS31_KU`)
- **Ref 1:** `assets/members/01_athi_DS31_KU/photo_from_resumo.png`
- **Ref 2:** `assets/uni-shirts/sheets/01-ku-jersey-84/turnaround.png`
- **จุดแก้สำคัญ:** ลบแสงสีส้มจัดจากรูปเดิม, ตั้งศีรษะตรง, **เอามือทั้งสองข้างลง** (ไม่จับแว่น), ลบป้าย "HELLO, I'M" มุมซ้ายบน
- **Prompt:**
  > Clean photorealistic 3:4 full-body studio portrait of the young Thai man from Image 1 standing straight and centered on a pure solid white (#FFFFFF) studio background. Keep his exact facial features, joyful wide smile, short black hair, and thin silver/clear-rimmed glasses. Straighten his head upright facing directly forward at the camera with arms relaxed naturally at his sides (NOT touching his glasses). Completely remove the heavy orange lighting cast and light with neutral 5500K soft daylight studio lighting showing natural skin tone. He wears the exact KU 84 white-to-emerald-green gradient sports polo shirt from the FRONT view of Image 2 (white collar, green cuffs, KU crest, flowing emerald botanical pattern), paired with neat dark charcoal straight-leg casual pants and clean minimalist white sneakers. Ignore and remove any text, stickers, name tags, camp logos or UI overlays that appear on Image 1. Head ~10% from top edge, shoes ~8% from bottom edge, subtle contact shadow under shoes only, no props or text.

### 02 · เจส (`02_jess_DS22_KMITL`)
- **Ref 1:** `assets/members/02_jess_DS22_KMITL/photo_from_resumo.png`
- **Ref 2:** `assets/uni-shirts/sheets/02-kmitl-football/turnaround.png`
- **จุดแก้สำคัญ:** ตั้งศีรษะตรง, **เอาชุดนักศึกษา เนคไท และเป้สะพายหลังออก**, ลบป้าย IG "@Chatann_" และแถบไอคอน UI ด้านล่างรูป
- **Prompt:**
  > Clean photorealistic 3:4 full-body studio portrait of the young Thai man from Image 1 standing straight and centered on a pure solid white (#FFFFFF) studio background. Keep his exact facial features, calm confident expression, and dark side-swept hair. Straighten his head upright facing directly forward at the camera with arms relaxed naturally at his sides (do NOT include the white dress shirt, tie, or backpack). Light with neutral 5500K soft daylight studio lighting and natural skin tone. He wears the exact KMITL white football polo jersey from the FRONT view of Image 2 (red white-trimmed collar, red shoulder-to-sleeve stripes, orange-red cuffs, red "KMITL" chest lettering, left-chest circular seal, small "H3" right chest), paired with neat dark charcoal straight-leg casual pants and clean minimalist white sneakers. Ignore and remove any text, stickers, name tags, camp logos or UI overlays that appear on Image 1. Head ~10% from top edge, shoes ~8% from bottom edge, subtle contact shadow under shoes only, no props or text.

### 03 · เฟ้นเฟ้น (`03_fenfen_CT30_TU`)
- **Ref 1:** `assets/members/03_fenfen_CT30_TU/photo_from_resumo.png`
- **Ref 2:** `assets/uni-shirts/sheets/03-tu-jersey/turnaround.png`
- **จุดแก้สำคัญ:** ตั้งศีรษะตรง, **ลบผ้ากันเปื้อนและฉากหลังร้านออกทั้งหมด**, ลบสติกเกอร์การ์ตูนมุมซ้ายล่างและตัวอักษร "YWC" มุมขวาบน
- **Prompt:**
  > Clean photorealistic 3:4 full-body studio portrait of the young Thai woman from Image 1 standing straight and centered on a pure solid white (#FFFFFF) studio background. Keep her exact facial features, warm friendly smile, and long straight black hair with wispy bangs. Straighten her head upright facing directly forward at the camera with arms relaxed naturally at her sides (do NOT include the paint-stained apron or cafe background). Light with neutral 5500K soft daylight studio lighting and natural skin tone. She wears the exact Thammasat crimson-red to bright-orange halftone gradient sports polo jersey from the FRONT view of Image 2 (red collar with thin orange piping, 3 white buttons, orange shoulder accents, left-chest circular crest, "THAMMASAT" lettering), paired with neat dark charcoal straight-leg casual pants and clean minimalist white sneakers. Ignore and remove any text, stickers, name tags, camp logos or UI overlays that appear on Image 1. Head ~10% from top edge, shoes ~8% from bottom edge, subtle contact shadow under shoes only, no props or text.

### 04 · ฟ้า (`04_fah_MKxx_KKU`)
- **Ref 1:** `assets/members/04_fah_MKxx_KKU/photo_from_resumo.png`
- **Ref 2:** `assets/uni-shirts/sheets/04-kku-polo/turnaround.png`
- **จุดแก้สำคัญ:** ตั้งศีรษะตรง, **เอามือที่ยกจับผมลงมาข้างลำตัว**, เปลี่ยนจากชุดนักศึกษาเป็นโปโล มข.
- **Prompt:**
  > Clean photorealistic 3:4 full-body studio portrait of the young Thai woman from Image 1 standing straight and centered on a pure solid white (#FFFFFF) studio background. Keep her exact facial features, gentle natural expression, and long straight chestnut-brown hair parted in the middle. Straighten her head upright facing directly forward at the camera with both arms relaxed naturally at her sides (do NOT raise her hand to her hair or wear the white uniform). Light with neutral 5500K soft daylight studio lighting and natural skin tone. She wears the exact KKU deep maroon-red pique polo shirt from the FRONT view of Image 2 (black collar with white tipping stripe, black 2-button placket, left chest pocket with white Phra That Phanom emblem, black-and-white tipped cuffs, white "KKU" on left sleeve), paired with neat dark charcoal straight-leg casual pants and clean minimalist white sneakers. Ignore and remove any text, stickers, name tags, camp logos or UI overlays that appear on Image 1. Head ~10% from top edge, shoes ~8% from bottom edge, subtle contact shadow under shoes only, no props or text.

### 05 · หนุ่ม (`05_noom_PG19_TU`)
- **Ref 1:** `assets/members/05_noom_PG19_TU/photo_from_resumo.png`
- **Ref 2:** `assets/uni-shirts/sheets/03-tu-jersey/turnaround.png`
- **จุดแก้สำคัญ (ยากสุด — ต้องเช็กหน้าซ้ำ):** **ลบฟิลเตอร์หูหมา, จมูกหมา, กากเพชรสีขาวบนแก้ม/หน้าผาก, และฮู้ดสีขาวออกทั้งหมด**, ลบตัวอักษร "Phoenician" ด้านบนและแมวที่มุมล่างซ้าย แล้วสร้างจมูกและผิวหน้าธรรมชาติให้เข้ากับดวงตา คิ้ว ปาก และผมหยักศกเดิม
- **Prompt:**
  > Clean photorealistic 3:4 full-body studio portrait of the young Thai man from Image 1 standing straight and centered on a pure solid white (#FFFFFF) studio background. Keep his exact eyes, eyebrows, lips, face shape, and messy dark curly-textured hair, while COMPLETELY REMOVING the AR dog ears, dog nose filter, white facial glitter overlay, and white hoodie—reconstruct a natural human nose and clean natural skin matching his real face tone. Straighten his head upright facing directly forward at the camera with arms relaxed naturally at his sides. Light with neutral 5500K soft daylight studio lighting. He wears the exact Thammasat crimson-red to bright-orange halftone gradient sports polo jersey from the FRONT view of Image 2 (red collar with thin orange piping, 3 white buttons, orange shoulder accents, left-chest circular crest, "THAMMASAT" lettering), paired with neat dark charcoal straight-leg casual pants and clean minimalist white sneakers. Ignore and remove any text, stickers, name tags, camp logos or UI overlays that appear on Image 1. Head ~10% from top edge, shoes ~8% from bottom edge, subtle contact shadow under shoes only, no props or cat.

### 06 · จ๋าย (`06_jai_CT38_BU`)
- **Ref 1:** `assets/members/06_jai_CT38_BU/photo_from_resumo.png`
- **Ref 2:** `assets/uni-shirts/sheets/05-bu-polo/turnaround.png`
- **จุดแก้สำคัญ:** **ลบตุ๊กตากระต่ายสีขาวทางซ้ายและหูฟังคล้องคอออกทั้งหมด** เติมช่วงไหล่-คอให้สมบูรณ์ และปรับแสงจากห้องมืดให้สว่างเคลียร์
- **Prompt:**
  > Clean photorealistic 3:4 full-body studio portrait of the young Thai man from Image 1 standing straight and centered on a clean solid light studio background (#F8F8F8 so the white polo edges stay crisp and well-defined). Keep his exact facial features, gentle smile, and short black textured hair, while COMPLETELY REMOVING the white plush rabbit, neck headphones, and dim indoor room background—cleanly reconstruct his neck and shoulders. Upright head facing directly forward at the camera with arms relaxed naturally at his sides, lit with bright neutral 5500K soft daylight studio lighting. He wears the exact Bangkok University crisp white pique polo shirt from the FRONT view of Image 2 (white collar with double black edge stripes, 2 white buttons, black diamond + Bangkok University chest emblem, double black cuff stripes), paired with neat dark charcoal straight-leg casual pants and clean minimalist white sneakers. Ignore and remove any text, stickers, name tags, camp logos or UI overlays that appear on Image 1. Head ~10% from top edge, shoes ~8% from bottom edge, subtle contact shadow under shoes only, no props.

### 07 · ข้าวฟ่าง (`07_khaofang_MK16_KMUTT`)
- **Ref 1:** `assets/members/07_khaofang_MK16_KMUTT/photo_from_resumo.png`
- **Ref 2:** `assets/uni-shirts/sheets/06-kmutt-shop-navy/turnaround.png`
- **จุดแก้สำคัญ:** **ตั้งศีรษะจากเอียงข้างให้ตรง, เติมยอดผมสีน้ำตาลด้านบนที่โดนกรอบวงกลมตัด, ลบช่อดอกไม้และกรอบสีเขียวออกทั้งหมด**, รวมถึงสติกเกอร์โลโก้ YWC21 และไอคอนราศีรอบกรอบ
- **Prompt:**
  > Clean photorealistic 3:4 full-body studio portrait of the young Thai woman from Image 1 standing straight and centered on a pure solid white (#FFFFFF) studio background. Keep her exact facial features, sweet smile, thin round clear/silver-rimmed glasses, and long warm chestnut-brown hair. Straighten her tilted head completely upright facing directly forward at the camera, naturally complete the top crown of her hair (cropped off in the reference), and COMPLETELY REMOVE the green circular frame and flower bouquet. Arms relaxed naturally at her sides, lit with neutral 5500K soft daylight studio lighting and natural skin tone. She wears the exact KMUTT deep navy-blue short-sleeve Thai engineering workshop ("shop") shirt from the FRONT view of Image 2 (open camp collar, 4 dark buttons, left chest pocket, two lower patch pockets, small orange-gold circular KMUTT crest on right chest, pen-slot pocket on left sleeve), paired with neat dark charcoal straight-leg casual pants and clean minimalist white sneakers. Ignore and remove any text, stickers, name tags, camp logos or UI overlays that appear on Image 1. Head ~10% from top edge, shoes ~8% from bottom edge, subtle contact shadow under shoes only, no props.

### 08 · เติร์ก (`08_turk_PG73_UTCC`)
- **Ref 1:** `assets/members/08_turk_PG73_UTCC/photo_from_resumo.png`
- **Ref 2:** `assets/uni-shirts/sheets/07-utcc-polo/turnaround.png`
- **จุดแก้สำคัญ:** **ลบกรอบวงกลมราศีและมือชูสองนิ้วด้านซ้ายออก**
- **Prompt:**
  > Clean photorealistic 3:4 full-body studio portrait of the young Thai man from Image 1 standing straight and centered on a pure solid white (#FFFFFF) studio background. Keep his exact facial features, warm closed-lip smile, dark rectangular glasses, and short black hair with bangs. Completely remove the dark zodiac ring background and peace-sign hand; upright head facing directly forward at the camera with both arms relaxed naturally at his sides. Light with neutral 5500K soft daylight studio lighting and natural skin tone. He wears the exact UTCC solid jet-black pique polo shirt from the FRONT view of Image 2 (black collar, 2-button black placket, silver-white geometric origami sail chest emblem, plain black sleeves), paired with neat dark charcoal straight-leg casual pants and clean minimalist white sneakers. Ignore and remove any text, stickers, name tags, camp logos or UI overlays that appear on Image 1. Head ~10% from top edge, shoes ~8% from bottom edge, subtle contact shadow under shoes only, no props or text.

---

## 5. หลังเจนครบ 8 คนแล้วต้องทำอะไรต่อ

1. เช็กขนาดและชื่อไฟล์ว่าครบทั้ง 8 โฟลเดอร์ใน `assets/members/*/portrait_full.png`
2. (ถ้าต้องการตัดพื้นหลังเป็น PNG โปร่งใสหรือทำหัวตัดใหม่) สามารถใช้ `portrait_full.png` แทนรูปจาก ResuMo เดิมได้เลย เพราะแสงและมุมหน้าตรงกันหมดแล้ว
3. รันเช็กความถูกต้องจาก root ของ `house-data/`:
   ```bash
   python3 scripts/build.py
   ```
4. `git add assets/members/*/portrait_full.png` แล้ว `git commit` และ `git push origin house-data`

---

## 6. ElevenLabs (เครื่องมือที่ใช้ generate)
- รายละเอียดการใช้ ElevenLabs, ต้นทุนเครดิตที่วัดได้ต่อโมเดล, ขั้นตอนใน Creative Flows และข้อควรระวัง อยู่ที่ `docs/elevenlabs-portraits.md`
- ตั้ง `generations_count = 1` ทุกครั้ง (ค่าเริ่มต้นคือ 4 ซึ่งคูณราคา)
- สคริปต์จัดภาพลงพื้นขาว 3:4 อยู่ที่ `scripts/compose_portrait.py`
