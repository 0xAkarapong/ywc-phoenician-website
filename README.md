# 🏛️ House of Phoenician — ข้อมูลบ้าน (YWC21)

> **ข้ามขอบฟ้าเพื่อการค้า ข้ามกาลเวลาได้ด้วยตัวอักษร**

<p align="center"><img src="assets/logo/house-logo_1024.png" width="360" alt="โลโก้บ้าน Phoenician"></p>

branch **`house-data`** เป็นที่เก็บข้อมูล, assets และแผนงานวิดีโอของบ้าน **Phoenician (PHO)** ค่าย **Young Webmaster Camp ครั้งที่ 21** เพียงที่เดียว (single source of truth)

- ใน branch นี้ **ไม่มีโค้ดเว็บ** โค้ดเว็บอยู่ที่ branch `main` / `ati`
- ถ้าเว็บ คลิป หรือโพสต์ใช้ข้อมูลไม่ตรงกับที่นี่ **ให้ถือว่าข้อมูลที่นี่ถูก** แล้วค่อยไปแก้ที่อื่นตาม

---

## ลูกเรือ 8 คน

เรียงตามที่นั่งในเรือบนโลโก้ จากซ้ายไปขวา

| # | ชื่อเล่น | รหัส | สาขา | อายุ | มหาวิทยาลัย | คณะ | ธาตุ |
|:-:|---|:-:|---|:-:|---|---|:-:|
| 1 | อธิ (Athi) | DS31 | Design | 20 | มหาวิทยาลัยเกษตรศาสตร์ (KU) | — | 🔥 |
| 2 | เจส (Jess) | DS22 | Design | 18 | สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง (KMITL) | เทคโนโลยีสารสนเทศ | 🔥 |
| 3 | เฟ้นเฟ้น (Fenfen) | CT30 | Content | 20 | มหาวิทยาลัยธรรมศาสตร์ (TU) | ศิลปศาสตร์ | 🌊 |
| 4 | ฟ้า (Fah) | MK08 | Marketing | 21 | มหาวิทยาลัยขอนแก่น (KKU) | — | 🔥 |
| 5 | หนุ่ม (Noom) | PG19 | Programming | 18+4 | มหาวิทยาลัยธรรมศาสตร์ (TU) | — | 🌊 |
| 6 | จ๋าย (Jai) | CT38 | Content | 22 | มหาวิทยาลัยกรุงเทพ (BU) | — | 🔥 |
| 7 | ข้าวฟ่าง (Khaofang) | MK16 | Marketing | 18 | มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (KMUTT) | เทคโนโลยีสารสนเทศ (SIT) | 🪨 |
| 8 | เติร์ก (Turk) | PG73 | Programming | 18+3 | มหาวิทยาลัยหอการค้าไทย (UTCC) | — | 🌊 |

**สรุป:** 8 คน · 7 มหาวิทยาลัย · 4 สาขา (สาขาละ 2 คน) · อายุ 18–22 ปี · ธาตุไฟ 4 / น้ำ 3 / ดิน 1

ข้อมูลเต็ม (คำตอบใน ResuMo ทั้ง 7 ข้อ, path รูป, หมายเหตุ) อยู่ใน [`data/members.json`](data/members.json)

---

## โครงสร้าง

```text
house-data/
├── README.md                              ← หน้านี้
├── data/                                  ← ข้อมูลหลัก (แก้ที่นี่)
│   ├── house.json                         ชื่อบ้าน, คำขวัญ, ค่าย, สีประจำบ้าน, ข้อมูลธีมฟินิเชียน, บ้านอื่น
│   ├── members.json                       สมาชิก 8 คน (ไฟล์หลัก)
│   ├── members.csv                        ⚙️ สร้างอัตโนมัติจาก members.json — ห้ามแก้เอง
│   ├── universities.json                  7 มหาลัย: ชื่อ TH/EN, ชื่อย่อ, โลโก้, เสื้ออ้างอิง, สมาชิก
│   ├── tracks.json                        4 สาขา: สีประจำสาขา, prefix รหัส, สมาชิก
│   └── logo.json                          องค์ประกอบโลโก้ 8 อย่าง + ความหมาย + ลำดับที่นั่ง
├── assets/
│   ├── logo/                              โลโก้บ้าน (2814px, 1024px), บอร์ดความหมาย (draft) และ elements/
│   ├── members/                           README.md + INSTRUCTIONS.md (คู่มือเจนภาพสมาชิก)
│   │   └── <ลำดับ>_<ชื่อ>_<รหัส>_<มหาลัย>/
│   │       ├── resumo.jpg                 การ์ด ResuMo
│   │       ├── head_cutout.png            ครอปหัว 520×520 px พื้นขาว จาก portrait_full.png (กรอบเดียวกันทั้ง 8 คน)
│   │       ├── head_sticker.png           ไฟล์เดียวกับ head_cutout.png (คงชื่อไว้ให้ path เดิมใช้ได้)
│   │       ├── photo_from_resumo.png      รูปครอปต้นฉบับจากการ์ด ResuMo
│   │       └── portrait_full.png          ภาพเต็มตัวมาตรฐาน 1792×2400 px พื้นขาว (ครบทั้ง 8 คน)
│   ├── universities/                      โลโก้มหาลัย 7 แห่ง (PNG 200–400px จาก MyTCAS)
│   ├── uni-shirts/                        เสื้อมหาลัยมาตรฐาน 7 ชุด (sheets/*/turnaround.png + spec.md + ref-raw/)
│   └── phoenician-scenes/                 ภาพฉากอ้างอิงจากเว็บ (alphabet, harbor, sphinx, tyre)
├── video/                                 ← แผนและไฟล์สำหรับทำคลิปแนะนำบ้าน
│   ├── README.md                          ภาพรวมไฟล์งานวิดีโอ + asset ที่ใช้
│   ├── intro-video-plan.md                แผนกำกับ: บทพากย์, shot list, prompt, สิ่งที่ต้องเช็ก
│   ├── contact-sheets/                    แผ่นรวมหัว + ภาพเต็มตัวสมาชิก (heads.jpg) และเสื้อ turnaround 7 ชุด (shirts.jpg)
│   └── production/                        piece ของปลั๊กอิน animate (ภาษาไทย, 15 ช็อต, บทพากย์) — ดู production/README.md
├── docs/
│   └── open-questions.md                  ข้อมูลที่ยังขาด / ต้องยืนยัน
└── scripts/
    └── build.py                           ตรวจข้อมูล + สร้าง members.csv ใหม่
```

