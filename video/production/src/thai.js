// =====================================================================
//  THAI SUPPORT (Thai patch carried over from NP AI Video) — loaded after kit/morph.js.
//  wrapThai: line breaks at Thai word boundaries (Intl.Segmenter), measured in the hand font.
//  thaiText: multi-line handText (whole strings only: Thai vowels/tone marks must never be drawn glyph by glyph).
//  Subtitles: each VOICE line's `sub` split at its spaces into short chunks, timed by their share of letters,
//  drawn on a paper strip in screen space after every frame; the same chunks feed TIMELINE.narration (-> .srt).
// =====================================================================
const TH_SEG = new Intl.Segmenter('th', { granularity: 'word' });
function wrapThai(str, maxW, size, weight = 400) {
  // Thai marks phrase breaks with spaces: break there first; split a phrase by words only when it alone is too wide
  const fits = (s) => handW(s, size, weight) <= maxW, out = []; let cur = '';
  const pushWords = (ph) => { for (const { segment } of TH_SEG.segment(ph)) { if (cur && !fits(cur + segment)) { out.push(cur); cur = segment; } else cur += segment; } };
  for (const ph of str.split(/\s+/).filter(Boolean)) {
    const next = cur ? cur + ' ' + ph : ph;
    if (fits(next)) cur = next;
    else if (fits(ph)) { if (cur) out.push(cur); cur = ph; }
    else { if (cur) { cur += ' '; } pushWords(ph); }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function thaiText(str, x, y, size, maxW, o = {}) {
  const wt = o.weight ?? 400, lines = wrapThai(str, maxW, size, wt), lh = size * (o.lh ?? 1.5);
  lines.forEach((l, i) => {
    const w = handW(l, size, wt), lx = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x;
    handText(l, lx, y + i * lh, size, o.color ?? PAL.ink, { ...o, weight: wt, key: (o.key ?? str) + '#' + i });
  });
  return lines.length * lh;
}

// ---- subtitles
const SUB = { size: 40, maxW: 1500, maxChars: 52, y: 1080 - 54, on: true, skip: ['s01', 's14'] };
function subChunks() {
  if (typeof VOICE === 'undefined') return [];
  const out = [];
  for (const L of VOICE.lines) {
    const parts = (L.sub || L.text).split(/\s+/).filter(Boolean), chunks = []; let cur = '';
    for (const p of parts) { if (cur && (cur + ' ' + p).length > SUB.maxChars) { chunks.push(cur); cur = p; } else cur = cur ? cur + ' ' + p : p; }
    if (cur) chunks.push(cur);
    const len = (s) => s.replace(/[\sัิ-ฺ็-๎]/g, '').length || 1;   // spoken weight: no marks, no spaces
    const tot = chunks.reduce((a, c) => a + len(c), 0); let t = L.t0;
    for (const c of chunks) { const d = (L.t1 - L.t0) * len(c) / tot; out.push({ t0: +t.toFixed(3), t1: +(t + d).toFixed(3), text: c, line: L.id }); t += d; }
  }
  return out;
}
const SUBS = subChunks();
function drawSubtitle(t) {
  if (!SUB.on) return;
  const c = SUBS.find((s) => t >= s.t0 && t < s.t1 + 0.12); if (!c) return;
  if (SUB.skip.includes(c.line)) return;   // the line is already on screen as a big tag (still in the .srt)
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.font = `600 ${SUB.size}px ${HAND}`;
  const w = Math.min(SUB.maxW, ctx.measureText(c.text).width) + 56, h = SUB.size * 1.55, x = W / 2 - w / 2, y = SUB.y - h + SUB.size * 0.42;
  ctx.fillStyle = 'rgba(30, 22, 18, 0.72)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
  ctx.fillStyle = '#fbf6ea'; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'center';
  ctx.fillText(c.text, W / 2, SUB.y);
  ctx.restore();
}
{
  const rf = window.renderFrame;
  window.renderFrame = function (t, canvas, sub) { const r = rf(t, canvas, sub); ctx = (canvas || document.getElementById('c')).getContext('2d'); drawSubtitle(t); return r; };
}
TIMELINE.narration = SUBS;
