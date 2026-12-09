import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { COLLECTIONS } from "./site";
import { live } from "./live";
import { getLenis } from "./lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

let runwayTrigger: ScrollTrigger | null = null;

/** Jump to one collection inside the pinned runway. */
export function scrollToCollection(i: number) {
  const st = runwayTrigger;
  if (!st) return;
  const y = st.start + ((i + 0.5) / COLLECTIONS.length) * (st.end - st.start);
  getLenis()?.scrollTo(y, { duration: 1.4 });
}

/** Everything driven by scroll. Motion is kept to the ring and the runway on purpose. */
export function setupChoreography() {
  const q = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);
  const root = document.documentElement;

  // ── 1. Collections runway (pinned) ────────────────────────────
  const runway = document.querySelector("#collections") as HTMLElement;
  const panels = q(".wipe-panel");
  const slides = q(".runway-slide");
  const index = q(".runway__index button");

  gsap.set(panels.slice(1), { clipPath: "inset(0% 0% 0% 100%)" });
  gsap.set(slides.slice(1), { autoAlpha: 0, y: 40 });

  let current = -1;
  const setActive = (idx: number) => {
    if (idx === current) return;
    current = idx;
    if (runwayTrigger?.isActive) live.gemColor = COLLECTIONS[idx].gem;
    runway.dataset.light = COLLECTIONS[idx].light ? "true" : "false";
    root.dataset.tone = runwayTrigger?.isActive ? (COLLECTIONS[idx].light ? "cotton" : "velvet") : root.dataset.tone;
    index.forEach((b, i) => b.setAttribute("aria-current", i === idx ? "true" : "false"));
  };

  const tl = gsap.timeline({
    defaults: { ease: "power2.inOut" },
    onUpdate() {
      setActive(Math.min(COLLECTIONS.length - 1, Math.max(0, Math.floor(this.time()))));
    },
    scrollTrigger: {
      trigger: runway,
      start: "top top",
      end: "+=320%",
      pin: true,
      scrub: 0.8,
      onToggle: (self) => {
        live.gemColor = self.isActive ? COLLECTIONS[Math.max(0, current)].gem : "#ffffff";
      },
    },
  });
  runwayTrigger = tl.scrollTrigger!;
  for (let i = 1; i < COLLECTIONS.length; i++) {
    const at = i - 0.3;
    tl.to(panels[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power3.inOut" }, at)
      .fromTo(slides[i - 1], { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -40, duration: 0.25, immediateRender: false }, at)
      .fromTo(slides[i], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.3, immediateRender: false }, at + 0.25);
  }
  tl.to({}, { duration: 0.01 }, COLLECTIONS.length);
  setActive(0);

  // ── 2. Scene anchors: each section owns a ring pose ───────────
  const anchorTriggers = q("[data-pose]").flatMap((el) => {
    const name = el.dataset.pose!;
    if (el.id === "collections") return [];
    if (el.dataset.hold !== undefined) {
      const span = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom" });
      // data-pose-in: the section arrives in its "in" pose and builds to its own pose
      // over the first part of the hold (the kasu mala strings itself on screen)
      if (el.dataset.poseIn) {
        return [
          { name: el.dataset.poseIn, st: span, at: 0 },
          { name, st: span, at: 0.45 },
          { name, st: span, at: 1 },
        ];
      }
      return [
        { name, st: span, at: 0 },
        { name, st: span, at: 1 },
      ];
    }
    return [{ name, st: ScrollTrigger.create({ trigger: el, start: el.dataset.poseStart ?? "center center" }), at: 0 }];
  });
  const computeAnchors = () => {
    const list = anchorTriggers.map((a) => ({ name: a.name, y: a.st.start + (a.st.end - a.st.start) * a.at }));
    list.push({ name: "collections", y: tl.scrollTrigger!.start }, { name: "collections", y: tl.scrollTrigger!.end });
    // hero: ring stays in the box while the lid opens, lifts out as the pin ends
    const hero = document.querySelector<HTMLElement>("#top");
    if (hero) {
      const pin = Math.max(1, hero.offsetHeight - innerHeight);
      live.heroPin = pin;
      list.push({ name: "hero", y: pin * 0.7 }, { name: "heroLift", y: pin });
    }
    live.anchors = list.sort((a, b) => a.y - b.y);
  };
  ScrollTrigger.addEventListener("refresh", computeAnchors);

  // ── 3. Nav + labels take the tone of whatever sits under the nav ──
  q("[data-tone]").forEach((el) => {
    if (el.id === "collections") return;
    ScrollTrigger.create({
      trigger: el,
      start: "top 48px",
      end: "bottom 48px",
      onToggle: (self) => self.isActive && (root.dataset.tone = el.dataset.tone),
    });
  });
  ScrollTrigger.create({
    trigger: runway,
    start: "top 48px",
    end: () => `+=${runwayTrigger!.end - runwayTrigger!.start + innerHeight}`,
    onToggle: (self) => self.isActive && (root.dataset.tone = COLLECTIONS[Math.max(0, current)].light ? "cotton" : "velvet"),
  });
  root.dataset.tone = "velvet";

  // editorial photograph: a slow drift as it passes
  gsap.fromTo(
    ".editorial__img",
    { yPercent: -6 },
    {
      yPercent: 6,
      ease: "none",
      scrollTrigger: { trigger: ".editorial", start: "top bottom", end: "bottom top", scrub: true },
    },
  );

  // the "scroll to open" hint fades as soon as the lid starts to move
  gsap.to(".hero__cue", {
    autoAlpha: 0,
    ease: "none",
    scrollTrigger: { trigger: "#top", start: "top top", end: "+=180", scrub: true },
  });

  ScrollTrigger.refresh();
  computeAnchors();

  return () => {
    ScrollTrigger.removeEventListener("refresh", computeAnchors);
    runwayTrigger = null;
  };
}

/** The one orchestrated moment: plays once as the loader lifts. Uses real elements
 *  (not selector strings) because it is called from inside the loader's scoped context. */
export function introHero() {
  const $ = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(s));
  gsap.to(live, { intro: 1, duration: live.reduced ? 0.01 : 3, ease: "none", delay: 0.15 });
  if (live.reduced) return;
  const title = $("[data-hero-title]")[0];
  if (title) {
    SplitText.create(title, {
      type: "lines",
      mask: "lines",
      onSplit: (s) => gsap.from(s.lines, { yPercent: 105, duration: 1.6, stagger: 0.12, ease: "expo.out", delay: 0.3 }),
    });
  }
  gsap.from($("[data-hero-fade]"), { autoAlpha: 0, duration: 1.4, stagger: 0.15, ease: "power1.out", delay: 0.9 });
}
