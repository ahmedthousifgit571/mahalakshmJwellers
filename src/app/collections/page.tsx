import type { Metadata } from "next";
import { Suspense } from "react";
import Catalogue from "@/components/catalogue/Catalogue";

export const metadata: Metadata = {
  title: "The collection — Mahalakshmi Gold Covering, Kochi",
  description:
    "Gold covering necklaces, earrings, bangles, rings, pendants and chains in one gram gold. Filter by occasion and finish, then try them on in our Kochi showroom.",
};

export default function CollectionsPage() {
  return (
    <Suspense fallback={null}>
      <Catalogue />
    </Suspense>
  );
}
