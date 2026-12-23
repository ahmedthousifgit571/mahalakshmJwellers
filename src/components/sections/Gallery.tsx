"use client";

import { useRef, type CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Lotus from "@/components/ui/Lotus";
import { goTo } from "@/components/ui/Nav";
import { SHOP } from "@/lib/site";

// The shop's own photographs, from public/store. Imported so Next.js knows their size
// and makes the blurred placeholder shown while each one loads.
import wallWide from "../../../public/store/Image (11).jpg";
import shelvesTall from "../../../public/store/Image (12).jpg";
import wallTall from "../../../public/store/Image (13).jpg";
import bangles from "../../../public/store/Image (14).jpg";
import counter from "../../../public/store/Image (15).jpg";
import shelvesRoses from "../../../public/store/Image (16).jpg";
import earrings from "../../../public/store/Image (17).jpg";
import shelvesLit from "../../../public/store/Image (18).jpg";
import bridal from "../../../public/store/Image (19).jpg";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

type Kind = "tall" | "wide" | "feature";
type Shot = { img: StaticImageData; label: string; alt: string; kind: Kind };

/** The walk around the shop, in order. */
const WALK: Shot[] = [
  {
    img: wallTall,
    kind: "tall",
    label: "The necklace wall",
    alt: "A long wall of necklaces hung on white panels, framed in wood",
  },
  {
    img: shelvesRoses,
    kind: "wide",
    label: "Necklace sets",
    alt: "Necklace sets on stands along lit shelves, behind a glass counter with peach roses",
  },
  {
    img: bridal,
    kind: "feature",
    label: "Bridal sets",
    alt: "A bridal set on a grey bust: a long necklace, a shorter necklace and matching jhumka earrings",
  },
  {
    img: bangles,
    kind: "tall",
    label: "Bangles",
    alt: "Gold bangles and coloured bangles on white panels along a wood-framed wall",
  },
  {
    img: earrings,
    kind: "wide",
    label: "Earrings",
    alt: "Close-up of stud earrings with pearls and coloured stones on display cards",
  },
  {
    img: shelvesTall,
    kind: "tall",
    label: "Display shelves",
    alt: "Tall wooden shelving lit from above, with necklaces on stands",
  },
  {
    img: shelvesLit,
    kind: "wide",
    label: "Necklaces on stands",
    alt: "Rows of necklaces on dark stands across white lit shelves",
  },
  {
    img: counter,
    kind: "wide",
    label: "The counter",
    alt: "Glass display counters with stools for customers, and necklace shelves behind",
  },
];

// roughly how wide each frame is drawn (photo plus its drift margin), so the browser
// fetches a sensibly sized file
const SIZES: Record<Kind, string> = {
  tall: "(max-aspect-ratio: 85/100) 86vw, 28vw",
  wide: "(max-aspect-ratio: 85/100) 100vw, 42vw",
  feature: "(max-aspect-ratio: 85/100) 92vw, 34vw",
};

const pad = (n: number) => String(n).padStart(2, "0");
// portrait screens get the stacked layout; phones held sideways keep the wide one.
// Keep in step with the matching @media rule in globals.css.
const PHONE = "(max-aspect-ratio: 85/100), (max-width: 760px) and (max-aspect-ratio: 1/1)";
// React sets this section up before the page-level code pins the collections runway
// higher up. Measuring after that pin (and in page order) keeps every position right.
const LATE = -1;

/**
 * Part one. The showroom seen through an arch; scrolling opens the arch until the
 * photograph fills the screen, as if walking in through the door.
 */
function setupDoor(door: HTMLElement, phone: boolean) {
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => door.querySelector<T>(s)!;
  const stage = $(".gal-door__stage");

  // The arch's shape lives in CSS (so it is right before any script runs, and can adapt
  // to the screen). Read where it landed from the gold outline drawn around it.
  const outline = $(".gal-door__arch");
  const arch = () => {
    const ring = parseFloat(getComputedStyle(stage).getPropertyValue("--ring")) || 0;
    const top = outline.offsetTop + ring;
    const left = outline.offsetLeft + ring;
    const right = stage.clientWidth - outline.offsetLeft - outline.offsetWidth + ring;
    const bottom = stage.clientHeight - outline.offsetTop - outline.offsetHeight + ring;
    return `inset(${top}px ${right}px ${bottom}px ${left}px round 50vw 50vw 0vw 0vw)`;
  };
  const OPEN = "inset(0px 0px 0px 0px round 0vw 0vw 0vw 0vw)";

  // entrance: the words rise letter by letter, the gold outline and lotus settle in
  const [left, right] = [".gal-door__word--l > span", ".gal-door__word--r > span"].map((s) =>
    SplitText.create($(s), { type: "chars", mask: "chars" }),
  );
  const intro = gsap
    .timeline({ paused: true, defaults: { ease: "expo.out" } })
    .from(left.chars, { yPercent: 110, duration: 1.3, stagger: 0.06 }, 0)
    .from(right.chars, { yPercent: 110, duration: 1.3, stagger: 0.06 }, 0.15)
    .from($(".gal-door__script > span"), { autoAlpha: 0, x: -30, duration: 1.6 }, 0.5)
    .from($(".gal-door__arch"), { autoAlpha: 0, scale: 0.95, duration: 1.8 }, 0)
    .from($(".gal-door__lotus"), { autoAlpha: 0, y: 16, duration: 1.4 }, 0.35);
  ScrollTrigger.create({ trigger: door, start: "top 65%", refreshPriority: LATE, once: true, onEnter: () => intro.play() });

  // the doors open with the scroll. Wrappers move here and their contents in the
  // entrance above, so the two never fight over the same property.
  const away = phone
    ? { l: { yPercent: -140 }, r: { yPercent: 140 } }
    : { l: { x: () => -innerWidth * 0.3 }, r: { x: () => innerWidth * 0.3 } };
  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: door, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true, refreshPriority: LATE },
    })
    .fromTo($(".gal-door__media"), { clipPath: arch }, { clipPath: OPEN, ease: "power2.inOut", duration: 1 }, 0)
    .fromTo($(".gal-door__img"), { scale: 1.3 }, { scale: 1, duration: 1 }, 0)
    .fromTo($(".gal-door__frame"), { autoAlpha: 1, scale: 1 }, { autoAlpha: 0, scale: 1.12, duration: 0.4 }, 0)
    .fromTo($(".gal-door__word--l"), { autoAlpha: 1, x: 0, yPercent: 0 }, { ...away.l, autoAlpha: 0, duration: 0.6 }, 0)
    .fromTo($(".gal-door__word--r"), { autoAlpha: 1, x: 0, yPercent: 0 }, { ...away.r, autoAlpha: 0, duration: 0.6 }, 0)
    .fromTo($(".gal-door__script"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3 }, 0)
    .fromTo($(".gal-door__shade"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.75)
    .fromTo($(".gal-door__caption"), { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 0.8)
    .to({}, { duration: 0.25 }); // rest on the full photograph before moving on
}

/**
 * Part two. The screen holds still while the photographs travel past sideways; each
 * one is uncovered as it comes in from the right, and drifts a little inside its frame.
 */
function setupWalk(walk: HTMLElement) {
  const stage = walk.querySelector<HTMLElement>(".gal-walk__stage")!;
  const track = walk.querySelector<HTMLElement>(".gal-walk__track")!;
  const now = walk.querySelector<HTMLElement>(".gal-walk__now")!;
  const frames = gsap.utils.toArray<HTMLElement>(".gal-frame", walk);
  const HOLD = 0.3; // screens to rest on the last card before the page moves on

  // the section is as tall as the sideways distance, so one pixel of scroll moves the strip one pixel
  let distance = 0;
  const size = () => {
    distance = Math.max(0, track.offsetWidth - stage.clientWidth);
    walk.style.height = `${stage.offsetHeight + distance + innerHeight * HOLD}px`;
  };
  size();
  ScrollTrigger.addEventListener("refreshInit", size);

  // one paused timeline per photograph; the strip's position sets how far along each is
  const reveals = frames.map((f) => {
    const fromTop = f.classList.contains("gal-frame--down");
    return gsap
      .timeline({ paused: true, defaults: { ease: "power2.out" } })
      .fromTo(
        f.querySelector(".gal-frame__media"),
        { clipPath: fromTop ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1 },
        0,
      )
      .fromTo(f.querySelector(".gal-frame__pan"), { scale: 1.25 }, { scale: 1, duration: 1 }, 0)
      .fromTo(f.querySelector(".gal-frame__cap"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 0.5);
  });
  const pans = frames.map((f) => gsap.quickSetter(f.querySelector(".gal-frame__pan"), "xPercent"));

  let boxes: { left: number; width: number }[] = [];
  const measure = () => (boxes = frames.map((f) => ({ left: f.offsetLeft, width: f.offsetWidth })));
  let shown = -1;
  const update = () => {
    const vw = stage.clientWidth;
    const x = gsap.getProperty(track, "x") as number;
    boxes.forEach((b, i) => {
      const left = b.left + x;
      // uncovered over the first third of the screen it travels across
      reveals[i].progress(gsap.utils.clamp(0, 1, (vw - left) / (vw * 0.35)));
      // -1 entering on the right, +1 leaving on the left: the photo lags its frame a touch
      const t = gsap.utils.clamp(-1, 1, (left + b.width / 2 - vw / 2) / (vw / 2 + b.width / 2));
      pans[i](t * -6);
    });
    const at = distance ? Math.round((-x / distance) * (frames.length - 1)) : 0;
    if (at !== shown) {
      shown = at;
      now.textContent = pad(at + 1);
    }
  };

  gsap.to(track, {
    x: () => -distance,
    ease: "none",
    onUpdate: update,
    scrollTrigger: {
      trigger: walk,
      start: "top top",
      end: () => `+=${distance}`,
      scrub: true,
      invalidateOnRefresh: true,
      refreshPriority: LATE,
      onRefresh: () => {
        measure();
        update();
      },
    },
  });
  gsap.fromTo(
    walk.querySelector(".gal-walk__bar"),
    { scaleX: 0 },
    {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger: walk, start: "top top", end: () => `+=${distance}`, scrub: true, invalidateOnRefresh: true, refreshPriority: LATE },
    },
  );
  measure();
  update();

  // the heading rises in as the strip arrives
  gsap.from(walk.querySelectorAll(".gal-walk__head > *"), {
    autoAlpha: 0,
    y: 30,
    duration: 1.2,
    ease: "expo.out",
    stagger: 0.12,
    scrollTrigger: { trigger: walk, start: "top 70%", once: true, refreshPriority: LATE },
  });

  return () => {
    ScrollTrigger.removeEventListener("refreshInit", size);
    walk.style.height = "";
  };
}

/** A look around the showroom: through the door, then along the walls. */
export default function Gallery() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;

      // The strip moves with a transform, so the browser can't tell which photos are about
      // to come into view and would only fetch each one as it arrives. Start them all
      // loading a little before the section does.
      ScrollTrigger.create({
        trigger: el,
        start: "top 300%",
        once: true,
        refreshPriority: LATE,
        onEnter: () => el.querySelectorAll("img").forEach((img) => (img.loading = "eager")),
      });

      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", phone: PHONE }, (ctx) => {
        const { motion, phone } = ctx.conditions as { motion: boolean; phone: boolean };
        if (!motion) return; // CSS lays it out as a still page instead
        setupDoor(el.querySelector<HTMLElement>(".gal-door")!, phone);
        return setupWalk(el.querySelector<HTMLElement>(".gal-walk")!);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="showroom" ref={root} data-pose="gallery" data-hold data-tone="velvet" className="gallery">
      <h2 className="sr-only">Step inside the showroom</h2>

      <div className="gal-door">
        <div className="gal-door__stage">
          <div className="gal-door__media">
            <div className="gal-door__img">
              <Image
                src={wallWide}
                alt={`Inside the ${SHOP.name} showroom: a long wall of necklaces on white panels, framed in wood`}
                fill
                // covers the screen, so on a screen narrower than the photo it is wider than 100vw
                sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
                placeholder="blur"
              />
            </div>
            <div className="gal-door__shade" aria-hidden />
          </div>

          <div className="gal-door__frame" aria-hidden>
            <span className="gal-door__arch" />
            <Lotus className="gal-door__lotus" />
          </div>

          <p className="gal-door__word gal-door__word--l" aria-hidden>
            <span>Step</span>
          </p>
          <p className="gal-door__word gal-door__word--r" aria-hidden>
            <span>Inside</span>
          </p>
          <p className="gal-door__script" aria-hidden>
            <span className="script">the showroom</span>
          </p>

          <p className="gal-door__caption">
            The showroom, {SHOP.city}
            <span>Scroll to walk around</span>
          </p>
        </div>
      </div>

      <div className="gal-walk">
        <div className="gal-walk__stage">
          <div className="frame gal-walk__head">
            <div>
              <h3 className="gal-walk__title">Walk the floor</h3>
              <p className="gal-walk__lede">A look around the shop before you come in.</p>
            </div>
            <p className="gal-walk__count" aria-hidden>
              <span className="gal-walk__now">01</span>
              <span className="gal-walk__total">/ {pad(WALK.length)}</span>
            </p>
          </div>

          <div className="gal-walk__rail">
            <ul className="gal-walk__track">
              {WALK.map((s, i) => (
                <li
                  key={s.label}
                  className={`gal-frame gal-frame--${s.kind}${s.kind === "feature" ? "" : i % 2 ? " gal-frame--down" : " gal-frame--up"}`}
                  style={{ "--ar": `${s.img.width} / ${s.img.height}` } as CSSProperties}
                >
                  <figure>
                    <div className="gal-frame__media">
                      <div className="gal-frame__pan">
                        <Image src={s.img} alt={s.alt} fill sizes={SIZES[s.kind]} placeholder="blur" />
                      </div>
                    </div>
                    <figcaption className="gal-frame__cap">
                      <span className="gal-frame__no">{pad(i + 1)}</span>
                      <span className="gal-frame__label">{s.label}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
              <li className="gal-end">
                <p className="h2 gal-end__title">
                  Come and <span className="script">try</span> it on
                </p>
                <a href="#visit" onClick={goTo} className="btn btn--zari">
                  Plan your visit
                </a>
              </li>
            </ul>
          </div>

          <div className="gal-walk__progress" aria-hidden>
            <span className="gal-walk__bar" />
          </div>
        </div>
      </div>
    </section>
  );
}
