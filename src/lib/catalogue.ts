// ─────────────────────────────────────────────────────────────
//  The full collection shown on /collections.
//
//  SAMPLE DATA for the design: the pieces, photos and prices are placeholders.
//  Photos are from Unsplash (free to use under the Unsplash License), loaded from
//  Unsplash's image server. Replace each piece with the shop's own: put the photo
//  in /public/products and set `photo` to a path such as "/products/bridal-set.jpg".
//
//  Gold covering is priced by the piece (no gold rate, making charge or wastage),
//  so every piece carries its tag price in rupees.
// ─────────────────────────────────────────────────────────────

export const CATEGORIES = [
  { key: "necklaces", label: "Necklaces" },
  { key: "earrings", label: "Earrings" },
  { key: "bangles", label: "Bangles" },
  { key: "bracelets", label: "Bracelets" },
  { key: "rings", label: "Rings" },
  { key: "pendants", label: "Pendants" },
  { key: "chains", label: "Chains" },
] as const;

export const OCCASIONS = [
  { key: "bridal", label: "Bridal" },
  { key: "temple", label: "Temple" },
  { key: "everyday", label: "Everyday" },
] as const;

/** Plating finishes a piece can have. */
const FINISH_LABELS = {
  polish: "Gold polish",
  antique: "Antique matte",
  rose: "Rose gold",
} as const;

/** The "Finish" filter: the two main platings, plus anything set with American diamond stones. */
export const FINISHES = [
  { key: "polish", label: "Gold polish" },
  { key: "antique", label: "Antique matte" },
  { key: "ad", label: "With AD stones" },
] as const;

export const SORTS = [
  { key: "newest", label: "Newest first" },
  { key: "low", label: "Price: low to high" },
  { key: "high", label: "Price: high to low" },
  { key: "name", label: "Name: A to Z" },
] as const;

export type Category = (typeof CATEGORIES)[number]["key"];
export type Occasion = (typeof OCCASIONS)[number]["key"];
export type FinishFilter = (typeof FINISHES)[number]["key"];
export type SortKey = (typeof SORTS)[number]["key"];

