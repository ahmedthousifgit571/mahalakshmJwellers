"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { HERO_BOX, heroOpen, lidTarget, live } from "@/lib/live";
import { LOTUS_PATHS, makeCoinTexture } from "./geometry";

/* ───────────────────────────── materials ───────────────────────────── */

export function useMaterials() {
  return useMemo(() => {
    const gold = new THREE.MeshPhysicalMaterial({
      color: "#f3c46a",
      metalness: 1,
      roughness: 0.18,
      clearcoat: 0.2,
      envMapIntensity: 1.5,
    });
    const velvet = new THREE.MeshPhysicalMaterial({
      color: "#240509",
      roughness: 0.95,
      sheen: 1,
      sheenRoughness: 0.5,
      sheenColor: new THREE.Color("#7c2433"),
      envMapIntensity: 0.6,
    });
    const cushion = new THREE.MeshPhysicalMaterial({
      color: "#360a12",
      roughness: 0.95,
      sheen: 1,
      sheenRoughness: 0.42,
      sheenColor: new THREE.Color("#a3404f"),
      envMapIntensity: 0.5,
    });
    const satin = new THREE.MeshPhysicalMaterial({
      color: "#d9cfb8",
      roughness: 0.3,
      clearcoat: 0.6,
      clearcoatRoughness: 0.25,
      sheen: 0.7,
      sheenColor: new THREE.Color("#ffffff"),
      envMapIntensity: 0.7,
    });
    const pendantGold = gold.clone();
    pendantGold.roughness = 0.3;
    const coin = gold.clone();
    coin.bumpMap = makeCoinTexture();
    coin.bumpScale = 3;
    const ruby = new THREE.MeshPhysicalMaterial({
      color: "#a3081f",
      roughness: 0.04,
      clearcoat: 1,
      ior: 1.76,
      envMapIntensity: 2.2,
    });
    const pearl = new THREE.MeshPhysicalMaterial({
      color: "#f1ebe0",
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      iridescence: 0.55,
      iridescenceIOR: 1.6,
      sheen: 0.6,
      sheenColor: new THREE.Color("#ffe6f0"),
      envMapIntensity: 1.6,
    });
    return { gold, pendantGold, velvet, cushion, satin, coin, ruby, pearl };
  }, []);
}
export type Mats = ReturnType<typeof useMaterials>;