---

## วิธีใช้

**ดึงข้อมูลไปใช้ในโค้ด (เช่น เว็บใน `main` / `ati`):** อ่าน JSON จาก raw URL
```text
https://raw.githubusercontent.com/Phoenician-YWC21/ywc-phoenician-website/house-data/data/members.json
```
หรือดึงไฟล์มาจาก branch นี้ด้วยคำสั่ง
```bash
git fetch origin house-data
git show origin/house-data:data/members.json > members.json
```

**เปิดดูแบบตาราง:** เปิด `data/members.csv` ด้วย Excel / Google Sheets / Numbers (ไฟล์เป็น UTF-8 ภาษาไทยไม่เพี้ยน)

---

## วิธีแก้ข้อมูล

1. แก้ไฟล์ JSON ใน `data/` (ถ้าแก้สมาชิก ให้แก้ `members.json`)
2. รัน `python3 scripts/build.py` เพื่อตรวจว่าข้อมูลครบและตรงกัน แล้วสร้าง `members.csv` ใหม่
3. commit แล้ว push เข้า `house-data` (ห้าม merge branch นี้เข้า `main`)

**กติกา**
- ใน `members.json` ให้เก็บคำตอบ ResuMo ตามที่เจ้าตัวเขียนจริง ไม่ต้องแก้คำ
- ถ้ายังไม่รู้ค่าไหน ให้ใส่ `null` แล้วจดไว้ใน `docs/open-questions.md`
- `id` ของสมาชิกคือชื่อเล่นภาษาอังกฤษตัวเล็ก (`athi`, `jess`, …) ทุกไฟล์อ้างถึงสมาชิกด้วย id นี้
- เปลี่ยนรูปหน้าได้เลยโดยใช้ชื่อไฟล์เดิม จะได้ไม่ต้องแก้ path

---

## ⚠️ ความเป็นส่วนตัว

repo นี้เป็น **public** ข้อมูลใน branch นี้เป็นข้อมูลและสื่อที่ใช้ทำเว็บและคลิปแนะนำบ้าน ห้ามเพิ่มข้อมูลส่วนตัวที่ยังไม่ได้รับอนุญาตจากเจ้าตัว เช่น เบอร์โทร ที่อยู่ ชื่อจริง-นามสกุล หรือแชต/บันทึกการโทรส่วนตัว (ไฟล์บันทึกประชุมเก็บไว้ใน `local/04-meetings/` บนเครื่องเท่านั้น)

---

## ที่มาของข้อมูล

- การ์ด ResuMo ของสมาชิกทั้ง 8 คน
- เว็บบ้าน (`ywc-phoenician-website`): `app/data/pho-members.ts`, `public/resumo/`, `public/universities/`
- โลโก้มหาลัยจาก MyTCAS (`assets.mytcas.com`)
- ข้อความโลโก้และความหมายจากทีม (2 ธ.ค. 2569)
- รายชื่อรหัสสาขาในห้อง Discord ของค่าย

## บันทึกการอัปเดต

| วันที่ | รายการ |
|---|---|
| 2026-12-02 | สร้าง branch `house-data`: ข้อมูลสมาชิก 8 คน, มหาลัย, สาขา, โลโก้ + ความหมาย, หัวสมาชิกตัดพื้นหลัง, แผนคลิปแนะนำบ้าน |
| 2026-12-02 | อัปเกรดโลโก้มหาลัยทั้ง 7 แห่งเป็น PNG คมชัด (200×200 px / BU 400×400 px) จาก MyTCAS ให้ตรงกันกับหน้าเว็บ |
| 2026-12-02 | เพิ่มโฟลเดอร์ `video/` รวมแผนคลิปและ contact sheets พร้อมรวม `assets/uni-shirts/`, `assets/phoenician-scenes/` และ `photo_from_resumo.png` เข้าใน `house-data` |
| 2026-12-02 | อัปเดตรหัสสาขาของฟ้าเป็น `MK08` และสร้างภาพเต็มตัวมาตรฐาน `portrait_full.png` (1792×2400 px) ครบทั้ง 8 คนผ่าน ElevenLabs (`Nano Banana Pro`) |
| 2026-12-02 | เปลี่ยน `head_cutout.png` / `head_sticker.png` เป็นภาพครอปหัว 520×520 จาก `portrait_full.png`, ทำ contact sheets ใหม่จาก asset ชุด clean และเพิ่ม `video/production/` (ปลั๊กอิน animate + แพตช์ภาษาไทย) |
