"use client";

import { COLLECTIONS } from "@/lib/site";
import { scrollToCollection } from "@/lib/choreography";

/** Pinned runway: the stone changes colour while each collection's backdrop wipes in from the right. */
export default function Runway() {
  return (
    <section id="collections" data-pose="collections" data-tone="velvet" className="runway" data-light="false">
      {COLLECTIONS.map((c) => (
        <div
          key={c.key}
          className="wipe-panel"
          style={{ background: `radial-gradient(85% 80% at 66% 50%, ${c.glow} 0%, ${c.bg} 70%)` }}
        />
      ))}
      <div className="frame runway__inner">
        <h2 className="runway__heading">Collections</h2>

        <div className="runway__slides">
          {COLLECTIONS.map((c) => (
            <article key={c.key} className="runway-slide">
              <h3 className="runway-slide__name">{c.name}</h3>
              <p className="runway-slide__stone">{c.stone}</p>
              <p className="runway-slide__blurb">{c.blurb}</p>
              <a href={c.href} className="btn-text mt-8">
                {c.cta}
              </a>
            </article>
          ))}
        </div>

        <nav className="runway__index" aria-label="Collections">
          {COLLECTIONS.map((c, i) => (
            <button key={c.key} data-index={i} onClick={() => scrollToCollection(i)}>
              {c.name}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
