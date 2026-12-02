# 👕 เสื้อมหาวิทยาลัยมาตรฐาน (Uniform Reference Sheets)

โฟลเดอร์นี้รวมแบบเสื้อประจำมหาวิทยาลัยของสมาชิกบ้าน **Phoenician (PHO)** ในรูปแบบมาตรฐานเดียวกัน (`FRONT | BACK | LEFT | RIGHT`) พร้อมสเปคสีและตำแหน่งตรา เพื่อให้ทีม, AI Gen, และระบบในอนาคตนำไปใช้ต่อได้ทันที

---

## โครงสร้าง

```text
assets/uni-shirts/
├── README.md                    ← หน้านี้ (ตาราง Mapping + มาตรฐาน)
├── shirts.json                  ← ข้อมูลโครงสร้าง JSON สำหรับ code / script
├── ref-raw/                     ← รูปอ้างอิงต้นทาง 10 ไฟล์ (เก็บเป็นหลักฐานเดิม)
└── sheets/                      ← แผ่นมาตรฐาน 4 มุม + spec รายตัว
    ├── 01-ku-jersey-84/         (turnaround.png + spec.md)
    ├── 02-kmitl-football/       (turnaround.png + spec.md)
    ├── 03-tu-jersey/            (turnaround.png + spec.md)
    ├── 04-kku-polo/             (turnaround.png + spec.md)
    ├── 05-bu-polo/              (turnaround.png + spec.md)
    ├── 06-kmutt-shop-navy/      (turnaround.png + spec.md)
    └── 07-utcc-polo/            (turnaround.png + spec.md)
```

---

## ตาราง Mapping: ใครใส่เสื้อตัวไหน (เรียงตามที่นั่งเรือ 01–08)

| ที่นั่ง | ชื่อเล่น | รหัส | มหาลัย | ชุดที่ใช้ในคลิป / สื่อ AI | ชุดในโลโก้บ้าน (ถ้าต่าง) | โฟลเดอร์มาตรฐาน |
|:-:|:--|:-:|:-:|---|---|---|
| 01 | อธิ (Athi) | DS31 | KU | เสื้อกีฬา KU 84 ขาว-เขียว | เหมือนกัน | [`sheets/01-ku-jersey-84/`](sheets/01-ku-jersey-84/) |
| 02 | เจส (Jess) | DS22 | KMITL | เสื้อฟุตบอล KMITL ขาว-แดง | เหมือนกัน | [`sheets/02-kmitl-football/`](sheets/02-kmitl-football/) |
| 03 | เฟ้นเฟ้น (Fenfen) | CT30 | TU | เสื้อกีฬา TU แดง-ส้ม | เหมือนกัน | [`sheets/03-tu-jersey/`](sheets/03-tu-jersey/) |
| 04 | ฟ้า (Fah) | MK08 | KKU | โปโลแดงเลือดหมู ปกดำ-ขาว | เหมือนกัน | [`sheets/04-kku-polo/`](sheets/04-kku-polo/) |
| 05 | หนุ่ม (Noom) | PG19 | TU | เสื้อกีฬา TU แดง-ส้ม | เหมือนกัน | [`sheets/03-tu-jersey/`](sheets/03-tu-jersey/) |
| 06 | จ๋าย (Jai) | CT38 | BU | โปโลขาว ปก-แขนขลิบดำคู่ | เหมือนกัน | [`sheets/05-bu-polo/`](sheets/05-bu-polo/) |
| 07 | ข้าวฟ่าง (Khaofang) | MK16 | KMUTT | เสื้อช็อปกรมท่า (ตรา KMUTT) | โปโลดำโลโก้ทอง | [`sheets/06-kmutt-shop-navy/`](sheets/06-kmutt-shop-navy/) |
| 08 | เติร์ก (Turk) | PG73 | UTCC | โปโลดำ ตราใบเรือเงิน | เหมือนกัน | [`sheets/07-utcc-polo/`](sheets/07-utcc-polo/) |

---

## มาตรฐานของแผ่น `turnaround.png`

1. **4 มุมเท่ากัน:** เรียงซ้ายไปขวา `FRONT` · `BACK` · `LEFT` · `RIGHT` บนพื้นหลังสีเทาอ่อน/ขาวเรียบ แสง Flat
2. **Clean Reference:** ไม่มีคนใส่ ไม่มีไม้แขวน ไม่มีข้อความโฆษณาหรือวงกลมซูมบัง
3. **ยึดสีและทรงเป็นหลัก:** มุมที่รูป `ref-raw/` เดิมไม่ได้ถ่ายไว้ (เช่น ด้านหลังของ `TU`, `BU`, `KMITL`, `Shop Navy`) ออกแบบต่อให้กลมกลืนกับด้านหน้าและระบุสมมติฐานไว้ใน `spec.md` ของแต่ละตัวชัดเจน
4. **การแปะตรา:** หากนำไป Gen AI แล้วตัวหนังสือบนเสื้อเพี้ยน ให้สั่ง Gen เป็นเสื้อเปล่าตามสี/ทรง แล้วซ้อนไฟล์โลโก้จาก `assets/universities/` ทับทีหลัง
