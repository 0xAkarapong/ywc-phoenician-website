// =====================================================================
//  SCENES — ลูกเรือแห่งบ้าน Phoenician. One function per shot (= era), 1920x1080, cued from VOICE.
//  Act 1 (shots 1–3): a Thai map of the 7 universities, torn open onto a Phoenician sea chart, then the harbour of Tyre.
//  Act 2 (shots 4–11): each crew member as a real cut-out photo standing in their own university, drawn in paper
//    (landmark + gimmick). On the second half of their line (beat B) their Phoenician job shows up as props.
//  Act 3 (shots 12–15): all 8 rowing one ship, the logo elements, the logo, sailing into a "21" sunrise.
//  Assets (tools/sync-assets.py): person-0N.png (full-body cut-outs, cutouts/) · head-0N.png · uni-<id>.png · el-0N.png ·
//    ship.png · logo.png
// =====================================================================
const WALLS = ['#c7a26e', '#2e6f8e', '#f1b48a', '#7fbf8a', '#3b3f75', '#a8d0e6', '#e9b8c9', '#f3d27a', '#e8e1f0', '#f2a65a', '#9ec4e2', '#2e6f8e', '#efe2c4', '#6D1349', '#f0b36a'];
const PUR = '#6D1349', PURL = '#8f2a66', GOLD = '#E0BE77', GOLDD = '#b8923f', SEA = '#3d8fb0', SEAD = '#24607d', STONE = '#d9c7a3', STONED = '#b89f78';
const bB = (id) => { const L = VL(id); return L.t0 + 0.42 * (L.t1 - L.t0); };            // beat B: the Phoenician half of a crew line
const fullBleed = (c, key, p) => cut(rect(-30, -30, W + 60, H + 60, 0), c, { key, shadow: false, tear: 0, shade: false, pat: p });
function grad(y0, y1, stops) { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function sky(c0, c1, key, y1 = H) { cut(rect(-30, -30, W + 60, y1 + 60, 0), grad(0, y1, [[0, c0], [1, c1]]), { key, shadow: false, tear: 0, shade: false }); }
function ground(y, c, key, p, wav = 10) {
  const P = []; for (let x = -40; x <= W + 40; x += 80) P.push([x, y + Math.sin(x * 0.006 + key.length) * wav]);
  cut([...P, [W + 40, H + 40], [-40, H + 40]], c, { key, sy: -4, pat: p });
}
function cloud(x, y, s, key, c = '#ffffff') { [[0, 0, 70], [-60, 12, 48], [62, 10, 52], [20, -30, 46]].forEach(([dx, dy, r], i) => cut(ellipsePts(x + dx * s, y + dy * s, r * s, r * 0.72 * s, 0, 18), c, { key: key + i, sb: 5, sy: 3 })); }
function bird(x, y, s, key) { ink([[x - 18 * s, y - 6 * s], [x - 8 * s, y], [x, y - 4 * s], [x + 8 * s, y], [x + 18 * s, y - 6 * s]], { w: 3.4, color: PAL.ink, amt: 0.3, key }); }
function pennants(x0, x1, y, cols, key) {
  const n = Math.round((x1 - x0) / 70); ink(Array.from({ length: n + 1 }, (_, i) => [x0 + (x1 - x0) * i / n, y + Math.sin(i / n * Math.PI) * 34]), { w: 2.5, color: PAL.ink, amt: 0.3, key: key + 'l' });
  for (let i = 0; i < n; i++) { const xa = x0 + (x1 - x0) * i / n, xb = x0 + (x1 - x0) * (i + 1) / n, ya = y + Math.sin(i / n * Math.PI) * 34, yb = y + Math.sin((i + 1) / n * Math.PI) * 34;
    cut([[xa + 4, ya], [xb - 4, yb], [(xa + xb) / 2, (ya + yb) / 2 + 42 + Math.sin(TT * 3 + i) * 3]], cols[i % cols.length], { key: key + i, sb: 4, sy: 3 }); }
}
function dashed(P, w, color, key, on = 14, off = 12) { for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], L = Math.hypot(x1 - x0, y1 - y0); for (let d = 0; d < L; d += on + off) { const a = d / L, b = Math.min(1, (d + on) / L); ink([[lerp(x0, x1, a), lerp(y0, y1, a)], [lerp(x0, x1, b), lerp(y0, y1, b)]], { w, color, amt: 0.2, key: key + i + '_' + d }); } } }
function sparkles(x, y, r, n, key, c) { const R = RNG('spk', key); for (let i = 0; i < n; i++) { const a = R.r(0, TAU), d = R.r(0.3, 1) * r; sparkle(x + Math.cos(a) * d, y + Math.sin(a) * d, R.r(8, 18) * (0.6 + 0.4 * ((B + i) % 2)), c); } }

// ---- the crew member: a real cut-out photo (paper rim baked in), popping up from below, swaying on 2s
function figure(n, x, footY, h, t0) {
  const img = asset('person-0' + n + '.png'); if (!img) return;
  const k = EZ.back(clamp((TT - t0) / 0.35)), w = h * img.width / img.height, sw = Math.sin(B * 0.9) * 0.008;
  ctx.save(); ctx.translate(x, footY + (1 - k) * h * 0.25); ctx.rotate(sw); ctx.scale(1, 0.9 + 0.1 * k);
  ctx.shadowColor = 'rgba(35,20,10,0.35)'; ctx.shadowBlur = 16; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 8;
  ctx.drawImage(img, -w / 2, -h, w, h); ctx.restore();
}
// lower third: nickname + track + uni logo + code in the track colour (plan §4)
function lowerThird(c, t0) {
  const [bg, fg] = TRACK[c.track], k = EZ.back(clamp((TT - t0) / 0.3)); if (k <= 0) return;
  const x = 110, y = H - SAFE.bottom - 190, w = Math.max(620, handW(c.th + ' (' + c.en + ')', 56, 700) + 220), h = 140;
  ctx.save(); ctx.translate(x, y + h / 2); ctx.scale(0.6 + 0.4 * k, k); ctx.translate(0, -(y + h / 2));   // pops in place (never off the frame)
  cut(rect(0, y, w, h, 10), bg, { key: 'lt' + c.id, tear: 0.9, pat: pat.stripes('rgba(255,255,255,0.07)', 6, 22, -0.6) });
  cut(ellipsePts(76, y + h / 2, 54, 54, 0, 24), PAL.paper, { key: 'ltl' + c.id });
  drawAsset('uni-' + c.uni + '.png', 76 - 42, y + h / 2 - 42, 84, 84, { fit: 'contain' });
  handText(c.th + ' (' + c.en + ')', 150, y + 66, 56, fg, { key: 'ltn' + c.id, weight: 700 });
  handText(c.track + ' · ' + c.code + ' · ' + UNI_NAME[c.uni], 152, y + 116, 32, fg, { key: 'ltc' + c.id, weight: 500 });
  ctx.restore();
}
const UNI_NAME = { ku: 'เกษตรศาสตร์', kmitl: 'สจล. ลาดกระบัง', tu: 'ธรรมศาสตร์', kku: 'ขอนแก่น', bu: 'ม.กรุงเทพ', kmutt: 'มจธ. บางมด', utcc: 'ม.หอการค้าไทย' };
// a small paper tag naming the place, top-left (the "where are we" of each university world)
function placeTag(str, c = PAL.paper) { tag(str, 70 + (handW(str, 44) + 40) / 2, SAFE.top + 56, 44, { rot: -0.025, s: popS(E0 + 0.15), fill: c }); }

