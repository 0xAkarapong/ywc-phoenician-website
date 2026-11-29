'use strict';
const letters = [
['Aleph','อาเลฟ','/ʔ/ · เสียงกักที่เส้นเสียง','ชื่อเชื่อมโยงกับ “วัว” อักษรตัวแรกที่ส่งต่อชื่อและรูปแบบไปสู่อัลฟาของกรีก และ A ในอักษรละติน'],
['Beth','เบต','/b/ · เสียง บ','ชื่อเชื่อมโยงกับ “บ้าน” เป็นที่มาของชื่อบีตาในอักษรกรีก และส่งต่อรูปแบบไปสู่อักษร B'],
['Gimel','กิเมล','/g/ · เสียง ก แบบก้อง','ชื่อมักเชื่อมโยงกับ “อูฐ” แต่ที่มาของรูปและชื่อยังมีข้อถกเถียง เป็นบรรพบุรุษของแกมมาในกรีก'],
['Daleth','ดาเลต','/d/ · เสียง ด','ชื่อเชื่อมโยงกับ “ประตู” ส่งต่อไปสู่เดลตาในกรีก และ D ในละติน'],
['He','เฮ','/h/ · เสียง ฮ','เป็นพยัญชนะในฟินิเชียน ชาวกรีกนำมาใช้เป็นเสียงสระเอปไซลอน ต่อมาส่งต่อไปสู่อักษร E'],
['Waw','วาว','/w/ · เสียง ว','ชื่อมักเชื่อมโยงกับ “ตะขอ” ประวัติการดัดแปลงตัวนี้เชื่อมโยงกับอักษรหลายตัวในระบบกรีกและละติน'],
['Zayin','ซายิน','/z/ · เสียง ซ แบบก้อง','ชื่อมักเชื่อมโยงกับ “อาวุธ” เป็นที่มาของซีตาในอักษรกรีก'],
['Heth','เฮต','/ħ/ · เสียงเสียดแทรกบริเวณคอ','มักอธิบายชื่อว่า “รั้ว” เสียงนี้ไม่มีคู่เทียบตรงในภาษาไทย ต่อมาชาวกรีกดัดแปลงไปเป็นอีตา'],
['Teth','เทต','/tˤ/ · เสียง ต แบบเน้น','ที่มาของชื่อไม่แน่ชัด รูปอักษรส่งต่อไปสู่ธีตาในภาษากรีก'],
['Yodh','โยด','/j/ · เสียง ย','ชื่อเชื่อมโยงกับ “มือ” ชาวกรีกนำมาใช้แทนเสียงสระไอโอตา ซึ่งเชื่อมโยงกับ I ในละติน'],
['Kaph','คาฟ','/k/ · เสียง ก','ชื่อเชื่อมโยงกับ “ฝ่ามือ” เป็นบรรพบุรุษของแคปปาในกรีก และ K ในละติน'],
['Lamedh','ลาเมด','/l/ · เสียง ล','ชื่อมักเชื่อมโยงกับ “ไม้ต้อนวัว” ส่งต่อไปสู่แลมบ์ดาในกรีก และ L ในละติน'],
['Mem','เมม','/m/ · เสียง ม','ชื่อเชื่อมโยงกับ “น้ำ” เส้นหักของรูปอักษรชวนให้นึกถึงคลื่น และส่งต่อไปสู่อักษร M'],
['Nun','นูน','/n/ · เสียง น','ชื่อมักเชื่อมโยงกับ “ปลา” เป็นบรรพบุรุษของนิวในกรีก และ N ในละติน'],
['Samekh','ซาเมก','/s/ · เสียง ซ','ชื่อมักอธิบายว่า “สิ่งค้ำจุน” เป็นพยัญชนะเสียงเสียดแทรกอีกตัวในระบบฟินิเชียน'],
['Ayin','อายิน','/ʕ/ · เสียงก้องบริเวณคอ','ชื่อเชื่อมโยงกับ “ดวงตา” ชาวกรีกปรับไปใช้เป็นเสียงสระโอมิครอน ซึ่งส่งต่อไปสู่ O'],
['Pe','เพ','/p/ · เสียง ป','ชื่อเชื่อมโยงกับ “ปาก” เป็นที่มาของพายในกรีก และ P ในละติน'],
['Tsade','ซาเด','/sˤ/ · เสียง ซ แบบเน้น','ที่มาของชื่อยังไม่แน่ชัด บางคำอธิบายเชื่อมโยงกับตะขอ แต่ไม่ควรถือเป็นข้อสรุปตายตัว'],
['Qoph','โคฟ','/q/ · เสียงกักบริเวณลิ้นไก่','ที่มาของชื่อยังมีข้อถกเถียง เสียงออกลึกกว่า /k/ และไม่มีเสียงตรงกันในภาษาไทย เป็นบรรพบุรุษของ Q'],
['Resh','เรช','/r/ · เสียง ร','ชื่อเชื่อมโยงกับ “ศีรษะ” ส่งต่อไปสู่โรในกรีก และ R ในละติน'],
['Shin','ชิน','/ʃ/ · เสียงคล้าย ช ในภาษาอังกฤษ','ชื่อเชื่อมโยงกับ “ฟัน” เสียงเป็นเสียงเสียดแทรก ไม่ตรงกับเสียง ช ในภาษาไทยทั้งหมด'],
['Taw','ทาว','/t/ · เสียง ต','ชื่อเชื่อมโยงกับ “เครื่องหมาย” เป็นตัวสุดท้ายในลำดับอักษรฟินิเชียน และส่งต่อไปสู่อักษร T']
];
const grid = document.querySelector('#letter-grid');
let selected = 0;
letters.forEach(([name], i) => {
  const button = document.createElement('button');
  button.className = 'letter-button';
  button.type = 'button';
  button.setAttribute('aria-label', `${name} ${letters[i][1]}`);
  button.setAttribute('aria-pressed', String(i === 0));
  const glyph = document.createElement('span');
  glyph.className = 'glyph';
  glyph.textContent = String.fromCodePoint(0x10900 + i);
  glyph.setAttribute('aria-hidden', 'true');
  const label = document.createElement('small');
  label.textContent = name;
  button.append(glyph, label);
  button.addEventListener('click', () => selectLetter(i));
  grid.append(button);
});
function selectLetter(index) {
  selected = (index + letters.length) % letters.length;
  const [name, thai, sound, meaning] = letters[selected];
  document.querySelector('#active-glyph').textContent = String.fromCodePoint(0x10900 + selected);
  document.querySelector('#letter-name').replaceChildren(document.createTextNode(`${name} `));
  const thaiName = document.createElement('span');
  thaiName.textContent = thai;
  document.querySelector('#letter-name').append(thaiName);
  document.querySelector('#letter-sound').textContent = `เสียง ${sound}`;
  document.querySelector('#letter-meaning').textContent = meaning;
  document.querySelector('#letter-count').textContent = `${selected + 1} / 22`;
  [...grid.children].forEach((button, i) => button.setAttribute('aria-pressed', String(i === selected)));
}
document.querySelector('#prev-letter').addEventListener('click', () => selectLetter(selected - 1));
document.querySelector('#next-letter').addEventListener('click', () => selectLetter(selected + 1));
document.querySelectorAll('.culture-panel button').forEach(button => {
  button.addEventListener('click', () => {
    const wasOpen = button.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.culture-panel').forEach(panel => {
      const trigger = panel.querySelector('button');
      const open = trigger === button && !wasOpen;
      panel.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
      panel.querySelector('.panel-copy').hidden = !open;
    });
  });
});
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const voyage = document.querySelector('.voyage');
const route = document.querySelector('.route');
const routeLength = route.getTotalLength();
route.style.strokeDasharray = routeLength;
const reveal = document.querySelector('.voyage-reveal');
const segments = reveal.textContent.match(/.{1,8}/gu) || [];
reveal.replaceChildren(...segments.map(text => {
  const span = document.createElement('span');
  span.textContent = text;
  return span;
}));
let queued = false;
const clamp = value => Math.max(0, Math.min(1, value));
function updateScroll() {
  queued = false;
  if (motion.matches) {
    route.style.strokeDashoffset = '0';
    reveal.querySelectorAll('span').forEach(span => span.style.opacity = '1');
    document.querySelector('.hero-art').style.translate = '';
    return;
  }
  const rect = voyage.getBoundingClientRect();
  const progress = clamp(-rect.top / Math.max(1, voyage.offsetHeight - innerHeight));
  route.style.strokeDashoffset = routeLength * (1 - progress);
  const point = route.getPointAtLength(routeLength * progress);
  document.querySelector('.ship').setAttribute('transform', `translate(${point.x} ${point.y - 25})`);
  const spans = [...reveal.querySelectorAll('span')];
  spans.forEach((span, i) => span.style.opacity = .2 + .8 * clamp(progress * 2 - i / spans.length));
  document.querySelector('.hero-art').style.translate = `0 ${Math.min(scrollY, innerHeight) * .12}px`;
}
function scheduleScroll() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(updateScroll);
  }
}
window.addEventListener('scroll', scheduleScroll, {passive:true});
window.addEventListener('resize', scheduleScroll);
motion.addEventListener('change', scheduleScroll);
updateScroll();
