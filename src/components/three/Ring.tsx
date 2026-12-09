"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MeshRefractionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { boxRise, heroOpen, lidTarget, live, METALS, POSE_KEYS } from "@/lib/live";
import { makeBand, makeHead, makeStone, R, YG } from "./geometry";

// three r187 dropped this shader chunk; drei's refraction shader still #includes it
// (only for equirect maps — we use a cube map, so an empty chunk is enough).
const chunks = THREE.ShaderChunk as unknown as Record<string, string>;
if (chunks.cube_uv_reflection_fragment === undefined) chunks.cube_uv_reflection_fragment = "";

const TAU = Math.PI * 2;
const tmp = new THREE.Color();

// Anatomy label anchors (ring's un-rotated local space, fully exploded).
// The label DOM lives in <RingLabels/>; we project these points onto the screen each frame.
const LABEL_ANCHORS = [
  new THREE.Vector3(0.42, YG + 1.02, 0),
  new THREE.Vector3(0.4, YG + 0.32, 0),
  new THREE.Vector3(R + 0.12, -0.34, 0),
];
const proj = new THREE.Vector3();

export function Stone({ geometry }: { geometry: THREE.BufferGeometry }) {
  const scene = useThree((s) => s.scene);
  const [env, setEnv] = useState<THREE.Texture | null>(null);
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((_, dt) => {
    if (!env && scene.environment) setEnv(scene.environment);
    // drei's material doesn't forward refs, so reach it through the mesh
    const m = mesh.current?.material as { color?: THREE.Color } | undefined;
    if (m?.color) m.color.lerp(tmp.set(live.gemColor), 1 - Math.exp(-5 * dt));
  });

  if (!env) {
    return (
      <mesh ref={mesh} geometry={geometry}>
        <meshPhysicalMaterial
          transmission={1}
          roughness={0}
          ior={2.4}
          thickness={0.5}
          flatShading
        />
      </mesh>
    );
  }

  return (
    <mesh ref={mesh} geometry={geometry}>
      <MeshRefractionMaterial
        envMap={env}
        bounces={3}
        ior={2.42}
        fresnel={0.9}
        aberrationStrength={0.014}
        fastChroma
        toneMapped={false}
        color="white"
      />
    </mesh>
  );
}

export default function Ring() {
  const root = useRef<THREE.Group>(null);
  const spinner = useRef<THREE.Group>(null);
  const band = useRef<THREE.Mesh>(null);
  const head = useRef<THREE.Mesh>(null);
  const stone = useRef<THREE.Group>(null);
  const labels = useRef<HTMLElement[] | null>(null);
  const spinAcc = useRef(0);

  const { bandGeo, headGeo, stoneGeo, gold } = useMemo(
    () => ({
      bandGeo: makeBand(),
      headGeo: makeHead(),
      stoneGeo: makeStone(),
      gold: new THREE.MeshPhysicalMaterial({
        color: METALS[0].color,
        metalness: 1,
        roughness: 0.14,
        clearcoat: 0.25,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.6,
      }),
    }),
    [],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    const cur = live.cur;
    const t = live.target;
    const k = 1 - Math.exp(-dt * (live.reduced ? 12 : 3.4));
    for (const key of POSE_KEYS) cur[key] += (t[key] - cur[key]) * k;

    // scrolling the pinned hero opens the box (see HeroDisplay); the ring then rises from its slot
    const open = heroOpen();
    const rise = boxRise(open);
    const g = root.current!;
    g.visible = live.intro > 0.12 && lidTarget(open) > 0.22;
    g.position.set(cur.x, cur.y - (1 - rise) * 0.55 * cur.s, cur.z);
    g.scale.setScalar(Math.max(0.0001, cur.s));

    // turntable spin; snaps to a clean front angle when spin → 0 (anatomy)
    spinAcc.current += dt * cur.spin * 0.5;
    if (cur.spin < 0.1) {
      const goal = Math.round(spinAcc.current / TAU) * TAU;
      spinAcc.current += (goal - spinAcc.current) * (1 - Math.exp(-dt * 3));
    }
    const px = live.pointer.x;
    const py = live.pointer.y;
    const sp = spinner.current!;
    sp.rotation.x += (cur.rx - py * 0.12 - sp.rotation.x) * k;
    sp.rotation.y = cur.ry + spinAcc.current + px * 0.22;
    sp.rotation.z += (cur.rz - sp.rotation.z) * k;

    const e = cur.explode;
    band.current!.position.y = -0.32 * e;
    head.current!.position.y = 0.4 * e;
    stone.current!.position.y = YG + 1.02 * e;
    stone.current!.rotation.y = state.clock.elapsedTime * 0.35 * e;

    gold.color.lerp(tmp.set(METALS[live.metal].color), 1 - Math.exp(-4 * dt));

    const op = Math.min(1, Math.max(0, (e - 0.72) / 0.25));
    if (!labels.current) labels.current = Array.from(document.querySelectorAll<HTMLElement>(".ring-label"));
    const { width, height } = state.size;
    labels.current.forEach((el, i) => {
      el.style.opacity = String(op);
      if (op <= 0) return;
      proj.copy(LABEL_ANCHORS[i]).applyMatrix4(g.matrixWorld).project(state.camera);
      const x = (proj.x * 0.5 + 0.5) * width;
      const y = (-proj.y * 0.5 + 0.5) * height;
      el.style.transform = `translate3d(${x + (1 - op) * -16}px, ${y}px, 0) translateY(-50%)`;
      // keep the text on screen on narrow phones
      const text = el.lastElementChild as HTMLElement | null;
      if (text) text.style.maxWidth = `${Math.max(96, Math.min(260, width - x - 52))}px`;
    });
  });

  return (
    <group ref={root}>
      <group ref={spinner}>
        <mesh ref={band} geometry={bandGeo} material={gold} />
        <mesh ref={head} geometry={headGeo} material={gold} />
        <group ref={stone} position={[0, YG, 0]}>
          <Stone geometry={stoneGeo} />
        </group>
      </group>
    </group>
  );
}