// ---- props shared by the crew worlds
function tree(x, y, s, leaf, key, flowers) {
  cut([[x - 18 * s, y], [x - 10 * s, y - 170 * s], [x - 40 * s, y - 230 * s], [x - 4 * s, y - 200 * s], [x + 6 * s, y - 250 * s], [x + 14 * s, y - 180 * s], [x + 20 * s, y]], PAL.woodD, { key: key + 'tr' });
  const R = RNG('tree', key);
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, cx = x + Math.cos(a) * 110 * s + R.n(20) * s, cy = y - 270 * s + Math.sin(a) * 60 * s; cut(ellipsePts(cx, cy, R.r(70, 100) * s, R.r(50, 70) * s, 0, 20), i % 2 ? leaf : mixHex(leaf, '#000000', 0.15), { key: key + 'c' + i, sb: 6 }); }
  cut(ellipsePts(x, y - 290 * s, 110 * s, 80 * s, 0, 22), leaf, { key: key + 'cc' });
  if (flowers) { const F = RNG('fl', key); for (let i = 0; i < 38; i++) { const a = F.r(0, TAU), d = F.r(0, 1); dot(x + Math.cos(a) * d * 190 * s, y - 280 * s + Math.sin(a) * d * 110 * s, F.r(5, 9) * s, flowers); } }
}
function paperPerson(x, y, s, shirt, key, mood = 'smile', skin = PAL.skin1) { person(x, y, s, { key, shirt, skin, mood }); }
function scroll(x, y, s, key, n) {
  cut(rect(x - 70 * s, y - 22 * s, 140 * s, 44 * s, 20 * s), '#efe0bc', { key: key + 'r', sb: 4 });
  cut(ellipsePts(x - 70 * s, y, 14 * s, 22 * s, 0, 12), '#d9c290', { key: key + 'e', sb: 3 });
  if (n) handText(String(n), x - 12 * s, y + 10 * s, 26 * s, PAL.ink, { key: key + 'n', weight: 700 });
}
function amphora(x, y, s, c, key) {
  cut([[x - 10 * s, y - 120 * s], [x + 10 * s, y - 120 * s], [x + 16 * s, y - 100 * s], [x + 44 * s, y - 70 * s], [x + 40 * s, y - 10 * s], [x, y + 20 * s], [x - 40 * s, y - 10 * s], [x - 44 * s, y - 70 * s], [x - 16 * s, y - 100 * s]], c, { key, pat: pat.stripes('rgba(80,30,10,0.18)', 5, 26) });
  ink(arcPts(x - 24 * s, y - 96 * s, 14 * s, Math.PI * 0.6, Math.PI * 1.6, 8), { w: 5 * s, color: c, key: key + 'h1' });
  ink(arcPts(x + 24 * s, y - 96 * s, 14 * s, -Math.PI * 0.6, Math.PI * 0.4, 8), { w: 5 * s, color: c, key: key + 'h2' });
}
function coin(x, y, r, key) { cut(ellipsePts(x, y, r, r, 0, 18), GOLD, { key, sb: 4, sy: 3, line: GOLDD, lw: 2 }); }
function bubble(x, y, str, size, key, s = 1) {
  if (s <= 0.01) return; const w = handW(str, size, 700) + size, h = size * 1.6;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w * 0.1, h / 2], [-w * 0.3, h / 2 + 26], [-w * 0.3, h / 2], [-w / 2, h / 2]], PAL.paper, { key: key + 'b', tear: 0.6 });
  handText(str, -w / 2 + size / 2, size * 0.36, size, PAL.ink, { key: key + 't', weight: 700 }); ctx.restore();
}
function shipSmall(x, y, s, key, sailC = PUR) {   // a little Phoenician ship: hull, horse-head prow, crimson sail with the gold X
  cut([[x - 120 * s, y - 10 * s], [x + 110 * s, y - 10 * s], [x + 80 * s, y + 40 * s], [x - 90 * s, y + 40 * s]], PAL.woodD, { key: key + 'h', pat: pat.lines('rgba(0,0,0,0.18)', 12 * s) });
  cut([[x + 100 * s, y - 10 * s], [x + 130 * s, y - 70 * s], [x + 150 * s, y - 80 * s], [x + 150 * s, y - 60 * s], [x + 125 * s, y - 20 * s]], PAL.woodD, { key: key + 'p' });
  cut([[x - 110 * s, y - 10 * s], [x - 140 * s, y - 60 * s], [x - 126 * s, y - 64 * s], [x - 100 * s, y - 20 * s]], PAL.woodD, { key: key + 'st' });
  ink([[x, y - 10 * s], [x, y - 190 * s]], { w: 6 * s, color: PAL.woodD, key: key + 'm' });
  cut([[x - 78 * s, y - 176 * s], [x + 78 * s, y - 176 * s], [x + 70 * s, y - 50 * s], [x - 70 * s, y - 50 * s]], sailC, { key: key + 's', pat: pat.stripes('rgba(255,255,255,0.08)', 5, 20) });
  ink([[x - 34 * s, y - 146 * s], [x + 34 * s, y - 80 * s]], { w: 9 * s, color: GOLD, key: key + 'x1' }); ink([[x + 34 * s, y - 146 * s], [x - 34 * s, y - 80 * s]], { w: 9 * s, color: GOLD, key: key + 'x2' });
}
function wave(y, amp, c, key, ph = 0, foam = true) {
  const P = []; for (let x = -60; x <= W + 60; x += 40) P.push([x, y + Math.sin(x * 0.012 + TT * 1.6 + ph) * amp + Math.sin(x * 0.031 + ph) * amp * 0.3]);
  cut([...P, [W + 60, H + 60], [-60, H + 60]], c, { key, sy: -5, tear: 0.8, pat: foam ? pat.dots('rgba(255,255,255,0.14)', 3, 30) : undefined });
}
// =====================================================================
//  ACT 1
// =====================================================================
// lon/lat → screen on the Thai map (shot 1) and the inset of Bangkok
const TH_OUT = [[99.9,20.4],[100.1,20.3],[100.5,20.1],[100.4,19.5],[101.2,19.6],[101.0,18.5],[101.1,17.5],[102.1,18.2],[102.7,17.9],[103.3,18.4],[104.0,18.3],[104.7,17.4],[104.8,16.6],[105.6,15.7],[105.5,14.4],[104.8,14.4],[103.0,14.3],[102.5,13.6],[102.4,12.3],[101.5,12.6],[100.9,12.7],[100.95,13.4],[100.6,13.5],[100.0,13.4],[99.95,12.8],[99.8,11.8],[99.4,10.6],[99.2,9.2],[99.9,9.2],[100.3,8.4],[100.6,7.2],[101.0,6.85],[101.6,6.8],[102.1,6.2],[101.7,5.8],[101.1,6.3],[100.4,6.5],[100.1,6.4],[99.7,6.9],[99.3,7.6],[98.5,8.3],[98.3,9.1],[98.6,10.0],[98.8,10.7],[99.65,11.8],[99.2,12.8],[99.1,13.8],[98.5,14.7],[98.2,15.2],[98.6,16.1],[98.5,16.9],[97.8,17.6],[97.4,18.5],[97.9,19.3],[98.3,19.8],[98.9,19.8],[99.5,20.3]];
const thXY = (lon, lat) => [300 + (lon - 97.3) * 58, 110 + (20.5 - lat) * 55];
const BKK = { cx: 1330, cy: 580, r: 330 }, bkXY = (lon, lat) => [BKK.cx + (lon - 100.62) * 900, BKK.cy - (lat - 13.83) * 900];
const PINS = [['ku', 100.57, 13.85, -40, -150], ['kmitl', 100.78, 13.73, 110, -60], ['tu', 100.49, 13.76, -150, -40], ['bu', 100.62, 14.04, 20, -110], ['kmutt', 100.49, 13.65, -110, 90], ['utcc', 100.56, 13.78, 90, 60]];
function pin(x, y, u, s, key, hx = 0, hy = -110) {
  if (s <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(ellipsePts(0, 0, 9, 9, 0, 10), '#b33a3a', { key: key + 'd', sb: 2, sy: 2 });
  ink([[0, 0], [hx, hy]], { w: 4, color: PAL.ink, amt: 0.4, key: key + 's' });
  cut(ellipsePts(hx, hy, 52, 52, 0, 26), PAL.paper, { key: key + 'h', line: '#b33a3a', lw: 5 });
  drawAsset('uni-' + u + '.png', hx - 40, hy - 40, 80, 80, { fit: 'contain' }); ctx.restore();
}
function thaiMap(ox = 0, oy = 0, rotA = 0, key = 'tm') {
  ctx.save(); ctx.translate(ox, oy); ctx.rotate(rotA);
  cut(rect(170, 70, 1640, 920, 6), '#f2e4c4', { key: key + 'pp', tear: 2.2, pat: pat.lines('rgba(120,90,50,0.07)', 26) });
  cut(TH_OUT.map(([a, b]) => thXY(a, b)), '#cfe0b4', { key: key + 'th', tear: 0.5, sb: 4, sy: 3, pat: pat.dots('rgba(60,90,40,0.12)', 2.5, 18), line: 'rgba(60,70,40,0.6)', lw: 2.5 });
  handText('ประเทศไทย', 330, 860, 40, 'rgba(60,50,30,0.75)', { key: key + 'tl', weight: 600 });
  // the Bangkok inset: a magnifier circle tied to Bangkok with a dashed line
  const [bx, by] = thXY(100.55, 13.75);
  dashed([[bx, by], [BKK.cx - BKK.r * 0.95, BKK.cy + 60]], 3, 'rgba(70,50,30,0.6)', key + 'ln');
  cut(ellipsePts(bx, by, 16, 16, 0, 14), 'rgba(179,58,58,0.85)', { key: key + 'bk', shadow: false });
  cut(ellipsePts(BKK.cx, BKK.cy, BKK.r + 16, BKK.r + 16, 0, 48), PAL.woodD, { key: key + 'ir' });
  cut(ellipsePts(BKK.cx, BKK.cy, BKK.r, BKK.r, 0, 48), '#e8efd6', { key: key + 'in', pat: pat.gingham('rgba(120,140,90,0.06)', 18) });
  ink([[100.48, 14.1], [100.5, 13.95], [100.47, 13.82], [100.5, 13.72], [100.54, 13.67], [100.57, 13.6], [100.58, 13.5]].map(([a, b]) => bkXY(a, b)), { w: 14, color: '#8ec3d6', key: key + 'rv' });
  handText('กรุงเทพฯ', BKK.cx - 60, BKK.cy + BKK.r - 34, 32, 'rgba(60,50,30,0.8)', { key: key + 'bl', weight: 600 });
  ctx.restore();
}
function shot1() {
  fullBleed(PAL.wood, 'desk1', pat.grainWood('rgba(120,60,20,0.18)'));
  thaiMap();
  // pins pop on the line, one per university; KKU on the main map, six in the Bangkok inset
  const t = VL('s01').t0;
  const [kx, ky] = thXY(102.82, 16.45); pin(kx, ky, 'kku', popS(t + 0.1), 'pk');
  PINS.forEach(([u, lo, la, hx, hy], i) => { const [x, y] = bkXY(lo, la); pin(x, y, u, popS(t + 0.35 + i * 0.22) * 0.85, 'p' + u, hx, hy); });
  // table life: a compass, a mug, a pencil, a paper boat
  mug(1730, 860, 0.9, PAL.teal, 'mug1');
  cut(capsulePts(140, 980, 420, 940, 16), PAL.yellow, { key: 'pen1' });
  cut(ellipsePts(200, 160, 70, 70, 0, 30), '#e9d9b0', { key: 'cmp', line: GOLDD, lw: 4 });
  ink([[200, 100], [200, 220]], { w: 4, color: '#b33a3a', key: 'cn' }); ink([[140, 160], [260, 160]], { w: 3, color: PAL.ink, key: 'ce' });
  tag('8 คน · 7 มหาลัย · 4 สาขา', 1330, 150, 54, { rot: -0.02, s: popS(t + 1.6) });
}
// ---- shot 2: the Thai map tears away onto a Phoenician sea chart with the trade route
const MED = {
  north: [[-10,46],[-10,43.5],[-9,43],[-8.9,38.7],[-9,37],[-6.3,36.8],[-5.6,36],[-4.5,36.7],[-2,36.7],[-0.5,38.3],[0.2,38.8],[-0.3,39.5],[0.9,41],[3.2,41.9],[3.1,43],[4.8,43.4],[6.5,43.1],[7.5,43.8],[8.8,44.4],[10.2,43.9],[10.5,42.9],[11.6,42.3],[12.3,41.7],[14,40.8],[15.6,40.1],[15.6,38.9],[16,38],[16.6,38.5],[17.1,39],[16.5,39.7],[17.2,40.5],[18.5,40.1],[18.0,41],[16,41.9],[14.2,42.5],[13.5,43.6],[12.3,44.6],[12.4,45.4],[13.7,45.7],[14.6,45.2],[15.2,44.2],[16.4,43.5],[18.5,42.4],[19.4,41.8],[19.4,40.4],[20.2,39.6],[21.1,38.3],[21.6,37],[22.4,36.5],[23.2,36.4],[23,37.9],[23.9,38],[24,38.6],[22.8,39.3],[23.3,40.2],[24,40.8],[26,40.8],[26.2,40.1],[26.9,39.5],[26.4,38.5],[27.3,37.9],[27.4,37],[28.2,36.7],[29.6,36.2],[30.6,36.8],[32.5,36.1],[34.6,36.8],[36,36.5],[37.5,36.5],[37.5,46]],
  south: [[37.5,36.5],[36,36.5],[35.9,35.4],[35.5,33.9],[35.2,33.27],[34.9,32.4],[34.5,31.5],[32.3,31.2],[30,31.4],[29,30.9],[25,31.7],[23.2,32.2],[21.5,32.9],[20.1,32.2],[20,31],[19,30.3],[15.5,31.5],[15.2,32.3],[13.2,32.9],[11.5,33.1],[10.2,33.8],[11.1,35.2],[10.5,36.7],[11,37.1],[10.3,37.2],[9.7,37.3],[7.5,37],[5,36.8],[3,36.8],[0,35.9],[-2,35.1],[-5.3,35.9],[-6,35.6],[-10,32],[-10,28],[37.5,28]],
  isles: [[[12.4,37.8],[13.3,38.2],[15.6,38.3],[15.1,36.7],[14.3,37],[12.6,37.6]], [[8.4,41.1],[9.6,41],[9.8,39.2],[9,39],[8.4,39],[8.6,40.6]], [[8.6,42.9],[9.4,43],[9.6,42.1],[9.2,41.4],[8.6,41.8]], [[23.5,35.6],[26.3,35.3],[26.1,35],[24.7,34.9],[23.5,35.2]], [[32.3,35.1],[33.0,35.4],[34.6,35.7],[33.9,35.1],[33,34.6],[32.4,34.7]]],
};
const mdXY = (lon, lat) => [140 + (lon + 9) * 36, 150 + (45.5 - lat) * 46];
const ROUTE = [[35.2, 33.27], [33.6, 34.6], [28.5, 34.4], [24.9, 34.4], [19.5, 35.6], [12.47, 37.6], [10.32, 36.95], [5, 37.6], [-1, 36.3], [-6.3, 36.53]];
function routePt(u) { const P = ROUTE.map(([a, b]) => mdXY(a, b)); let L = 0; const seg = []; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(d); L += d; } let r = u * L; for (let i = 0; i < seg.length; i++) { if (r <= seg[i]) { const k = r / seg[i]; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k), Math.atan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0])]; } r -= seg[i]; } return [...P[P.length - 1], 0]; }
function seaChart(key) {
  fullBleed('#7fb9c9', key + 'sea', pat.lines('rgba(255,255,255,0.10)', 34));
  for (let i = 0; i < 9; i++) ink(arcPts(220 + (i % 3) * 600 + (i > 5 ? 120 : 0), 560 + Math.floor(i / 3) * 140 - 400 * (i < 3), 40, Math.PI * 1.1, Math.PI * 1.9, 8), { w: 3, color: 'rgba(255,255,255,0.45)', key: key + 'sw' + i });
  const land = '#ecd9ae', lp = pat.dots('rgba(120,90,40,0.10)', 2.5, 16);
  cut(MED.north.map(([a, b]) => mdXY(a, b)), land, { key: key + 'n', tear: 0.4, sb: 5, pat: lp });
  cut(MED.south.map(([a, b]) => mdXY(a, b)), land, { key: key + 's', tear: 0.4, sb: 5, pat: lp });
  MED.isles.forEach((I, i) => cut(I.map(([a, b]) => mdXY(a, b)), land, { key: key + 'i' + i, tear: 0.3, sb: 4 }));
  // the chart's own decoration: compass rose, a sea serpent, a parchment rim of Phoenician letters
  const [rx, ry] = [1480, 880];
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU - Math.PI / 2, L = i % 2 ? 50 : 90; cut([[rx, ry], [rx + Math.cos(a - 0.18) * 24, ry + Math.sin(a - 0.18) * 24], [rx + Math.cos(a) * L, ry + Math.sin(a) * L], [rx + Math.cos(a + 0.18) * 24, ry + Math.sin(a + 0.18) * 24]], i % 2 ? GOLD : PUR, { key: key + 'cr' + i, sb: 3, sy: 2 }); }
  handText('N', rx - 10, ry - 100, 30, PAL.ink, { key: key + 'cn', weight: 700 });
  const sx = 520, sy = 470; for (let i = 0; i < 4; i++) cut(arcPts(sx + i * 46, sy, 26, Math.PI, TAU, 10), '#4f8f6a', { key: key + 'sp' + i, sb: 3 });
  cut(ellipsePts(sx - 30, sy - 10, 24, 18, 0, 14), '#4f8f6a', { key: key + 'sph' }); dot(sx - 36, sy - 14, 4);
  cut(rect(-30, -30, W + 60, 70, 0), PUR, { key: key + 'bt', shadow: false, tear: 1.4 }); cut(rect(-30, H - 40, W + 60, 80, 0), PUR, { key: key + 'bb', shadow: false, tear: 1.4 });
  for (let i = 0; i < 22; i++) handText('𐤀𐤁𐤂𐤃𐤄𐤅𐤆𐤇𐤈𐤉𐤊𐤋𐤌𐤍𐤎𐤏𐤐𐤑𐤒𐤓𐤔𐤕'[i * 2] + '𐤀𐤁𐤂𐤃𐤄𐤅𐤆𐤇𐤈𐤉𐤊𐤋𐤌𐤍𐤎𐤏𐤐𐤑𐤒𐤓𐤔𐤕'[i * 2 + 1], 40 + i * 86, 30, 26, GOLD, { key: key + 'ph' + i });
  // ports
  [['Tyre', 35.2, 33.27, 1], ['Cyprus', 33.3, 35.2, 0], ['Carthage', 10.32, 36.85, 0], ['Gadir', -6.3, 36.53, 0]].forEach(([n, a, b, big], i) => {
    const [x, y] = mdXY(a, b); cut(ellipsePts(x, y, big ? 14 : 10, big ? 14 : 10, 0, 14), big ? PUR : PAL.ink, { key: key + 'pt' + i, sb: 2, sy: 2 });
    handText(n, x - handW(n, 30, 700) / 2 - (i === 0 ? 60 : 0), y + (i === 1 ? -26 : i === 0 ? 54 : 46), 30, PAL.ink, { key: key + 'pn' + i, weight: 700 });
  });
}
function shot2() {
  const L = VL('s02'), u = clamp((TT - (E0 + 0.6)) / (L.t1 - E0 - 0.2));
  seaChart('sc2');
  // the dotted route draws on, the little ship sails along it
  const P = []; for (let k = 0; k <= 80 * u; k++) P.push(routePt(k / 80));
  for (let k = 1; k < P.length; k += 2) ink([P[k - 1], P[k]].map((p) => p.slice(0, 2)), { w: 5, color: '#b33a3a', amt: 0.2, key: 'rt' + k });
  const [x, y] = routePt(u);
  ctx.save(); ctx.translate(x, y - 30 + Math.sin(TT * 4) * 4); drawAsset('ship.png', -90, -90, 180, 130, { fit: 'contain' }); ctx.restore();
  tag('YWC21 · House of Phoenician', W / 2, 140, 52, { rot: 0.015, s: popS(E0 + 1.2) });
  // the Thai map tears off and flies up out of frame in the first 0.7s
  const k = clamp((TT - E0) / 0.7); if (k < 1) thaiMap(0, -k * k * 1300, -k * 0.25, 'tm2');
}
// ---- shot 3: the harbour of Tyre at dawn
function tyreCity(key) {
  cut([[380, 560], [1500, 560], [1540, 610], [340, 610]], STONED, { key: key + 'is' });                           // the island base
  for (let i = 0; i < 9; i++) { const x = 400 + i * 122, h = 120 + (i % 3) * 50 + (i === 4 ? 90 : 0);
    cut(rect(x, 560 - h, 110, h, 3), i % 2 ? STONE : '#e4d4b2', { key: key + 'b' + i, pat: pat.lines('rgba(120,90,50,0.12)', 22), sb: 6 });
    for (let w = 0; w < 2; w++) cut(rect(x + 22 + w * 44, 560 - h + 30, 20, 30, 10), '#5a3b2a', { key: key + 'w' + i + w, shadow: false });
    if (i % 3 === 1) cut(rect(x - 6, 560 - h - 12, 122, 16, 2), PUR, { key: key + 'aw' + i, pat: pat.stripes('rgba(255,255,255,0.25)', 8, 22, Math.PI / 2) });
  }
  cut(rect(860, 260, 140, 300, 4), '#e4d4b2', { key: key + 'tw' }); cut([[850, 260], [930, 200], [1010, 260]], PUR, { key: key + 'tr' });   // the temple tower
  for (let i = 0; i < 12; i++) cut(rect(360 + i * 98, 600, 60, 26, 2), STONE, { key: key + 'cr' + i, sb: 3 });                   // the sea wall
}
function bigShip(x, y, s, key, o = {}) {
  // hull with oars and shields, horse-head prow (left), curled stern (right), crimson sail with the gold X
  const sw = Math.sin(TT * 1.4) * 0.012; ctx.save(); ctx.translate(x, y); ctx.rotate(sw); ctx.translate(-x, -y);
  if (o.oars) for (let i = 0; i < 9; i++) { const ox = x - 340 * s + i * 82 * s, a = 0.5 + Math.sin(TT * 3.2 + i * 0.3) * 0.35; ink([[ox, y + 10 * s], [ox - Math.cos(a) * 90 * s, y + Math.sin(a) * 160 * s]], { w: 8 * s, color: '#7a4a26', key: key + 'o' + i }); }
  cut([[x - 420 * s, y - 40 * s], [x + 420 * s, y - 40 * s], [x + 360 * s, y + 70 * s], [x - 360 * s, y + 70 * s]], PAL.woodD, { key: key + 'h', pat: pat.lines('rgba(0,0,0,0.16)', 18 * s) });
  cut(rect(x - 400 * s, y - 48 * s, 800 * s, 22 * s, 4), GOLD, { key: key + 'rail', sb: 3 });
  cut([[x - 400 * s, y - 40 * s], [x - 470 * s, y - 150 * s], [x - 500 * s, y - 210 * s], [x - 540 * s, y - 220 * s], [x - 560 * s, y - 190 * s], [x - 520 * s, y - 180 * s], [x - 500 * s, y - 140 * s], [x - 440 * s, y - 20 * s]], '#8a5530', { key: key + 'hz' });   // horse neck + head
  cut([[x - 520 * s, y - 214 * s], [x - 500 * s, y - 250 * s], [x - 490 * s, y - 210 * s]], '#8a5530', { key: key + 'ear' }); dot(x - 528 * s, y - 202 * s, 5 * s);
  for (let i = 0; i < 6; i++) ink([[x - 470 * s + i * 6 * s, y - 150 * s - i * 12 * s], [x - 440 * s + i * 6 * s, y - 160 * s - i * 12 * s]], { w: 5 * s, color: GOLD, key: key + 'mn' + i });   // the mane
  cut([[x + 400 * s, y - 40 * s], [x + 470 * s, y - 120 * s], [x + 500 * s, y - 180 * s], [x + 470 * s, y - 200 * s], [x + 450 * s, y - 150 * s], [x + 430 * s, y - 20 * s]], '#8a5530', { key: key + 'stn' });
  if (o.shields) o.shields.forEach((n, i) => { const sx = x - 300 * s + i * 86 * s; cut(ellipsePts(sx, y + 14 * s, 38 * s, 38 * s, 0, 20), PAL.paper, { key: key + 'sh' + i, sb: 4, line: GOLDD, lw: 4 }); if (n) { ctx.save(); trace(ellipsePts(sx, y + 14 * s, 32 * s, 32 * s, 0, 24), true); ctx.clip(); drawAsset('head-0' + n + '.png', sx - 34 * s, y - 20 * s, 68 * s, 68 * s, { fit: 'cover' }); ctx.restore(); } });
  ink([[x, y - 40 * s], [x, y - 560 * s]], { w: 14 * s, color: '#6b4024', key: key + 'm' });
  ink([[x - 260 * s, y - 520 * s], [x + 260 * s, y - 520 * s]], { w: 10 * s, color: '#6b4024', key: key + 'yd' });
  const bl = Math.sin(TT * 2) * 10 * s;
  cut([[x - 250 * s, y - 516 * s], [x + 250 * s, y - 516 * s], [x + 240 * s + bl, y - 150 * s], [x - 240 * s + bl, y - 150 * s]], PUR, { key: key + 's', pat: pat.stripes('rgba(255,255,255,0.10)', 10, 46, Math.PI / 2) });
  ink([[x - 110 * s, y - 440 * s], [x + 110 * s, y - 220 * s]], { w: 26 * s, color: GOLD, key: key + 'x1' }); ink([[x + 110 * s, y - 440 * s], [x - 110 * s, y - 220 * s]], { w: 26 * s, color: GOLD, key: key + 'x2' });
  cut(ellipsePts(x, y - 576 * s, 18 * s, 18 * s, 0, 12), GOLD, { key: key + 'tp' });
  ctx.restore();
}
function shot3() {
  sky('#f6b79b', '#fde6b8', 'sk3', 640);
  cut(ellipsePts(1180, 330, 110, 110, 0, 40), '#fff1c2', { key: 'sun3', shadow: false });
  cloud(300, 170, 0.9, 'c3a', '#fff4e6'); cloud(1250, 120, 0.7, 'c3b', '#fff4e6');
  for (let i = 0; i < 5; i++) bird(500 + i * 170 + Math.sin(TT + i) * 20, 240 + (i % 2) * 40 + Math.sin(TT * 2 + i) * 8, 1.2, 'gl' + i);
  tyreCity('ty');
  wave(640, 10, '#4a9cbc', 'w3a', 0); wave(700, 12, SEA, 'w3b', 1.2);
  // the quay: cedar logs, amphorae, the purple dye vats (murex), the gangplank and the crew walking up
  cut([[0, 860], [1100, 820], [1100, 1100], [0, 1100]], '#a77b4f', { key: 'quay', pat: pat.grainWood('rgba(80,40,10,0.2)'), sy: -6 });
  for (let i = 0; i < 4; i++) cut(capsulePts(40, 900 - i * 34 + (i > 1 ? 34 : 0), 330 - (i > 1 ? 40 : 0), 900 - i * 34 + (i > 1 ? 34 : 0), 34, 4), '#9a6a3c', { key: 'log' + i, pat: pat.lines('rgba(60,30,10,0.25)', 8) });
  amphora(420, 900, 0.9, '#c9764a', 'am1'); amphora(500, 910, 0.8, '#b86a3e', 'am2'); amphora(570, 900, 0.85, '#c9764a', 'am3');
  [[700, 880], [820, 890]].forEach(([vx, vy], i) => { cut(ellipsePts(vx, vy, 60, 22, 0, 20), PUR, { key: 'vat' + i, line: '#5a3b2a', lw: 4 }); cut(rect(vx - 60, vy, 120, 70, 6), '#7a5236', { key: 'vb' + i }); });
  cut(ellipsePts(940, 930, 26, 16, 0.4, 14), '#e8b9c8', { key: 'mx1', sb: 3 }); cut(ellipsePts(980, 945, 20, 12, -0.3, 14), '#d99ab0', { key: 'mx2', sb: 3 });
  bigShip(1450, 790, 0.75, 'bs3');
  ink([[1000, 860], [1220, 760]], { w: 18, color: '#7a4a26', key: 'gang' });
  const k = clamp((TT - VL('s03').t0) / (VL('s03').t1 - VL('s03').t0));
  for (let i = 0; i < 8; i++) { const u = clamp(k * 1.6 - i * 0.08); const x = lerp(860 - i * 70, 1200, u), y = lerp(880, 760, clamp((x - 1000) / 220)); if (u < 1) cut(capsulePts(x, y - 70, x, y, 22), CREW_SHIRT[i], { key: 'cw' + i, sb: 4 }); if (u < 1) cut(ellipsePts(x, y - 92, 18, 20, 0, 14), PAL.skin1, { key: 'cwh' + i, sb: 3 }); }
  tag('TYRE · ~1000 BCE', 360, 120, 50, { rot: -0.03, s: popS(E0 + 0.4) });
}
const CREW_SHIRT = ['#2f8f6a', '#f2f2ee', '#d8452b', '#6b1818', '#e0602a', '#ffffff', '#1d2a44', '#1a1a1a'];
// =====================================================================
//  ACT 2 — eight university worlds. figure() at x≈1240; lower third bottom-left; gag props on beat B.
// =====================================================================
const FIG = { x: 1260, foot: 1000, h: 860 };
function crewIntro(i, id) { const c = CREW[i]; lowerThird(c, E0 + 0.35); figure(i + 1, FIG.x, FIG.foot, FIG.h, E0 + 0.1); return c; }

