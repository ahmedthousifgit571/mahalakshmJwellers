"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GOOGLE_REVIEWS, REVIEWS, SAMPLE_REVIEWS, type Review } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

const STAR = "M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z";

// Until real reviews are added in src/lib/site.ts, the section shows design samples,
// always labelled "Sample review" so they are never mistaken for real Google reviews.
const PLACEHOLDERS: Review[] = SAMPLE_REVIEWS;

// avatar colours borrowed from the collections: ruby, emerald, sapphire, zari
const AVATARS = ["#7a1628", "#1f5a44", "#2b3866", "#8a6a2c"];

function Stars({ value, size = "md" }: { value: number; size?: "md" | "sm" }) {
  const pct = Math.max(0, Math.min(5, value)) * 20;
  const row = (
    <svg viewBox="0 0 120 24" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={STAR} transform={`translate(${i * 24} 0)`} />
      ))}
    </svg>
  );
  return (
    <span className={`stars stars--${size}`} role="img" aria-label={`${value} out of 5 stars`}>
      <span className="stars__base">{row}</span>
      <span className="stars__fill" style={{ width: `${pct}%` }}>
        {row}
      </span>
    </span>
  );
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

function Card({ r, i, placeholder }: { r: Review; i: number; placeholder: boolean }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 170;
  return (
    <li className={`rcard${placeholder ? " rcard--placeholder" : ""}`}>
      <div className="rcard__top">
        <span className="rcard__avatar" style={{ background: AVATARS[i % AVATARS.length] }} aria-hidden>
          {initials(r.name)}
        </span>
        <span className="rcard__who">
          <span className="rcard__name">{r.name}</span>
          <Stars value={r.rating} size="sm" />
        </span>
      </div>
      <p className={`rcard__text${open || !long ? " is-open" : ""}`}>{r.text}</p>
      {long && (
        <button className="rcard__more" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? "Show less" : "Read more"}
        </button>
      )}
      <div className="rcard__foot">
        <span>{placeholder ? "Sample review" : `Google review${r.when ? `, ${r.when}` : ""}`}</span>
        <span>{r.rating.toFixed(1)} / 5</span>
      </div>
    </li>
  );
}

/** Google reviews: two rows of cards drifting in opposite directions over a large word. */
export default function Reviews() {
  const root = useRef<HTMLElement>(null);
  const placeholder = REVIEWS.length === 0;
  const list = placeholder ? PLACEHOLDERS : REVIEWS;
  // two rows, alternating, each long enough to loop seamlessly
  const rowA = list.filter((_, i) => i % 2 === 0);
  const rowB = list.filter((_, i) => i % 2 === 1);
  const fill = (row: Review[]) => {
    const out = [...row];
    while (out.length < 6 && row.length) out.push(...row);
    return out;
  };
  const a = fill(rowA.length ? rowA : list);
  const b = fill(rowB.length ? rowB : list);

  useEffect(() => {
    if (!root.current) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      // entrance: rating counts up, stars fill, cards rise row by row
      const num = root.current!.querySelector<HTMLElement>(".reviews__num");
      const counter = { v: 0 };
      const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      if (num && GOOGLE_REVIEWS.rating > 0) {
        intro
          .to(counter, {
            v: GOOGLE_REVIEWS.rating,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => (num.textContent = counter.v.toFixed(1)),
          }, 0)
          .from(".reviews__score .stars__fill", { width: "0%", duration: 1.6, ease: "power2.out" }, 0.1);
      }
      intro
        .from(".reviews__row--a .rcard", { y: 60, autoAlpha: 0, stagger: 0.07, duration: 1.2 }, 0.15)
        .from(".reviews__row--b .rcard", { y: 60, autoAlpha: 0, stagger: 0.07, duration: 1.2 }, 0.3);
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 72%",
        once: true,
        onEnter: () => (reduced ? intro.progress(1) : intro.play()),
      });

      // two rows drift in opposite directions, forever. Speed is set in pixels per
      // second so it looks the same on every screen width.
      const SPEED = 70;
      const drift = (sel: string, from: number, to: number) => {
        const track = root.current!.querySelector<HTMLElement>(sel)!;
        const half = track.scrollWidth / 2;
        return gsap.fromTo(track, { xPercent: from }, { xPercent: to, duration: half / SPEED, ease: "none", repeat: -1 });
      };
      // top row drifts left → right, bottom row right → left
      const loopA = drift(".reviews__row--a .reviews__track", -50, 0);
      const loopB = drift(".reviews__row--b .reviews__track", 0, -50);
      const loops = [loopA, loopB];
      const cruise = reduced ? 0.5 : 1;
      loops.forEach((l) => l.timeScale(cruise));

      // hovering a row slows it down so a review can be read
      gsap.utils.toArray<HTMLElement>(".reviews__row").forEach((row, i) => {
        const l = loops[i];
        row.addEventListener("pointerenter", () => gsap.to(l, { timeScale: 0.25, duration: 0.6, overwrite: true }));
        row.addEventListener("pointerleave", () => gsap.to(l, { timeScale: cruise, duration: 0.9, overwrite: true }));
      });

      if (reduced) return;

      // the big word behind the cards slides with the scroll
      gsap.fromTo(
        ".reviews__word",
        { xPercent: 8 },
        {
          xPercent: -18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );

      // scrolling quickly throws them forward; they settle back to a drift
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = Math.abs(self.getVelocity());
          if (v < 300) return;
          const boost = 1 + Math.min(6, v / 400);
          loops.forEach((l) => {
            gsap.to(l, { timeScale: boost, duration: 0.25, overwrite: true });
            gsap.to(l, { timeScale: 1, duration: 1.4, delay: 0.25 });
          });
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="reviews" ref={root} data-pose="reviews" data-tone="velvet" className="velvet reviews">
      <div className="frame reviews__head">
        <div>
          <h2 className="h2">
            In their <span className="script">own</span> words
          </h2>
          <p className="body reviews__lede">
            {placeholder
              ? "Sample reviews shown while the site is in design. Real Google reviews from customers will replace them."
              : "What families say after visiting us, in their own words on Google."}
          </p>
        </div>
        {GOOGLE_REVIEWS.rating > 0 && (
          <div className="reviews__score">
            <p className="reviews__big">
              <span className="reviews__num">{GOOGLE_REVIEWS.rating.toFixed(1)}</span>
              <span className="reviews__of">/ 5</span>
            </p>
            <Stars value={GOOGLE_REVIEWS.rating} />
            <p className="reviews__count">{GOOGLE_REVIEWS.count.toLocaleString("en-IN")} reviews on Google</p>
            {GOOGLE_REVIEWS.url && (
              <a href={GOOGLE_REVIEWS.url} target="_blank" rel="noreferrer" className="btn-text">
                Read all reviews on Google
              </a>
            )}
          </div>
        )}
      </div>

      <div className="reviews__rows">
        <span className="reviews__word" aria-hidden>
          Reviews
        </span>
        {[a, b].map((row, r) => (
          <div key={r} className={`reviews__row reviews__row--${r ? "b" : "a"}`}>
            <ul className="reviews__track">
              {[...row, ...row].map((rv, i) => (
                <Card key={i} r={rv} i={i + r} placeholder={placeholder} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
