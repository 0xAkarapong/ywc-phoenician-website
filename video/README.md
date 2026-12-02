# 🎬 Video — คลิปแนะนำบ้าน Phoenician (YWC21)

โฟลเดอร์สำหรับวางแผนและผลิตคลิปแนะนำบ้าน **Phoenician (PHO)**

---

## ไฟล์ในโฟลเดอร์นี้

| ไฟล์ / โฟลเดอร์ | รายละเอียด |
|---|---|
| [`intro-video-plan.md`](intro-video-plan.md) | แผนกำกับฉบับเต็ม: โครงเรื่อง 3 องก์, บทพากย์ (VO), Shot List 15 ช็อต, AI Prompt และเช็กลิสต์ผลิต |
| [`contact-sheets/heads.jpg`](contact-sheets/heads.jpg) | แผ่นรวมภาพหัวตัดสมาชิกทั้ง 8 คนไว้เทียบสัดส่วนและแสงสี |
| [`contact-sheets/shirts.jpg`](contact-sheets/shirts.jpg) | แผ่นรวมภาพเสื้อมหาลัยอ้างอิงเดิมทั้ง 7 แบบ |

---

## Asset ที่พร้อมใช้แล้ว (อยู่ใน `../assets/`)

| ประเภท | Path | สถานะ |
|---|---|---|
| **เสื้อมหาลัยมาตรฐาน 4 มุม** | `../assets/uni-shirts/sheets/01..07/turnaround.png` + `spec.md` + `shirts.json` (รูปเดิมใน `ref-raw/`) | ✅ พร้อมใช้ครบ 7 ชุด |
| **โลโก้มหาลัยคมชัด (PNG โปร่งใส)** | `../assets/universities/*.png` (200×200 px / BU 400×400 px จาก MyTCAS) | ✅ พร้อมใช้ครบ 7 แห่ง |
| **หัวสมาชิก & รูปต้นฉบับ** | `../assets/members/<คน>/head_sticker.png`, `head_cutout.png`, `photo_from_resumo.png` | ✅ พร้อมใช้ครบ 8 คน |
| **โลโก้บ้าน & ชิ้นส่วนแยก** | `../assets/logo/house-logo.png`, `house-logo_1024.png`, `elements/*.png` | ✅ พร้อมใช้ |
| **ภาพฉากฟินิเชียน** | `../assets/phoenician-scenes/` (`alphabet.png`, `harbor.png`, `sphinx.png`, `tyre.png`) | ✅ พร้อมใช้ |
| **ภาพสมาชิกเต็มตัวมาตรฐาน** | `../assets/members/<คน>/portrait_full.png` (ดูสเปคใน `../assets/members/INSTRUCTIONS.md`, วิธีทำผ่าน ElevenLabs ใน `../docs/elevenlabs-portraits.md` และสคริปต์ `../scripts/compose_portrait.py`) | ⏳ รอเจน/บันทึกให้ครบ 8 คน |

---

## สถานะการผลิต

- [x] อัปเกรดโลโก้มหาลัยเป็น PNG คมชัด (200–400 px) ครบ 7 แห่ง
- [x] จัดทำแผ่นมาตรฐานเสื้อ 4 มุม (`turnaround.png`) + `shirts.json` ครบ 7 ชุด
- [x] จัดเตรียมสเปคและ Workflow สร้างภาพเต็มตัวมาตรฐาน (`portrait_full.png`)
- [ ] สร้างและบันทึก `portrait_full.png` ให้ครบทั้ง 8 คน (หากต้องการใช้คนจริงเต็มตัวหรือตัดหัวใหม่ให้แสงตรงกัน)
- [ ] สร้างเสียงพากย์ (TTS) จาก `intro-video-plan.md` หัวข้อ 3 และวัดเวลาจริง
- [ ] Gen ภาพฉากและตัวละครทั้ง 15 ช็อต → ตัดต่อ + ใส่ซับไทย → Export 16:9 / 9:16
