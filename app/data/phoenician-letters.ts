/** The 22 Phoenician letters, in order (U+10900 … U+10915). */
export interface PhoenicianLetter {
  name: string;
  thai: string;
  sound: string;
  meaning: string;
  glyph: string;
}

export const PHOENICIAN_LETTERS: PhoenicianLetter[] = [
  {
    name: "Aleph",
    thai: "อาเลฟ",
    sound: "/ʔ/ · เสียงกักที่เส้นเสียง",
    meaning: "ชื่อเชื่อมโยงกับ “วัว” อักษรตัวแรกที่ส่งต่อชื่อและรูปแบบไปสู่อัลฟาของกรีก และ A ในอักษรละติน",
    glyph: String.fromCodePoint(0x10900),
  },
  {
    name: "Beth",
    thai: "เบต",
    sound: "/b/ · เสียง บ",
    meaning: "ชื่อเชื่อมโยงกับ “บ้าน” เป็นที่มาของชื่อบีตาในอักษรกรีก และส่งต่อรูปแบบไปสู่อักษร B",
    glyph: String.fromCodePoint(0x10901),
  },
  {
    name: "Gimel",
    thai: "กิเมล",
    sound: "/g/ · เสียง ก แบบก้อง",
    meaning: "ชื่อมักเชื่อมโยงกับ “อูฐ” แต่ที่มาของรูปและชื่อยังมีข้อถกเถียง เป็นบรรพบุรุษของแกมมาในกรีก",
    glyph: String.fromCodePoint(0x10902),
  },
  {
    name: "Daleth",
    thai: "ดาเลต",
    sound: "/d/ · เสียง ด",
    meaning: "ชื่อเชื่อมโยงกับ “ประตู” ส่งต่อไปสู่เดลตาในกรีก และ D ในละติน",
    glyph: String.fromCodePoint(0x10903),
  },
  {
    name: "He",
    thai: "เฮ",
    sound: "/h/ · เสียง ฮ",
    meaning: "เป็นพยัญชนะในฟินิเชียน ชาวกรีกนำมาใช้เป็นเสียงสระเอปไซลอน ต่อมาส่งต่อไปสู่อักษร E",
    glyph: String.fromCodePoint(0x10904),
  },
  {
    name: "Waw",
    thai: "วาว",
    sound: "/w/ · เสียง ว",
    meaning: "ชื่อมักเชื่อมโยงกับ “ตะขอ” ประวัติการดัดแปลงตัวนี้เชื่อมโยงกับอักษรหลายตัวในระบบกรีกและละติน",
    glyph: String.fromCodePoint(0x10905),
  },
  {
    name: "Zayin",
    thai: "ซายิน",
    sound: "/z/ · เสียง ซ แบบก้อง",
    meaning: "ชื่อมักเชื่อมโยงกับ “อาวุธ” เป็นที่มาของซีตาในอักษรกรีก",
    glyph: String.fromCodePoint(0x10906),
  },
  {
    name: "Heth",
    thai: "เฮต",
    sound: "/ħ/ · เสียงเสียดแทรกบริเวณคอ",
    meaning: "มักอธิบายชื่อว่า “รั้ว” เสียงนี้ไม่มีคู่เทียบตรงในภาษาไทย ต่อมาชาวกรีกดัดแปลงไปเป็นอีตา",
    glyph: String.fromCodePoint(0x10907),
  },
  {
    name: "Teth",
    thai: "เทต",
    sound: "/tˤ/ · เสียง ต แบบเน้น",
    meaning: "ที่มาของชื่อไม่แน่ชัด รูปอักษรส่งต่อไปสู่ธีตาในภาษากรีก",
    glyph: String.fromCodePoint(0x10908),
  },
  {
    name: "Yodh",
    thai: "โยด",
    sound: "/j/ · เสียง ย",
    meaning: "ชื่อเชื่อมโยงกับ “มือ” ชาวกรีกนำมาใช้แทนเสียงสระไอโอตา ซึ่งเชื่อมโยงกับ I ในละติน",
    glyph: String.fromCodePoint(0x10909),
  },
  {
    name: "Kaph",
    thai: "คาฟ",
    sound: "/k/ · เสียง ก",
    meaning: "ชื่อเชื่อมโยงกับ “ฝ่ามือ” เป็นบรรพบุรุษของแคปปาในกรีก และ K ในละติน",
    glyph: String.fromCodePoint(0x1090a),
  },
  {
    name: "Lamedh",
    thai: "ลาเมด",
    sound: "/l/ · เสียง ล",
    meaning: "ชื่อมักเชื่อมโยงกับ “ไม้ต้อนวัว” ส่งต่อไปสู่แลมบ์ดาในกรีก และ L ในละติน",
    glyph: String.fromCodePoint(0x1090b),
  },
  {
    name: "Mem",
    thai: "เมม",
    sound: "/m/ · เสียง ม",
    meaning: "ชื่อเชื่อมโยงกับ “น้ำ” เส้นหักของรูปอักษรชวนให้นึกถึงคลื่น และส่งต่อไปสู่อักษร M",
    glyph: String.fromCodePoint(0x1090c),
  },
  {
    name: "Nun",
    thai: "นูน",
    sound: "/n/ · เสียง น",
    meaning: "ชื่อมักเชื่อมโยงกับ “ปลา” เป็นบรรพบุรุษของนิวในกรีก และ N ในละติน",
    glyph: String.fromCodePoint(0x1090d),
  },
  {
    name: "Samekh",
    thai: "ซาเมก",
    sound: "/s/ · เสียง ซ",
    meaning: "ชื่อมักอธิบายว่า “สิ่งค้ำจุน” เป็นพยัญชนะเสียงเสียดแทรกอีกตัวในระบบฟินิเชียน",
    glyph: String.fromCodePoint(0x1090e),
  },
  {
    name: "Ayin",
    thai: "อายิน",
    sound: "/ʕ/ · เสียงก้องบริเวณคอ",
    meaning: "ชื่อเชื่อมโยงกับ “ดวงตา” ชาวกรีกปรับไปใช้เป็นเสียงสระโอมิครอน ซึ่งส่งต่อไปสู่ O",
    glyph: String.fromCodePoint(0x1090f),
  },
  {
    name: "Pe",
    thai: "เพ",
    sound: "/p/ · เสียง ป",
    meaning: "ชื่อเชื่อมโยงกับ “ปาก” เป็นที่มาของพายในกรีก และ P ในละติน",
    glyph: String.fromCodePoint(0x10910),
  },
  {
    name: "Tsade",
    thai: "ซาเด",
    sound: "/sˤ/ · เสียง ซ แบบเน้น",
    meaning: "ที่มาของชื่อยังไม่แน่ชัด บางคำอธิบายเชื่อมโยงกับตะขอ แต่ไม่ควรถือเป็นข้อสรุปตายตัว",
    glyph: String.fromCodePoint(0x10911),
  },
  {
    name: "Qoph",
    thai: "โคฟ",
    sound: "/q/ · เสียงกักบริเวณลิ้นไก่",
    meaning: "ที่มาของชื่อยังมีข้อถกเถียง เสียงออกลึกกว่า /k/ และไม่มีเสียงตรงกันในภาษาไทย เป็นบรรพบุรุษของ Q",
    glyph: String.fromCodePoint(0x10912),
  },
  {
    name: "Resh",
    thai: "เรช",
    sound: "/r/ · เสียง ร",
    meaning: "ชื่อเชื่อมโยงกับ “ศีรษะ” ส่งต่อไปสู่โรในกรีก และ R ในละติน",
    glyph: String.fromCodePoint(0x10913),
  },
  {
    name: "Shin",
    thai: "ชิน",
    sound: "/ʃ/ · เสียงคล้าย ช ในภาษาอังกฤษ",
    meaning: "ชื่อเชื่อมโยงกับ “ฟัน” เสียงเป็นเสียงเสียดแทรก ไม่ตรงกับเสียง ช ในภาษาไทยทั้งหมด",
    glyph: String.fromCodePoint(0x10914),
  },
  {
    name: "Taw",
    thai: "ทาว",
    sound: "/t/ · เสียง ต",
    meaning: "ชื่อเชื่อมโยงกับ “เครื่องหมาย” เป็นตัวสุดท้ายในลำดับอักษรฟินิเชียน และส่งต่อไปสู่อักษร T",
    glyph: String.fromCodePoint(0x10915),
  },
];
