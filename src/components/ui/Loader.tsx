"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Lotus from "./Lotus";
import { SHOP } from "@/lib/site";

/** The box opens: a lotus is drawn in zari gold, then the velvet lid lifts. */
export default function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // after the first visit in a session, coming back to the home page gets a quick reveal
    let seen = false;
    try {
      seen = sessionStorage.getItem("mlj-seen") === "1";
      sessionStorage.setItem("mlj-seen", "1");
    } catch {}
    const reduced = seen || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.to(".loader path", { strokeDashoffset: 0, duration: reduced ? 0.2 : 1.6, stagger: 0.1, ease: "power2.inOut" }, 0)
        .from(".loader__name", { autoAlpha: 0, duration: 1, ease: "power1.out" }, reduced ? 0 : 0.7)
        .to(root.current, { yPercent: -100, duration: reduced ? 0.3 : 1.2, ease: "expo.inOut", onStart: onDone }, reduced ? 0.4 : 2.1)
        .set(root.current, { display: "none" });
    }, root);
    return () => ctx.revert();
  }, [onDone]);

  return (
    <div ref={root} className="loader" role="presentation">
      <Lotus draw className="loader__lotus" />
      <p className="loader__name">{SHOP.name}</p>
      <span className="zari loader__zari" />
    </div>
  );
}
