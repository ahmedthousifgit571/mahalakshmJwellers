"use client";

import { PRICE_GUIDE, PROMISES, SHOP, WA_MESSAGES, waLink } from "@/lib/site";
import { price } from "@/lib/catalogue";
import Lotus from "@/components/ui/Lotus";

export function Heritage() {
  return (
    <section id="heritage" data-pose="heritage" data-pose-in="heritageIn" data-hold data-tone="velvet" className="velvet h-[280vh]">
      <div className="sticky top-0 h-[100svh] frame flex flex-col items-center justify-between pt-[13vh] pb-[8vh] text-center">
        <div>
          <p className="ml-word" lang="ml">
            കാശുമാല
          </p>
          <h2 className="h2 mt-3">
            The kasu <span className="script">mala</span>
          </h2>
        </div>
        <p className="body max-w-[50ch]">
          The Kerala bride’s coin necklace, made in gold covering. Every coin is stamped with Lakshmi, the goddess our
          shop is named for, and plated to match the rest of your set. Palakka mala, mullamottu mala and manga mala too:
          the full traditional look, without buying it in gold.
        </p>
      </div>
    </section>
  );
}

/** Gold covering is priced by the piece, so in place of a gold-rate table: where each kind of piece starts. */
export function PriceGuide() {
  return (
    <section id="prices" data-pose="rate" data-tone="cotton" className="cotton rate-section">
      <div className="frame grid md:grid-cols-12">
        <div className="md:col-span-7 lg:col-span-6">
          <h2 className="h2">Priced by the piece</h2>
          <p className="body mt-5">
            Gold covering has no gold rate, no making charge and no wastage. The price on the tag is the price you pay.
            Here is where each kind of piece starts.
          </p>
          <table className="rates">
            <thead>
              <tr>
                <th scope="col">Piece</th>
                <th scope="col">Starts from</th>
              </tr>
            </thead>
            <tbody>
              {PRICE_GUIDE.map((r) => (
                <tr key={r.piece}>
                  <th scope="row">
                    {r.piece}
                    <span>{r.note}</span>
                  </th>
                  <td>{price(r.from)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="small mt-4">Sample prices shown while the site is in design.</p>
        </div>
      </div>
    </section>
  );
}

export function Promises() {
  return (
    <section data-pose="promise" data-tone="cotton" className="cotton promise-section">
      <div className="frame grid md:grid-cols-12">
        <div className="md:col-start-6 md:col-span-7">
          <h2 className="h2">What comes with every piece</h2>
          <div className="promises">
            {PROMISES.map((p) => (
              <div key={p.title} className="promise">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Visit() {
  return (
    <section id="visit" data-pose="visit" data-tone="velvet" className="velvet visit">
      <div className="frame text-center">
        <h2 className="h2">
            Visit the <span className="script">showroom</span>
          </h2>
        <p className="body mx-auto mt-6 max-w-[44ch]">
          Try things on and take your time. Planning a full bridal set? Message us first and we will have the designs
          ready when the family comes in.
        </p>
        <div className="actions justify-center mt-10">
          <a className="btn btn--zari" href={waLink(WA_MESSAGES.visit)} target="_blank" rel="noreferrer">
            Message us on WhatsApp
          </a>
          <a className="btn-text" href={`tel:${SHOP.phone.replace(/\s/g, "")}`}>
            Call the showroom
          </a>
        </div>
        <dl className="visit__details">
          <div>
            <dt>Address</dt>
            <dd>{SHOP.address}</dd>
          </div>
          <div>
            <dt>Open</dt>
            <dd>{SHOP.hours}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{SHOP.phone}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer data-pose="footer" data-pose-start="bottom bottom" data-tone="velvet" className="velvet footer">
      <div className="frame footer__inner">
        <Lotus className="footer__lotus" />
        <p className="footer__name">{SHOP.name}</p>
        <p className="footer__ml" lang="ml">
          {SHOP.malayalam}
        </p>
        <div className="footer__row">
          <span>© {SHOP.full}, Kochi</span>
          <span className="footer__links">
            <a href={SHOP.instagram}>Instagram</a>
            <a href={SHOP.facebook}>Facebook</a>
            <a href={`mailto:${SHOP.email}`}>Email</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
