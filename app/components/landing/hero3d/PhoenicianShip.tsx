"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * เรือสินค้าฟินิเชียนแบบ "hippos" (สร้างจาก geometry ล้วน ไม่ใช้ไฟล์โมเดล)
 * อ้างอิงลักษณะจากภาพสลักอัสซีเรีย (Khorsabad) และงานโบราณคดีทางทะเล:
 * - ลำเรือกว้าง ป้อม (ยาว:กว้าง ราว 3:1 แบบเรือสินค้า) ต่อไม้กระดานเป็นแนวยาว
 * - หัวเรือ (stem) ตั้งสูง ปลายเป็นหัวม้า · ท้ายเรือ (stern) โค้งงอนม้วนเข้าหาลำเรือ
 * - เสากระโดงเดียว ใบเรือสี่เหลี่ยมบนคานขวาง มีเชือกรั้งใบ (brails) แนวตั้ง
 * - พายสองข้างช่วยบังคับ · บรรทุกโถแอมโฟรา · ตาที่หัวเรือ
 * แถบสีม่วงไทเรียนบนใบเรือ = สีย้อมขึ้นชื่อของฟินิเชียน
 */

export const SHIP_LENGTH = 4.4;
const L = SHIP_LENGTH / 2; // ครึ่งความยาว
const BEAM = 0.75; // ครึ่งความกว้างที่กลางลำ
const DEPTH = 0.55;