/** Lotus from the logo paths, extruded. Centred, petal tip toward +Y, facing +Z. */
function lotusGeometry(scale: number, depth: number, bevel: boolean) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg">${LOTUS_PATHS.slice(0, 5)
    .map((d) => `<path d="${d}"/>`)
    .join("")}</svg>`;
  const shapes = new SVGLoader().parse(svg).paths.flatMap((p) => SVGLoader.createShapes(p));
  const geo = new THREE.ExtrudeGeometry(shapes, {
    depth,
    bevelEnabled: bevel,
    bevelThickness: 1.6,
    bevelSize: 1.1,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geo.rotateX(Math.PI); // SVG y-down → three y-up (a rotation, so the winding stays valid)
  geo.scale(scale, scale, scale);
  geo.computeBoundingBox();
  const b = geo.boundingBox!;
  geo.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, -(b.min.z + b.max.z) / 2);
  geo.computeBoundingBox();
  return geo;
}

/* ───────────────────────────── the ring box ───────────────────────────── */

// box units (scaled by HERO_BOX.*.s): origin at the centre of the base's top
const W = 2.2;
const D = 1.5;
const BASE_H = 0.85;
const LID_H = 0.42;
const OPEN = -1.86; // ≈ 107°

function softShadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  r.addColorStop(0, "rgba(0,0,0,0.75)");
  r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/** World-units offset of the hero display: 0 while the hero is pinned, then it scrolls away. */
function displayOffset(pxToWorld: number) {
  return Math.max(0, window.scrollY - live.heroPin) * pxToWorld;
}

function RingBox({ mats, mobile }: { mats: Mats; mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const k = useRef(0);
  const spring = useRef({ a: 0, v: 0 });

  const geo = useMemo(() => {
    const base = new RoundedBoxGeometry(W, BASE_H, D, 5, 0.09);
    base.translate(0, -BASE_H / 2, 0);
    const lidShell = new RoundedBoxGeometry(W, LID_H, D, 5, 0.09);
    lidShell.translate(0, LID_H / 2, D / 2);
    // padded satin lining, with the shop's lotus stamped in gold foil near the top
    const lining = new RoundedBoxGeometry(W - 0.18, 0.1, D - 0.18, 6, 0.05);
    lining.translate(0, -0.03, D / 2);
    const stamp = lotusGeometry(0.0036, 0.4, false);
    stamp.rotateX(Math.PI / 2);
    stamp.translate(0, -0.083, D * 0.8);
    // two padded rolls with a slit between them, along the box's width
    const roll = new RoundedBoxGeometry(W - 0.18, 0.3, (D - 0.18) / 2 - 0.02, 6, 0.14);
    const rollFront = roll.clone().translate(0, -0.12, (D - 0.18) / 4 + 0.012);
    const rollBack = roll.clone().translate(0, -0.12, -(D - 0.18) / 4 - 0.012);
    // thin gold lip around the opening
    const lip = new THREE.BoxGeometry(W - 0.1, 0.022, 0.022);
    const lipSide = new THREE.BoxGeometry(0.022, 0.022, D - 0.1);
    const clasp = new RoundedBoxGeometry(0.26, 0.11, 0.04, 3, 0.015);
    clasp.translate(0, LID_H * 0.45, D + 0.005);
    return { base, lidShell, lining, stamp, rollFront, rollBack, lip, lipSide, clasp, shadow: softShadowTexture() };
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const cfg = mobile ? HERO_BOX.mobile : HERO_BOX.desktop;
    const pxToWorld = state.viewport.height / state.size.height;
    const off = displayOffset(pxToWorld);
    g.visible = off < 4;
    if (!g.visible) return;
    const dt = Math.min(delta, 0.1);
    k.current = 1 - Math.exp(-dt * 3.4);
    // entrance after the loader: the closed box settles into place
    const intro = 1 - Math.pow(1 - live.intro, 3);
    g.position.set(cfg.x, cfg.y + off - (1 - intro) * 0.35, 0);
    g.scale.setScalar(cfg.s * (0.9 + 0.1 * intro));
    g.rotation.x += (HERO_BOX.rx - live.pointer.y * 0.12 - g.rotation.x) * k.current;
    g.rotation.y = HERO_BOX.ry + live.pointer.x * 0.22;
    // the lid follows scroll through a spring, so a quick flick swings it a little past and back
    const sp = spring.current;
    const target = OPEN * lidTarget(heroOpen());
    sp.v += (target - sp.a) * 120 * dt;
    sp.v *= Math.exp(-13 * dt);
    sp.a += sp.v * dt;
    lid.current!.rotation.x = Math.max(OPEN - 0.12, Math.min(0, sp.a));
  });

  return (
    <group ref={group}>
      <mesh geometry={geo.base} material={mats.velvet} />
      <mesh geometry={geo.rollFront} material={mats.cushion} />
      <mesh geometry={geo.rollBack} material={mats.cushion} />
      <mesh geometry={geo.lip} material={mats.gold} position={[0, 0.005, D / 2 - 0.05]} />
      <mesh geometry={geo.lip} material={mats.gold} position={[0, 0.005, -D / 2 + 0.05]} />
      <mesh geometry={geo.lipSide} material={mats.gold} position={[W / 2 - 0.05, 0.005, 0]} />
      <mesh geometry={geo.lipSide} material={mats.gold} position={[-W / 2 + 0.05, 0.005, 0]} />
      {/* hinge along the back edge */}
      <group ref={lid} position={[0, 0, -D / 2]}>
        <mesh geometry={geo.lidShell} material={mats.velvet} />
        <mesh geometry={geo.lining} material={mats.satin} />
        <mesh geometry={geo.stamp} material={mats.gold} />
        <mesh geometry={geo.clasp} material={mats.gold} />
      </group>
      <mesh rotation-x={-Math.PI / 2} position={[0, -BASE_H - 0.01, 0.05]} renderOrder={-1}>
        <planeGeometry args={[W * 1.9, D * 2]} />
        <meshBasicMaterial map={geo.shadow} transparent depthWrite={false} opacity={0.85} />
      </mesh>
    </group>
  );
}

/* ───────────────────────────── pendants ───────────────────────────── */

export type Kind = "lotus" | "kasu" | "manga" | "drop";
type PendantDef = { x: number; end: number; z: number; kind: Kind; scale?: number };

const TOP = 2.35; // chains are fixed above the top edge of the screen
const PENDANT_H = 0.34; // tallest pendant, world units

/**
 * Phones: the box sits at the top, so one pendant hangs either side of it.
 * The nav sits above the 3D layer, so chains passing behind it never hide its text.
 */
function fitPhone(W: number, H: number, k: number): PendantDef[] {
  const b = HERO_BOX.mobile;
  const half = (1.22 * b.s) / k; // box half-width in px, incl. its turn
  const boxL = W / 2 + b.x / k - half;
  const boxR = W / 2 + b.x / k + half;
  const boxMid = H / 2 - (b.y + 0.2 * b.s) / k;
  const nav = document.querySelector<HTMLElement>(".nav")?.getBoundingClientRect();
  const top = (nav?.bottom ?? 70) + 10;
  const pendW = 0.27 / k; // widest pendant at full size, px
  const wx = (px: number) => (px - W / 2) * k;
  const wy = (px: number) => (H / 2 - px) * k;
  const out: PendantDef[] = [];
  const zones: [number, number, Kind, number][] = [
    [10, boxL - 4, "kasu", 0.85],
    [boxR + 4, W - 10, "lotus", 0.55],
  ];
  for (const [a, c, kind, depth] of zones) {
    const width = c - a;
    if (width < pendW * 0.45) continue;
    const scale = Math.min(0.85, width / pendW);
    const endPx = top + depth * Math.max(0, boxMid - top - (0.34 / k) * scale);
    out.push({ x: wx((a + c) / 2), end: wy(endPx), z: 0.25, kind, scale });
  }
  return out;
}

/**
 * Where the pendants may hang, measured from the page so it works on any screen:
 *  - never over the headline block (title, intro line, buttons)
 *  - chains pass between the nav items, never across their text
 *  - beside the headline they can drop deep; above the ring box they stay short
 */
function fitLayout(viewportH: number): PendantDef[] {
  const W = innerWidth;
  const H = innerHeight;
  const k = viewportH / H; // world units per px
  if (W / H < 0.85) return fitPhone(W, H, k);
  const wx = (px: number) => (px - W / 2) * k;
  const wy = (px: number) => (H / 2 - px) * k;
  const px = (worldX: number) => W / 2 + worldX / k;

  const stage = document.querySelector<HTMLElement>(".hero__stage");
  const block = document.querySelector<HTMLElement>(".hero__inner");
  const nav = document.querySelector<HTMLElement>(".nav");
  if (!stage || !block || !nav) return [];
  const stageTop = stage.getBoundingClientRect().top;

  // right edge of the headline block's actual content
  const content = Array.from(block.children) as HTMLElement[];
  const blockLeft = Math.min(...content.map((c) => c.getBoundingClientRect().left));
  const blockRight = Math.max(
    ...content.map((c) => {
      const r = document.createRange();
      r.selectNodeContents(c);
      return r.getBoundingClientRect().right;
    }),
  );
  const blockTop = block.getBoundingClientRect().top - stageTop;

  // chain must not cross any nav text or button
  const navItems = Array.from(nav.querySelectorAll<HTMLElement>("a"))
    .map((a) => a.getBoundingClientRect())
    .filter((r) => r.width > 0);
  const navBottom = nav.getBoundingClientRect().bottom;
  const onNav = (x: number) => navItems.some((r) => x > r.left - 12 && x < r.right + 12);

  // the ring box, from its configuration
  const b = HERO_BOX.desktop;
  const boxL = px(b.x - 1.28 * b.s);
  const boxR = px(b.x + 1.28 * b.s);
  const lidTopPx = H / 2 - (b.y + 1.78 * b.s) / k;

  const pendPx = PENDANT_H / k;
  const top = navBottom + 28;
  const deepMax = Math.max(top, Math.min(H * 0.52, blockTop - 24) - pendPx);
  const shortMax = Math.max(top, lidTopPx - pendPx * 1.05);

  // candidate x positions, every 4px
  const free: number[] = [];
  const overBox: number[] = [];
  for (let x = 40; x < W - 40; x += 4) {
    if (onNav(x)) continue;
    if (x > blockLeft - 30 && x < blockRight + 36) continue; // over the headline
    if (x > boxL && x < boxR) overBox.push(x);
    else if (x > blockRight) free.push(x);
  }

  // spread up to three deep pendants across the free space, keep 80px apart
  const picks: { x: number; deep: boolean }[] = [];
  const take = (pool: number[], n: number, deep: boolean) => {
    if (!pool.length) return;
    for (let i = 0; i < n; i++) {
      const target = pool[Math.floor(((i + 0.5) / n) * pool.length)];
      const best = pool.reduce((a, c) =>
        Math.abs(c - target) < Math.abs(a - target) && picks.every((p) => Math.abs(p.x - c) > 80) ? c : a,
      );
      if (picks.every((p) => Math.abs(p.x - best) > 80)) picks.push({ x: best, deep });
    }
  };
  take(free, Math.min(3, Math.max(1, Math.floor(free.length * 4 / 110))), true);
  take(overBox, 4 - picks.length, false);
  picks.sort((a, c) => a.x - c.x);

  const kinds: Kind[] = ["kasu", "lotus", "manga", "drop"];
  const depth = [0.55, 1, 0.25, 0.7];
  const zs = [-0.2, 0.1, -0.25, 0.15];
  return picks.map((p, i) => {
    const max = p.deep ? deepMax : shortMax;
    const endPx = top + depth[i % 4] * (max - top);
    return { x: wx(p.x), end: wy(endPx), z: zs[i % 4], kind: kinds[i % 4] };
  });
}

function bail(mats: Mats) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.0055, 10, 28), mats.gold);
  m.rotation.y = Math.PI / 2;
  m.position.y = -0.012;
  return m;
}

/** Each pendant hangs from its local origin (the bail) and extends downward (-Y). */
export function makePendant(kind: Kind, mats: Mats) {
  const g = new THREE.Group();
  g.add(bail(mats));
  if (kind === "lotus") {
    const geo = lotusGeometry(0.0034, 3, true);
    const h = geo.boundingBox!.max.y - geo.boundingBox!.min.y;
    geo.translate(0, -0.03 - h / 2, 0);
    g.add(new THREE.Mesh(geo, mats.pendantGold));
    const seed = new THREE.Mesh(new THREE.SphereGeometry(0.018, 20, 16), mats.ruby);
    seed.position.set(0, -0.03 - h * 0.62, 0.03);
    g.add(seed);
  } else if (kind === "kasu") {
    const coin = new THREE.CylinderGeometry(0.12, 0.12, 0.018, 64);
    coin.rotateX(Math.PI / 2);
    coin.rotateZ(Math.PI / 2);
    const m = new THREE.Mesh(coin, mats.coin);
    m.position.y = -0.03 - 0.12;
    g.add(m);
  } else if (kind === "manga") {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.bezierCurveTo(0.1, -0.02, 0.15, -0.13, 0.12, -0.21);
    s.bezierCurveTo(0.09, -0.3, -0.01, -0.33, -0.07, -0.28);
    s.bezierCurveTo(-0.13, -0.23, -0.11, -0.13, -0.05, -0.09);
    s.bezierCurveTo(-0.01, -0.06, 0.02, -0.035, 0, 0);
    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.02,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 4,
      curveSegments: 24,
    });
    geo.translate(0, -0.03, -0.01);
    g.add(new THREE.Mesh(geo, mats.pendantGold));
    const stone = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), mats.ruby);
    stone.scale.set(0.05, 0.068, 0.025);
    stone.position.set(0.025, -0.03 - 0.19, 0.03);
    stone.rotation.z = -0.35;
    g.add(stone);
  } else {
    // a pearl drop in a gold cap
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.03, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mats.gold);
    cap.position.y = -0.045;
    g.add(cap);
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), mats.pearl);
    pearl.scale.set(0.058, 0.074, 0.058);
    pearl.position.y = -0.045 - 0.06;
    g.add(pearl);
  }
  return g;
}

/* rope physics (Verlet) */
const N = 20;
const GRAV = new THREE.Vector3(0, -7, 0);
const LINK_SPACING = 0.034;

type Rope = {
  anchor: THREE.Vector3;
  seg: number;
  pts: THREE.Vector3[];
  prev: THREE.Vector3[];
  pendant: THREE.Group;
  phase: number;
  links: number;
};

function makeRope(def: PendantDef, mats: Mats, i: number): Rope {
  const anchor = new THREE.Vector3(def.x, TOP, def.z);
  const len = TOP - def.end;
  const pts = Array.from({ length: N + 1 }, (_, j) => new THREE.Vector3(def.x, TOP - (len * j) / N, def.z));
  const pendant = makePendant(def.kind, mats);
  pendant.scale.setScalar(def.scale ?? 1);
  return {
    anchor,
    seg: len / N,
    pts,
    prev: pts.map((p) => p.clone()),
    pendant,
    phase: i * 1.7,
    links: Math.floor(len / LINK_SPACING),
  };
}

const tmp = new THREE.Vector3();
const dir = new THREE.Vector3();
const DOWN = new THREE.Vector3(0, -1, 0);
const UP = new THREE.Vector3(0, 1, 0);
const q = new THREE.Quaternion();
const qTwist = new THREE.Quaternion();
const dummy = new THREE.Object3D();

function Pendants({ mats }: { mats: Mats }) {
  const group = useRef<THREE.Group>(null);
  const links = useRef<THREE.InstancedMesh>(null);
  const lastPointer = useRef(new THREE.Vector2(0, 0));
  const lastOff = useRef(0);
  const acc = useRef(0);
  const size = useThree((s) => s.size);
  const viewportH = useThree((s) => s.viewport.height);
  const [layout, setLayout] = useState<PendantDef[]>([]);

  useEffect(() => {
    const fit = () => setLayout(fitLayout(viewportH));
    fit();
    document.fonts?.ready.then(fit);
    const t = setTimeout(fit, 400);
    return () => clearTimeout(t);
  }, [size.width, size.height, viewportH]);

  const ropes = useMemo(() => layout.map((d, i) => makeRope(d, mats, i)), [layout, mats]);
  const total = ropes.reduce((n, r) => n + r.links, 0);
  const linkGeo = useMemo(() => {
    const g = new THREE.TorusGeometry(0.0115, 0.0034, 6, 16);
    g.scale(1, 1.5, 1); // oval link, long axis on Y
    return g;
  }, []);

  useEffect(() => {
    const grp = group.current!;
    ropes.forEach((r) => grp.add(r.pendant));
    return () => ropes.forEach((r) => grp.remove(r.pendant));
  }, [ropes]);

  useFrame((state, delta) => {
    const grp = group.current;
    if (!grp) return;
    const pxToWorld = state.viewport.height / state.size.height;
    const off = displayOffset(pxToWorld);
    grp.position.y = off;
    grp.visible = off < 4.5;
    if (!grp.visible) return;

    const time = state.clock.elapsedTime;
    // pointer in world units, relative to the scrolled group
    const pw = new THREE.Vector2((live.pointer.x * state.viewport.width) / 2, (live.pointer.y * state.viewport.height) / 2 - off);
    const pv = pw.clone().sub(lastPointer.current);
    lastPointer.current.copy(pw);
    const sv = off - lastOff.current; // the display moving up the page
    lastOff.current = off;

    // fixed-step simulation
    acc.current = Math.min(acc.current + Math.min(delta, 0.1), 0.05);
    const STEP = 1 / 120;
    while (acc.current >= STEP) {
      acc.current -= STEP;
      for (const r of ropes) {
        for (let j = 1; j <= N; j++) {
          const p = r.pts[j];
          const pr = r.prev[j];
          tmp.copy(p).sub(pr).multiplyScalar(0.986); // velocity with damping
          pr.copy(p);
          p.add(tmp);
          // gravity + a slow breeze so nothing is ever quite still
          p.x += (GRAV.x + Math.sin(time * 0.55 + r.phase + j * 0.05) * 0.18) * STEP * STEP;
          p.y += GRAV.y * STEP * STEP;
          p.z += Math.cos(time * 0.4 + r.phase) * 0.14 * STEP * STEP;
          // the cursor brushes the chains as it passes
          const dx = p.x - pw.x;
          const dy = p.y - pw.y;
          const near = Math.exp(-(dx * dx + dy * dy) / 0.12);
          if (near > 0.01) {
            p.x += pv.x * near * 0.06;
            p.z += Math.abs(pv.x) * near * 0.03;
          }
          // scrolling lifts the whole display, so pendants lag and sway a little
          p.z += sv * 0.06 * (j / N);
        }
        for (let it = 0; it < 14; it++) {
          r.pts[0].copy(r.anchor);
          for (let j = 0; j < N; j++) {
            const a = r.pts[j];
            const b = r.pts[j + 1];
            tmp.copy(b).sub(a);
            const dist = tmp.length() || 1e-6;
            const diff = (dist - r.seg) / dist;
            if (j === 0) b.addScaledVector(tmp, -diff);
            else {
              a.addScaledVector(tmp, diff * 0.5);
              b.addScaledVector(tmp, -diff * 0.5);
            }
          }
        }
      }
    }

    // place links along each rope and hang the pendant from the last point
    let li = 0;
    for (const r of ropes) {
      for (let k = 0; k < r.links; k++) {
        const d = k * LINK_SPACING + LINK_SPACING * 0.5;
        const sIdx = Math.min(N - 1, Math.floor(d / r.seg));
        const f = (d - sIdx * r.seg) / r.seg;
        const a = r.pts[sIdx];
        const b = r.pts[sIdx + 1];
        dummy.position.copy(a).lerp(b, f);
        dir.copy(b).sub(a).normalize();
        q.setFromUnitVectors(UP, dir);
        qTwist.setFromAxisAngle(UP, k % 2 ? Math.PI / 2 : 0);
        dummy.quaternion.copy(q).multiply(qTwist);
        dummy.updateMatrix();
        links.current!.setMatrixAt(li++, dummy.matrix);
      }
      const end = r.pts[N];
      dir.copy(end).sub(r.pts[N - 2]).normalize();
      r.pendant.position.copy(end);
      q.setFromUnitVectors(DOWN, dir);
      qTwist.setFromAxisAngle(UP, Math.sin(time * 0.5 + r.phase) * 0.55);
      r.pendant.quaternion.copy(q).multiply(qTwist);
    }
    links.current!.instanceMatrix.needsUpdate = true;
  });

  if (total === 0) return null;
  return (
    <group ref={group}>
      <instancedMesh key={total} ref={links} args={[linkGeo, mats.gold, total]} frustumCulled={false} />
    </group>
  );
}

/** Hero display: an opening velvet ring box with Kerala pendants hanging above it. */
export default function HeroDisplay() {
  const mats = useMaterials();
  const size = useThree((s) => s.size);
  const mobile = size.width / size.height < 0.85;
  return (
    <>
      <RingBox mats={mats} mobile={mobile} />
      <Pendants mats={mats} />
    </>
  );
}