export type Piece = {
  id: string;
  name: string;
  category: Category;
  occasion: Occasion;
  finish: keyof typeof FINISH_LABELS;
  ad?: boolean; // set with American diamond (cubic zirconia) stones
  price: number; // tag price in rupees
  added: string; // ISO date the piece arrived — drives "Newest first" and the New tag
  photo: string;
};

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?w=800&h=800&fit=crop&q=78&auto=format`;

export const PIECES: Piece[] = [
  // necklaces
  { id: "bridal-necklace-set", name: "Bridal necklace set", category: "necklaces", occasion: "bridal", finish: "polish", price: 3499, added: "2026-11-28", photo: unsplash("1758995115857-2de1eb6283d0") },
  { id: "kerala-choker-set", name: "Kerala choker set", category: "necklaces", occasion: "bridal", finish: "polish", price: 2799, added: "2026-09-14", photo: unsplash("1758995115682-1452a1a9e35b") },
  { id: "lace-necklace-set", name: "Lace necklace set", category: "necklaces", occasion: "bridal", finish: "polish", price: 2999, added: "2026-08-02", photo: unsplash("1640183298005-3a4497cc6a37") },
  { id: "gold-bead-mala", name: "Gold bead mala", category: "necklaces", occasion: "temple", finish: "antique", price: 1299, added: "2026-11-20", photo: unsplash("1758995115518-26f90aa61b97") },
  { id: "pearl-gold-necklace", name: "Pearl and gold necklace", category: "necklaces", occasion: "bridal", finish: "polish", price: 1599, added: "2026-07-18", photo: unsplash("1721103418312-b0057a8c31c2") },
  { id: "leaf-necklace-set", name: "Leaf filigree necklace set", category: "necklaces", occasion: "bridal", finish: "polish", price: 2499, added: "2026-12-05", photo: unsplash("1787769499983-cf60247272c9") },
  { id: "long-haram", name: "Long haram", category: "necklaces", occasion: "temple", finish: "antique", price: 2199, added: "2026-06-30", photo: unsplash("1705326454924-f6777522b030") },
  // earrings
  { id: "bead-jhumkas", name: "Bead jhumkas", category: "earrings", occasion: "temple", finish: "antique", price: 449, added: "2026-10-05", photo: unsplash("1626784215013-13322cb0e471") },
  { id: "ruby-jhumkas", name: "Ruby jhumkas", category: "earrings", occasion: "bridal", finish: "polish", price: 599, added: "2026-11-30", photo: unsplash("1653227907864-560dce4c252d") },
  { id: "ruby-studs", name: "Ruby and gold studs", category: "earrings", occasion: "everyday", finish: "polish", price: 249, added: "2026-05-11", photo: unsplash("1645994044915-a67a383f7c6a") },
  { id: "gold-drops", name: "Gold drop earrings", category: "earrings", occasion: "everyday", finish: "polish", price: 299, added: "2026-11-24", photo: unsplash("1727990865600-91f8cb8b0168") },
  { id: "ad-cluster-studs", name: "AD cluster studs", category: "earrings", occasion: "everyday", finish: "polish", ad: true, price: 349, added: "2026-08-21", photo: unsplash("1626784215021-2e39ccf971cd") },
  // bangles
  { id: "filigree-bangles", name: "Filigree bangles", category: "bangles", occasion: "bridal", finish: "polish", price: 1199, added: "2026-10-26", photo: unsplash("1758995116383-f51775896add") },
  { id: "inlay-bangles", name: "Inlay bangles", category: "bangles", occasion: "temple", finish: "antique", price: 899, added: "2026-12-02", photo: unsplash("1787769499046-8a94b2de1f62") },
  { id: "carved-temple-bangle", name: "Carved temple bangle", category: "bangles", occasion: "temple", finish: "antique", price: 449, added: "2026-09-03", photo: unsplash("1787769500047-913e2464bb03") },
  { id: "stone-set-kada", name: "Stone-set kada", category: "bangles", occasion: "bridal", finish: "polish", price: 799, added: "2026-07-07", photo: unsplash("1611598935678-c88dca238fce") },
  // bracelets
  { id: "twin-bracelets", name: "Twin gold bracelets", category: "bracelets", occasion: "everyday", finish: "polish", price: 499, added: "2026-10-12", photo: unsplash("1728381031272-ba3f537feadd") },
  { id: "kada-bracelets", name: "Kada bracelets", category: "bracelets", occasion: "everyday", finish: "polish", price: 549, added: "2026-06-15", photo: unsplash("1690175867343-2af70ea57537") },
  { id: "chain-bracelets", name: "Chain bracelets", category: "bracelets", occasion: "everyday", finish: "polish", price: 349, added: "2026-11-18", photo: unsplash("1708220040856-131e4f86a1aa") },
  // rings
  { id: "polki-ring", name: "Polki-style stone ring", category: "rings", occasion: "bridal", finish: "polish", ad: true, price: 399, added: "2026-09-27", photo: unsplash("1626784213922-d9f1e050cf8f") },
  { id: "ad-flower-ring", name: "AD flower ring", category: "rings", occasion: "everyday", finish: "polish", ad: true, price: 299, added: "2026-11-26", photo: unsplash("1611955167811-4711904bb9f8") },
  { id: "ad-solitaire-ring", name: "AD solitaire ring", category: "rings", occasion: "bridal", finish: "polish", ad: true, price: 349, added: "2026-08-09", photo: unsplash("1610109108120-7aeac1ae2c1f") },
  { id: "ad-band-rings", name: "AD band rings", category: "rings", occasion: "bridal", finish: "polish", ad: true, price: 449, added: "2026-05-29", photo: unsplash("1543294001-f7cd5d7fb516") },
  { id: "rose-gold-ad-ring", name: "Rose gold AD ring", category: "rings", occasion: "everyday", finish: "rose", ad: true, price: 329, added: "2026-10-19", photo: unsplash("1713950920412-97799efdf870") },
  { id: "marquise-ad-ring", name: "Marquise AD ring", category: "rings", occasion: "everyday", finish: "polish", ad: true, price: 379, added: "2026-12-04", photo: unsplash("1787520300787-b24e79ec9452") },
  { id: "classic-gold-ring", name: "Classic gold ring", category: "rings", occasion: "everyday", finish: "polish", price: 199, added: "2026-04-22", photo: unsplash("1720093601709-66ce9c0068a1") },
  // pendants
  { id: "flower-pendant", name: "Gold flower pendant", category: "pendants", occasion: "temple", finish: "antique", price: 249, added: "2026-09-09", photo: unsplash("1758995115560-59c10d6cc28f") },
  { id: "ad-bar-pendant", name: "AD bar pendant", category: "pendants", occasion: "everyday", finish: "polish", ad: true, price: 299, added: "2026-11-29", photo: unsplash("1771515411694-57fb626159d1") },
  { id: "heart-charm-pendant", name: "Heart charm pendant", category: "pendants", occasion: "everyday", finish: "rose", price: 229, added: "2026-07-25", photo: unsplash("1761210875101-1273b9ae5600") },
  // chains
  { id: "curb-chain", name: "Curb chain", category: "chains", occasion: "everyday", finish: "polish", price: 449, added: "2026-10-30", photo: unsplash("1721807550979-6e662d370e92") },
  { id: "link-chain", name: "Link chain", category: "chains", occasion: "everyday", finish: "polish", price: 399, added: "2026-08-16", photo: unsplash("1771734065116-61e16b353ded") },
  { id: "cable-chain", name: "Cable chain", category: "chains", occasion: "everyday", finish: "polish", price: 379, added: "2026-06-04", photo: unsplash("1585711715631-1e6bf224f092") },
  { id: "fine-gold-chain", name: "Fine gold chain", category: "chains", occasion: "everyday", finish: "polish", price: 299, added: "2026-11-12", photo: unsplash("1611107683227-e9060eccd846") },
];

/** Pieces added in the last 30 days of the newest arrival get a "New" tag. */
const newest = Math.max(...PIECES.map((p) => Date.parse(p.added)));
export const isNew = (p: Piece) => newest - Date.parse(p.added) <= 30 * 86400000;

/** One line under the name, e.g. "Antique matte finish" or "Gold polish with AD stones". */
export const describe = (p: Piece) => `${FINISH_LABELS[p.finish]}${p.ad ? " with AD stones" : " finish"}`;

const inr = new Intl.NumberFormat("en-IN");
/** Tag price, e.g. "₹1,299". */
export const price = (rupees: number) => `₹${inr.format(rupees)}`;

export function matches(p: Piece, f: { category?: string; occasion?: string; finish?: string; q?: string }) {
  if (f.category && p.category !== f.category) return false;
  if (f.occasion && p.occasion !== f.occasion) return false;
  if (f.finish === "ad" && !p.ad) return false;
  if ((f.finish === "polish" || f.finish === "antique") && p.finish !== f.finish) return false;
  if (f.q) {
    const hay = `${p.name} ${p.category} ${p.occasion} ${describe(p)} ${p.ad ? "american diamond cz" : ""}`.toLowerCase();
    if (!f.q.toLowerCase().split(/\s+/).every((w) => hay.includes(w))) return false;
  }
  return true;
}

export function sortPieces(list: Piece[], sort: SortKey) {
  const out = [...list];
  if (sort === "newest") out.sort((a, b) => b.added.localeCompare(a.added));
  if (sort === "low") out.sort((a, b) => a.price - b.price);
  if (sort === "high") out.sort((a, b) => b.price - a.price);
  if (sort === "name") out.sort((a, b) => a.name.localeCompare(b.name));
  return out;
}
