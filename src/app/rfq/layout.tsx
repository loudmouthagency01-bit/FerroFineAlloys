import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request For Quote (RFQ)",
  description:
    "Submit a unified bulk Request For Quote (RFQ) for atomized metal powders, milled powders, ferro alloys, inoculants, carbons, ingots, minerals, or scraps. 24-hour response for Pan India, Asia, Middle East, Europe, and USA deliveries.",
  alternates: {
    canonical: "/rfq",
  },
  openGraph: {
    title: "Request For Quote (RFQ) | Ferro Fine Alloys",
    description:
      "Configure multi-product bulk inquiries with tonnage, particle sizing, and destination sea port for 24-hour metallurgical procurement quotes.",
    url: "/rfq",
  },
};

export default function RFQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

