export type Letter = {
  char: string;
  name: string;
  sound: string;
  meaning: string;
  latin: string;
};

export const letters: Letter[] = [
  { char: "𐤀", name: "Aleph", sound: "ʾ", meaning: "วัว (Ox)", latin: "A" },
  { char: "𐤁", name: "Beth", sound: "b", meaning: "บ้าน (House)", latin: "B" },
  { char: "𐤂", name: "Gimel", sound: "g", meaning: "อูฐ (Camel)", latin: "C / G" },
  { char: "𐤃", name: "Daleth", sound: "d", meaning: "ประตู (Door)", latin: "D" },
  { char: "𐤄", name: "He", sound: "h", meaning: "หน้าต่าง (Window)", latin: "E" },
  { char: "𐤅", name: "Waw", sound: "w", meaning: "ตะขอ (Hook)", latin: "F / U / V / W / Y" },
  { char: "𐤆", name: "Zayin", sound: "z", meaning: "อาวุธ (Weapon)", latin: "Z" },
  { char: "𐤇", name: "Heth", sound: "ḥ", meaning: "รั้ว (Fence)", latin: "H" },
  { char: "𐤈", name: "Teth", sound: "ṭ", meaning: "วงล้อ / ไม่แน่ชัด", latin: "—" },
  { char: "𐤉", name: "Yodh", sound: "y", meaning: "มือ (Hand)", latin: "I / J" },
  { char: "𐤊", name: "Kaph", sound: "k", meaning: "ฝ่ามือ (Palm)", latin: "K" },
  { char: "𐤋", name: "Lamedh", sound: "l", meaning: "ประตักไล่วัว (Ox-goad)", latin: "L" },
  { char: "𐤌", name: "Mem", sound: "m", meaning: "น้ำ (Water)", latin: "M" },
  { char: "𐤍", name: "Nun", sound: "n", meaning: "ปลา / งู (Fish)", latin: "N" },
  { char: "𐤎", name: "Samekh", sound: "s", meaning: "เสาค้ำ (Support)", latin: "X" },
  { char: "𐤏", name: "Ayin", sound: "ʿ", meaning: "ตา (Eye)", latin: "O" },
  { char: "𐤐", name: "Pe", sound: "p", meaning: "ปาก (Mouth)", latin: "P" },
  { char: "𐤑", name: "Sadhe", sound: "ṣ", meaning: "เบ็ดตกปลา (Fishhook)", latin: "—" },
  { char: "𐤒", name: "Qoph", sound: "q", meaning: "ลิง / ไม่แน่ชัด", latin: "Q" },
  { char: "𐤓", name: "Resh", sound: "r", meaning: "ศีรษะ (Head)", latin: "R" },
  { char: "𐤔", name: "Shin", sound: "sh", meaning: "ฟัน (Tooth)", latin: "S" },
  { char: "𐤕", name: "Taw", sound: "t", meaning: "เครื่องหมาย (Mark)", latin: "T" },
];

/** ตัวแปลงชื่อ: เช็คแบบ 2 ตัวอักษรก่อน (sh, th, ch) */
export const nameMap: Record<string, string> = {
  a: "𐤀", b: "𐤁", c: "𐤊", d: "𐤃", e: "𐤄", f: "𐤐", g: "𐤂", h: "𐤇", i: "𐤉",
  j: "𐤉", k: "𐤊", l: "𐤋", m: "𐤌", n: "𐤍", o: "𐤏", p: "𐤐", q: "𐤒", r: "𐤓",
  s: "𐤎", t: "𐤕", u: "𐤅", v: "𐤅", w: "𐤅", x: "𐤊𐤎", y: "𐤉", z: "𐤆",
  sh: "𐤔", th: "𐤕", ch: "𐤊",
};

const VOWELS = new Set(["a", "e", "i", "o", "u"]);

/** แปลงข้อความละตินเป็นอักษรฟินิเชียน · noVowels = โหมดดั้งเดิม (abjad ไม่มีสระ) */
export function toPhoenician(input: string, noVowels: boolean): string {
  const s = input.toLowerCase();
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const two = s.slice(i, i + 2);
    if (two.length === 2 && nameMap[two]) {
      out += nameMap[two];
      i++;
      continue;
    }
    const ch = s[i];
    if (noVowels && VOWELS.has(ch)) continue;
    out += nameMap[ch] ?? input[i];
  }
  return out;
}

export const TEAM_NAME = "บ้าน Phoenician (PHO)";
