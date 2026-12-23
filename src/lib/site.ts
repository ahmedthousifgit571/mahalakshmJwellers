// ─────────────────────────────────────────────────────────────
//  All shop content lives here. Replace the placeholders when the
//  real shop details are ready — the layout picks them up.
//
//  The shop sells gold covering (one gram gold) jewellery: copper or
//  brass pieces plated in gold and priced by the piece. Anything marked
//  CONFIRM is a promise the shop has to agree to before launch.
// ─────────────────────────────────────────────────────────────

import { PIECES, type Piece } from "./catalogue";

export const SHOP = {
  name: "Mahalakshmi",
  full: "Mahalakshmi Gold Covering",
  malayalam: "മഹാലക്ഷ്മി",
  city: "Kochi",
  address: "Showroom address to be added, Kochi, Kerala",
  hours: "Monday to Saturday, 10 am to 8:30 pm",
  phone: "+91 96563 89352",
  whatsapp: "https://wa.me/919656389352", // +91 96563 89352
  email: "hello@mahalakshmi.example", // placeholder
  instagram: "#",
  facebook: "#",
};

/** WhatsApp chat with the shop, with a message already typed for the context. */
export const waLink = (message: string) => `${SHOP.whatsapp}?text=${encodeURIComponent(message)}`;

export const WA_MESSAGES = {
  visit: `Hello ${SHOP.full}, I would like to visit your showroom in Kochi. When would be a good time to come?`,
  general: `Hello ${SHOP.full}, I have a question about your gold covering jewellery.`,
};

export type Collection = {
  key: string;
  name: string;
  gem: string; // stone colour on the 3D ring
  stone: string;
  bg: string;
  glow: string;
  light?: boolean; // light background → dark text
  blurb: string;
  cta: string;
  href: string; // opens the full collection, already filtered
};

export const COLLECTIONS: Collection[] = [
  {
    key: "bridal",
    name: "Bridal",
    gem: "#ff2d55",
    stone: "Shown with a ruby-red stone",
    bg: "#4a0c17",
    glow: "#74182a",
    blurb:
      "Complete wedding sets in one gram gold: palakka mala, mullamottu mala, kasu mala, bangles and the thali chain, matched to your saree for a fraction of the gold price.",
    cta: "See bridal sets",
    href: "/collections?occasion=bridal",
  },
  {
    key: "temple",
    name: "Temple",
    gem: "#22e39b",
    stone: "Shown with an emerald-green stone",
    bg: "#14352a",
    glow: "#215440",
    blurb:
      "Nagapadam, manga mala and Lakshmi pendants in antique finish with kemp stones, for weddings, temple festivals and classical dance.",
    cta: "See temple jewellery",
    href: "/collections?occasion=temple",
  },
  {
    key: "sparkle",
    name: "Sparkle",
    gem: "#ffffff",
    stone: "Shown with an American diamond",
    bg: "#e2dbcb",
    glow: "#f3eee3",
    light: true,
    blurb:
      "Rings, studs and pendants set with American diamond (AD) stones that catch the light like the real thing, in gold or rose gold plating.",
    cta: "See AD stone jewellery",
    href: "/collections?finish=ad",
  },
  {
    key: "everyday",
    name: "Everyday",
    gem: "#4d7bff",
    stone: "Shown with a sapphire-blue stone",
    bg: "#1b2240",
    glow: "#2b3866",
    blurb: "Light chains, studs and bangles for work and college, sealed against sweat so you can wear them every day.",
    cta: "See everyday pieces",
    href: "/collections?occasion=everyday",
  },
];

// SAMPLE values for the design only. Gold covering is priced by the piece, so this
// replaces the gold-rate table a gold shop would show. Keep the "from" prices in step
// with the cheapest piece of each kind in src/lib/catalogue.ts.
export const PRICE_GUIDE = [
  { piece: "Earrings", note: "Studs, drops and jhumkas", from: 249 },
  { piece: "Chains", note: "Daily wear to long chains", from: 299 },
  { piece: "Bangles", note: "Plain, carved and stone-set", from: 449 },
  { piece: "Necklaces", note: "Malas, harams and necklace sets", from: 1299 },
  { piece: "Bridal sets", note: "Necklace, haram, bangles and earrings", from: 4999 },
];

