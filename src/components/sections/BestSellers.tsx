"use client";

import { BEST_SELLERS } from "@/lib/site";
import { goTo } from "@/components/ui/Nav";

/** Best sellers: a short row of pieces, each pointing people to the showroom to see it in person. */
export default function BestSellers() {
  return (
    <section id="best-sellers" data-pose="bestsellers" data-tone="cotton" className="cotton sellers">
      <div className="frame">
        <div className="sellers__head">
          <h2 className="h2">Best sellers</h2>
          <p className="body">The pieces families in Kochi ask for most. Come and see them in the showroom.</p>
        </div>
        <ul className="sellers__grid">
          {BEST_SELLERS.map((p) => (
            <li key={p.name} className="product">
              <a href="#visit" onClick={goTo} className="product__link">
                <span className="product__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.name} loading="lazy" width={900} height={900} />
                </span>
                <span className="product__name">{p.name}</span>
                <span className="product__detail">{p.detail}</span>
                <span className="product__ask">Visit the store</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="sellers__more">
          <a href="/collections" className="btn btn--velvet">
            Explore the full collection
          </a>
        </div>
      </div>
    </section>
  );
}
