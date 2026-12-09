"use client";

import { GOLD_RATES, PROMISES, SHOP, WA_MESSAGES, waLink } from "@/lib/site";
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
          A Kerala bride’s coin necklace, each coin stamped with Lakshmi, the goddess our shop is named for. We also make
          palakka mala, mullamottu mala, nagapadam and manga mala to order.
        </p>
      </div>
    </section>
  );
}

const inr = new Intl.NumberFormat("en-IN");

export function GoldRate() {
  return (
    <section id="gold-rate" data-pose="rate" data-tone="cotton" className="cotton rate-section">
      <div className="frame grid md:grid-cols-12">
        <div className="md:col-span-7 lg:col-span-6">
          <h2 className="h2">Gold rate today</h2>
          <p className="body mt-5">
            Kerala prices gold by the pavan, which is 8 grams. Making charges are added per piece and shown on your bill.
          </p>
          <table className="rates">
            <thead>
              <tr>
                <th scope="col">Gold</th>
                <th scope="col">Per gram</th>
                <th scope="col">Per pavan</th>
              </tr>
            </thead>
            <tbody>
              {GOLD_RATES.map((r) => (
                <tr key={r.karat}>
                  <th scope="row">
                    {r.karat}
                    <span>
                      {r.purity}, {r.note.toLowerCase()}
                    </span>
                  </th>
                  <td>₹{inr.format(r.perGram)}</td>
                  <td>₹{inr.format(r.perGram * 8)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="small mt-4">Sample rates shown while the site is in design.</p>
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
          Try things on and take your time. For wedding sets, book a private appointment and bring the family.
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