// The best sellers on the home page, picked from the full collection by id
// (see src/lib/catalogue.ts) so names, photos and prices stay in one place.
const BEST_SELLER_IDS = ["bridal-necklace-set", "filigree-bangles", "polki-ring", "bead-jhumkas"];

export const BEST_SELLERS: Piece[] = BEST_SELLER_IDS.map((id) => {
  const piece = PIECES.find((p) => p.id === id);
  if (!piece) throw new Error(`Best seller "${id}" is not in the catalogue`);
  return piece;
});

export const PROMISES = [
  {
    // CONFIRM the guarantee period with the shop
    title: "Colour guarantee",
    text: "Every plated piece comes with a colour guarantee written on your bill. If the colour fades within that time, we re-plate it free.",
  },
  {
    title: "Anti-tarnish coating",
    text: "A clear coat seals every piece against sweat and moisture, so it keeps its colour through daily wear.",
  },
  {
    // CONFIRM the shop offers re-plating and repairs
    title: "Re-plating and repairs",
    text: "When a favourite piece dulls after years of wear, bring it in. We re-plate it, reset loose stones and polish it like new.",
  },
  {
    title: "Simple care, long shine",
    text: "Keep it dry, put it on after perfume and store it in its box. We show you how when you buy, so it lasts for years.",
  },
];

// ── Google reviews ─────────────────────────────────────────────
// Paste real reviews from the shop's Google Maps / Business Profile page.
// The section stays hidden until at least one review is added.
export type Review = {
  name: string; // as shown on Google
  rating: number; // 1–5
  text: string;
  when?: string; // optional, e.g. "March 2026"
};

export const REVIEWS: Review[] = [];

// Design samples only — written for the layout, not by customers. They are shown
// labelled "Sample review" while REVIEWS is empty and disappear once real ones are added.
export const SAMPLE_REVIEWS: Review[] = [
  { name: "Anjali Menon", rating: 5, text: "My whole wedding look was gold covering from here: palakka mala, kasu mala and bangles. Nobody could tell in the photos, and it cost less than one real gold bangle." },
  { name: "Rahul Nair", rating: 5, text: "Bought a one gram gold chain for my wife. She wears it every day, even through the monsoon, and eight months on the colour hasn't faded at all." },
  { name: "Fathima Rasheed", rating: 4, text: "Best place for covering jewellery for college. Light chains, studs and bracelets that look like gold and don't cost much. Busy on weekends, so go on a weekday." },
  { name: "Lakshmi Iyer", rating: 5, text: "We bought a full temple set in antique finish for my daughter's Bharatanatyam arangettam: haram, oddiyanam, jhumkas and the head pieces. Under the stage lights it looked just like real temple gold, and they had it ready a week early." },
  { name: "Arjun Pillai", rating: 5, text: "My mother's old covering bangles had gone dull after years of use. They re-plated them and they came back looking brand new, for a very fair charge." },
  { name: "Sneha Thomas", rating: 5, text: "I wear their AD stone studs to the office every day. Months later they still sparkle, with no fading and none of the black marks cheap covering leaves on the skin." },
  { name: "Mohammed Shafi", rating: 4, text: "Bought a covering bridal set for my sister's wedding. Fixed price on the tag, no gold rate or making charge to argue about. Wish they had a few more matte designs." },
  { name: "Divya Krishnan", rating: 5, text: "I didn't want to carry real gold on a trip abroad, so I bought a one gram gold necklace set here for a family wedding. Everyone asked where my gold was from." },
];

export const GOOGLE_REVIEWS = {
  rating: 0, // overall Google rating, e.g. 4.8
  count: 0, // total number of Google reviews
  url: "", // link to the shop's Google Maps page
};

export const CRAFT_FACTS = [
  { title: "1 gram", text: "Gold micro-plating" },
  { title: "Copper", text: "Strong, light base" },
  { title: "Sealed", text: "Anti-tarnish coat" },
];

// "/#…" links scroll smoothly on the home page and navigate there from other pages.
export const NAV_LINKS = [
  { href: "/collections", label: "Collections" },
  { href: "/#best-sellers", label: "Best sellers" },
  { href: "/#prices", label: "Prices" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#visit", label: "Visit" },
];
