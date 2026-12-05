import Image from "next/image";
import { CultureAccordion } from "./CultureAccordion";

export function Civilization() {
  return (
    <section className="civilization section-pad" id="civilization">
      <div className="section-heading">
        <p className="eyebrow">PEOPLE OF THE SEA</p>
        <h2>
          ก่อนตัวอักษรจะเดินทาง{" "}
          <span className="inline-image" aria-hidden="true" />
          <br />
          ผู้คนออกเรือไปก่อนแล้ว
        </h2>
        <p>
          บนชายฝั่งตะวันออกของทะเลเมดิเตอร์เรเนียน
          <br />
          เมืองท่าเล็ก ๆ เชื่อมโลกเข้าด้วยกันผ่านการค้า
        </p>
      </div>

      <div className="civil-grid">
        <figure className="city-image reveal">
          <Image
            src="/phoenician/assets/tyre.png"
            alt="ภาพจำลองเมืองไทร์บนเกาะ ล้อมด้วยกำแพงและท่าเรือ"
            width={1024}
            height={768}
            sizes="(max-width: 700px) 90vw, 60vw"
          />
          <figcaption>
            <span>TYRE / ไทร์</span>
            <span>ภาพจำลองเมืองท่าในโลกโบราณ</span>
          </figcaption>
        </figure>
        <div className="city-story">
          <span className="glyph story-glyph" aria-hidden="true">
            𐤌
          </span>
          <h3>
            ทะเลไม่ได้กั้น
            <br />
            แต่เชื่อมถึงกัน
          </h3>
          <p>
            ชาวฟินิเชียนอาศัยอยู่บริเวณเลบานอนและชายฝั่งใกล้เคียงในปัจจุบัน
            เมืองสำคัญอย่างไทร์ ไซดอน และบิบลอส ต่างมีการปกครองของตนเอง
          </p>
          <p>
            เครือข่ายการค้าทางทะเลพาสินค้า ช่างฝีมือ
            และรูปแบบการเขียนไปยังชายฝั่งอื่นของเมดิเตอร์เรเนียน
          </p>
          <a className="text-link" href="#voyage">
            ตามรอยการเดินทาง <span>+</span>
          </a>
        </div>
      </div>

      <CultureAccordion />
    </section>
  );
}
