import type { Metadata } from "next";
import { Suspense } from "react";
import Catalogue from "@/components/catalogue/Catalogue";

export const metadata: Metadata = {
  title: "The collection — Mahalakshmi Jewellery, Kochi",
  description:
    "Necklaces, earrings, bangles, rings, pendants and chains in 22K and 18K gold. Filter by occasion and material, then see them in our Kochi showroom.",
};

export default function CollectionsPage() {
  return (
    <Suspense fallback={null}>
      <Catalogue />
    </Suspense>
  );
}
