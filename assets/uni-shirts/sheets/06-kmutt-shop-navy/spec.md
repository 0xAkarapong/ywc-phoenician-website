# 06 — เสื้อช็อปกรมท่า KMUTT (อ้างอิงทรงกลาง)

- **มหาวิทยาลัย:** มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (`KMUTT`)
- **ผู้ใส่:** ข้าวฟ่าง (`khaofang` · `MK16` · ที่นั่ง `07` — ใช้ในคลิป; ในโลโก้บ้านเป็นโปโลดำโลโก้ทอง)
- **ทรง & ผ้า:** เสื้อช็อปช่างแขนสั้น คอปกเชิ้ตเปิด (Camp/Open collar) กระดุมหน้า 4 เม็ด ผ้าโทเร/คอมทวิวหนา
- **ไฟล์แผ่นมาตรฐาน:** [`turnaround.png`](turnaround.png)
- **ไฟล์อ้างอิงเดิม:** [`ref-raw/shop-shirt-navy-shared.png`](../../ref-raw/shop-shirt-navy-shared.png)

## Color Palette
| ส่วน | สี | Hex |
|---|---|---|
| ตัวเสื้อหลัก & ปกคอ | กรมท่าเข้ม | `#172235` |
| กระดุม & ตะเข็บ | กรมท่ามืด / ดำ | `#101826` |
| ตรามหาลัย (KMUTT) | ส้มอิฐ / ทอง | `#EA580C` |

## รายละเอียด 4 ด้าน (4-View Breakdown)
- **FRONT:** คอปกเปิดสไตล์เสื้อช็อป กระดุมสีเข้ม 4 เม็ด มีกระเป๋าอกซ้าย 1 ใบ และกระเป๋าแปะชายเสื้อล่าง 2 ใบ (ซ้าย-ขวา) **จุดสำคัญ:** ลบงานปักสีแดงของ KMITL ในรูป `ref-raw` ออก แล้วใช้ตรา KMUTT สีส้มทองขนาดเล็กที่อกขวา (หรือวางทับด้วย [`assets/universities/kmutt.png`](../../../universities/kmutt.png))
- **BACK:** *(สันนิษฐานจากทรงเสื้อช็อปมาตรฐาน)* พื้นกรมท่าเรียบ มีรอยตัดต่อบ่าหลังแนวนอน (shoulder yoke)
- **LEFT SLEEVE:** แขนสั้นกรมท่า มีกระเป๋าช่องเสียบปากกาที่ต้นแขนซ้าย
- **RIGHT SLEEVE:** แขนสั้นกรมท่าเรียบ

## AI Prompt Snippet
`deep navy-blue short-sleeve Thai engineering workshop shirt with open notched collar, 4 dark buttons, left chest pocket, two lower patch pockets, pen-slot pocket on left sleeve, small orange-gold circular emblem on right chest, no unreadable text`

## Implementation Notes
- รูป `ref-raw` เดิมถ่ายหุ่นลองเสื้อที่มีตรา KMITL ติดอยู่ แผ่นมาตรฐานนี้แก้เป็นตรา KMUTT เรียบร้อยแล้ว และสามารถใช้ `assets/universities/kmutt.png` แปะซ้ำได้หากต้องการความคมชัดระดับตัวอักษร
