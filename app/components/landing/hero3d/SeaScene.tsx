"use client";

import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { PHOENICIAN_LETTERS } from "../../../data/phoenician-letters";

/**
 * Hero 3D: ทะเลยามเย็น (shader) + เรือฟินิเชียน + ตัวอักษร 22 ตัวลอยวนรอบเรือ
 * - กดตัวอักษร = อ่านชื่อทันที (public/audio/letters) + ส่ง event "pho:hero-letter" ให้ Hero3D ขึ้นชื่อ
 * - เมาส์/นิ้วขยับ = มุมกล้องเอียงตาม · เลื่อนหน้าลง = กล้องลอยขึ้น
 * - หยุดวาดเมื่อ hero พ้นจอ (prop active) · ผู้ใช้ตั้งลดการเคลื่อนไหว = วาดภาพนิ่ง
 */

/** ความสูงคลื่น — สูตรเดียวกับใน vertex shader เพื่อให้เรือโคลงตามคลื่นจริง */
function waveHeight(x: number, z: number, t: number) {
  return (
    0.22 * Math.sin(x * 0.45 + t * 0.8) +
    0.14 * Math.sin(z * 0.7 + t * 1.15) +
    0.07 * Math.sin((x + z) * 1.5 + t * 1.9)
  );
}

const seaVertex = /* glsl */ `
  uniform float uTime;
  varying float vH;
  varying vec3 vWorld;
  float wave(vec2 p, float t) {
    return 0.22 * sin(p.x * 0.45 + t * 0.8)
         + 0.14 * sin(p.y * 0.7 + t * 1.15)
         + 0.07 * sin((p.x + p.y) * 1.5 + t * 1.9);
  }
  void main() {
    vec3 p = position;
    // plane หมุน -90° รอบแกน X: แกน y ของ geometry = -z ของโลก
    vec2 xz = vec2(p.x, -p.y);
    p.z = wave(xz, uTime);
    vH = p.z;
    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const seaFragment = /* glsl */ `
  uniform vec3 uDeep;
  uniform vec3 uCrest;
  uniform vec3 uSun;
  uniform vec3 uFog;
  uniform float uTime;
  varying float vH;
  varying vec3 vWorld;
  void main() {
    float crest = smoothstep(-0.25, 0.4, vH);
    vec3 col = mix(uDeep, uCrest, crest);
    // แถบแสงอาทิตย์สะท้อนบนน้ำ (ตรงกลาง ทอดไปทางขอบฟ้า)
    float lane = exp(-pow(vWorld.x * 0.55, 2.0)) * smoothstep(4.0, -26.0, vWorld.z);
    float glitter = pow(max(0.0, sin(vWorld.x * 9.0 + uTime * 2.0) * sin(vWorld.z * 7.0 - uTime * 1.3)), 6.0);
    col += uSun * lane * (0.35 + glitter * 1.4) * crest;
    // หมอกจางไปทางขอบฟ้า
    float fog = smoothstep(-4.0, -30.0, vWorld.z);
    col = mix(col, uFog, fog);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function Sea() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color("#2a1630") },
      uCrest: { value: new THREE.Color("#7a2a3c") },
      uSun: { value: new THREE.Color("#ffc977") },
      uFog: { value: new THREE.Color("#d9825b") },
    }),
    [],
  );
  useFrame(({ clock }) => {
    if (mat.current) mat.current.uniforms.uTime.value = clock.elapsedTime;
  });
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, -0.6, -8]}>
      <planeGeometry args={[70, 50, 180, 130]} />
      <shaderMaterial ref={mat} uniforms={uniforms} vertexShader={seaVertex} fragmentShader={seaFragment} />
    </mesh>
  );
}

function Sun() {
  return (
    <group position={[0, 1.6, -34]}>
      <mesh>
        <circleGeometry args={[3.2, 64]} />
        <meshBasicMaterial color="#ffd38a" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.1]}>
        <circleGeometry args={[7, 64]} />
        <meshBasicMaterial color="#ffb36b" transparent opacity={0.25} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** ใบเรือโค้งรับลม: plane ที่ดันจุดกลางออกไปข้างหน้า */
function useSailGeometry() {
  return useMemo(() => {
    const g = new THREE.PlaneGeometry(2.1, 1.7, 16, 12);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) / 1.05;
      const y = pos.getY(i) / 0.85;
      pos.setZ(i, 0.35 * (1 - x * x) * (1 - 0.4 * y * y));
    }
    g.computeVertexNormals();
    return g;
  }, []);
}

