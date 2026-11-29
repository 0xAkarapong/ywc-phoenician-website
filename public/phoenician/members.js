'use strict';
// House Phoenician (PHO) members. Images live in /public/resumo and /public/universities.
const PHO_MEMBERS = [
  {
    "id": "ct30-fenfen",
    "code": "CT30",
    "nicknameTh": "เฟ้นเฟ้น",
    "nicknameEn": "Fenfen",
    "track": "Content",
    "age": "20",
    "university": "มหาวิทยาลัยธรรมศาสตร์ (TU)",
    "faculty": "คณะศิลปศาสตร์",
    "universityLogo": "../universities/tu.webp",
    "resumo": "../resumo/fenfen-content.jpg",
    "element": "Water",
    "elementNote": "ธาตุน้ำ — ค่อนข้างใจเย็นและปรับตัวได้ดี อยากเป็นเหมือนน้ำเย็น ๆ ที่ไหลไปตามเส้นทางต่าง ๆ พร้อมเรียนรู้จากทุกสิ่งที่ได้พบเจอ",
    "expectation": "ได้ลองทำอะไรใหม่ ๆ ที่ไม่เคยทำ เรียนรู้จากพี่ ๆ และเพื่อน ๆ ในค่าย รวมถึงได้รู้จักตัวเองมากขึ้น",
    "houseVibe": "อยู่แล้วสบายใจ กล้าพูด กล้าคิด กล้าแสดงความคิดเห็น พร้อมรับฟังและเคารพความต่าง คอยซัพพอร์ตกัน",
    "beyondAi": "AI อาจทำงานได้ 24 ชั่วโมง แต่เราทำได้ 8 ชั่วโมง ที่เหลือเป็นเวลานอน",
    "likes": "เดินป่า, ค่ายอาสา, การนอน",
    "dislikes": "กินผัก, กินเผ็ด",
    "brag": "สามารถดูซีรีส์ 36 ตอนได้ภายในวันเดียว",
    "message": "ค่อนข้างมือใหม่มาก ๆ ในสายนี้ ขอฝากตัวกับทุกคนด้วยนะคะ พร้อมรับฟังและลุยไปด้วยกัน อยากเจอทุกคนแล้วว"
  },
  {
    "id": "ct38-jai",
    "code": "CT38",
    "nicknameTh": "จ๋าย",
    "nicknameEn": "Jai",
    "track": "Content",
    "age": "22",
    "university": "มหาวิทยาลัยกรุงเทพ (BU)",
    "universityLogo": "../universities/bu.webp",
    "resumo": "../resumo/jai-content.jpg",
    "element": "Fire",
    "elementNote": "ธาตุไฟ — เป็นได้ทั้งไฟร้อนและไฟเย็น รู้จักพักรู้จักสงบ รู้จักร้อนตอนจำเป็น แรงมาก็แรงกลับ",
    "expectation": "ได้ทั้งความรู้และประสบการณ์ในหลากหลายรูปแบบเท่าที่จะเป็นไปได้",
    "houseVibe": "พูดคุยเป็นกันเองไม่ต้องเกร็งหรือเกรงใจกัน งานก็คืองาน ส่วนตัวคือส่วนตัว ยิ้มและสนุกเหมือนดีดม้า",
    "beyondAi": "มนุษย์เรานี่แหละครับ เพราะตัวเรามีหนึ่งเดียวไม่เหมือนใคร เป็นต้นกำเนิดตัวตนและบุคลิก ในขณะที่ AI คัดลอกแต่สิ่งที่ให้มา",
    "likes": "ธรรมชาติ นั่งชิวกลางป่ากับริมทะเล",
    "dislikes": "คนที่ชอบกดคนอื่นหรือพูดดูถูก",
    "brag": "นอนครบ 8 ชม. ครับ",
    "message": "เจอกันครับที่ค่าย"
  },
  {
    "id": "ds22-jess",
    "code": "DS22",
    "nicknameTh": "เจส",
    "nicknameEn": "Jess",
    "track": "Design",
    "age": "18",
    "university": "สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง (KMITL)",
    "faculty": "คณะเทคโนโลยีสารสนเทศ",
    "universityLogo": "../universities/kmitl.webp",
    "resumo": "../resumo/jess-design.jpg",
    "social": "@Chatann_",
    "element": "Fire",
    "elementNote": "ธาตุไฟ — เปลี่ยนไอเดียให้เป็นการลงมือทำ ถ้าอินกับอะไรจะทุ่มเทพลังงานเต็มที่เหมือนไฟที่ลุกโชนอยู่ตลอดเวลา",
    "expectation": "สังคมที่กว้างขึ้นและมุมมองใหม่ ๆ จากคนใหม่ ๆ",
    "houseVibe": "พื้นที่ที่สามารถแสดงความเห็นโดยไม่ต้องกลัวการโดน Judge",
    "beyondAi": "รสนิยมการออกแบบที่มีเสน่ห์ (เหมือนคนออกแบบ)",
    "likes": "คนที่กล้าคิด และกล้าทำในสิ่งที่คิดจริง ๆ",
    "dislikes": "การปิดกั้น และยึดติดกับอะไรเดิม ๆ จนเกินไป",
    "brag": "ไม่เคยเรียน Calculus มาทั้งชีวิต แล้วมาอ่านทั้งหมดจาก 0 ในคืนเดียวแล้วสอบไฟนอลผ่าน",
    "message": "เจอกันในค่ายคั้บ (ชวนเที่ยวหน่อย ปิดเทอมเหงา)"
  },
  {
    "id": "ds31-athi",
    "code": "DS31",
    "nicknameTh": "อธิ",
    "nicknameEn": "Athi",
    "track": "Design",
    "age": "20",
    "university": "มหาวิทยาลัยเกษตรศาสตร์ (KU)",
    "universityLogo": "../universities/ku.webp",
    "resumo": "../resumo/athi-design.jpg",
    "element": "Fire",
    "elementNote": "ธาตุไฟ — เจออะไรที่สนใจจะติดไฟง่ายมาก ยิ่งมีคนเติมไอเดียยิ่งลุกโชน แต่บางทีก็เผาเวลานอนตัวเองไปด้วย",
    "expectation": "อยากเจอคนเก่ง ๆ ที่มี Passion แลกเปลี่ยนมุมมองใหม่ ๆ และรวมคนเก่งคนละด้านมาสร้างอะไรเจ๋ง ๆ",
    "houseVibe": "คุยกันได้ทุกเรื่อง กล้าเสนอไอเดียแปลก ๆ กล้าแซวกัน จริงจังตอนทำงาน ไร้สาระเต็มที่ตอนพัก",
    "beyondAi": "เปลี่ยน Task ที่ใช้เวลา 30 นาที ให้กลายเป็น Project ระยะยาว ด้วยประโยคที่ว่า “ไหน ๆ ก็ทำแล้ว เพิ่มอีกนิดนึงละกัน”",
    "likes": "Technology, Design, การสร้างอะไรใหม่ ๆ และความรู้สึกตอนสิ่งที่คิดกลายเป็นของที่ใช้ได้จริง",
    "dislikes": "ความไม่สมเหตุสมผล, UI ที่ไม่ Consistent และ AI ที่ติด Limit ตอนกำลังทำงานสนุก ๆ",
    "brag": "ผมรวย (ความรู้)",
    "message": "ผมนอนไม่พอ"
  },
  {
    "id": "mk16-khaofang",
    "code": "MK16",
    "nicknameTh": "ข้าวฟ่าง",
    "nicknameEn": "Khaofang",
    "track": "Marketing",
    "age": "18",
    "university": "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (KMUTT)",
    "faculty": "คณะเทคโนโลยีสารสนเทศ (SIT)",
    "universityLogo": "../universities/kmutt.webp",
    "resumo": "../resumo/khaofang-marketing.jpg",
    "element": "Earth",
    "elementNote": "ธาตุดิน — นิ่ง ๆ แข็ง ๆ โดนน้ำก็อ่อนนุ่ม โดนไฟก็แห้งแข็ง โดนลมก็แตกร่วน",
    "expectation": "ได้สนุกกับเพื่อน รู้จักคนใหม่ ๆ และเปิดประสบการณ์ความคิดที่ยังไม่เคยเจอ",
    "houseVibe": "เป็นกันเอง เข้าถึงกันได้จริง ๆ ไม่ติดแอคหรืออคติใส่กัน",
    "beyondAi": "การเล่นมุก เพราะ AI เล่นมุกได้ไม่เชื่อมโยงเหมือนเราที่เชื่อมใจ",
    "likes": "ของอร่อย เงิน เพื่อนใจดี ทุกอย่างที่น่ารัก",
    "dislikes": "คนที่ปิดกั้นหรือไม่ฟังใคร",
    "brag": "สามารถเล่นมุกอย่างไม่หยุดหย่อนได้ ผลิตมุกทุกลมหายใจ",
    "message": "อยากให้ทุกคนมีความสุขกับค่ายในปีนี้นะคะ มีอะไรบอกหรือเตือนกันได้ ฝากเอ็นดูกันมาก ๆ ค้าบ"
  },
  {
    "id": "mk-fah",
    "code": "MK",
    "nicknameTh": "ฟ้า",
    "nicknameEn": "Fah",
    "track": "Marketing",
    "age": "21",
    "university": "มหาวิทยาลัยขอนแก่น (KKU)",
    "universityLogo": "../universities/kku.webp",
    "resumo": "../resumo/fah-marketing.jpg",
    "element": "Fire",
    "elementNote": "ธาตุไฟ — ชอบทำงานไวถึงแม้ตัวเองจะงง",
    "expectation": "ได้มุมมองใหม่ ๆ จากการทำงานร่วมกับเพื่อนต่างสาขา ความรู้ที่เอาไปใช้ทำงานจริง และ Connection",
    "houseVibe": "รับฟังและไม่ตัดสินกัน เอาความรู้มาแชร์มาคุยกันแบบกันเอง สนุกฟิว ๆ",
    "beyondAi": "ไปเรื่อย ฟังไปเรื่อย พูดไปเรื่อย",
    "likes": "มัชฉะคือชีวิต, โกเดนนนนนน",
    "dislikes": "—",
    "brag": "เป็นคนดูดวงแม่น เพราะใช้ ChatGPT PRO",
    "message": "เจอกันจ้า"
  },
  {
    "id": "pg19-noom",
    "code": "PG19",
    "nicknameTh": "หนุ่ม",
    "nicknameEn": "Noom",
    "track": "Programming",
    "age": "22",
    "university": "มหาวิทยาลัยธรรมศาสตร์ (TU)",
    "universityLogo": "../universities/tu.webp",
    "resumo": "../resumo/noom-programming.jpg",
    "element": "Water",
    "elementNote": "ธาตุน้ำ — อยากรู้ว่าใต้มหาสมุทรมีอะไรที่น่าสนใจบ้าง",
    "expectation": "อยากได้เพื่อนที่มี Passion เดียวกัน และแลกเปลี่ยนความรู้ไปด้วยกัน",
    "houseVibe": "เป็นกันเอง คุยกันได้ทุกเรื่อง ไม่ต้องเกร็ง พร้อมซัพพอร์ตกัน",
    "beyondAi": "AI อาจจะเขียนโค้ดได้เร็วกว่าเรา แต่ยังไม่มี AI ตัวไหนเล่น GTA VI แทนเราได้ตอนเกมออก",
    "likes": "แมว Scottish Fold สี Blue",
    "dislikes": "Claude ติด Limit",
    "brag": "อยากเล่น GTA VI",
    "message": "อยากรู้ว่าเพื่อนในค่ายเป็นคนแบบไหน หวังว่าจะได้สนิทกันนะครับ ♥"
  },
  {
    "id": "pg73-turk",
    "code": "PG73",
    "nicknameTh": "เติร์ก",
    "nicknameEn": "Turk",
    "track": "Programming",
    "age": "21",
    "university": "มหาวิทยาลัยหอการค้าไทย (UTCC)",
    "universityLogo": "../universities/utcc.webp",
    "resumo": "../resumo/turk-programming.jpg",
    "element": "Water",
    "elementNote": "ธาตุน้ำ — ไหลจากแม่น้ำเล็กลงสู่มหาสมุทรที่เป็นโลกกว้างแห่งความรู้ (ผมแค่ไหลไปเรื่อย)",
    "expectation": "สังคมใหม่ ๆ ที่จะขับเคลื่อนชีวิตเราในระยะยาว",
    "houseVibe": "พื้นที่ที่เรารู้สึก Comfort ในการถกประเด็นต่าง ๆ",
    "beyondAi": "ความกระหายในข้อมูลในรูปแบบ Physical",
    "likes": "เครื่องใช้ไฟฟ้า",
    "dislikes": "ฝนตก",
    "brag": "ชอบดูหนังมากแล้วอินเป็นพิเศษแบบสุด ๆ",
    "message": "ถ้าเกิดเราทำตัวไม่ดีอยากให้บอกกันตรง ๆ เลยครับ"
  }
];

