import { LuCompass } from "react-icons/lu";
import { HeroArt } from "./HeroArt";

const MARQUEE_TEXT =
  "𐤀   SEA CONNECTS US   𐤌   LETTERS LIVE ON   𐤁   THE PHOENICIAN STORY   ";

export function Hero() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-topline">
          <span>THE MEDITERRANEAN, LONG BEFORE US.</span>
          <span>เรื่องเล่าจากชายฝั่งเมดิเตอร์เรเนียน</span>
        </div>
        <div className="hero-heading">
          <h1 className="hero-title">
            Small letters.
            <br />
            <span>Endless horizons.</span>
          </h1>
          <p className="hero-thai">
            อักษรเล็ก ๆ
            <br />
            ที่พาโลกไปไกลกว่าเดิม
          </p>
        </div>
        <div className="hero-bottom">
          <div className="hero-intro">
            <p>
              รู้จัก <strong>ฟินิเชียน</strong> อารยธรรมนักเดินเรือ
              <br />
              ผู้พาตัวอักษรข้ามทะเล และฝากร่องรอย
              <br />
              ไว้ในภาษาที่เราใช้จนถึงวันนี้
            </p>
            <a className="button primary" href="#civilization">
              เริ่มออกเดินทาง <span className="button-line" />
            </a>
            <div className="scroll-hint">
              <span className="scroll-mouse" /> เลื่อนลง
              แล้วปล่อยให้เรื่องราวพาคุณไป
            </div>
          </div>
          <HeroArt />
        </div>
        <div className="hero-foot">
          <span>SAIL. TRADE. WRITE.</span>
          <span>เส้นทางของผู้คน และเส้นทางของภาษา</span>
          <span className="compass" aria-hidden="true">
            <LuCompass size={22} strokeWidth={1.8} />
          </span>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div>
          {MARQUEE_TEXT}
          {MARQUEE_TEXT}
        </div>
      </div>
    </>
  );
}
