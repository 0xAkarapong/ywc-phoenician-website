import { duckBackgroundMusic } from "../../../lib/phoenician-synth";

let activeVoice: HTMLAudioElement | null = null;

/** เล่นเสียงอ่านชื่อตัวอักษรฟินิเชียน + ลดเสียงเพลงประกอบชั่วคราว + แจ้งเตือน Hero3D และฉาก 3D */
export function triggerHeroLetter(index: number, source: "scene" | "sampler" = "scene") {
  if (typeof window === "undefined") return;

  activeVoice?.pause();
  const audio = new Audio(`/audio/letters/${String(index + 1).padStart(2, "0")}.mp3`);
  activeVoice = audio;

  duckBackgroundMusic(true);
  const unduck = () => {
    if (activeVoice === audio) {
      duckBackgroundMusic(false);
    }
  };
  audio.addEventListener("ended", unduck, { once: true });
  audio.addEventListener("error", unduck, { once: true });
  audio.play().catch(unduck);

  window.dispatchEvent(
    new CustomEvent("pho:hero-letter", { detail: { index, source } })
  );
}
