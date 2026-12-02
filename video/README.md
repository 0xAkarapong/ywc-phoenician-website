# 🎬 Video — คลิปแนะนำบ้าน Phoenician (YWC21)

โฟลเดอร์สำหรับวางแผนและผลิตคลิปแนะนำบ้าน **Phoenician (PHO)**

---

## ไฟล์ในโฟลเดอร์นี้

| ไฟล์ / โฟลเดอร์ | รายละเอียด |
|---|---|
| [`intro-video-plan.md`](intro-video-plan.md) | แผนกำกับฉบับเต็ม: โครงเรื่อง 3 องก์, บทพากย์ (VO), Shot List 15 ช็อต, AI Prompt และเช็กลิสต์ผลิต |
| [`production/`](production/) | piece ของปลั๊กอิน `animate` (ตั้งค่าภาษาไทย + 15 ช็อต + บทพากย์ `voice/script.json` แล้ว ฉากยังเป็น placeholder) อ่านวิธีใช้ใน [`production/README.md`](production/README.md) |
| [`contact-sheets/heads.jpg`](contact-sheets/heads.jpg) | สมาชิก 8 คน: หัวที่ครอปจาก `portrait_full.png` + ภาพเต็มตัว + สีสาขา/โลโก้มหาลัย (อัปเดต 2 ธ.ค.) |
| [`contact-sheets/shirts.jpg`](contact-sheets/shirts.jpg) | เสื้อมาตรฐาน 7 ชุด (`turnaround.png` 4 มุม) + ใครใส่ + สีจาก `shirts.json` (อัปเดต 2 ธ.ค.) |

---

## Asset ที่พร้อมใช้แล้ว (อยู่ใน `../assets/`)

| ประเภท | Path | สถานะ |
|---|---|---|
| **เสื้อมหาลัยมาตรฐาน 4 มุม** | `../assets/uni-shirts/sheets/01..07/turnaround.png` + `spec.md` + `shirts.json` (รูปเดิมใน `ref-raw/`) | ✅ พร้อมใช้ครบ 7 ชุด |
| **โลโก้มหาลัยคมชัด (PNG โปร่งใส)** | `../assets/universities/*.png` (200×200 px / BU 400×400 px จาก MyTCAS) | ✅ พร้อมใช้ครบ 7 แห่ง |
| **หัวสมาชิก** | `../assets/members/<คน>/head_cutout.png` (= `head_sticker.png`) ครอปหัว 520×520 px พื้นขาว จาก `portrait_full.png` (กรอบเดียวกันทั้ง 8 คน ขนาดหัวเทียบกันได้) · รูปต้นฉบับ `photo_from_resumo.png` | ✅ พร้อมใช้ครบ 8 คน (ชุดเดิมที่ตัดจาก ResuMo ดูได้ใน git history และ `local/02-assets/members/`) |
| **โลโก้บ้าน & ชิ้นส่วนแยก** | `../assets/logo/house-logo.png`, `house-logo_1024.png`, `elements/*.png` | ✅ พร้อมใช้ |
| **ภาพฉากฟินิเชียน** | `../assets/phoenician-scenes/` (`alphabet.png`, `harbor.png`, `sphinx.png`, `tyre.png`) | ✅ พร้อมใช้ |
| **ภาพสมาชิกเต็มตัวมาตรฐาน** | `../assets/members/<คน>/portrait_full.png` (1792×2400 px พื้นขาว ครบทั้ง 8 คน — ดูสเปคใน `../assets/members/INSTRUCTIONS.md`) | ✅ พร้อมใช้ครบ 8 คน |

---

## สถานะการผลิต

- [x] อัปเกรดโลโก้มหาลัยเป็น PNG คมชัด (200–400 px) ครบ 7 แห่ง
- [x] จัดทำแผ่นมาตรฐานเสื้อ 4 มุม (`turnaround.png`) + `shirts.json` ครบ 7 ชุด
- [x] จัดเตรียมสเปคและ Workflow สร้างภาพเต็มตัวมาตรฐาน (`portrait_full.png`)
- [x] สร้างและบันทึก `portrait_full.png` ครบทั้ง 8 คน (`1792×2400 px` พื้นขาว)
- [x] เปลี่ยนหัวสมาชิกและ contact sheets เป็นชุด clean (ครอปจาก `portrait_full.png` / `turnaround.png`)
- [x] ตั้งค่า `production/` สำหรับปลั๊กอิน animate (แพตช์ไทยจาก NP AI Video, ฟอนต์ Mali/Itim, บทพากย์ 22 บรรทัด, sync asset) แล้วทดสอบ build + render ภาพนิ่งผ่าน
- [ ] ⚠️ ตัดสินเรื่องความยาว: บทปัจจุบันพากย์จริงน่าจะยาว ~1:30–1:45 ไม่ใช่ 70 วิ (ดู `intro-video-plan.md` ข้อ 10 #12)
- [x] สร้างเสียงพากย์ (ElevenLabs · Zie) 22 บรรทัด → ความยาวจริง 1:59
- [x] Render คลิป 16:9 → `local/03-intro-video/PHO_intro_YWC21.mp4` (+ ซับ `.srt`)
- [ ] (ถ้าต้องการ) เวอร์ชัน 9:16 สำหรับ Reels/TikTok
- [ ] ส่งให้สมาชิกทั้ง 8 คนดูก่อนปล่อย
