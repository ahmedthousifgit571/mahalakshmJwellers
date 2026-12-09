"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import { live, POSE_KEYS, poseFor } from "@/lib/live";
import Ring from "./Ring";
import Kasu from "./Kasu";
import HeroDisplay from "./HeroDisplay";

/** Turns scroll position into a target pose by blending between section anchors. */
function Director() {
  const size = useThree((s) => s.size);
  useFrame(() => {
    const a = live.anchors;
    if (!a.length) return;
    const mobile = size.width / size.height < 0.85;
    const y = window.scrollY;
    let i = 0;
    while (i < a.length - 1 && y >= a[i + 1].y) i++;
    const A = poseFor(a[i].name, mobile);
    if (i === a.length - 1 || y <= a[0].y) {
      for (const k of POSE_KEYS) live.target[k] = A[k];
      return;
    }
    const B = poseFor(a[i + 1].name, mobile);
    const span = Math.max(1, a[i + 1].y - a[i].y);
    let t = Math.min(1, Math.max(0, (y - a[i].y) / span));
    t = t * t * (3 - 2 * t);
    for (const k of POSE_KEYS) live.target[k] = A[k] + (B[k] - A[k]) * t;
  });
  return null;
}

/** Studio lighting baked into an environment map — this is what makes gold look like gold. */
export function Studio({ background = "#060504" }: { background?: string }) {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={[background]} />
      <Lightformer form="rect" intensity={4} color="#fff4e2" position={[0, 5, -1]} scale={[10, 3, 1]} />
      <Lightformer form="rect" intensity={2.6} position={[-5, 1, 1]} scale={[2.5, 9, 1]} />
      <Lightformer form="rect" intensity={2.6} position={[5, 1, 1]} scale={[2.5, 9, 1]} />
      <Lightformer form="ring" intensity={3.5} color="#ffe0ad" position={[2, 2.5, 6]} scale={2.5} />
      <Lightformer form="rect" intensity={8} position={[-2.5, 3, 6]} scale={[1, 1, 1]} />
      <Lightformer form="rect" intensity={1.4} color="#ffc979" position={[0, -5, 2]} scale={[12, 2, 1]} />
    </Environment>
  );
}

/** A warm light that follows the cursor so reflections slide across the metal. */
function CursorLight() {
  const ref = useRef<THREE.PointLight>(null);
  useFrame((_, dt) => {
    const l = ref.current!;
    const k = 1 - Math.exp(-dt * 3);
    l.position.x += (live.pointer.x * 3.5 - l.position.x) * k;
    l.position.y += (live.pointer.y * 2.2 + 0.5 - l.position.y) * k;
  });
  return <pointLight ref={ref} position={[0, 0.5, 3]} intensity={14} distance={14} decay={2} color="#fff0d2" />;
}

/** Gold dust drifts only over the velvet sections. */
function Dust() {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) ref.current.visible = live.cur.dust > 0.5;
  });
  return (
    <group ref={ref}>
      <Sparkles count={60} scale={[9, 5, 3]} size={2} speed={0.22} opacity={0.5} color="#e8c77e" noise={0.6} />
    </group>
  );
}

export default function Scene() {
  // phones: cap pixel density and skip multisampling in the bloom pass
  const phone = typeof window !== "undefined" && (matchMedia("(pointer: coarse)").matches || innerWidth < 760);
  return (
    <div className="scene-layer" aria-hidden>
      <Canvas
        dpr={[1, phone ? 1.5 : 1.75]}
        camera={{ position: [0, 0, 6], fov: 32, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.NeutralToneMapping;
          gl.toneMappingExposure = 1.08;
          gl.setClearColor(0x000000, 0);
        }}
      >
        <Director />
        <Studio />
        <ambientLight intensity={0.12} />
        <CursorLight />
        <Ring />
        <HeroDisplay />
        <Kasu />
        <Dust />
        <EffectComposer multisampling={phone ? 0 : 4}>
          <Bloom mipmapBlur luminanceThreshold={0.92} luminanceSmoothing={0.15} intensity={0.45} radius={0.5} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