/** ลำเรือ: loft หน้าตัดรูปตัว U ไปตามความยาว ขอบบน (sheer) ยกขึ้นที่หัวและท้าย */
function hullGeometry() {
  const nu = 48;
  const nv = 18;
  const pos: number[] = [];
  const uv: number[] = [];
  for (let i = 0; i <= nu; i++) {
    const u = (i / nu) * 2 - 1; // -1 ท้าย, 1 หัว
    const taper = Math.pow(Math.max(0, 1 - u * u), 0.55);
    const w = BEAM * taper + 0.015;
    const d = DEPTH * (0.35 + 0.65 * Math.pow(Math.max(0, 1 - u * u), 0.35));
    const sheer = 0.32 * Math.pow(Math.abs(u), 2.4);
    for (let j = 0; j <= nv; j++) {
      const a = (j / nv) * Math.PI; // 0 = ขอบซ้าย, PI = ขอบขวา
      const x = u * L;
      const z = -Math.cos(a) * w;
      const y = sheer - Math.sin(a) * d * (1 - 0.15 * Math.cos(a) ** 2);
      pos.push(x, y, z);
      uv.push(i / nu, j / nv);
    }
  }
  const idx: number[] = [];
  for (let i = 0; i < nu; i++)
    for (let j = 0; j < nv; j++) {
      const a = i * (nv + 1) + j;
      const b = a + nv + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** ลายไม้กระดานต่อกันเป็นแนวยาว (canvas texture) */
function plankTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#6e4127";
  ctx.fillRect(0, 0, 512, 256);
  const rows = 9;
  for (let r = 0; r < rows; r++) {
    const y = (r / rows) * 256;
    ctx.fillStyle = r % 2 ? "#74462b" : "#683c23";
    ctx.fillRect(0, y, 512, 256 / rows);
    ctx.fillStyle = "rgba(30,15,8,0.55)";
    ctx.fillRect(0, y, 512, 2);
    for (let k = 0; k < 40; k++) {
      ctx.fillStyle = `rgba(${Math.random() > 0.5 ? "255,220,170" : "40,20,10"},${0.04 + Math.random() * 0.05})`;
      ctx.fillRect(Math.random() * 512, y + Math.random() * (256 / rows), 30 + Math.random() * 90, 1);
    }
    // รอยต่อหัวไม้
    const off = (r * 137) % 512;
    ctx.fillStyle = "rgba(30,15,8,0.5)";
    ctx.fillRect(off, y, 2, 256 / rows);
  }
  // แถบม่วงไทเรียนใต้ขอบเรือ
  ctx.fillStyle = "#6d1349";
  ctx.fillRect(0, 0, 512, 10);
  ctx.fillRect(0, 246, 512, 10);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.repeat.set(2, 1);
  return t;
}

/** ใบเรือผ้าลินินพร้อมแถบม่วงแนวนอน และเชือก brails แนวตั้ง */
function sailTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#efe0bf";
  ctx.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 900; k++) {
    ctx.fillStyle = `rgba(120,90,50,${Math.random() * 0.06})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  // ตะเข็บผืนผ้า
  ctx.fillStyle = "rgba(140,105,60,0.35)";
  for (let y = 32; y < 256; y += 32) ctx.fillRect(0, y, 256, 2);
  // แถบม่วงไทเรียน
  ctx.fillStyle = "#6d1349";
  ctx.fillRect(0, 96, 256, 26);
  ctx.fillStyle = "#8e1c4f";
  ctx.fillRect(0, 134, 256, 10);
  // brails
  ctx.fillStyle = "rgba(70,45,25,0.75)";
  for (let x = 24; x < 256; x += 30) ctx.fillRect(x, 0, 2, 256);
  // อักษร Aleph กลางใบ (ลายเส้น)
  ctx.strokeStyle = "rgba(109,19,73,0.85)";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(98, 196);
  ctx.lineTo(158, 160);
  ctx.moveTo(110, 150);
  ctx.lineTo(150, 214);
  ctx.moveTo(122, 176);
  ctx.lineTo(96, 214);
  ctx.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function sailGeometry() {
  const g = new THREE.PlaneGeometry(2.5, 1.75, 20, 14);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) / 1.25;
    const y = p.getY(i) / 0.875;
    // โป่งรับลม: กลางผืนออกมามากสุด ขอบล่างย้วยกว่าขอบบน (ผูกติดคาน)
    p.setZ(i, 0.42 * (1 - x * x) * (0.55 + 0.45 * (1 - y) / 2) * (1 - 0.25 * y * y));
  }
  g.computeVertexNormals();
  return g;
}

/** เส้นท่อตามโค้ง (เสาหัว/ท้ายเรือ) */
function tube(points: [number, number, number][], r: number, seg = 40) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  return new THREE.TubeGeometry(curve, seg, r, 10, false);
}

/** เชือก: กระบอกบาง ๆ ระหว่างจุดสองจุด */
function Rope({ a, b, r = 0.008 }: { a: [number, number, number]; b: [number, number, number]; r?: number }) {
  const { pos, quat, len } = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const dir = vb.clone().sub(va);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    return { pos: va.add(vb).multiplyScalar(0.5), quat: q, len: dir.length() };
  }, [a, b]);
  return (
    <mesh position={pos} quaternion={quat}>
      <cylinderGeometry args={[r, r, len, 5]} />
      <meshStandardMaterial color="#3a2a1c" roughness={1} />
    </mesh>
  );
}

function Amphora({ position, tilt = 0 }: { position: [number, number, number]; tilt?: number }) {
  const geo = useMemo(() => {
    const pts = [
      [0.0, -0.2], [0.035, -0.19], [0.09, -0.08], [0.105, 0.03], [0.08, 0.11], [0.04, 0.15], [0.035, 0.2], [0.045, 0.21],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 14);
  }, []);
  return (
    <mesh geometry={geo} position={position} rotation-z={tilt}>
      <meshStandardMaterial color="#b4663c" roughness={0.85} />
    </mesh>
  );
}

const OARS = 5;
const STEM_TOP: [number, number, number] = [L + 0.55, 1.55, 0];

export function PhoenicianShip() {
  const hull = useMemo(() => hullGeometry(), []);
  const planks = useMemo(() => plankTexture(), []);
  const sailTex = useMemo(() => sailTexture(), []);
  const sail = useMemo(() => sailGeometry(), []);
  const oars = useRef<(THREE.Group | null)[]>([]);

  const stem = useMemo(() => tube([[L - 0.25, -0.15, 0], [L + 0.05, 0.25, 0], [L + 0.3, 0.75, 0], [L + 0.45, 1.2, 0], STEM_TOP], 0.075), []);
  // ท้ายเรือโค้งงอนขึ้นแล้วม้วนกลับเข้าหาลำเรือ (ทรงหางปลา)
  const stern = useMemo(
    () =>
      tube(
        [[-L + 0.25, -0.15, 0], [-L - 0.05, 0.3, 0], [-L - 0.3, 0.85, 0], [-L - 0.3, 1.3, 0], [-L - 0.05, 1.45, 0], [-L + 0.12, 1.3, 0], [-L + 0.05, 1.15, 0]],
        0.07,
        60,
      ),
    [],
  );
  const gunwale = useMemo(() => {
    const side = (s: number) => {
      const pts: [number, number, number][] = [];
      for (let i = 0; i <= 24; i++) {
        const u = (i / 24) * 1.9 - 0.95;
        const w = BEAM * Math.pow(Math.max(0, 1 - u * u), 0.55) + 0.02;
        pts.push([u * L, 0.32 * Math.pow(Math.abs(u), 2.4) + 0.02, s * w]);
      }
      return tube(pts, 0.03, 60);
    };
    return [side(1), side(-1)];
  }, []);

  const time = useRef(0);

  useFrame((_, delta) => {
    time.current += Math.min(delta, 0.1);
    const t = time.current;
    oars.current.forEach((o, i) => {
      if (!o) return;
      const ph = t * 1.6 + (i % OARS) * 0.15;
      o.rotation.y = (o.userData.side as number) * Math.sin(ph) * 0.35;
      o.rotation.x = (o.userData.side as number) * (0.55 + Math.cos(ph) * 0.12);
    });
  });

  const wood = <meshStandardMaterial color="#5a3420" roughness={0.8} />;

  return (
    <group>
      {/* ลำเรือ */}
      <mesh geometry={hull} castShadow>
        <meshStandardMaterial map={planks} side={THREE.DoubleSide} roughness={0.8} />
      </mesh>
      {/* ดาดฟ้า */}
      <mesh position={[0, -0.06, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[SHIP_LENGTH * 0.78, BEAM * 1.55]} />
        <meshStandardMaterial color="#8a5a36" roughness={0.9} />
      </mesh>
      {gunwale.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial color="#4a2a18" roughness={0.8} />
        </mesh>
      ))}

      {/* หัวเรือ + หัวม้า (hippos) */}
      <mesh geometry={stem}>{wood}</mesh>
      <group position={STEM_TOP} rotation-z={-0.25}>
        <mesh position={[0.14, 0.05, 0]} rotation-z={-1.05}>
          <capsuleGeometry args={[0.085, 0.26, 6, 10]} />
          <meshStandardMaterial color="#b98a3e" metalness={0.35} roughness={0.45} />
        </mesh>
        {[0.04, -0.04].map((z) => (
          <mesh key={z} position={[0.0, 0.2, z]} rotation-z={0.3}>
            <coneGeometry args={[0.03, 0.11, 6]} />
            <meshStandardMaterial color="#b98a3e" metalness={0.35} roughness={0.45} />
          </mesh>
        ))}
        {/* แผงคอ */}
        <mesh position={[-0.05, 0.06, 0]} rotation-z={0.4}>
          <boxGeometry args={[0.05, 0.22, 0.03]} />
          <meshStandardMaterial color="#6d1349" />
        </mesh>
      </group>
      {/* ตาที่หัวเรือ */}
      {[1, -1].map((s) => (
        <mesh key={s} position={[L - 0.18, 0.12, s * 0.2]} rotation-y={s * 0.55}>
          <circleGeometry args={[0.07, 16]} />
          <meshBasicMaterial color="#f2e6cc" side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* ท้ายเรือ */}
      <mesh geometry={stern}>{wood}</mesh>
      {/* พายบังคับท้ายเรือ */}
      {[1, -1].map((s) => (
        <mesh key={s} position={[-L + 0.35, -0.05, s * 0.55]} rotation={[s * 0.35, 0, -0.9]}>
          <boxGeometry args={[1.2, 0.03, 0.12]} />
          {wood}
        </mesh>
      ))}

      {/* เสากระโดง คาน ใบเรือ */}
      <mesh position={[0.15, 1.35, 0]}>
        <cylinderGeometry args={[0.045, 0.06, 2.9, 10]} />
        <meshStandardMaterial color="#3b2416" />
      </mesh>
      <mesh position={[0.15, 2.45, 0]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.03, 0.03, 2.8, 8]} />
        <meshStandardMaterial color="#3b2416" />
      </mesh>
      <mesh geometry={sail} position={[0.22, 1.56, 0]} rotation-y={-Math.PI / 2}>
        <meshStandardMaterial map={sailTex} side={THREE.DoubleSide} roughness={0.95} />
      </mesh>
      <Rope a={[0.15, 2.75, 0]} b={STEM_TOP} />
      <Rope a={[0.15, 2.75, 0]} b={[-L - 0.15, 1.2, 0]} />
      <Rope a={[0.15, 2.45, 1.38]} b={[-0.9, 0.1, 0.62]} />
      <Rope a={[0.15, 2.45, -1.38]} b={[-0.9, 0.1, -0.62]} />

      {/* สินค้า: โถแอมโฟรา */}
      <Amphora position={[1.05, 0.15, 0.22]} tilt={0.15} />
      <Amphora position={[1.05, 0.15, -0.2]} tilt={-0.1} />
      <Amphora position={[1.35, 0.15, 0.02]} />
      <Amphora position={[-0.85, 0.15, 0.15]} tilt={0.1} />
      <Amphora position={[-0.85, 0.15, -0.18]} />

      {/* พาย 2 ข้าง (จังหวะพายพร้อมกัน) */}
      {[1, -1].flatMap((s) =>
        Array.from({ length: OARS }, (_, k) => {
          const x = -0.6 + k * 0.42;
          const u = x / L;
          const w = BEAM * Math.pow(Math.max(0, 1 - u * u), 0.55);
          const i = (s > 0 ? 0 : OARS) + k;
          return (
            <group
              key={i}
              position={[x, 0.06, s * w]}
              userData={{ side: s }}
              ref={(g) => {
                oars.current[i] = g;
              }}
            >
              <mesh position={[0, 0, s * 0.7]} rotation-x={Math.PI / 2}>
                <cylinderGeometry args={[0.014, 0.014, 1.4, 5]} />
                <meshStandardMaterial color="#7a5232" />
              </mesh>
              <mesh position={[0, 0, s * 1.35]}>
                <boxGeometry args={[0.03, 0.02, 0.3]} />
                <meshStandardMaterial color="#7a5232" />
              </mesh>
            </group>
          );
        }),
      )}
    </group>
  );
}
