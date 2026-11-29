export type TrackId = "Content" | "Design" | "Marketing" | "Programming";
export type ElementId = "Fire" | "Water" | "Earth";

export interface PhoMember {
  id: string;
  code: string;
  nicknameTh: string;
  nicknameEn: string;
  track: TrackId;
  age: string;
  university: string;
  faculty?: string;
  universityLogo: string;
  resumo: string;
  element: ElementId;
  elementNote: string;
  expectation: string;
  houseVibe: string;
  beyondAi: string;
  likes: string;
  dislikes: string;
  brag: string;
  message: string;
  social?: string;
}

export interface PaletteColor {
  name: string;
  hex: string;
  role: string;
  inkHex: string;
}

export const PHOENICIAN_PALETTE: PaletteColor[] = [
  {
    name: "Indigo",
    hex: "#22405F",
    role: "Primary Ink & Design Track",
    inkHex: "#EFECE2",
  },
  {
    name: "Tyrian Purple",
    hex: "#6D1349",
    role: "Phoenician Accent & Content Track",
    inkHex: "#EFECE2",
  },
  {
    name: "Moss Green",
    hex: "#83905B",
    role: "Botanical Balance & Programming Track",
    inkHex: "#1A2414",
  },
  {
    name: "Burlywood",
    hex: "#E0BE77",
    role: "Warm Gold Highlight & Marketing Track",
    inkHex: "#22405F",
  },
];

