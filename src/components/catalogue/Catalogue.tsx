"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import Lenis from "lenis";
import {
  CATEGORIES,
  FINISHES,
  OCCASIONS,
  PIECES,
  SORTS,
  describe,
  isNew,
  matches,
  price,
  sortPieces,
  type SortKey,
} from "@/lib/catalogue";
import { setLenis } from "@/lib/lenis";
import Nav from "@/components/ui/Nav";
import { Footer, Visit } from "@/components/sections/Outro";

gsap.registerPlugin(Flip);

type Filters = { category: string; occasion: string; finish: string; sort: SortKey; q: string };

const readFilters = (sp: URLSearchParams): Filters => ({
  category: sp.get("category") ?? "",
  occasion: sp.get("occasion") ?? "",
  finish: sp.get("finish") ?? "",
  sort: (sp.get("sort") as SortKey) || "newest",
  q: sp.get("q") ?? "",
});

/** The full collection: filter by category, occasion and finish, sort by price, and search. */
export default function Catalogue() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [f, setF] = useState<Filters>(() => readFilters(new URLSearchParams(sp.toString())));
  const [sheet, setSheet] = useState(false);
  const flip = useRef<Flip.FlipState | null>(null);
  const grid = useRef<HTMLUListElement>(null);

  // smooth scrolling + nav tone, same feel as the home page
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ lerp: reduced ? 1 : 0.1, smoothWheel: !reduced });
    setLenis(lenis);
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    const root = document.documentElement;
    const tone = () => {
      const head = document.querySelector(".cat-head")?.getBoundingClientRect();
      root.dataset.tone = head && head.bottom > 60 ? "velvet" : "cotton";
    };
    tone();
    lenis.on("scroll", tone);
    addEventListener("scroll", tone, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("scroll", tone);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  const results = useMemo(() => sortPieces(PIECES.filter((p) => matches(p, f)), f.sort), [f]);
  const counts = useMemo(
    () =>
      Object.fromEntries(
        CATEGORIES.map((c) => [c.key, PIECES.filter((p) => matches(p, { ...f, category: c.key })).length]),
      ),
    [f],
  );
  const allCount = useMemo(() => PIECES.filter((p) => matches(p, { ...f, category: "" })).length, [f]);
  const active = [f.category, f.occasion, f.finish, f.q].filter(Boolean).length;

  // change filters, keep the URL in step (shareable), and animate the grid between states
  const update = (patch: Partial<Filters>) => {
    if (grid.current) flip.current = Flip.getState(grid.current.querySelectorAll(".product"));
    const next = { ...f, ...patch };
    setF(next);
    const params = new URLSearchParams();
    (["category", "occasion", "finish", "q"] as const).forEach((k) => next[k] && params.set(k, next[k]));
    if (next.sort !== "newest") params.set("sort", next.sort);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };
  const clear = () => update({ category: "", occasion: "", finish: "", q: "" });

  useLayoutEffect(() => {
    const state = flip.current;
    if (!state || !grid.current || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      flip.current = null;
      return;
    }
    flip.current = null;
    Flip.from(state, {
      targets: grid.current.querySelectorAll(".product"),
      duration: 0.6,
      ease: "power3.inOut",
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.03 }),
    });
  }, [results]);

  const chip = (on: boolean) => `chip${on ? " is-on" : ""}`;

  const secondary = (
    <>
      <fieldset className="facet">
        <legend>Occasion</legend>
        <div className="facet__row">
          <button className={chip(!f.occasion)} aria-pressed={!f.occasion} onClick={() => update({ occasion: "" })}>
            Any
          </button>
          {OCCASIONS.map((o) => (
            <button
              key={o.key}
              className={chip(f.occasion === o.key)}
              aria-pressed={f.occasion === o.key}
              onClick={() => update({ occasion: f.occasion === o.key ? "" : o.key })}
            >
              {o.label}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="facet">
        <legend>Finish</legend>
        <div className="facet__row">
          <button className={chip(!f.finish)} aria-pressed={!f.finish} onClick={() => update({ finish: "" })}>
            Any
          </button>
          {FINISHES.map((m) => (
            <button
              key={m.key}
              className={chip(f.finish === m.key)}
              aria-pressed={f.finish === m.key}
              onClick={() => update({ finish: f.finish === m.key ? "" : m.key })}
            >
              {m.label}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="facet facet--sort">
        <span className="facet__label">Sort</span>
        <select value={f.sort} onChange={(e) => update({ sort: e.target.value as SortKey })}>
          {SORTS.map((s) => (
            <option key={s.key} value={s.key}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
    </>
  );

  return (
    <>
      <Nav />
      <main>
        <header className="velvet cat-head" data-tone="velvet">
          <div className="frame">
            <h1 className="h2 cat-head__title">
              The <span className="script">full</span> collection
            </h1>
            <p className="body cat-head__lede">
              Every piece here is in the showroom to try on, and the price you see is the price on the tag. Narrow it
              down by what you are looking for, then come and see it in the light.
            </p>
            <p className="small mt-4">Sample pieces and prices shown while the site is in design.</p>
          </div>
        </header>
        <div className="zari" role="presentation" />

        <section className="cotton cat" data-tone="cotton" aria-label="Collection">
          {/* category tabs + search: always visible, sticky under the nav */}
          <div className="cat-bar">
            <div className="frame cat-bar__inner">
              <nav className="cat-tabs" aria-label="Category">
                <button className={chip(!f.category)} aria-pressed={!f.category} onClick={() => update({ category: "" })}>
                  All <span className="count">{allCount}</span>
                </button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c.key}
                    className={chip(f.category === c.key)}
                    aria-pressed={f.category === c.key}
                    disabled={!counts[c.key] && f.category !== c.key}
                    onClick={() => update({ category: f.category === c.key ? "" : c.key })}
                  >
                    {c.label} <span className="count">{counts[c.key]}</span>
                  </button>
                ))}
              </nav>
              <div className="cat-tools">
                <label className="search">
                  <span className="sr-only">Search the collection</span>
                  <input
                    type="search"
                    placeholder="Search, e.g. jhumka"
                    value={f.q}
                    onChange={(e) => update({ q: e.target.value })}
                  />
                </label>
                <button className="filters-btn" aria-expanded={sheet} onClick={() => setSheet(true)}>
                  Filters{active ? ` (${active})` : ""}
                </button>
              </div>
            </div>
          </div>

          <div className="frame cat-body">
            <aside className="cat-side" aria-label="Filters">
              {secondary}
            </aside>

            <div className="cat-results">
              <div className="cat-meta">
                <p aria-live="polite">
                  {results.length} {results.length === 1 ? "piece" : "pieces"}
                </p>
                {active > 0 && (
                  <button className="btn-text" onClick={clear}>
                    Clear filters
                  </button>
                )}
              </div>

              {results.length === 0 ? (
                <div className="cat-empty">
                  <p className="h3">No pieces match these filters.</p>
                  <p className="body">Try another category or finish, or send us a photo on WhatsApp and we will look for it.</p>
                  <button className="btn btn--velvet" onClick={clear}>
                    Show all pieces
                  </button>
                </div>
              ) : (
                <ul className="cat-grid" ref={grid}>
                  {results.map((p) => (
                    <li key={p.id} className="product" data-flip-id={p.id}>
                      <a href="/#visit" className="product__link">
                        <span className="product__media">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.photo} alt={p.name} loading="lazy" width={800} height={800} />
                          {isNew(p) && <span className="product__new">New</span>}
                        </span>
                        <span className="product__name">{p.name}</span>
                        <span className="product__detail">{describe(p)}</span>
                        <span className="product__price">{price(p.price)}</span>
                        <span className="product__ask">Visit the store</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        <div className="zari" role="presentation" />
        <Visit />
        <Footer />
      </main>

      {/* phones: filters in a sheet */}
      <div className="sheet" data-open={sheet} aria-hidden={!sheet} inert={!sheet}>
        <button className="sheet__scrim" aria-label="Close filters" onClick={() => setSheet(false)} />
        <div className="sheet__panel" role="dialog" aria-label="Filters">
          <div className="sheet__head">
            <p className="h3">Filters</p>
            <button className="btn-text" onClick={() => setSheet(false)}>
              Close
            </button>
          </div>
          {secondary}
          <div className="sheet__foot">
            {active > 0 && (
              <button className="btn-text" onClick={clear}>
                Clear all
              </button>
            )}
            <button className="btn btn--velvet" onClick={() => setSheet(false)}>
              Show {results.length} {results.length === 1 ? "piece" : "pieces"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
