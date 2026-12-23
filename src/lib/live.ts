// Shared, mutable scene state. GSAP / scroll code writes to it,
// the three.js components read it every frame (no React re-renders).

export type Pose = {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  s: number; // ring scale
  explode: number; // 0 = assembled, 1 = exploded anatomy view
  spin: number; // turntable speed
  kasu: number; // 0..1 coin necklace reveal
  dust: number; // gold dust visible (velvet sections only)
};

export const POSE_KEYS: (keyof Pose)[] = ["x", "y", "z", "rx", "ry", "rz", "s", "explode", "spin", "kasu", "dust"];

type PoseDef = Pose & { mobile?: Partial<Pose> };

const base: Pose = { x: 0, y: 0, z: 0, rx: 0.28, ry: 0.5, rz: 0, s: 0.85, explode: 0, spin: 1, kasu: 0, dust: 0 };

// The velvet ring box in the hero. The ring's hero pose is derived from it so the
// ring sits exactly in the box's cushion slot.
export const HERO_BOX = {
  rx: 0.3,
  ry: -0.38,
  desktop: { x: 1.62, y: -0.5, s: 0.78 },
  mobile: { x: 0, y: 0.8, s: 0.4 },
  ringLift: 0.34, // ring centre above the cushion, in box units
  ringScale: 0.5,
};
const inBox = (b: { x: number; y: number; s: number }) => ({
  x: b.x,
  y: b.y + HERO_BOX.ringLift * b.s * Math.cos(HERO_BOX.rx),
  z: HERO_BOX.ringLift * b.s * Math.sin(HERO_BOX.rx),
  s: HERO_BOX.ringScale * b.s,
});

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/** Lid opening 0..1 for hero scroll progress 0..1 (the hero is pinned while it opens). */
export const lidTarget = (open: number) => easeInOut(clamp01(open / 0.42));
/** Ring rising out of the cushion slot 0..1. */
export const boxRise = (open: number) => 1 - Math.pow(1 - clamp01((open - 0.3) / 0.38), 3);
/** How far the hero is scrolled through its pinned stretch, 0..1. */
export const heroOpen = () => clamp01(window.scrollY / Math.max(1, live.heroPin));

// One pose per section (matched by data-pose="…" on the section).
export const POSES: Record<string, PoseDef> = {
  hero: {
    ...base,
    ...inBox(HERO_BOX.desktop),
    rx: HERO_BOX.rx,
    ry: HERO_BOX.ry,
    spin: 0,
    dust: 1,
    mobile: inBox(HERO_BOX.mobile),
  },
  // a quarter of the way down the hero: the ring has lifted out of the box
  heroLift: {
    ...base,
    x: 1.0,
    y: 0.15,
    z: 1.1,
    s: 0.48,
    rx: HERO_BOX.rx,
    ry: HERO_BOX.ry,
    spin: 0.35,
    dust: 0,
    mobile: { x: 0, y: 0.86, z: 0.5, s: 0.28 },
  },
  craft: { ...base, x: -1.45, y: -0.05, rx: 0.95, rz: 0.35, s: 0.9, spin: 0.35, mobile: { x: 0, y: 0.8, s: 0.38 } },
  anatomy: {
    ...base,
    x: 0.15,
    y: -0.8,
    rx: 0.1,
    ry: 0.3,
    s: 0.62,
    explode: 1,
    spin: 0,
    mobile: { x: -0.4, y: -0.62, s: 0.4 },
  },
  metals: { ...base, y: -0.22, rx: 0.38, s: 0.66, spin: 0.75, mobile: { y: 0.15, s: 0.5 } },
  collections: { ...base, x: 0.95, y: -0.02, rx: 0.3, s: 0.86, spin: 0.9, mobile: { x: 0, y: 0.55, s: 0.4 } },
  // the products are the subject here, so the ring steps out of frame
  bestsellers: { ...base, x: 1.2, y: 2.9, s: 0.4, spin: 1.2 },
  // the editorial photograph stands alone; the coin necklace only starts once it has passed
  editorial: { ...base, x: 1.2, y: 2.9, s: 0.4, spin: 1.2 },
  heritageIn: { ...base, y: 2.9, s: 0.4, spin: 1.6, kasu: 0, dust: 1 },
  heritage: { ...base, y: 2.9, s: 0.4, spin: 1.6, kasu: 1, dust: 1 },
  // phones: no room beside the text, so the ring steps out until the footer
  rate: { ...base, x: 1.75, y: -0.05, s: 0.6, rx: 0.55, spin: 1, mobile: { x: 0, y: 2.9, s: 0.3 } },
  promise: { ...base, x: -1.85, y: 0.05, s: 0.62, rx: 0.7, rz: 0.25, spin: 0.8, mobile: { x: 0, y: 2.9, s: 0.3 } },
  // the showroom photographs fill the screen, so the ring steps out of frame
  gallery: { ...base, x: 1.2, y: 2.9, s: 0.4, spin: 1.2 },
  // reviews are all text, so the ring stays out of frame
  reviews: { ...base, x: 1.2, y: 2.9, s: 0.34, spin: 0.6, dust: 1 },
  // the visit text is centred, so the ring waits above the screen and drops into the footer
  visit: { ...base, y: 2.9, s: 0.34, rx: 0.4, spin: 0.6, dust: 1, mobile: { y: 2.9, s: 0.3 } },
  footer: { ...base, y: 0.55, s: 0.42, rx: 0.3, spin: 0.45, dust: 1, mobile: { y: 0.8, s: 0.32 } },
};

export function poseFor(name: string, mobile: boolean): Pose {
  const p = POSES[name] ?? POSES.hero;
  return mobile && p.mobile ? { ...p, ...p.mobile } : p;
}

// The plating finishes the 3D ring can be switched between ("One design, three finishes").
export const METALS = [
  { key: "polish", name: "Gold polish", color: "#f3c46a" },
  { key: "antique", name: "Antique gold", color: "#c9974a" },
  { key: "rose", name: "Rose gold", color: "#f2ae94" },
];

export const live = {
  target: { ...base } as Pose,
  cur: { ...base, s: 0 } as Pose,
  anchors: [] as { name: string; y: number }[],
  metal: 0,
  gemColor: "#ffffff",
  intro: 0,
  heroPin: 1, // px the hero stays pinned while the box opens
  pointer: { x: 0, y: 0 },
  reduced: false,
};
