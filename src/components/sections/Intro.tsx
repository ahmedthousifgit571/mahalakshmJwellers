"use client";

import { useState } from "react";
import { live, METALS } from "@/lib/live";
import { CRAFT_FACTS } from "@/lib/site";
import { goTo } from "@/components/ui/Nav";

/** The woven gold border of a kasavu saree — marks every change from velvet to cotton. */
export function Zari() {
  return <div className="zari" role="presentation" />;
}

export function Hero() {
  return (
    <section id="top" data-pose="hero" data-pose-start="top top" data-tone="velvet" className="velvet hero">
      {/* the stage stays put while scrolling opens the ring box, then the page moves on */}
      <div className="hero__stage">
        <div className="frame hero__inner">
          <h1 className="hero__title" data-hero-title>
            Gold covering <span className="script">for every</span> occasion
          </h1>
          <p className="hero__lede" data-hero-fade>
            One gram gold bridal sets, temple jewellery and daily wear, with the look of real gold at a fraction of the
            price.
          </p>
          <div className="actions" data-hero-fade>
            <a href="/collections" className="btn btn--zari">
              See the collections
            </a>
            <a href="#visit" onClick={goTo} className="btn-text">
              Visit the showroom
            </a>
          </div>
        </div>
        <p className="hero__cue" data-hero-fade>
          Scroll to open
        </p>
      </div>
    </section>
  );
}

export function Craft() {
  return (
    <section data-pose="craft" data-tone="cotton" className="cotton craft">
      <div className="frame grid md:grid-cols-12">
        <div className="md:col-start-7 md:col-span-6">
          <h2 className="h2">
            Plated in gold <span className="script">layer by</span> layer
          </h2>
          <p className="body mt-7">
            Every piece starts as a copper or brass base, shaped and set with its stones. It is then plated in thin
            layers of gold, polished by hand and sealed with a clear coat that keeps out sweat and moisture. That is
            what gives it the colour of real gold, and what keeps that colour from fading in a season.
          </p>
          <dl className="facts">
            {CRAFT_FACTS.map((f) => (
              <div key={f.title}>
                <dt>{f.title}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Anatomy() {
  return (
    <section data-pose="anatomy" data-hold data-tone="cotton" className="cotton h-[220vh]">
      <div className="sticky top-0 h-[100svh] frame flex flex-col justify-start pt-[15vh]">
        <div className="max-w-[26rem]">
          {/* the ring's part labels keep below this heading on small screens */}
          <h2 className="h2" data-ring-labels-below>
            What you pay for <span className="script">part by part</span>
          </h2>
          <p className="body mt-6 hidden md:block">
            A stone-set ring is three things: the stone, the claws that hold it and the band. Here is what goes into
            each, and why it lasts.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Metals() {
  const [active, setActive] = useState(0);
  return (
    <section data-pose="metals" data-hold data-tone="cotton" className="cotton h-[170vh]">
      <div className="sticky top-0 h-[100svh] frame flex flex-col items-center justify-between pt-[14vh] pb-[9vh] text-center">
        <h2 className="h2 max-w-[14ch]">One design, three finishes</h2>
        <div className="metals" role="radiogroup" aria-label="Finish">
          {METALS.map((m, i) => (
            <button
              key={m.key}
              role="radio"
              aria-checked={active === i}
              className="metal"
              onClick={() => {
                setActive(i);
                live.metal = i;
              }}
            >
              <span className="metal__dot" style={{ background: m.color }} />
              {m.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
