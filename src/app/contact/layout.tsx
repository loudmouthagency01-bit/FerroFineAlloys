import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Global Logistics & Contact",
  description:
    "Connect with Ferro Fine Alloys in Gandhinagar, Gujarat, India (+91 97129 79835 / +91 63595 86359 | info@ferrofinealloys.com / ferrofinealloys@gmail.com). Exporting to USA & North America, Europe, Middle East, and Asia.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Global Logistics & Contact | Ferro Fine Alloys",
    description:
      "Registered headquarters in Gandhinagar, India and international export logistics across North America, Europe, Middle East, and Asia.",
    url: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Global Logistics & Contact | Ferro Fine Alloys",
    url: `${SITE_URL}/contact`,
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      {children}
    </>
  );
}