function Ship({ reduced }: { reduced: boolean }) {
  const ship = useRef<THREE.Group>(null);
  const sail = useSailGeometry();
  const hull = useMemo(() => {
    // ตัวเรือ: รูปตัดด้านข้าง หัว-ท้ายงอนขึ้น แล้ว extrude ให้มีความกว้าง
    const s = new THREE.Shape();
    s.moveTo(-2.1, 0.55);
    s.quadraticCurveTo(-1.7, -0.1, -1.0, -0.32);
    s.lineTo(1.0, -0.32);
    s.quadraticCurveTo(1.8, -0.1, 2.25, 0.75);
    s.lineTo(1.9, 0.3);
    s.lineTo(-1.8, 0.25);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.9, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 });
    g.translate(0, 0, -0.45);
    return g;
  }, []);

  useFrame(({ clock }) => {
    const g = ship.current;
    if (!g) return;
    const t = reduced ? 0 : clock.elapsedTime;
    const x = g.position.x;
    const z = g.position.z;
    g.position.y = -0.55 + waveHeight(x, z, t);
    g.rotation.z = (waveHeight(x + 1, z, t) - waveHeight(x - 1, z, t)) * 0.35;
    g.rotation.x = (waveHeight(x, z + 0.5, t) - waveHeight(x, z - 0.5, t)) * 0.4;
  });

  return (
    <group ref={ship} position={[0, -0.4, -1.5]} rotation-y={-0.95} scale={0.85}>
      <mesh geometry={hull} castShadow>
        <meshStandardMaterial color="#5b3420" roughness={0.75} />
      </mesh>
      {/* แถบสีม่วงไทเรียนรอบลำเรือ */}
      <mesh position={[0, 0.27, 0]}>
        <boxGeometry args={[3.8, 0.08, 1.04]} />
        <meshStandardMaterial color="#6d1349" roughness={0.5} />
      </mesh>
      {/* หัวม้า (สัญลักษณ์เรือ hippos ของฟินิเชียน) ที่หัวเรือ */}
      <mesh position={[2.28, 0.95, 0]} rotation-z={-0.4}>
        <coneGeometry args={[0.13, 0.5, 8]} />
        <meshStandardMaterial color="#b98a3e" metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.55, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 2.7, 10]} />
        <meshStandardMaterial color="#3b2416" />
      </mesh>
      <mesh position={[0, 2.35, 0]} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.035, 0.035, 2.4, 8]} />
        <meshStandardMaterial color="#3b2416" />
      </mesh>
      <mesh geometry={sail} position={[0, 1.5, 0.06]} rotation-y={Math.PI / 2}>
        <meshStandardMaterial color="#f1e2c2" side={THREE.DoubleSide} roughness={0.9} />
      </mesh>
      {/* แถบม่วงบนใบเรือ */}
      <mesh position={[0, 1.5, 0.0]} rotation-y={Math.PI / 2}>
        <planeGeometry args={[0.5, 1.68]} />
        <meshStandardMaterial color="#8e1c4f" side={THREE.DoubleSide} transparent opacity={0.85} />
      </mesh>
    </group>
  );
}

