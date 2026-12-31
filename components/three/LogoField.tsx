"use client";

import { Suspense, useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { logos, type Logo } from "@/lib/logos";

const CARD_W = 1.18;
const CARD_H = 1.48;
const CARD_TEX_W = 512;
const CARD_TEX_H = 640;

type CardSeed = {
  logo: Logo;
  index: number;
  base: [number, number, number];
  rot: [number, number, number];
  phase: number;
  speed: number;
  amp: number;
};

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function makeCardTexture(logo: Logo, index: number) {
  const canvas = document.createElement("canvas");
  canvas.width = CARD_TEX_W;
  canvas.height = CARD_TEX_H;
  const ctx = canvas.getContext("2d")!;
  const accent = `#${logo.hex}`;

  // opaque card body
  roundedRect(ctx, 8, 8, CARD_TEX_W - 16, CARD_TEX_H - 16, 54);
  const grad = ctx.createLinearGradient(0, 0, CARD_TEX_W, CARD_TEX_H);
  grad.addColorStop(0, "#101c2b");
  grad.addColorStop(0.55, "#0a121d");
  grad.addColorStop(1, "#070d15");
  ctx.fillStyle = grad;
  ctx.fill();

  // subtle accent glow behind the mark
  const glow = ctx.createRadialGradient(256, 270, 10, 256, 270, 210);
  glow.addColorStop(0, `${accent}33`);
  glow.addColorStop(1, `${accent}00`);
  ctx.fillStyle = glow;
  roundedRect(ctx, 8, 8, CARD_TEX_W - 16, CARD_TEX_H - 16, 54);
  ctx.fill();

  // border
  roundedRect(ctx, 9, 9, CARD_TEX_W - 18, CARD_TEX_H - 18, 53);
  ctx.lineWidth = 4;
  ctx.strokeStyle = `${accent}66`;
  ctx.stroke();

  // top meta row
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(52, 54, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(234,242,251,0.55)";
  ctx.font = '500 24px ui-monospace, "JetBrains Mono", monospace';
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(`infra/${String(index + 1).padStart(2, "0")}`, 76, 55);
  ctx.textAlign = "right";
  ctx.fillText("DEVOPS", 460, 55);

  // logo mark
  const path = new Path2D(logo.path);
  const size = 176;
  const scale = size / 24;
  ctx.save();
  ctx.translate((CARD_TEX_W - size) / 2, 172);
  ctx.scale(scale, scale);
  ctx.fillStyle = accent;
  ctx.fill(path);
  ctx.restore();

  // label
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#eef5fd";
  ctx.font = '700 38px "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif';
  ctx.fillText(logo.name, CARD_TEX_W / 2, 478);

  // footer line
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(120, 528);
  ctx.lineTo(392, 528);
  ctx.stroke();

  ctx.fillStyle = "rgba(142,160,182,0.8)";
  ctx.font = '500 20px ui-monospace, "JetBrains Mono", monospace';
  ctx.fillText("duke@cloud:~$", CARD_TEX_W / 2, 570);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

// deterministic pseudo random so the layout is stable across renders
function seeded(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const sceneLogos = [
  "aws",
  "docker",
  "kubernetes",
  "terraform",
  "githubactions",
  "prometheus",
  "grafana",
  "linux",
  "ansible",
  "helm",
  "python",
  "jenkins",
  "nginx",
  "argo",
  "git",
  "trivy",
  "supabase",
  "nextdotjs",
];

function Card({
  seed,
  texture,
}: {
  seed: CardSeed;
  texture: THREE.CanvasTexture;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = clock.getElapsedTime();
    mesh.position.y = seed.base[1] + Math.sin(t * seed.speed + seed.phase) * seed.amp;
    mesh.rotation.y = seed.rot[1] + Math.sin(t * 0.24 + seed.phase) * 0.18;
    mesh.rotation.x = seed.rot[0] + Math.cos(t * 0.21 + seed.phase) * 0.07;
    mesh.rotation.z = seed.rot[2] + Math.sin(t * 0.18 + seed.phase) * 0.05;
  });

  return (
    <mesh ref={ref} position={seed.base} rotation={seed.rot}>
      <planeGeometry args={[CARD_W, CARD_H]} />
      <meshBasicMaterial
        map={texture}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        toneMapped={false}
        opacity={0.94}
      />
    </mesh>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 260;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (seeded(i + 1) - 0.5) * 19;
      arr[i * 3 + 1] = (seeded(i + 100) - 0.5) * 11;
      arr[i * 3 + 2] = -8 + seeded(i + 200) * 9;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.018;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#99f6e4"
        size={0.032}
        sizeAttenuation
        transparent
        opacity={0.6}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function WireShape({
  position,
  color,
  radius,
  detail,
  opacity,
}: {
  position: [number, number, number];
  color: string;
  radius: number;
  detail: number;
  opacity: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.05;
    ref.current.rotation.x += delta * 0.02;
  });
  return (
    <mesh ref={ref} position={position}>
      <icosahedronGeometry args={[radius, detail]} />
      <meshBasicMaterial color={color} wireframe transparent opacity={opacity} />
    </mesh>
  );
}

function Scene({ pointer }: { pointer: RefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);
  const size = useThree((state) => state.size);
  const scale = size.width < 640 ? 0.66 : size.width < 1024 ? 0.82 : 1;

  const seeds = useMemo<CardSeed[]>(() => {
    return sceneLogos.map((slug, i) => {
      // spread cards in a wide ring around the centre so text stays readable
      const angle = (i / sceneLogos.length) * Math.PI * 2 + seeded(i + 7) * 0.5;
      const radiusX = 3.1 + seeded(i + 11) * 4.1;
      const radiusY = 1.9 + seeded(i + 13) * 1.7;
      const x = Math.cos(angle) * radiusX;
      const y = Math.sin(angle) * radiusY * 0.86;
      const z = -5.2 + seeded(i + 17) * 5.2;
      const logo = logos.find((l) => l.slug === slug)!;
      return {
        logo,
        index: i,
        base: [x, y, z],
        rot: [
          (seeded(i + 21) - 0.5) * 0.34,
          (seeded(i + 23) - 0.5) * 0.72,
          (seeded(i + 29) - 0.5) * 0.36,
        ],
        phase: seeded(i + 31) * Math.PI * 2,
        speed: 0.3 + seeded(i + 37) * 0.35,
        amp: 0.12 + seeded(i + 41) * 0.16,
      };
    });
  }, []);

  const textures = useMemo(
    () => seeds.map((seed) => makeCardTexture(seed.logo, seed.index)),
    [seeds],
  );

  useEffect(() => {
    return () => {
      textures.forEach((texture) => texture.dispose());
    };
  }, [textures]);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const p = pointer.current;
    const targetY = p.x * 0.15;
    const targetX = -p.y * 0.09;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 2.4, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 2.4, delta);
    g.position.x = THREE.MathUtils.damp(g.position.x, p.x * 0.22, 2, delta);
  });

  return (
    <>
      <fog attach="fog" args={["#05080d", 9.5, 19]} />
      <group ref={group} scale={scale} position={[size.width < 1024 ? 0.3 : 1.1, 0, 0]}>
        {seeds.map((seed, i) => (
          <Card key={seed.logo.slug} seed={seed} texture={textures[i]} />
        ))}
        <Particles />
      </group>
      <WireShape position={[5.4, 1.4, -6.5]} color="#5eead4" radius={3.1} detail={1} opacity={0.1} />
      <WireShape position={[-5.8, -1.8, -7.5]} color="#818cf8" radius={2.6} detail={1} opacity={0.08} />
    </>
  );
}

export default function LogoField({ active = true }: { active?: boolean }) {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: (event.clientY / window.innerHeight) * 2 - 1,
      };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 9], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <Scene pointer={pointer} />
      </Suspense>
    </Canvas>
  );
}
