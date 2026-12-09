import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Ring dimensions (world units). The band is a circle in the XY plane,
// the stone sits on top (+Y) with its table facing up.
export const R = 0.92; // band centre radius
export const TUBE = 0.075; // band cross-section radius before shaping
export const G = 0.28; // diamond girdle radius
export const YG = 1.3; // diamond girdle height

/** Comfort-fit band that widens and thickens toward the setting (cathedral shoulders). */
export function makeBand() {
  const g = new THREE.TorusGeometry(R, TUBE, 40, 360);
  const p = g.attributes.position as THREE.BufferAttribute;
  const n = g.attributes.normal as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  const nv = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    nv.fromBufferAttribute(n, i);
    const th = Math.atan2(v.y, v.x);
    const c = Math.cos(th);
    const s = Math.sin(th);
    const cx = c * R;
    const cy = s * R;
    const rc = (v.x - cx) * c + (v.y - cy) * s; // radial offset
    const zc = v.z; // offset along ring axis
    const w = Math.pow(Math.max(0, s), 6); // 1 at the top, 0 elsewhere
    const f = 0.85 + 0.5 * w;
    const kr = 0.78 * f;
    const kz = 1.35 * f;
    p.setXYZ(i, cx + c * rc * kr, cy + s * rc * kr, zc * kz);
    // normals: inverse scale in the local (radial, axial) frame
    const nr = (nv.x * c + nv.y * s) / kr;
    const nz = nv.z / kz;
    nv.set(c * nr, s * nr, nz).normalize();
    n.setXYZ(i, nv.x, nv.y, nv.z);
  }
  p.needsUpdate = true;
  n.needsUpdate = true;
  return g;
}

/** Round brilliant cut — flat-shaded lathe so every facet catches light. */
export function makeStone() {
  const prof: [number, number][] = [
    [0.0001, -0.24],
    [G * 0.52, -0.15],
    [G * 0.86, -0.05],
    [G, -0.008],
    [G, 0.008],
    [G * 0.82, 0.055],
    [G * 0.57, 0.092],
    [0.0001, 0.092],
  ];
  const lathe = new THREE.LatheGeometry(
    prof.map(([x, y]) => new THREE.Vector2(x, y)),
    16,
  );
  const g = lathe.toNonIndexed();
  g.computeVertexNormals();
  lathe.dispose();
  return g;
}

/** Six claws + basket rings that hold the stone. */
export function makeHead() {
  const parts: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 6; k++) {
    const phi = (k * Math.PI) / 3 + Math.PI / 6;
    const at = (r: number, y: number) =>
      new THREE.Vector3(Math.cos(phi) * r, y, Math.sin(phi) * r);
    const curve = new THREE.CatmullRomCurve3([
      at(0.07, R + TUBE * 0.6),
      at(0.17, YG - 0.17),
      at(G * 1.04, YG - 0.01),
      at(G * 0.9, YG + 0.075),
    ]);
    parts.push(new THREE.TubeGeometry(curve, 36, 0.021, 10, false));
    const tip = new THREE.SphereGeometry(0.027, 16, 12);
    const t = at(G * 0.9, YG + 0.075);
    tip.translate(t.x, t.y, t.z);
    parts.push(tip);
  }
  const upper = new THREE.TorusGeometry(G * 0.72, 0.017, 12, 72);
  upper.rotateX(Math.PI / 2);
  upper.translate(0, YG - 0.11, 0);
  const lower = new THREE.TorusGeometry(0.15, 0.015, 12, 56);
  lower.rotateX(Math.PI / 2);
  lower.translate(0, R + TUBE + 0.045, 0);
  parts.push(upper, lower);
  // make attribute sets identical before merging
  const clean = parts.map((g) => {
    const ng = g.index ? g.toNonIndexed() : g;
    ng.deleteAttribute("uv");
    return ng;
  });
  const merged = mergeGeometries(clean, false)!;
  merged.computeBoundingSphere();
  return merged;
}

// Lotus outline (viewBox 0 0 100 84) — reused for the logo and the coin emboss.
export const LOTUS_PATHS = [
  "M50 16 C61 31 61 50 50 64 C39 50 39 31 50 16 Z",
  "M50 64 C38 58 27 46 27 31 C40 35 48 48 50 64 Z",
  "M50 64 C62 58 73 46 73 31 C60 35 52 48 50 64 Z",
  "M50 64 C34 67 17 59 9 44 C25 41 40 50 50 64 Z",
  "M50 64 C66 67 83 59 91 44 C75 41 60 50 50 64 Z",
  "M28 73 Q50 80 72 73",
];

/** Greyscale bump map: beaded rim + embossed lotus, like a Lakshmi kasu coin. */
export function makeCoinTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = "#6f6f6f";
  g.fillRect(0, 0, 512, 512);
  g.filter = "blur(1.5px)";
  g.translate(256, 256);
  g.fillStyle = "#ffffff";
  g.strokeStyle = "#ffffff";
  g.lineWidth = 26;
  g.beginPath();
  g.arc(0, 0, 240, 0, Math.PI * 2);
  g.stroke();
  for (let i = 0; i < 42; i++) {
    const a = (i / 42) * Math.PI * 2;
    g.beginPath();
    g.arc(Math.cos(a) * 205, Math.sin(a) * 205, 7.5, 0, Math.PI * 2);
    g.fill();
  }
  g.lineWidth = 5;
  g.beginPath();
  g.arc(0, 0, 184, 0, Math.PI * 2);
  g.stroke();
  g.save();
  g.scale(2.6, 2.6);
  g.translate(-50, -46);
  g.lineWidth = 2.2;
  g.fillStyle = "#e6e6e6";
  LOTUS_PATHS.forEach((d, i) => {
    const p = new Path2D(d);
    if (i < 5) g.fill(p);
    g.stroke(p);
  });
  g.beginPath();
  g.arc(50, 8, 3.2, 0, Math.PI * 2);
  g.fill();
  g.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = 4;
  return tex;
}
