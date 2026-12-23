"use client";

import { useCallback, useEffect } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { live } from "@/lib/live";
import { setLenis, getLenis } from "@/lib/lenis";
import { introHero, setupChoreography } from "@/lib/choreography";
import Loader from "./ui/Loader";
import Nav from "./ui/Nav";
import RingLabels from "./ui/RingLabels";
import { Anatomy, Craft, Hero, Metals, Zari } from "./sections/Intro";
import Runway from "./sections/Runway";
import BestSellers from "./sections/BestSellers";
import Editorial from "./sections/Editorial";
import Gallery from "./sections/Gallery";
import Reviews from "./sections/Reviews";
import { Footer, Heritage, PriceGuide, Promises, Visit } from "./sections/Outro";

const Scene = dynamic(() => import("./three/Scene"), { ssr: false });

export default function Experience() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    live.reduced = reduced;
    // phones: the address bar showing/hiding must not re-measure the whole page
    ScrollTrigger.config({ ignoreMobileResize: true });
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const lenis = new Lenis({ lerp: reduced ? 1 : 0.085, smoothWheel: !reduced, wheelMultiplier: 0.9 });
    setLenis(lenis);
    lenis.stop();
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onMove = (e: PointerEvent) => {
      live.pointer.x = (e.clientX / innerWidth) * 2 - 1;
      live.pointer.y = -((e.clientY / innerHeight) * 2 - 1);
    };
    addEventListener("pointermove", onMove);

    let cleanup: (() => void) | undefined;
    const ctx = gsap.context(() => {
      cleanup = setupChoreography();
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      cleanup?.();
      ctx.revert();
      removeEventListener("pointermove", onMove);
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  const onLoaded = useCallback(() => {
    const lenis = getLenis();
    lenis?.start();
    introHero();
    // arriving from another page with a link like /#visit: go straight there
    const target = location.hash ? document.querySelector<HTMLElement>(location.hash) : null;
    if (target && lenis) requestAnimationFrame(() => lenis.scrollTo(target, { immediate: true, force: true }));
  }, []);

  return (
    <>
      <Loader onDone={onLoaded} />
      <Nav />
      <main id="main">
        <Hero />
        <Zari />
        <Craft />
        <Anatomy />
        <Metals />
        <Zari />
        <Runway />
        <Zari />
        <BestSellers />
        <Zari />
        <Editorial />
        <Zari />
        <Heritage />
        <Zari />
        <PriceGuide />
        <Promises />
        <Zari />
        <Gallery />
        <Zari />
        <Reviews />
        <Visit />
        <Footer />
      </main>
      {/* above the page content, below the nav */}
      <Scene />
      <RingLabels />
    </>
  );
}
