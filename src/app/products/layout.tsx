import type { Metadata } from "next";
import { buildCatalogSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Industrial Metallurgical Products",
  description:
    "Explore Ferro Fine Alloys' 85+ metallurgical products across Manufacturing (atomized metal powders, milled metal powders, ferro alloys, inoculants) and Processing & Trading (carbons, metal scraps, ingots, minerals, dross & residues).",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Industrial Metallurgical Products | Ferro Fine Alloys",
    description:
      "Browse 9 categories and 85+ grades of metal powders, ferro alloys, inoculants, carbons, ingots, minerals, and scraps with global FOB/CIF delivery.",
    url: "/products",
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const catalogSchema = buildCatalogSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogSchema) }}
      />
      {children}
    </>
  );
}

