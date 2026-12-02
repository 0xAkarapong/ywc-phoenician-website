  // =====================================================================
  //  SCORE — a light sea-shanty in D at 104 BPM, quiet under the voice (export ducks it further while Zie speaks).
  //  Act 1: a soft pad + the house motif, map pops, a paper rip, waves and gulls at Tyre.
  //  Act 2: a bass + off-beat pluck groove that changes chord with each crew member; each gag gets its own sound.
  //  Act 3: a riser under the rowing, one chime per logo element (rising), near-silence, then the loudest hit as the logo lands.
  // =====================================================================
  const V = (id) => VL(id), E = ERA_T, T14 = E[13];
  const beatsIn = (t0, t1, step = BEAT) => { const a = []; for (let t = Math.ceil(t0 / step) * step; t < t1; t += step) a.push(+t.toFixed(4)); return a; };
  const MOTIF = [['D4', 0], ['Fs4', E8], ['A4', BEAT], ['D5', BEAT * 1.5], ['A4', BEAT * 2.5], ['B4', BEAT * 3]];
  const motif = (t, vel = 0.12, up = 0) => MOTIF.forEach(([n, dt], i) => pluck(t + dt, nz(n) * 2 ** (up / 12), vel, 0.25 - i * 0.1, 0.7, 2600, 0.35));
  to = 'm';
  // ---- act 1
  pad(0.0, E[2], ['D3', 'A3', 'Fs4'], 0.028, { type: 'triangle', cut: 900, att: 1.2, rel: 0.8 });
  motif(0.3, 0.1);
  pad(E[2], E[3], ['G2', 'D3', 'B3'], 0.03, { type: 'triangle', cut: 800, att: 0.6, rel: 0.6, send: 0.4 });
  drone(E[2], E[3], nz('D2'), 0.02);
  // ---- act 2: chord per crew shot, bass on every beat (root / fifth), plucks on the off-beats
  const CH = [['D', 'A', 'Fs'], ['G', 'D', 'B'], ['A', 'E', 'Cs'], ['D', 'A', 'Fs'], ['B', 'Fs', 'D'], ['G', 'D', 'B'], ['E', 'B', 'G'], ['A', 'E', 'Cs']];
  for (let i = 0; i < 8; i++) {
    const t0 = E[3 + i], t1 = E[4 + i], [r, f, th] = CH[i];
    pad(t0, t1 + 0.05, [r + '3', f + '3', th + '4'], 0.026, { cut: 1100, att: 0.08, rel: 0.25, send: 0.3 });
    beatsIn(t0 + 0.2, t1 - 0.1).forEach((t, k) => { bass(t, nz((k % 2 ? f : r) + '2'), 0.22); if (k % 2 === 1) pluck(t + E8, nz(th + '5'), 0.05, k % 4 === 1 ? 0.3 : -0.3, 0.25, 3000, 0.2); });
  }
  // ---- act 3
  pad(E[11], E[12], ['D3', 'A3', 'D4', 'Fs4'], 0.035, { cut: 1300, att: 0.2, rel: 0.3, send: 0.4, swellTo: 0.05, swellAt: E[12] - 0.5 });
  beatsIn(E[11] + 0.1, E[12] - 0.1, E8).forEach((t, k) => bass(t, nz(k % 4 < 2 ? 'D2' : 'A1'), 0.24));
  pad(E[12], V('s13h').t1 + 0.1, ['D3', 'A3', 'Fs4'], 0.026, { type: 'triangle', cut: 900, att: 0.6, rel: 0.2, send: 0.5 });
  // (near-silence for ~0.5s after "…คือชาวฟินิเชียน") — then the logo: the loudest moment of the piece
  chime(T14 + 0.15, [nz('D5'), nz('A5'), nz('D6'), nz('Fs6')], 0.28); sub(T14 + 0.15, 0.6); bass(T14 + 0.15, nz('D2'), 0.5);
  pad(T14 + 0.15, E[14], ['D3', 'A3', 'D4', 'Fs4', 'A4'], 0.05, { cut: 1800, att: 0.02, rel: 0.6, send: 0.5 });
  pad(E[14], DURATION, ['G3', 'D4', 'B4'], 0.04, { cut: 1300, att: 0.8, rel: 1.6, send: 0.5 });
  motif(E[14] + 0.4, 0.14); motif(E[14] + 0.4 + BEAT * 4, 0.12, 5);
  chime(V('s15').t1 + 0.2, [nz('D5'), nz('A5'), nz('D6')], 0.18);
  to = 's';
  // ---- act 1 sfx: a pop per pin, the paper rip, the sea and gulls
  blip(V('s01').t0 + 0.1, 500, 900, 0.07, 0.05); for (let i = 0; i < 6; i++) blip(V('s01').t0 + 0.35 + i * 0.22, 600 + i * 70, 1000 + i * 70, 0.06, 0.045);
  sweep(E[1] - 0.02, E[1] + 0.6, 0.02, 3000, 600, 0.2); noiseHit(E[1], 0.5, 'highpass', 2500, 1, 0.03, 0.1);                 // the Thai map tears off
  for (let t = E[1] + 0.5; t < E[3]; t += 1.6) noiseHit(t, 1.4, 'lowpass', 600, 0.7, 0.018, Math.sin(t) * 0.4);               // the sea
  for (let i = 0; i < 4; i++) blip(E[2] + 0.6 + i * 0.9, 1800, 1300, 0.12, 0.02);                                              // gulls
  // ---- act 2 sfx: a paper flip into each world, a pop as the person arrives, then each gag
  for (let i = 0; i < 8; i++) { sweep(E[3 + i] - 0.15, E[3 + i] + 0.15, 0.012, 600, 2600, 0); blip(E[3 + i] + 0.15, 400, 800, 0.08, 0.05); }
  const B4 = bB('s04'); blip(B4, 700, 1000, 0.06, 0.04); chime(B4 + 1.3, [nz('A5'), nz('D6'), nz('Fs6')], 0.12);              // the ship gets decorated
  chime(bB('s05'), [nz('B5'), nz('Fs6')], 0.14);                                                                              // Polaris lights up
  for (let i = 0; i < 12; i++) noiseHit(bB('s06') + i * 0.18, 0.04, 'bandpass', 1800, 4, 0.02, 0.2);                        // scrolls pile up
  for (let i = 0; i < 4; i++) blip(bB('s07') + 0.6 + i * 0.4, 1200 + i * 150, 1500 + i * 150, 0.07, 0.03);                  // ports glow gold
  blip(bB('s08') + 0.3, 900, 620, 0.35, 0.05); blip(bB('s08') + 0.75, 820, 560, 0.3, 0.04);                                // the cat
  const wake = V('s09').t0 + 0.72 * (V('s09').t1 - V('s09').t0); sweep(wake - 0.2, wake + 0.4, 0.03, 300, 3000, 0); sub(wake, 0.25);   // fire!
  for (let i = 0; i < 10; i++) blip(bB('s10') + 0.4 + i * 0.16, 2400 - i * 40, 2600 - i * 40, 0.05, 0.03);                   // coins
  const rain = V('s11').t0 + 0.8 * (V('s11').t1 - V('s11').t0); for (let t = rain; t < E[11]; t += 0.05) noiseHit(t, 0.05, 'highpass', 4000, 1, 0.008, Math.sin(t * 9) * 0.3);
  // ---- act 3 sfx: oars and waves, a rising chime per logo element, a glint on the X
  riser(E[11], E[12], 0.03);
  beatsIn(E[11], E[12], BEAT).forEach((t) => noiseHit(t, 0.3, 'lowpass', 500, 0.7, 0.03, 0));
  ['s13a', 's13b', 's13c', 's13d', 's13e', 's13f', 's13g'].forEach((id, k) => chime(V(id).t0 + 0.05, [nz(['D5', 'E5', 'Fs5', 'G5', 'A5', 'B5', 'Cs6'][k])], 0.12));
  chime(V('s13h').t0 + 0.3, [nz('D5'), nz('Fs5'), nz('A5'), nz('D6')], 0.1);
  blip(T14 + 1.0, 2600, 3400, 0.15, 0.04);
  for (let t = E[14]; t < DURATION; t += 1.8) noiseHit(t, 1.6, 'lowpass', 500, 0.7, 0.014, Math.sin(t) * 0.4);
