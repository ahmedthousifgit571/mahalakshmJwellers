// ─────────────────────────────────────────────────────────────
//  The full collection shown on /collections.
//
//  SAMPLE DATA for the design. Photos are placeholders from Unsplash (free to use
//  under the Unsplash License), loaded from Unsplash's image server. Replace each
//  piece with the shop's own: put the photo in /public/products and set `photo`
//  to a path such as "/products/bridal-set.jpg".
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

export const MATERIALS = [
  { key: "22k", label: "22K gold" },
  { key: "18k", label: "18K gold" },
  { key: "diamond", label: "With diamonds" },
] as const;

export const SORTS = [
  { key: "newest", label: "Newest first" },
  { key: "light", label: "Weight: light to heavy" },
  { key: "heavy", label: "Weight: heavy to light" },
  { key: "name", label: "Name: A to Z" },
] as const;

export type Category = (typeof CATEGORIES)[number]["key"];
export type Occasion = (typeof OCCASIONS)[number]["key"];
export type Material = (typeof MATERIALS)[number]["key"];
export type SortKey = (typeof SORTS)[number]["key"];

export type Piece = {
  id: string;
  name: string;
  category: Category;
  occasion: Occasion;
  karat: "22k" | "18k";
  diamonds?: boolean;
  grams: number; // approximate weight
  added: string; // ISO date the piece arrived — drives "Newest first" and the New tag
  photo: string;
};

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?w=800&h=800&fit=crop&q=78&auto=format`;

export const PIECES: Piece[] = [
  // necklaces
  { id: "bridal-necklace-set", name: "Bridal necklace set", category: "necklaces", occasion: "bridal", karat: "22k", grams: 62, added: "2026-11-28", photo: unsplash("1758995115857-2de1eb6283d0") },
  { id: "kerala-choker-set", name: "Kerala choker set", category: "necklaces", occasion: "bridal", karat: "22k", grams: 48, added: "2026-09-14", photo: unsplash("1758995115682-1452a1a9e35b") },
  { id: "lace-necklace-set", name: "Lace necklace set", category: "necklaces", occasion: "bridal", karat: "22k", grams: 54, added: "2026-08-02", photo: unsplash("1640183298005-3a4497cc6a37") },
  { id: "gold-bead-mala", name: "Gold bead mala", category: "necklaces", occasion: "temple", karat: "22k", grams: 28, added: "2026-11-20", photo: unsplash("1758995115518-26f90aa61b97") },
  { id: "pearl-gold-necklace", name: "Pearl and gold necklace", category: "necklaces", occasion: "bridal", karat: "22k", grams: 34, added: "2026-07-18", photo: unsplash("1721103418312-b0057a8c31c2") },
  { id: "leaf-necklace-set", name: "Leaf filigree necklace set", category: "necklaces", occasion: "bridal", karat: "22k", grams: 46, added: "2026-12-05", photo: unsplash("1787769499983-cf60247272c9") },
  { id: "long-haram", name: "Long haram", category: "necklaces", occasion: "temple", karat: "22k", grams: 40, added: "2026-06-30", photo: unsplash("1705326454924-f6777522b030") },
  // earrings
  { id: "bead-jhumkas", name: "Bead jhumkas", category: "earrings", occasion: "temple", karat: "22k", grams: 12, added: "2026-10-05", photo: unsplash("1626784215013-13322cb0e471") },
  { id: "ruby-jhumkas", name: "Ruby jhumkas", category: "earrings", occasion: "bridal", karat: "22k", grams: 16, added: "2026-11-30", photo: unsplash("1653227907864-560dce4c252d") },
  { id: "ruby-studs", name: "Ruby and gold studs", category: "earrings", occasion: "everyday", karat: "22k", grams: 6, added: "2026-05-11", photo: unsplash("1645994044915-a67a383f7c6a") },
  { id: "gold-drops", name: "Gold drop earrings", category: "earrings", occasion: "everyday", karat: "18k", grams: 5, added: "2026-11-24", photo: unsplash("1727990865600-91f8cb8b0168") },
  { id: "diamond-cluster-studs", name: "Diamond cluster studs", category: "earrings", occasion: "everyday", karat: "18k", diamonds: true, grams: 4, added: "2026-08-21", photo: unsplash("1626784215021-2e39ccf971cd") },
  // bangles
  { id: "filigree-bangles", name: "Filigree bangles", category: "bangles", occasion: "bridal", karat: "22k", grams: 72, added: "2026-10-26", photo: unsplash("1758995116383-f51775896add") },
  { id: "inlay-bangles", name: "Inlay bangles", category: "bangles", occasion: "temple", karat: "22k", grams: 38, added: "2026-12-02", photo: unsplash("1787769499046-8a94b2de1f62") },
  { id: "carved-temple-bangle", name: "Carved temple bangle", category: "bangles", occasion: "temple", karat: "22k", grams: 24, added: "2026-09-03", photo: unsplash("1787769500047-913e2464bb03") },
  { id: "stone-set-kada", name: "Stone-set kada", category: "bangles", occasion: "bridal", karat: "22k", grams: 30, added: "2026-07-07", photo: unsplash("1611598935678-c88dca238fce") },
  // bracelets
  { id: "twin-bracelets", name: "Twin gold bracelets", category: "bracelets", occasion: "everyday", karat: "22k", grams: 18, added: "2026-10-12", photo: unsplash("1728381031272-ba3f537feadd") },
  { id: "kada-bracelets", name: "Kada bracelets", category: "bracelets", occasion: "everyday", karat: "22k", grams: 20, added: "2026-06-15", photo: unsplash("1690175867343-2af70ea57537") },
  { id: "chain-bracelets", name: "Chain bracelets", category: "bracelets", occasion: "everyday", karat: "18k", grams: 9, added: "2026-11-18", photo: unsplash("1708220040856-131e4f86a1aa") },
  // rings
  { id: "polki-ring", name: "Polki diamond ring", category: "rings", occasion: "bridal", karat: "22k", diamonds: true, grams: 8, added: "2026-09-27", photo: unsplash("1626784213922-d9f1e050cf8f") },
  { id: "flower-diamond-ring", name: "Diamond flower ring", category: "rings", occasion: "everyday", karat: "18k", diamonds: true, grams: 4, added: "2026-11-26", photo: unsplash("1611955167811-4711904bb9f8") },
  { id: "solitaire-ring", name: "Diamond solitaire ring", category: "rings", occasion: "bridal", karat: "18k", diamonds: true, grams: 3, added: "2026-08-09", photo: unsplash("1610109108120-7aeac1ae2c1f") },
  { id: "diamond-bands", name: "Diamond band rings", category: "rings", occasion: "bridal", karat: "18k", diamonds: true, grams: 6, added: "2026-05-29", photo: unsplash("1543294001-f7cd5d7fb516") },
  { id: "rose-gold-ring", name: "Rose gold diamond ring", category: "rings", occasion: "everyday", karat: "18k", diamonds: true, grams: 3.5, added: "2026-10-19", photo: unsplash("1713950920412-97799efdf870") },
  { id: "marquise-ring", name: "Marquise diamond ring", category: "rings", occasion: "everyday", karat: "18k", diamonds: true, grams: 3, added: "2026-12-04", photo: unsplash("1787520300787-b24e79ec9452") },
  { id: "classic-gold-ring", name: "Classic gold ring", category: "rings", occasion: "everyday", karat: "22k", grams: 6, added: "2026-04-22", photo: unsplash("1720093601709-66ce9c0068a1") },
  // pendants
  { id: "flower-pendant", name: "Gold flower pendant", category: "pendants", occasion: "temple", karat: "22k", grams: 5, added: "2026-09-09", photo: unsplash("1758995115560-59c10d6cc28f") },
  { id: "diamond-bar-pendant", name: "Diamond bar pendant", category: "pendants", occasion: "everyday", karat: "18k", diamonds: true, grams: 4, added: "2026-11-29", photo: unsplash("1771515411694-57fb626159d1") },
  { id: "heart-charm-pendant", name: "Heart charm pendant", category: "pendants", occasion: "everyday", karat: "18k", grams: 4, added: "2026-07-25", photo: unsplash("1761210875101-1273b9ae5600") },
  // chains
  { id: "curb-chain", name: "Curb chain", category: "chains", occasion: "everyday", karat: "22k", grams: 16, added: "2026-10-30", photo: unsplash("1721807550979-6e662d370e92") },
  { id: "link-chain", name: "Link chain", category: "chains", occasion: "everyday", karat: "22k", grams: 12, added: "2026-08-16", photo: unsplash("1771734065116-61e16b353ded") },
  { id: "cable-chain", name: "Cable chain", category: "chains", occasion: "everyday", karat: "22k", grams: 14, added: "2026-06-04", photo: unsplash("1585711715631-1e6bf224f092") },
  { id: "fine-gold-chain", name: "Fine gold chain", category: "chains", occasion: "everyday", karat: "22k", grams: 8, added: "2026-11-12", photo: unsplash("1611107683227-e9060eccd846") },
];

/** Pieces added in the last 30 days of the newest arrival get a "New" tag. */
const newest = Math.max(...PIECES.map((p) => Date.parse(p.added)));
export const isNew = (p: Piece) => newest - Date.parse(p.added) <= 30 * 86400000;

export const describe = (p: Piece) =>
  `${p.karat === "22k" ? "22K" : "18K"} gold${p.diamonds ? " with diamonds" : ""}, about ${p.grams} g`;

export function matches(p: Piece, f: { category?: string; occasion?: string; material?: string; q?: string }) {
  if (f.category && p.category !== f.category) return false;
  if (f.occasion && p.occasion !== f.occasion) return false;
  if (f.material === "diamond" && !p.diamonds) return false;
  if ((f.material === "22k" || f.material === "18k") && p.karat !== f.material) return false;
  if (f.q) {
    const hay = `${p.name} ${p.category} ${p.occasion} ${describe(p)}`.toLowerCase();
    if (!f.q.toLowerCase().split(/\s+/).every((w) => hay.includes(w))) return false;
  }
  return true;
}

export function sortPieces(list: Piece[], sort: SortKey) {
  const out = [...list];
  if (sort === "newest") out.sort((a, b) => b.added.localeCompare(a.added));
  if (sort === "light") out.sort((a, b) => a.grams - b.grams);
  if (sort === "heavy") out.sort((a, b) => b.grams - a.grams);
  if (sort === "name") out.sort((a, b) => a.name.localeCompare(b.name));
  return out;
}