export const PHO_MEMBERS: PhoMember[] = [
  {
    id: "ct30-fenfen",
    code: "CT30",
    nicknameTh: "เฟ้นเฟ้น",
    nicknameEn: "Fenfen",
    track: "Content",
    age: "20",
    university: "มหาวิทยาลัยธรรมศาสตร์ (TU)",
    faculty: "คณะศิลปศาสตร์",
    universityLogo: "/universities/tu.webp",
    resumo: "/resumo/fenfen-content.jpg",
    element: "Water",
    elementNote:
      "ธาตุน้ำ — ค่อนข้างใจเย็นและปรับตัวได้ดี อยากเป็นเหมือนน้ำเย็น ๆ ที่ไหลไปตามเส้นทางต่าง ๆ พร้อมเรียนรู้จากทุกสิ่งที่ได้พบเจอ",
    expectation:
      "ได้ลองทำอะไรใหม่ ๆ ที่ไม่เคยทำ เรียนรู้จากพี่ ๆ และเพื่อน ๆ ในค่าย รวมถึงได้รู้จักตัวเองมากขึ้น",
    houseVibe:
      "อยู่แล้วสบายใจ กล้าพูด กล้าคิด กล้าแสดงความคิดเห็น พร้อมรับฟังและเคารพความต่าง คอยซัพพอร์ตกัน",
    beyondAi:
      "AI อาจทำงานได้ 24 ชั่วโมง แต่เราทำได้ 8 ชั่วโมง ที่เหลือเป็นเวลานอน",
    likes: "เดินป่า, ค่ายอาสา, การนอน",
    dislikes: "กินผัก, กินเผ็ด",
    brag: "สามารถดูซีรีส์ 36 ตอนได้ภายในวันเดียว",
    message:
      "ค่อนข้างมือใหม่มาก ๆ ในสายนี้ ขอฝากตัวกับทุกคนด้วยนะคะ พร้อมรับฟังและลุยไปด้วยกัน อยากเจอทุกคนแล้วว",
  },
  {
    id: "ct38-jai",
    code: "CT38",
    nicknameTh: "จ๋าย",
    nicknameEn: "Jai",
    track: "Content",
    age: "22",
    university: "มหาวิทยาลัยกรุงเทพ (BU)",
    universityLogo: "/universities/bu.webp",
    resumo: "/resumo/jai-content.jpg",
    element: "Fire",
    elementNote:
      "ธาตุไฟ — เป็นได้ทั้งไฟร้อนและไฟเย็น รู้จักพักรู้จักสงบ รู้จักร้อนตอนจำเป็น แรงมาก็แรงกลับ",
    expectation:
      "ได้ทั้งความรู้และประสบการณ์ในหลากหลายรูปแบบเท่าที่จะเป็นไปได้",
    houseVibe:
      "พูดคุยเป็นกันเองไม่ต้องเกร็งหรือเกรงใจกัน งานก็คืองาน ส่วนตัวคือส่วนตัว ยิ้มและสนุกเหมือนดีดม้า",
    beyondAi:
      "มนุษย์เรานี่แหละครับ เพราะตัวเรามีหนึ่งเดียวไม่เหมือนใคร เป็นต้นกำเนิดตัวตนและบุคลิก ในขณะที่ AI คัดลอกแต่สิ่งที่ให้มา",
    likes: "ธรรมชาติ นั่งชิวกลางป่ากับริมทะเล",
    dislikes: "คนที่ชอบกดคนอื่นหรือพูดดูถูก",
    brag: "นอนครบ 8 ชม. ครับ",
    message: "เจอกันครับที่ค่าย",
  },
  {
    id: "ds22-jess",
    code: "DS22",
    nicknameTh: "เจส",
    nicknameEn: "Jess",
    track: "Design",
    age: "18",
    university: "สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง (KMITL)",
    faculty: "คณะเทคโนโลยีสารสนเทศ",
    universityLogo: "/universities/kmitl.webp",
    resumo: "/resumo/jess-design.jpg",
    social: "@Chatann_",
    element: "Fire",
    elementNote:
      "ธาตุไฟ — เปลี่ยนไอเดียให้เป็นการลงมือทำ ถ้าอินกับอะไรจะทุ่มเทพลังงานเต็มที่เหมือนไฟที่ลุกโชนอยู่ตลอดเวลา",
    expectation: "สังคมที่กว้างขึ้นและมุมมองใหม่ ๆ จากคนใหม่ ๆ",
    houseVibe: "พื้นที่ที่สามารถแสดงความเห็นโดยไม่ต้องกลัวการโดน Judge",
    beyondAi: "รสนิยมการออกแบบที่มีเสน่ห์ (เหมือนคนออกแบบ)",
    likes: "คนที่กล้าคิด และกล้าทำในสิ่งที่คิดจริง ๆ",
    dislikes: "การปิดกั้น และยึดติดกับอะไรเดิม ๆ จนเกินไป",
    brag: "ไม่เคยเรียน Calculus มาทั้งชีวิต แล้วมาอ่านทั้งหมดจาก 0 ในคืนเดียวแล้วสอบไฟนอลผ่าน",
    message: "เจอกันในค่ายคั้บ (ชวนเที่ยวหน่อย ปิดเทอมเหงา)",
  },
  {
    id: "ds31-athi",
    code: "DS31",
    nicknameTh: "อธิ",
    nicknameEn: "Athi",
    track: "Design",
    age: "20",
    university: "มหาวิทยาลัยเกษตรศาสตร์ (KU)",
    universityLogo: "/universities/ku.webp",
    resumo: "/resumo/athi-design.jpg",
    element: "Fire",
    elementNote:
      "ธาตุไฟ — เจออะไรที่สนใจจะติดไฟง่ายมาก ยิ่งมีคนเติมไอเดียยิ่งลุกโชน แต่บางทีก็เผาเวลานอนตัวเองไปด้วย",
    expectation:
      "อยากเจอคนเก่ง ๆ ที่มี Passion แลกเปลี่ยนมุมมองใหม่ ๆ และรวมคนเก่งคนละด้านมาสร้างอะไรเจ๋ง ๆ",
    houseVibe:
      "คุยกันได้ทุกเรื่อง กล้าเสนอไอเดียแปลก ๆ กล้าแซวกัน จริงจังตอนทำงาน ไร้สาระเต็มที่ตอนพัก",
    beyondAi:
      "เปลี่ยน Task ที่ใช้เวลา 30 นาที ให้กลายเป็น Project ระยะยาว ด้วยประโยคที่ว่า “ไหน ๆ ก็ทำแล้ว เพิ่มอีกนิดนึงละกัน”",
    likes:
      "Technology, Design, การสร้างอะไรใหม่ ๆ และความรู้สึกตอนสิ่งที่คิดกลายเป็นของที่ใช้ได้จริง",
    dislikes:
      "ความไม่สมเหตุสมผล, UI ที่ไม่ Consistent และ AI ที่ติด Limit ตอนกำลังทำงานสนุก ๆ",
    brag: "ผมรวย (ความรู้)",
    message: "ผมนอนไม่พอ",
  },
  {
    id: "mk16-khaofang",
    code: "MK16",
    nicknameTh: "ข้าวฟ่าง",
    nicknameEn: "Khaofang",
    track: "Marketing",
    age: "18",
    university: "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (KMUTT)",
    faculty: "คณะเทคโนโลยีสารสนเทศ (SIT)",
    universityLogo: "/universities/kmutt.webp",
    resumo: "/resumo/khaofang-marketing.jpg",
    element: "Earth",
    elementNote:
      "ธาตุดิน — นิ่ง ๆ แข็ง ๆ โดนน้ำก็อ่อนนุ่ม โดนไฟก็แห้งแข็ง โดนลมก็แตกร่วน",
    expectation:
      "ได้สนุกกับเพื่อน รู้จักคนใหม่ ๆ และเปิดประสบการณ์ความคิดที่ยังไม่เคยเจอ",
    houseVibe: "เป็นกันเอง เข้าถึงกันได้จริง ๆ ไม่ติดแอคหรืออคติใส่กัน",
    beyondAi: "การเล่นมุก เพราะ AI เล่นมุกได้ไม่เชื่อมโยงเหมือนเราที่เชื่อมใจ",
    likes: "ของอร่อย เงิน เพื่อนใจดี ทุกอย่างที่น่ารัก",
    dislikes: "คนที่ปิดกั้นหรือไม่ฟังใคร",
    brag: "สามารถเล่นมุกอย่างไม่หยุดหย่อนได้ ผลิตมุกทุกลมหายใจ",
    message:
      "อยากให้ทุกคนมีความสุขกับค่ายในปีนี้นะคะ มีอะไรบอกหรือเตือนกันได้ ฝากเอ็นดูกันมาก ๆ ค้าบ",
  },
  {
    id: "mk-fah",
    code: "MK",
    nicknameTh: "ฟ้า",
    nicknameEn: "Fah",
    track: "Marketing",
    age: "21",
    university: "มหาวิทยาลัยขอนแก่น (KKU)",
    universityLogo: "/universities/kku.webp",
    resumo: "/resumo/fah-marketing.jpg",
    element: "Fire",
    elementNote: "ธาตุไฟ — ชอบทำงานไวถึงแม้ตัวเองจะงง",
    expectation:
      "ได้มุมมองใหม่ ๆ จากการทำงานร่วมกับเพื่อนต่างสาขา ความรู้ที่เอาไปใช้ทำงานจริง และ Connection",
    houseVibe:
      "รับฟังและไม่ตัดสินกัน เอาความรู้มาแชร์มาคุยกันแบบกันเอง สนุกฟิว ๆ",
    beyondAi: "ไปเรื่อย ฟังไปเรื่อย พูดไปเรื่อย",
    likes: "มัชฉะคือชีวิต, โกเดนนนนนน",
    dislikes: "—",
    brag: "เป็นคนดูดวงแม่น เพราะใช้ ChatGPT PRO",
    message: "เจอกันจ้า",
  },
  {
    id: "pg19-noom",
    code: "PG19",
    nicknameTh: "หนุ่ม",
    nicknameEn: "Noom",
    track: "Programming",
    age: "22",
    university: "มหาวิทยาลัยธรรมศาสตร์ (TU)",
    universityLogo: "/universities/tu.webp",
    resumo: "/resumo/noom-programming.jpg",
    element: "Water",
    elementNote: "ธาตุน้ำ — อยากรู้ว่าใต้มหาสมุทรมีอะไรที่น่าสนใจบ้าง",
    expectation: "อยากได้เพื่อนที่มี Passion เดียวกัน และแลกเปลี่ยนความรู้ไปด้วยกัน",
    houseVibe: "เป็นกันเอง คุยกันได้ทุกเรื่อง ไม่ต้องเกร็ง พร้อมซัพพอร์ตกัน",
    beyondAi:
      "AI อาจจะเขียนโค้ดได้เร็วกว่าเรา แต่ยังไม่มี AI ตัวไหนเล่น GTA VI แทนเราได้ตอนเกมออก",
    likes: "แมว Scottish Fold สี Blue",
    dislikes: "Claude ติด Limit",
    brag: "อยากเล่น GTA VI",
    message:
      "อยากรู้ว่าเพื่อนในค่ายเป็นคนแบบไหน หวังว่าจะได้สนิทกันนะครับ ♥",
  },
  {
    id: "pg73-turk",
    code: "PG73",
    nicknameTh: "เติร์ก",
    nicknameEn: "Turk",
    track: "Programming",
    age: "21",
    university: "มหาวิทยาลัยหอการค้าไทย (UTCC)",
    universityLogo: "/universities/utcc.webp",
    resumo: "/resumo/turk-programming.jpg",
    element: "Water",
    elementNote:
      "ธาตุน้ำ — ไหลจากแม่น้ำเล็กลงสู่มหาสมุทรที่เป็นโลกกว้างแห่งความรู้ (ผมแค่ไหลไปเรื่อย)",
    expectation: "สังคมใหม่ ๆ ที่จะขับเคลื่อนชีวิตเราในระยะยาว",
    houseVibe: "พื้นที่ที่เรารู้สึก Comfort ในการถกประเด็นต่าง ๆ",
    beyondAi: "ความกระหายในข้อมูลในรูปแบบ Physical",
    likes: "เครื่องใช้ไฟฟ้า",
    dislikes: "ฝนตก",
    brag: "ชอบดูหนังมากแล้วอินเป็นพิเศษแบบสุด ๆ",
    message: "ถ้าเกิดเราทำตัวไม่ดีอยากให้บอกกันตรง ๆ เลยครับ",
  },
];