(() => {
  const TRACKS = {
    Content: { label: 'Content', color: '#a43523', ink: '#fff5e5' },
    Design: { label: 'Design', color: '#204e60', ink: '#f8ead1' },
    Marketing: { label: 'Marketing', color: '#bf861e', ink: '#292b28' },
    Programming: { label: 'Programming', color: '#5f6b3a', ink: '#f8ead1' },
  };
  const ELEMENTS = {
    Fire: '▲ ธาตุไฟ',
    Water: '≈ ธาตุน้ำ',
    Earth: '◆ ธาตุดิน',
  };
  // Latin letter -> Phoenician letter (by historical descent)
  const TO_PHOENICIAN = {
    a: 0x10900, b: 0x10901, c: 0x10902, g: 0x10902, d: 0x10903, e: 0x10904,
    f: 0x10905, u: 0x10905, v: 0x10905, w: 0x10905, y: 0x10905, z: 0x10906,
    h: 0x10907, i: 0x10909, j: 0x10909, k: 0x1090a, l: 0x1090b, m: 0x1090c,
    n: 0x1090d, x: 0x1090e, o: 0x1090f, p: 0x10910, q: 0x10912, r: 0x10913,
    s: 0x10914, t: 0x10915,
  };
  const toPhoenician = text =>
    [...text.toLowerCase()]
      .map(ch => (TO_PHOENICIAN[ch] ? String.fromCodePoint(TO_PHOENICIAN[ch]) : ''))
      .join('');

  // Tiny DOM helper: h('div', {class: 'x'}, child, 'text')
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value === undefined || value === null || value === false) continue;
      if (key === 'style') el.style.cssText = value;
      else el.setAttribute(key, value === true ? '' : value);
    }
    el.append(...children.flat().filter(c => c !== null && c !== undefined && c !== false));
    return el;
  }

  const fact = (term, value) => h('div', null, h('dt', null, term), h('dd', null, value));

  const section = document.querySelector('#members');
  const grid = document.querySelector('#member-grid');
  const filters = document.querySelector('#member-filters');
  const dialog = document.querySelector('#resumo-dialog');
  if (!section || !grid || !filters || !dialog) return;

  const dialogImg = dialog.querySelector('img');
  const dialogTitle = dialog.querySelector('#resumo-title');
  let activeTrack = 'All';
  let openIndex = -1;

  function card(member) {
    const track = TRACKS[member.track];
    const name = `${member.nicknameTh} (${member.nicknameEn})`;
    const thumb = h(
      'button',
      { type: 'button', class: 'member-thumb', 'aria-label': `ดูการ์ด ResuMo ของ ${name}` },
      h('img', { src: member.resumo, alt: '', loading: 'lazy', decoding: 'async' }),
      h('span', { class: 'member-thumb-label' }, 'ดู ResuMo ', h('span', { 'aria-hidden': 'true' }, '↗')),
    );
    thumb.addEventListener('click', () => openResumo(member.id));

    return h(
      'article',
      { class: 'member-card', 'data-track': member.track, style: `--tape:${track.color};--track-ink:${track.ink}` },
      h('span', { class: 'member-tape', 'aria-hidden': 'true' }),
      h(
        'div',
        { class: 'member-paper' },
        h('span', { class: 'member-watermark glyph', 'aria-hidden': 'true' }, toPhoenician(member.nicknameEn)),
        h(
          'header',
          { class: 'member-head' },
          h(
            'div',
            { class: 'member-tags' },
            h('span', { class: 'member-track' }, track.label),
            h('span', { class: 'member-code' }, member.code),
            h('span', null, `อายุ ${member.age} ปี`),
            member.social && h('span', { class: 'member-social' }, member.social),
          ),
          h('span', { class: 'member-element' }, ELEMENTS[member.element]),
        ),
        h('h3', { class: 'member-name' }, member.nicknameTh, ' ', h('span', null, `(${member.nicknameEn})`)),
        h(
          'div',
          { class: 'member-photo' },
          thumb,
          h(
            'span',
            { class: 'member-seal', 'aria-hidden': 'true' },
            h('span', { class: 'glyph' }, toPhoenician('pho')),
            h('small', null, member.code),
          ),
        ),
        h(
          'div',
          { class: 'member-uni' },
          h('img', { src: member.universityLogo, alt: '', width: '40', height: '40', loading: 'lazy' }),
          h('div', null, h('p', null, member.university), member.faculty && h('small', null, member.faculty)),
        ),
        h('blockquote', { class: 'member-quote' }, h('span', null, 'ถึงเพื่อน ๆ ในบ้าน'), `“${member.message}”`),
        h('dl', { class: 'member-facts' }, fact('สิ่งที่ AI แทนไม่ได้', member.beyondAi), fact('เรื่องที่อยากโม้', member.brag)),
        h(
          'details',
          { class: 'member-more' },
          h('summary', null, 'อ่าน ResuMo เพิ่มเติม ', h('span', { class: 'plus', 'aria-hidden': 'true' }, '+')),
          h(
            'dl',
            { class: 'member-facts' },
            fact('เปรียบตัวเองเป็นธาตุ', member.elementNote),
            fact('คาดหวังจากค่าย', member.expectation),
            fact('บรรยากาศบ้านที่อยากให้เป็น', member.houseVibe),
            fact('สิ่งที่ชอบ', member.likes),
            fact('สิ่งที่ไม่ชอบ', member.dislikes),
          ),
        ),
      ),
    );
  }

  const visibleMembers = () =>
    PHO_MEMBERS.filter(m => activeTrack === 'All' || m.track === activeTrack);

  function renderFilters() {
    const options = ['All', ...Object.keys(TRACKS)];
    filters.replaceChildren(
      ...options.map(value => {
        const count = value === 'All' ? PHO_MEMBERS.length : PHO_MEMBERS.filter(m => m.track === value).length;
        const button = h(
          'button',
          { type: 'button', 'aria-pressed': String(value === activeTrack) },
          value === 'All' ? 'ทุกสาขา' : value,
          h('span', null, String(count)),
        );
        button.addEventListener('click', () => {
          activeTrack = value;
          renderFilters();
          renderGrid();
        });
        return button;
      }),
    );
  }

  function renderGrid() {
    grid.replaceChildren(...visibleMembers().map(card));
  }

  function showResumo(index) {
    const list = visibleMembers();
    if (!list.length) return;
    openIndex = (index + list.length) % list.length;
    const member = list[openIndex];
    dialogTitle.textContent = `${member.code} · ${member.nicknameTh} (${member.nicknameEn})`;
    dialogImg.src = member.resumo;
    dialogImg.alt = `การ์ด ResuMo ของ ${member.nicknameTh} (${member.nicknameEn})`;
  }

  function openResumo(id) {
    showResumo(visibleMembers().findIndex(m => m.id === id));
    if (!dialog.open) dialog.showModal();
  }

  dialog.querySelector('[data-step="-1"]').addEventListener('click', () => showResumo(openIndex - 1));
  dialog.querySelector('[data-step="1"]').addEventListener('click', () => showResumo(openIndex + 1));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  // Click on the backdrop closes the lightbox
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showResumo(openIndex - 1);
    if (event.key === 'ArrowRight') showResumo(openIndex + 1);
  });

  renderFilters();
  renderGrid();
})();
