// ─────────────────────────────────────────────────────────────
//  All shop content lives here. Replace the placeholders when the
//  real shop details are ready — the layout picks them up.
// ─────────────────────────────────────────────────────────────

export const SHOP = {
  name: "Mahalakshmi",
  full: "Mahalakshmi Jewellery",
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
  visit: "Hello Mahalakshmi Jewellery, I would like to visit your showroom in Kochi. When would be a good time to come?",
  general: "Hello Mahalakshmi Jewellery, I have a question about your jewellery.",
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
    stone: "Shown with a ruby",
    bg: "#4a0c17",
    glow: "#74182a",
    blurb:
      "Complete wedding sets: palakka mala, mullamottu mala, kasu mala, bangles and the thali chain, planned with you over a few visits.",
    cta: "See bridal sets",
    href: "/collections?occasion=bridal",
  },
  {
    key: "temple",
    name: "Temple",
    gem: "#22e39b",
    stone: "Shown with an emerald",
    bg: "#14352a",
    glow: "#215440",
    blurb:
      "Nagapadam, manga mala and deity pendants in the old Kerala temple style, finished by hand in our workshop.",
    cta: "See temple jewellery",
    href: "/collections?occasion=temple",
  },
  {
    key: "solitaire",
    name: "Solitaire",
    gem: "#ffffff",
    stone: "Shown with a diamond",
    bg: "#e2dbcb",
    glow: "#f3eee3",
    light: true,
    blurb:
      "Certified diamonds set in 18K gold. Engagement rings, studs and pendants, with the grading report in the box.",
    cta: "See solitaires",
    href: "/collections?category=rings&material=diamond",
  },
  {
    key: "everyday",
    name: "Everyday",
    gem: "#4d7bff",
    stone: "Shown with a sapphire",
    bg: "#1b2240",
    glow: "#2b3866",
    blurb: "Light chains, studs and bangles you can wear to work and forget you have on.",
    cta: "See everyday gold",
    href: "/collections?occasion=everyday",
  },
];

// SAMPLE values for the design only — the shop sets these each morning.
export const GOLD_RATES = [
  { karat: "24K", purity: "999", note: "Coins and bars", perGram: 12980 },
  { karat: "22K", purity: "916", note: "Most jewellery", perGram: 11900 },
  { karat: "18K", purity: "750", note: "Diamond settings", perGram: 9735 },
];

// Placeholder photos from Unsplash (free to use under the Unsplash License, loaded from
// Unsplash's image server). Replace them with the shop's own photos: put files in
// /public/products and set `src` to e.g. "/products/necklace.jpg".
// Photo pages, for credit or reference:
//   necklace  https://unsplash.com/photos/gold-necklace-and-earrings-displayed-on-white-stands-LA0edB8tqC0
//   bangles   https://unsplash.com/photos/a-stack-of-ornate-gold-bangles-on-a-dark-surface-wreS7kv_tLE
//   ring      https://unsplash.com/photos/gold-and-diamond-studded-ring-7tJQEbhgF2g
//   jhumkas   https://unsplash.com/photos/gold-and-silver-beaded-bracelets-XPUxDVWBGYM
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?w=900&h=900&fit=crop&q=80&auto=format`;

export const BEST_SELLERS = [
  {
    name: "Bridal necklace set",
    detail: "22K gold necklace with matching earrings",
    src: unsplash("1758995115857-2de1eb6283d0"),
  },
  {
    name: "Filigree bangles",
    detail: "22K gold, hand-finished filigree work",
    src: unsplash("1758995116383-f51775896add"),
  },
  {
    name: "Polki diamond ring",
    detail: "Uncut diamonds set in 22K gold",
    src: unsplash("1626784213922-d9f1e050cf8f"),
  },
  {
    name: "Bead jhumkas",
    detail: "22K gold jhumkas with ruby accents",
    src: unsplash("1626784215013-13322cb0e471"),
  },
];

export const PROMISES = [
  {
    title: "BIS hallmark and HUID",
    text: "Every gold piece is hallmarked and carries a six-digit HUID you can check on the BIS Care app.",
  },
  {
    title: "Diamond certificates",
    text: "Solitaires come with an independent grading report for cut, colour, clarity and carat.",
  },
  {
    title: "Free cleaning and claw checks",
    text: "Bring your jewellery back any time. We clean it and check every setting at no charge.",
  },
  {
    title: "Old gold exchange",
    text: "We weigh and test your old gold in front of you and show you how the value is worked out.",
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
  { name: "Anjali Menon", rating: 5, text: "Bought my wedding necklace and bangles here. The staff were patient through three visits and helped me match everything to my kasavu saree." },
  { name: "Rahul Nair", rating: 5, text: "Came in for a simple engagement ring and left with exactly what we wanted. Hallmark and weight explained clearly before billing." },
  { name: "Fathima Rasheed", rating: 4, text: "Lovely collection of light-weight daily wear chains. It gets busy on weekends, so go on a weekday if you want time to browse." },
  { name: "Lakshmi Iyer", rating: 5, text: "My mother has bought gold from Mahalakshmi for years, and now I do too. The kasu mala for my daughter's wedding came out beautifully, and they finished it a week before the date." },
  { name: "Arjun Pillai", rating: 5, text: "Exchanged some old jewellery for a new chain. They weighed it in front of us and explained the deduction clearly. No pressure at all." },
  { name: "Sneha Thomas", rating: 5, text: "Got a pair of jhumkas resized and polished. They look brand new. Friendly people and a calm showroom." },
  { name: "Mohammed Shafi", rating: 4, text: "Good designs in palakka and manga mala. Prices are in line with the day's gold rate and the making charges were explained upfront." },
  { name: "Divya Krishnan", rating: 5, text: "Bought a diamond nose pin as a gift for my sister. They helped me choose within my budget and packed it beautifully." },
];

export const GOOGLE_REVIEWS = {
  rating: 0, // overall Google rating, e.g. 4.8
  count: 0, // total number of Google reviews
  url: "", // link to the shop's Google Maps page
};

export const CRAFT_FACTS = [
  { title: "22K gold", text: "BIS hallmarked" },
  { title: "HUID", text: "On every piece" },
  { title: "Set by hand", text: "Claw by claw" },
];

// "/#…" links scroll smoothly on the home page and navigate there from other pages.
export const NAV_LINKS = [
  { href: "/collections", label: "Collections" },
  { href: "/#best-sellers", label: "Best sellers" },
  { href: "/#gold-rate", label: "Gold rate" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#visit", label: "Visit" },
];