/** วาดตัวอักษรลง canvas → texture (ใช้ฟอนต์ฟินิเชียนของเว็บ) */
function glyphTexture(glyph: string, family: string) {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,214,140,0.55)");
  grad.addColorStop(0.45, "rgba(255,170,90,0.12)");
  grad.addColorStop(1, "rgba(255,170,90,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  ctx.font = `150px ${family}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(255,200,120,0.9)";
  ctx.shadowBlur = 18;
  ctx.fillStyle = "#fff1cf";
  ctx.fillText(glyph, size / 2, size / 2 + 6);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function Glyphs({ family, reduced }: { family: string; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const [hover, setHover] = useState(-1);
  const textures = useMemo(() => PHOENICIAN_LETTERS.map((l) => glyphTexture(l.glyph, family)), [family]);
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures]);
  const sprites = useRef<(THREE.Sprite | null)[]>([]);
  const n = PHOENICIAN_LETTERS.length;

  useFrame(({ clock }) => {
    const t = reduced ? 0 : clock.elapsedTime;
    if (group.current) group.current.rotation.y = t * 0.06;
    sprites.current.forEach((s, i) => {
      if (!s) return;
      const a = (i / n) * Math.PI * 2;
      const r = 4.2 + 0.6 * Math.sin(i * 1.7);
      s.position.set(Math.cos(a) * r, 1.3 + 0.9 * Math.sin(i * 2.3) + 0.25 * Math.sin(t * 0.9 + i), Math.sin(a) * r - 1.5);
      // เด้งตอนกด: ขยายแล้วหดกลับใน ~0.6 วินาที
      const since = (performance.now() - (bump.current[i] ?? -1e9)) / 600;
      const pop = since < 1 ? Math.sin(since * Math.PI) * 0.9 : 0;
      const target = (hover === i ? 1.25 : 0.72) + pop;
      const k = s.scale.x + (target - s.scale.x) * 0.15;
      s.scale.set(k, k, 1);
    });
  });

  // กดตัวอักษร = เล่นเสียงชื่อทันที (ไฟล์ Paxa ที่อัดไว้) + เด้ง + บอก Hero3D ให้ขึ้นชื่อ · ไม่เลื่อนหน้า
  const voice = useRef<HTMLAudioElement | null>(null);
  const bump = useRef<number[]>([]);
  const pick = (i: number) => (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    voice.current?.pause();
    const a = new Audio(`/audio/letters/${String(i + 1).padStart(2, "0")}.mp3`);
    voice.current = a;
    a.play().catch(() => {});
    bump.current[i] = performance.now();
    window.dispatchEvent(new CustomEvent("pho:hero-letter", { detail: { index: i } }));
  };

  return (
    <group ref={group}>
      {PHOENICIAN_LETTERS.map((l, i) => (
        <sprite
          key={l.name}
          ref={(s) => {
            sprites.current[i] = s;
          }}
          scale={[0.72, 0.72, 1]}
          onClick={pick(i)}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHover(i);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHover(-1);
            document.body.style.cursor = "";
          }}
        >
          <spriteMaterial map={textures[i]} transparent depthWrite={false} toneMapped={false} />
        </sprite>
      ))}
    </group>
  );
}

/** จอกว้าง: เลื่อนเรือ+ตัวอักษรไปทางขวา ไม่ให้ทับข้อความ hero ด้านซ้าย · จอแคบ: ถอยลงไปด้านล่าง */
function Stage({ children }: { children: ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ size }) => {
    if (!g.current) return;
    const aspect = size.width / Math.max(1, size.height);
    const x = aspect > 1.2 ? Math.min(3.2, (aspect - 1) * 2.6) : 0;
    const z = aspect > 1.2 ? 0 : -2.5;
    g.current.position.x += (x - g.current.position.x) * 0.2;
    g.current.position.z += (z - g.current.position.z) * 0.2;
  });
  return <group ref={g}>{children}</group>;
}

/** กล้องเอียงตามเมาส์ และลอยขึ้นเมื่อเลื่อนหน้า */
function CameraRig({ reduced }: { reduced: boolean }) {
  // ใช้ camera/pointer จาก state ของ useFrame (three.js object ที่ R3F ให้แก้ทุกเฟรม)
  useFrame(({ camera, pointer }) => {
    const scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    const tx = reduced ? 0 : pointer.x * 0.9;
    const ty = 1.7 + (reduced ? 0 : pointer.y * 0.35) + scroll * 2.2;
    camera.position.x += (tx - camera.position.x) * 0.05;
    camera.position.y += (ty - camera.position.y) * 0.05;
    camera.lookAt(0, 0.9 + scroll * 0.6, -4);
  });
  return null;
}

export default function SeaScene({ active }: { active: boolean }) {
  const [family, setFamily] = useState<string | null>(null);
  // โหลดแบบ ssr:false เท่านั้น จึงอ่าน window ได้ตั้งแต่ตอนสร้าง state
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    // ชื่อฟอนต์จริงที่ next/font ตั้งให้ (มี hash) อยู่ในตัวแปร --font-pho-glyph
    const fam = getComputedStyle(document.documentElement).getPropertyValue("--font-pho-glyph").trim() || "serif";
    const done = () => setFamily(fam);
    document.fonts.load(`150px ${fam}`, PHOENICIAN_LETTERS[0].glyph).then(done, done);
  }, []);

  return (
    <Canvas
      className="sea-canvas"
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.7, 7.5], fov: 45, near: 0.1, far: 120 }}
      frameloop={active && !reduced ? "always" : "demand"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.55} color="#ffd9b0" />
      <directionalLight position={[-3, 4, -10]} intensity={1.6} color="#ffbe7a" />
      <directionalLight position={[4, 3, 6]} intensity={0.5} color="#9fb6ff" />
      <Sun />
      <Sea />
      <Stage>
        <Ship reduced={reduced} />
        {family && <Glyphs family={family} reduced={reduced} />}
      </Stage>
      <CameraRig reduced={reduced} />
    </Canvas>
  );
}