// 04 · Athi · KU — nonsi trees in yellow bloom, the green campus tram; gag: a model ship he only meant to paint a little
function shot4() {
  sky('#bfe3d0', '#eef7e8', 'sk4', 700); cloud(300, 150, 0.8, 'c4a'); cloud(1500, 110, 0.6, 'c4b');
  ground(700, '#8cc084', 'g4', pat.stripes('rgba(255,255,255,0.10)', 4, 24, 0.3));
  cut(rect(560, 360, 520, 340, 6), '#f4efe2', { key: 'hall4', pat: pat.lines('rgba(0,0,0,0.05)', 40) });            // the hall
  cut([[530, 370], [820, 250], [1110, 370]], '#2f8f6a', { key: 'roof4' }); for (let i = 0; i < 5; i++) cut(rect(600 + i * 96, 430, 40, 270, 6), '#ffffff', { key: 'col4' + i, sb: 3 });
  tree(240, 720, 1.1, '#3f8f4a', 'nt1', '#f6cf55'); tree(1700, 740, 1.2, '#3a8445', 'nt2', '#f6cf55');
  // the tram crossing behind
  const tx = mod(TT * 120 + 200, W + 900) - 600;
  cut(rect(tx, 590, 420, 120, 18), '#2f8f6a', { key: 'tram', pat: pat.stripes('rgba(255,255,255,0.15)', 6, 30, Math.PI / 2) });
  for (let i = 0; i < 4; i++) cut(rect(tx + 24 + i * 98, 612, 76, 44, 6), '#d8f0f4', { key: 'tw' + i, shadow: false });
  [tx + 70, tx + 350].forEach((wx, i) => cut(ellipsePts(wx, 714, 22, 22, 0, 14), PAL.charcoal, { key: 'twh' + i }));
  pennants(0, 1920, 40, ['#2f8f6a', '#f6cf55', '#ffffff'], 'pn4');
  placeTag('ม.เกษตรศาสตร์ · บางเขน', '#e8f4dc');
  const c = crewIntro(0);
  // gag: a model ship on a stand — the sail first, then everything (beat B)
  const b = bB('s04'), more = clamp((TT - b - 1.2) / 1.5);
  cut(rect(1560, 880, 220, 30, 4), PAL.woodD, { key: 'stand4' });
  shipSmall(1670, 850, 0.9, 'ms4', popS(b) > 0 ? PUR : '#f4efe2');
  if (more > 0) { sparkles(1670, 760, 170 * more, 14, 'sp4', GOLD); pennants(1560, 1790, 690, [PUR, GOLD, '#2f8f6a'], 'pn4s'); for (let i = 0; i < 6 * more; i++) dot(1600 + i * 26, 868, 7, GOLD); }
  if (popS(b) > 0) { cut(capsulePts(1500, 820, 1580, 700, 12), PAL.yellow, { key: 'br4' }); cut(ellipsePts(1500, 820, 16, 22, 0.6, 12), PUR, { key: 'bt4' }); }
  bubble(1050, 250, 'นิดเดียว…', 40, 'bb4', popS(b + 0.2) * (TT < b + 2.2 ? 1 : 0));
  bubble(1050, 250, 'ทั้งลำเลย!', 40, 'bb4b', popS(b + 2.2));
  for (let i = 0; i < 3; i++) mug(140 + i * 70, 930 - i * 4, 0.55, ['#ffffff', '#f6cf55', '#2f8f6a'][i], 'cf' + i, i === 2);   // three coffees: "ผมนอนไม่พอ"
}
// 05 · Jess · KMITL — dusk at the railway station by the campus, stars coming out; gag: one night of star charts, then he leads the way
function shot5() {
  const b = bB('s05'), night = clamp((TT - E0) / 1.5);
  sky(mixHex('#f7a76b', '#1d2350', night), mixHex('#ffd9a0', '#3b3f75', night), 'sk5', 760);
  const R = RNG('st5'); for (let i = 0; i < 60; i++) { const x = R.r(0, W), y = R.r(0, 520); if (night > R.r(0.2, 1)) sparkle(x, y, R.r(3, 7) * (0.6 + 0.4 * ((B + i) % 2))); }
  const pol = popS(b); if (pol > 0) { sparkle(1640, 160, 46 * pol, '#fff2a8'); sparkles(1640, 160, 90, 6, 'pl5', '#fff2a8'); handText('Polaris', 1600, 240, 30, '#fff2a8', { key: 'pl5t', weight: 600 }); }
  // campus blocks + the station platform and a train sliding through
  for (let i = 0; i < 4; i++) cut(rect(120 + i * 260, 380 - i * 30, 220, 380 + i * 30, 4), mixHex(['#e0602a', '#c8452b', '#efe7da', '#e98a4a'][i], '#202040', night * 0.45), { key: 'kb' + i, pat: pat.dots('rgba(255,240,180,0.35)', 6, 38) });
  cut(rect(-30, 700, W + 60, 60, 0), '#8a8590', { key: 'plat', pat: pat.stripes('rgba(255,255,255,0.4)', 6, 60, Math.PI / 2) });
  ink([[-30, 772], [W + 30, 772]], { w: 6, color: '#5a5560', key: 'rail1' });
  const tx = 2100 - mod(TT * 260, 3200);
  cut(rect(tx, 560, 1100, 140, 20), '#d8d2c4', { key: 'tr5', pat: pat.stripes('rgba(70,90,160,0.8)', 14, 1000) }); for (let i = 0; i < 9; i++) cut(rect(tx + 30 + i * 118, 586, 84, 50, 6), '#ffe9a8', { key: 'trw' + i, shadow: false });
  cut(rect(300, 470, 420, 70, 6), '#1f4f8f', { key: 'sign5' }); handText('สถานีพระจอมเกล้าลาดกระบัง', 316, 518, 28, '#ffffff', { key: 'sg5', weight: 600 });
  ground(760, '#3d4a5a', 'g5', pat.dots('rgba(255,255,255,0.06)', 2, 20), 4);
  placeTag('สจล. · ลาดกระบัง', '#ffe1c8');
  crewIntro(1);
  // gag: a stack of clay star-tablets, one night of reading
  const k = popS(b - 0.3);
  if (k > 0) for (let i = 0; i < 5; i++) { cut(rect(1560 + (i % 2) * 18, 940 - i * 46, 200, 40, 6), '#c9925f', { key: 'ct' + i, pat: pat.dots('rgba(60,30,10,0.4)', 3, 18) }); }
  if (k > 0) for (let i = 0; i < 4; i++) sparkle(1600 + i * 44, 714 - (i % 2) * 14, 12, '#fff2a8');
  tag('อ่านคืนเดียว', 1660, 640, 36, { rot: 0.05, s: popS(b + 0.4) });
}
// 06 · Fenfen · TU Tha Prachan — the Dome by the Chao Phraya, boats; gag: 36 sailor tales written on scrolls, vegetables refused
function domeBuilding(x, y, s, key) {
  cut(rect(x - 260 * s, y - 220 * s, 520 * s, 220 * s, 4), '#f7f3e8', { key: key + 'w', pat: pat.lines('rgba(0,0,0,0.05)', 30 * s) });
  for (let i = 0; i < 7; i++) cut(rect(x - 230 * s + i * 72 * s, y - 180 * s, 34 * s, 70 * s, 14 * s), '#c9a24a', { key: key + 'win' + i, shadow: false });
  cut(rect(x - 70 * s, y - 330 * s, 140 * s, 120 * s, 4), '#f7f3e8', { key: key + 'tb' });
  cut(arcPts(x, y - 330 * s, 70 * s, Math.PI, TAU, 16), '#d9cfb4', { key: key + 'dm', line: '#b7a57a', lw: 3 });
  ink([[x, y - 400 * s], [x, y - 470 * s]], { w: 8 * s, color: '#c9a24a', key: key + 'sp' }); cut(ellipsePts(x, y - 474 * s, 9 * s, 9 * s, 0, 10), '#c9a24a', { key: key + 'tp' });
}
function shot6() {
  sky('#ffe2a6', '#fff6df', 'sk6', 640); cloud(1500, 140, 0.7, 'c6a');
  domeBuilding(560, 640, 1.1, 'dm6');
  for (let i = 0; i < 5; i++) tree(120 + i * 230 + (i > 1 ? 560 : 0), 650, 0.55, '#4b8f4f', 'tt6' + i);
  wave(640, 6, '#a5864f', 'riv6', 0, false); wave(690, 8, '#8f7140', 'riv6b', 1.3, false);                                  // the river
  const bx = mod(TT * 70, W + 600) - 300; cut([[bx, 700], [bx + 220, 700], [bx + 190, 740], [bx + 20, 740]], '#f0e6cf', { key: 'boat6' }); cut(rect(bx + 50, 660, 110, 40, 6), '#d8452b', { key: 'bc6' });
  ground(780, '#d9c79a', 'g6', pat.grainWood('rgba(120,90,40,0.15)'), 4);
  pennants(0, 1920, 30, ['#d8452b', '#f6cf55'], 'pn6');
  placeTag('ม.ธรรมศาสตร์ · ท่าพระจันทร์', '#ffe9b8');
  crewIntro(2);
  // gag: scrolls numbered 1..36 pile up (beat B), a quill writing Phoenician letters, a plate of greens pushed away
  const b = bB('s06'), n = Math.floor(clamp((TT - b) / 2.2) * 36);
  for (let i = 0; i < Math.min(n, 12); i++) scroll(1600 + (i % 3) * 48, 960 - Math.floor(i / 3) * 44, 0.9, 'sc' + i, i * 3 + 3 <= n ? i * 3 + 3 : n);
  if (n > 0) tag(n + ' / 36', 1700, 700, 40, { rot: 0.04, s: 1 });
  if (n >= 30) { cut(ellipsePts(1500, 980, 80, 26, 0, 20), '#ffffff', { key: 'pl6' }); for (let i = 0; i < 5; i++) cut(ellipsePts(1470 + i * 16, 968, 20, 12, i, 12), PAL.green, { key: 'veg' + i, sb: 2 }); bubble(1500, 860, 'ไม่เอาผัก!', 32, 'bb6', popS(b + 1.8)); }
}
// 07 · Fah · KKU — pink kalapapruek in bloom by the lake; gag: matcha + a star map where the best ports light up gold
function shot7() {
  sky('#f7d3e0', '#fff3f6', 'sk7', 640); cloud(500, 140, 0.7, 'c7a', '#fff8fb');
  wave(560, 4, '#9fd0d8', 'lake7', 0, false);
  for (let i = 0; i < 4; i++) tree(160 + i * 160 + (i > 1 ? 1050 : 0), 700, 0.85 + (i % 2) * 0.15, '#7aa86b', 'kp' + i, '#f3a3bf');
  const R = RNG('pt7'); for (let i = 0; i < 26; i++) { const x = mod(R.r(0, W) + TT * R.r(20, 50), W), y = mod(R.r(0, H) + TT * R.r(40, 80), H); cut(ellipsePts(x, y, 9, 6, R.r(0, 3) + TT, 8), '#f3a3bf', { key: 'pe' + i, sb: 2, sy: 2 }); }
  ground(700, '#b9d99a', 'g7', pat.dots('rgba(255,255,255,0.18)', 3, 26));
  pennants(0, 1920, 30, ['#6b1818', '#f3a3bf', '#ffffff'], 'pn7');
  placeTag('ม.ขอนแก่น · บึงสีฐาน', '#ffe0ea');
  crewIntro(3);
  // gag: a matcha bowl steaming, a felt star map with three ports glowing gold, a fan of fortune cards
  const b = bB('s07'), k = popS(b);
  if (k > 0) {
    cut(rect(1500, 600, 340, 230, 8), '#1f2a55', { key: 'smap', tear: 1.6, pat: pat.dots('rgba(255,255,255,0.18)', 2, 24) });
    [[1560, 680], [1680, 640], [1770, 760], [1620, 780]].forEach(([x, y], i) => { const on = TT > b + 0.6 + i * 0.4; cut(ellipsePts(x, y, on ? 14 : 8, on ? 14 : 8, 0, 12), on ? GOLD : '#7f86a8', { key: 'sm' + i, sb: on ? 10 : 2, shc: on ? 'rgba(255,220,120,0.9)' : undefined }); });
    dashed([[1560, 680], [1680, 640], [1770, 760]], 2.5, 'rgba(255,255,255,0.5)', 'smr', 8, 8);
    mug(1600, 880, 0.75, '#8fbf6a', 'mt7');
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(1760, 960); ctx.rotate(-0.5 + i * 0.28); cut(rect(-26, -90, 52, 84, 6), ['#6D1349', '#22405F', '#E0BE77', '#83905B'][i], { key: 'card' + i, line: '#fbf6ea', lw: 3 }); ctx.restore(); }
  }
  tag('มัทฉะคือชีวิต', 1660, 540, 34, { rot: -0.04, s: popS(b + 0.3) });
}
// 08 · Noom · TU — the green field, the Dome far off, red-yellow bunting; gag: his blue-grey Scottish Fold, tally marks, the "VI" tablet
function foldCat(x, y, s, key) {
  const c = '#9aa8b8';
  cut(ellipsePts(x, y, 70 * s, 56 * s, 0, 24), c, { key: key + 'b' });
  cut(capsulePts(x + 60 * s, y + 30 * s, x + 110 * s, y - 20 * s + Math.sin(TT * 3) * 10 * s, 16 * s), c, { key: key + 't', sb: 3 });
  cut(ellipsePts(x - 10 * s, y - 70 * s, 54 * s, 46 * s, 0, 22), c, { key: key + 'h' });
  cut(ellipsePts(x - 42 * s, y - 100 * s, 18 * s, 10 * s, 0.5, 10), '#7f8da0', { key: key + 'e1', sb: 2 }); cut(ellipsePts(x + 22 * s, y - 100 * s, 18 * s, 10 * s, -0.5, 10), '#7f8da0', { key: key + 'e2', sb: 2 });   // folded ears
  dot(x - 28 * s, y - 72 * s, 8 * s, '#e8c35a'); dot(x + 8 * s, y - 72 * s, 8 * s, '#e8c35a'); dot(x - 28 * s, y - 72 * s, 3.5 * s); dot(x + 8 * s, y - 72 * s, 3.5 * s);
  cut(ellipsePts(x - 10 * s, y - 56 * s, 6 * s, 4 * s, 0, 8), '#e59aa8', { key: key + 'n', shadow: false });
}
function shot8() {
  sky('#cfe8f6', '#f4fbff', 'sk8', 660); cloud(260, 120, 0.8, 'c8a'); cloud(1100, 180, 0.6, 'c8b');
  domeBuilding(1700, 640, 0.6, 'dm8');
  ground(640, '#7fbf6a', 'g8', pat.stripes('rgba(255,255,255,0.12)', 10, 60, 0.2));
  pennants(0, 1920, 30, ['#d8452b', '#f6cf55'], 'pn8');
  for (let i = 0; i < 3; i++) paperPerson(260 + i * 220, 700, 0.35, ['#d8452b', '#f6cf55', '#ffffff'][i], 'np' + i, 'happy');
  placeTag('ม.ธรรมศาสตร์', '#ffe9b8');
  crewIntro(4);
  // gag: the mast with tally marks (waiting for the game since 3,000 years ago), the stone tablet "VI", the cat
  const b = bB('s08'), k = popS(b);
  foldCat(1580, 940, 1, 'cat8');
  if (k > 0) {
    cut(rect(1720, 380, 50, 640, 6), '#8a5a34', { key: 'mast8', pat: pat.grainWood('rgba(60,30,10,0.25)') });
    const n = Math.floor(clamp((TT - b) / 2) * 24); for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), j = i % 5, yy = 430 + g * 70; ink(j < 4 ? [[1728 + j * 9, yy], [1728 + j * 9, yy + 50]] : [[1724, yy + 40], [1764, yy + 10]], { w: 3.5, color: '#2a1d18', key: 'tl' + i }); }
    cut(rect(1500, 700, 150, 160, 12), '#9c9890', { key: 'tab8', pat: pat.dots('rgba(0,0,0,0.12)', 2, 14) }); handText('VI', 1530, 810, 80, '#3a3a3a', { key: 'vi8', weight: 700 });
  }
  tag('18+4', 1100, 300, 46, { rot: 0.06, s: popS(E0 + 1.6) });
}
// 09 · Jai · BU — the diamond building, a film set (BU's studios); gag: asleep in a hammock while others row… then he lights up
function shot9() {
  sky('#d7ecf7', '#ffffff', 'sk9', 700);
  cut([[700, 640], [880, 260], [1060, 640]], '#9fd3e6', { key: 'dmd1', pat: pat.lines('rgba(255,255,255,0.4)', 26) });                       // the diamond building
  cut([[880, 260], [1060, 640], [1180, 420]], '#7fbcd6', { key: 'dmd2', pat: pat.lines('rgba(255,255,255,0.35)', 26) });
  cut([[560, 640], [660, 470], [760, 640]], '#b8e0ee', { key: 'dmd3' });
  ground(640, '#c9d6dc', 'g9', pat.gingham('rgba(255,255,255,0.15)', 30));
  // the film set: a clapperboard, a light on a stand, a camera on legs
  cut(rect(160, 520, 180, 130, 6), '#2a2a2a', { key: 'clap' }); for (let i = 0; i < 4; i++) cut([[160 + i * 45, 520], [190 + i * 45, 520], [175 + i * 45, 490], [145 + i * 45, 490]], i % 2 ? '#ffffff' : '#2a2a2a', { key: 'clp' + i, shadow: false });
  handText('BU · TAKE 1', 176, 600, 26, '#ffffff', { key: 'clt' });
  ink([[430, 760], [470, 460], [510, 760]], { w: 6, color: '#3a3a3a', key: 'ls' }); cut(ellipsePts(470, 440, 60, 44, -0.3, 18), '#f6cf55', { key: 'lh', sb: 14, shc: 'rgba(255,230,140,0.8)' });
  placeTag('ม.กรุงเทพ · รังสิต', '#e2f2fa');
  crewIntro(5);
  // gag: the hammock (zzz until beat B), then sparks of fire all round him — "ตื่นมาเมื่อไหร่ ไฟลุกทันที"
  const b = bB('s09'), wake = VL('s09').t0 + 0.72 * (VL('s09').t1 - VL('s09').t0);
  ink([[1520, 560], [1650, 700], [1800, 560]], { w: 4, color: '#7a4a26', key: 'hm1' });
  cut([[1540, 600], [1780, 600], [1700, 700], [1620, 700]], '#e9c46a', { key: 'hm', pat: pat.stripes('rgba(200,80,60,0.4)', 8, 26, Math.PI / 2) });
  if (TT < wake) { cut(ellipsePts(1660, 610, 34, 30, 0, 16), PAL.skin1, { key: 'jh' }); ink(arcPts(1648, 606, 7, 0.2, Math.PI - 0.2, 6), { w: 3, color: PAL.ink, key: 'je1' }); ink(arcPts(1672, 606, 7, 0.2, Math.PI - 0.2, 6), { w: 3, color: PAL.ink, key: 'je2' }); const z = mod(TT * 20, 40); handText('z', 1700, 560 - z, 36, '#3a3f75', { key: 'jz1' }); handText('Z', 1730, 520 - z, 46, '#3a3f75', { key: 'jz2' }); handText('8 ชม.', 1560, 520, 30, '#3a3f75', { key: 'j8', weight: 600 }); }
  else { const k = popS(wake); for (let i = 0; i < 9; i++) { const fx = FIG.x - 300 + i * 75, f = (0.75 + 0.25 * ((B + i) % 2)) * k * (1 - Math.abs(i - 4) * 0.06), hh = 170 * f, fy = FIG.foot + 10; if (Math.abs(i - 4) < 1.5) continue;
      cut([[fx - 40 * f, fy], [fx - 34 * f, fy - hh * 0.5], [fx - 8 * f, fy - hh * 0.75], [fx, fy - hh], [fx + 14 * f, fy - hh * 0.6], [fx + 38 * f, fy - hh * 0.45], [fx + 40 * f, fy]], '#e0602a', { key: 'fo' + i, sb: 14, shc: 'rgba(255,140,40,0.8)' });
      cut([[fx - 20 * f, fy], [fx - 14 * f, fy - hh * 0.45], [fx, fy - hh * 0.62], [fx + 18 * f, fy - hh * 0.35], [fx + 20 * f, fy]], '#f6cf55', { key: 'fi' + i, shadow: false }); }
    sparkles(FIG.x, FIG.foot - 500, 330, 10, 'emb9', '#ffd27a'); tag('ไฟลุก!', 1660, 420, 50, { rot: -0.05, s: k }); }
  // and the sea he loves, in a porthole
  cut(ellipsePts(1700, 220, 110, 110, 0, 30), '#8a5a34', { key: 'po' }); ctx.save(); trace(ellipsePts(1700, 220, 92, 92, 0, 30), true); ctx.clip(); fullBleed(SEA, 'poS'); wave(240, 10, '#7fc3dd', 'poW', 0.5); ctx.restore();
}
// 10 · Khaofang · KMUTT — orange & yellow, workshop gears, Bang Mod oranges; gag: a market stall of Tyrian purple, laughing customers, coins
function gear(x, y, r, c, key, sp) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(TT * sp); const P = []; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, rr = i % 2 ? r : r * 0.82; P.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
  cut(P, c, { key, sb: 5 }); cut(ellipsePts(0, 0, r * 0.3, r * 0.3, 0, 14), mixHex(c, '#000000', 0.25), { key: key + 'h', shadow: false }); ctx.restore();
}
function shot10() {
  fullBleed('#f6c56b', 'wall10', pat.dots('rgba(255,255,255,0.22)', 5, 48));
  gear(220, 260, 130, '#e0602a', 'g10a', 0.4); gear(400, 150, 80, '#b8923f', 'g10b', -0.65); gear(1760, 200, 110, '#e0602a', 'g10c', -0.35);
  cut(rect(560, 140, 460, 300, 8), '#1d2a44', { key: 'wb10' }); handText('SIT · KMUTT', 600, 220, 44, '#f6cf55', { key: 'wbt', weight: 700 });   // a workshop board
  ink([[600, 260], [700, 330], [800, 290], [960, 380]], { w: 4, color: '#ffffff', key: 'wbl' }); for (let i = 0; i < 4; i++) dot(600 + i * 120, 400, 10, '#f6cf55');
  ground(700, '#c28a4a', 'g10', pat.grainWood('rgba(80,40,10,0.2)'), 4);
  // Bang Mod oranges in a basket
  cut(ellipsePts(240, 820, 130, 50, 0, 24), '#a8743e', { key: 'bk10', pat: pat.gingham('rgba(60,30,10,0.25)', 10) });
  for (let i = 0; i < 9; i++) { const R = RNG('or', i); cut(ellipsePts(150 + i * 22 + R.n(6), 780 - (i % 3) * 20, 28, 26, 0, 16), '#f28c28', { key: 'or' + i, sb: 3 }); dot(150 + i * 22, 760 - (i % 3) * 20, 3, '#3d7c46'); }
  tag('ส้มบางมด', 240, 700, 32, { rot: -0.05, s: popS(E0 + 0.6) });
  placeTag('มจธ. · บางมด', '#fff0c8');
  crewIntro(6);
  // gag: her stall of Tyrian-purple cloth, three laughing paper customers, coins pouring into the pouch
  const b = bB('s10'), k = popS(b);
  if (k > 0) {
    cut(rect(1480, 680, 400, 40, 4), '#7a4a26', { key: 'st10' }); cut(rect(1500, 720, 360, 260, 4), '#a77b4f', { key: 'sb10', pat: pat.grainWood('rgba(60,30,10,0.2)') });
    for (let i = 0; i < 3; i++) cut(rect(1510 + i * 120, 600 - (i % 2) * 20, 100, 90, 6), [PUR, PURL, '#4b1238'][i], { key: 'cl' + i, pat: pat.stripes('rgba(255,255,255,0.12)', 5, 16) });
    for (let i = 0; i < 3; i++) { const hop = Math.abs(Math.sin(TT * 9 + i)) * 10; paperPerson(1560 + i * 120, 470 - hop, 0.32, ['#4c6fb5', '#5aa05a', '#ec7a4f'][i], 'cu' + i, 'wow'); }
    bubble(1590, 330, 'ฮ่าๆๆ', 34, 'ha1', popS(b + 0.5)); bubble(1790, 300, '555', 34, 'ha2', popS(b + 0.9));
    cut(ellipsePts(1820, 940, 50, 44, 0, 20), '#7a5236', { key: 'pouch' });
    for (let i = 0; i < 6; i++) { const t = mod(TT * 2 + i / 6, 1); coin(1820 + Math.sin(i) * 20, 600 + t * 320, 14, 'cn' + i); }
  }
}
// 11 · Turk · UTCC — the sail-shaped building (a ship's sail, like ours), the red bridge, the banyan; gag: hunting for appliances in an ancient market, a rain cloud follows him
function shot11() {
  sky('#cfd9e8', '#f1f4f8', 'sk11', 700);
  cut([[700, 640], [760, 140], [1000, 640]], '#e9eef5', { key: 'sail11', pat: pat.lines('rgba(70,110,170,0.25)', 24) });     // building 24, the sail shape
  cut([[760, 140], [1000, 640], [1080, 640]], '#c8d4e4', { key: 'sail11b' });
  ink([[760, 130], [760, 650]], { w: 6, color: '#7f8aa0', key: 'sail11m' });
  ground(640, '#8fbf7a', 'g11', pat.stripes('rgba(255,255,255,0.12)', 8, 40, 0.2));
  cut([[180, 700], [260, 640], [520, 640], [600, 700], [560, 700], [500, 670], [280, 670], [220, 700]], '#c8302c', { key: 'bridge', pat: pat.stripes('rgba(255,255,255,0.15)', 4, 30, Math.PI / 2) });   // the red bridge
  tree(1700, 700, 1.15, '#3f7f4a', 'sai11'); for (let i = 0; i < 9; i++) ink([[1600 + i * 22, 470], [1600 + i * 22 + Math.sin(TT + i) * 6, 640]], { w: 3, color: '#6b4a2a', key: 'root' + i });   // banyan aerial roots
  placeTag('ม.หอการค้าไทย · ดินแดง', '#e6ecf6');
  crewIntro(7);
  // gag: amphora stalls with no plug in sight; appliance dreams; a private rain cloud
  const b = bB('s11'), k = popS(b);
  if (k > 0) {
    for (let i = 0; i < 4; i++) amphora(1480 + i * 90, 990, 0.9 + (i % 2) * 0.1, ['#c9764a', '#b86a3e'][i % 2], 'am11' + i);
    bubble(1620, 640, 'ปลั๊กอยู่ไหน?', 34, 'plug', popS(b + 0.3));
    cut(ellipsePts(1000, 260, 60, 50, 0, 18), '#ffffff', { key: 'th1', sb: 4 }); cut(ellipsePts(1060, 330, 20, 18, 0, 12), '#ffffff', { key: 'th2', sb: 3 });
    cut(rect(962, 228, 76, 56, 8), '#3a3f4a', { key: 'tv', line: '#7f8aa0', lw: 3 }); cut(rect(972, 236, 56, 38, 4), '#9fd3e6', { key: 'tvs', shadow: false }); ink([[985, 284], [975, 298]], { w: 3, color: '#3a3f4a', key: 'tvl1' }); ink([[1015, 284], [1025, 298]], { w: 3, color: '#3a3f4a', key: 'tvl2' });
  }
  const rk = popS(VL('s11').t0 + 0.8 * (VL('s11').t1 - VL('s11').t0));
  if (rk > 0) { cloud(FIG.x, 120, 0.8 * rk, 'rc11', '#7f8aa0'); const R = RNG('rain'); for (let i = 0; i < 18; i++) { const x = FIG.x - 110 + R.r(0, 220), y = 170 + mod(TT * 600 + R.r(0, 300), 260); ink([[x, y], [x - 4, y + 26]], { w: 3, color: '#5f8fd0', key: 'rd' + i }); } }
}
// =====================================================================
//  ACT 3
// =====================================================================
function shot12() {   // big waves, the ship side-on, all 8 rowing; the camera pans bow → stern
  const L = VL('s12'), u = clamp((TT - E0) / (L.t1 - E0 + 0.3));
  sky('#ffcf99', '#ffe9c9', 'sk12', 600); cut(ellipsePts(1500, 300, 110, 110, 0, 36), '#fff1c2', { key: 'sun12', shadow: false });
  for (let i = 0; i < 4; i++) bird(300 + i * 160, 200 + (i % 2) * 30, 1, 'g12' + i);
  wave(560, 22, '#5aa9c8', 'w12a', 0);
  ctx.save(); ctx.translate(lerp(260, -260, EZ.io(u)), 0);
  bigShip(W / 2, 700, 1.0, 'bs12', { oars: true, shields: [1, 2, 3, 4, 5, 6, 7, 8] });
  ctx.restore();
  wave(780, 30, SEA, 'w12b', 1.1); wave(880, 26, SEAD, 'w12c', 2.3);
  const R = RNG('fm12'); for (let i = 0; i < 20; i++) { const x = mod(R.r(0, W) - TT * 160, W), y = 790 + R.r(-10, 30); cut(ellipsePts(x, y, R.r(10, 22), R.r(6, 10), 0, 10), '#ffffff', { key: 'fm' + i, sb: 2, sy: 2 }); }
}
const EL_NAMES = [['Horse-Head Ship', 'เรือหัวม้า'], ['Polaris', 'ดาวเหนือ'], ['Cedar of Lebanon', 'ซีดาร์'], ['Phoenician Alphabet', 'ตัวอักษร'], ['Mediterranean Wave', 'ทะเล'], ['Murex Shell', 'หอยมูเร็กซ์'], ['Phoenician Coin', 'เหรียญ']];
function shot13() {   // the logo's 7 elements arrive one per line on a parchment laurel, then the 8 crew faces
  fullBleed('#efe2c4', 'pp13', pat.lines('rgba(120,90,50,0.06)', 30));
  cut(ellipsePts(W / 2, 470, 760, 330, 0, 60), '#f6ecd4', { key: 'ov13', tear: 1.8 });
  for (let side = -1; side <= 1; side += 2) for (let i = 0; i < 12; i++) { const a = Math.PI / 2 + side * (0.4 + i * 0.2); cut(rot(ellipsePts(W / 2 + Math.cos(a) * 700, 470 + Math.sin(a) * 300, 34, 13, 0, 12), W / 2 + Math.cos(a) * 700, 470 + Math.sin(a) * 300, a + side * 1.2), '#7f9a5a', { key: 'lf' + side + i, sb: 3, sy: 2 }); }
  const ids = ['s13a', 's13b', 's13c', 's13d', 's13e', 's13f', 's13g'];
  ids.forEach((id, k) => {
    const s = popS(VL(id).t0); if (s <= 0) return; const x = 330 + k * 210, y = 440 + (k % 2 ? 40 : -30), now = TT >= VL(id).t0 && TT < VL(id).t1 + 0.15;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (now ? 1.15 : 1), s * (now ? 1.15 : 1));
    drawAsset('el-0' + (k + 1) + '.png', -100, -100, 200, 200, { fit: 'contain' }); ctx.restore();
    if (now) { tag(EL_NAMES[k][0] + ' — ' + EL_NAMES[k][1], W / 2, 760, 42, { rot: 0.01 }); }
  });
  const h = popS(VL('s13h').t0);
  if (h > 0) for (let i = 0; i < 8; i++) { const x = 500 + i * 131, y = 690; ctx.save(); ctx.translate(x, y); ctx.scale(h, h); cut(ellipsePts(0, 0, 56, 56, 0, 24), PAL.paper, { key: 'fc' + i, line: GOLD, lw: 5 }); trace(ellipsePts(0, 0, 50, 50, 0, 24), true); ctx.clip(); drawAsset('head-0' + (i + 1) + '.png', -54, -50, 108, 108, { fit: 'cover' }); ctx.restore(); }
}
function shot14() {   // the logo lands (the loudest hit), motto on a banner, a glint on the X
  fullBleed(PUR, 'wall14', pat.dots('rgba(224,190,119,0.16)', 4, 40));
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + TT * 0.05; cut([[W / 2, 430], [W / 2 + Math.cos(a - 0.08) * 1400, 430 + Math.sin(a - 0.08) * 1400], [W / 2 + Math.cos(a + 0.08) * 1400, 430 + Math.sin(a + 0.08) * 1400]], i % 2 ? '#7a1d55' : PUR, { key: 'ray' + i, shadow: false, grain: false, shade: false }); }
  pennants(0, 1920, 20, [GOLD, '#ffffff', PURL], 'pn14');
  const s = EZ.back(clamp((TT - E0 - 0.15) / 0.45));
  drawAsset('logo.png', W / 2 - 330 * s, 430 - 330 * s, 660 * s, 660 * s, { fit: 'contain' });
  if (TT > E0 + 0.9) sparkles(W / 2, 330, 60, 5, 'gl14', '#fff6c8');
  const L = VL('s14'); tag('ข้ามขอบฟ้าเพื่อการค้า · ข้ามกาลเวลาได้ด้วยตัวอักษร', W / 2, 880, 46, { rot: -0.01, s: popS(L.t0 + 0.2) });
}
function shot15() {   // sail into the horizon; the sun rises with "21" on it; end card
  const L = VL('s15'), u = clamp((TT - E0) / (L.t1 - E0 + 1.5));
  sky('#f7a76b', '#ffe3a6', 'sk15', 640);
  const sy = lerp(700, 380, EZ.io(u)); cut(ellipsePts(W / 2, sy, 170, 170, 0, 48), '#ffd76a', { key: 'sun15', shadow: false });
  handText('21', W / 2 - handW('21', 150, 700) / 2, sy + 52, 150, '#e0602a', { key: 's21', weight: 700 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + TT * 0.1; ink([[W / 2 + Math.cos(a) * 200, sy + Math.sin(a) * 200], [W / 2 + Math.cos(a) * 250, sy + Math.sin(a) * 250]], { w: 8, color: '#ffd76a', key: 'sr' + i }); }
  wave(640, 8, '#4a9cbc', 'w15a', 0); wave(720, 14, SEA, 'w15b', 1.4);
  const s = lerp(0.6, 0.22, EZ.io(u)); ctx.save(); ctx.translate(lerp(900, 980, u), lerp(760, 650, EZ.io(u))); shipSmall(0, 0, s * 2.2, 'sh15'); ctx.restore();
  wave(880, 18, SEAD, 'w15c', 2.2);
  tag('HOUSE OF PHOENICIAN · YWC21 · เจอกันวันค่าย ⚓', W / 2, 150, 48, { rot: 0.01, s: popS(L.t0 + 1.5) });
}
const SCENES = [shot1, shot2, shot3, shot4, shot5, shot6, shot7, shot8, shot9, shot10, shot11, shot12, shot13, shot14, shot15];
