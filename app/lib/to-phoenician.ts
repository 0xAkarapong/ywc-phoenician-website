// Latin name -> Phoenician letters (approximate, for fun). Ported from branch noom (app/data.ts).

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

