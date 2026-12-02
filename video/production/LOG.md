# LOG — PHO intro (animate 0.4.0 @ 7e5eb56, cut-paper, 16:9 24 fps)

## 2026-12-02 · setup
- Piece scaffolded from the NP AI Video piece: Thai patches (src/thai.js, tools/voice-th.mjs), Mali/Itim fonts, 15 shots = 15 eras timed from VOICE.
- voice/script.json: 22 lines from intro-video-plan.md §3 (shot 13 = one line per logo element). Scratch timing @12 cps = 1:45 (14 cps 1:32, 16 cps 1:22) — longer than the plan's 70s.

## 2026-12-02 · scenes (storyboard)
- Crew shots 4–11 rebuilt as university worlds: a real full-body cut-out (cutouts/person-0N.png, rembg isnet-general-use on portrait_full.png, paper rim baked in) in front of the campus drawn in paper, the Phoenician gag props arriving on beat B (42% into the line).
- Gimmicks checked on the web: KU nonsi, KKU kalapapruek, BU diamond building (studios/cinema), UTCC sail-shaped building 24 + red bridge + banyan, KMUTT orange-yellow + Bang Mod oranges.
- Phoenician shots: Thai map with 7 pins (Bangkok inset), torn onto a Mediterranean chart with the Tyre→Gadir route, Tyre harbour (city, dye vats, cedar, amphorae, crew boarding), rowing ship with the 8 faces on shields, logo payoff, "21" sunrise.
- Subtitles skipped on s01 and s14 (the same words are a big tag on screen; still in the .srt). HAND adds "Noto Sans Phoenician" for the letter rim.
- textcheck PASS (448 frames). Lower thirds now pop in place instead of sliding in from off-frame.

## 2026-12-02 · voice, score, export
- Voice: Zie (bcdIY58WBBzAMmef52NW), eleven_v4 with light audio tags, 1 take per line, ElevenLabs flow "PHO intro – voiceover (Zie)" (3NUQRC2bG6cANZBVHpRc), ≈1,550 credits (starter plan). Takes downloaded in the built-in browser (the shells can't reach elevenlabsusercontent.com) → voice/<id>.mp3. Real timing: 1:59.5.
- Score: sea-shanty in D @104 BPM — act 1 pad + motif, act 2 bass/off-beat groove with a chord per crew member, act 3 riser, a rising chime per logo element, logo hit; gag SFX (pins, paper rip, sea, gulls, fire, coins, rain, cat).
- Export 2,868 frames in 282 s (2 workers); -14.6 LUFS, true peak -1.5 dBFS. Delivered local/03-intro-video/PHO_intro_YWC21.mp4 (crf 22, 66 MB) + .srt.
- review: narration PASS, story arc PASS (logo act loudest), dead beats PASS. Nits: text check flags 1 frame at 5.25 s (the Thai map mid-tear, intended); the loudest 100 ms is the end chime at 117 s, not the logo landing.
