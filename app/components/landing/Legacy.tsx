import { Fragment } from "react";

const STEPS = [
  { glyph: "𐤀", phoenician: true, label: "PHOENICIAN", note: "Aleph · พยัญชนะ" },
  { glyph: "Α", phoenician: false, label: "GREEK", note: "Alpha · เสียงสระ" },
  { glyph: "A", phoenician: false, label: "LATIN", note: "ผ่านอักษรอีทรัสคัน" },
];

export function Legacy() {
  return (
    <section className="legacy section-pad" id="legacy">
      <p className="eyebrow">LETTERS NEVER STAY STILL</p>
      <h2>
        คุณอาจไม่เคยเขียน <span className="glyph">𐤀</span>
        <br />
        แต่คุณคุ้นเคยกับ <em>A</em>
      </h2>
      <div className="evolution">
        {STEPS.map((step, i) => (
          <Fragment key={step.label}>
            {i > 0 ? <span className="evo-line" /> : null}
            <div>
              <span className={step.phoenician ? "glyph" : undefined}>
                {step.glyph}
              </span>
              <p>{step.label}</p>
              <small>{step.note}</small>
            </div>
          </Fragment>
        ))}
      </div>
      <p className="legacy-copy">
        ชาวกรีกปรับอักษรฟินิเชียนให้เข้ากับภาษาของตน
        และนำบางตัวมาใช้แทนเสียงสระ
        ต่อมาอักษรกรีกส่งอิทธิพลผ่านอีทรัสคันไปสู่อักษรละติน
        เส้นทางเล็ก ๆ นี้จึงยังปรากฏอยู่ในตัวอักษรที่เราเห็นทุกวัน
      </p>
      <a className="button light" href="#alphabet">
        กลับไปค้นพบอีกหนึ่งตัวอักษร <span className="button-line" />
      </a>
    </section>
  );
}
