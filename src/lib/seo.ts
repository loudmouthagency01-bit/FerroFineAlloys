import companyData from "@/data/company.json";
import productsData from "@/data/products.json";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://ferrofinealloys.com"
).replace(/\/+$/, "");

export const PRIORITY_MARKETS = [
  "India",
  "United States",
  "North America",
  "Europe",
  "United Kingdom",
  "Germany",
  "France",
  "Spain",
  "Greece",
  "Sweden",
  "Middle East",
  "United Arab Emirates",
  "Saudi Arabia",
  "Asia",
  "Japan",
  "Thailand",
  "Malaysia",
];

export const FAQ_ITEMS = [
  {
    question: "What metallurgical products does Ferro Fine Alloys manufacture vs. process and trade?",
    answer:
      "Established in 2008, Ferro Fine Alloys operates two divisions: Manufacturing (Atomized Metal Powders, Ferro Alloys, Inoculants & Related Materials, and Milled Metal Powders) and Processing & Trading (Carbons, Metal Scraps, Primary and Secondary Ingots, Industrial Minerals, and Dross, Ash & Residue Metals).",
  },
  {
    question: "Which countries and regions does Ferro Fine Alloys supply globally?",
    answer:
      "From its headquarters in Gandhinagar, Gujarat, India, Ferro Fine Alloys supplies Pan India and exports globally across the USA & North America, Europe, the Middle East, and Asia, including major industrial hubs in Japan, Thailand, Malaysia, and European recycling markets.",
  },
  {
    question: "What packaging and international shipping options are available for bulk orders?",
    answer:
      "Materials are supplied in 1 MT jumbo bags, 250 kg steel drums, or custom export packaging tailored to particle size and alloy grade. Shipments are executed worldwide under FOB and CIF sea-port delivery terms with full export documentation.",
  },
  {
    question: "How does Ferro Fine Alloys verify chemical composition and material quality?",
    answer:
      "Every batch undergoes strict quality control, pre-shipment inspection, and compliance checks against international metallurgical specifications. Chemical analysis certificates and detailed technical data sheets are provided on request.",
  },
  {
    question: "What particle sizes and alloy grades are available for powders and inoculants?",
    answer:
      "Ferro Fine Alloys supplies standard and custom particle sizings—including 0/1 mm, 0.2/0.7 mm, 1/3 mm, and 2/6 mm for inoculants—alongside atomized iron (98.5%, 99.5%), stainless steel (304, 316, 304L, 316L, Duplex, Inconel, Monel), and ferro silicon grades (15% to 70%).",
  },
  {
    question: "How can industrial buyers request a bulk quote (RFQ)?",
    answer:
      "Buyers can configure a multi-product inquiry directly on the RFQ Basket page with required categories, grades, tonnage, particle sizing, and destination port, or contact our procurement desk via +91 97129 79835, +91 63595 86359, info@ferrofinealloys.com, or ferrofinealloys@gmail.com for a response within 24 hours.",
  },
];

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: companyData.name,
    url: SITE_URL,
    logo: `${SITE_URL}/logoWithName.png`,
    image: `${SITE_URL}/hero_bg.png`,
    foundingDate: companyData.established,
    description: companyData.overview,
    email: companyData.headquarters.email,
    telephone: companyData.headquarters.phone,
    taxID: companyData.pan,
    vatID: companyData.gstin,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Shop No-104, First Floor, Vinayak Skydeck, Pdpu Road, Raysan",
      addressLocality: "Gandhinagar",
      addressRegion: "Gujarat",
      postalCode: "382426",
      addressCountry: "IN",
    },
    areaServed: PRIORITY_MARKETS.map((name) => ({
      "@type": name === "Europe" || name === "Asia" || name === "North America" ? "Place" : "Country",
      name,
    })),
    knowsLanguage: ["en", "hi", "ar", "es", "de", "fr"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: companyData.headquarters.phone,
        email: companyData.headquarters.email,
        areaServed: ["IN", "US", "AE", "SA", "DE", "FR", "ES", "GB", "JP", "TH", "MY"],
        availableLanguage: ["English", "Hindi", "Arabic", "Spanish", "German", "French"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: companyData.headquarters.secondaryPhone,
        email: companyData.headquarters.secondaryEmail,
        areaServed: ["IN", "US", "AE", "SA", "DE", "FR", "ES", "GB", "JP", "TH", "MY"],
        availableLanguage: ["English", "Hindi"],
      },
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: companyData.name,
    description:
      "Pioneer manufacturer, processor, and global supplier of atomized metal powders, milled powders, ferro alloys, inoculants, industrial carbons, ingots, minerals, and metal scraps.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: ["en", "hi", "ar", "es", "de", "fr"],
  };
}

export function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildCatalogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Industrial Metallurgical Products | Ferro Fine Alloys",
    url: `${SITE_URL}/products`,
    description:
      "Complete portfolio of manufactured atomized metal powders, milled metal powders, ferro alloys, and inoculants alongside processed & traded carbons, scraps, ingots, minerals, and metal residues.",
    mainEntity: {
      "@type": "OfferCatalog",
      name: "Ferro Fine Alloys Product Divisions",
      itemListElement: productsData.map((cat, idx) => ({
        "@type": "OfferCatalog",
        position: idx + 1,
        name: cat.name,
        description: cat.description,
        url: `${SITE_URL}/products#${cat.id}`,
        numberOfItems: cat.specs.length,
      })),
    },
  };
}

export function buildProductSchemas(
  category: (typeof productsData)[number],
  product: (typeof productsData)[number]["specs"][number]
) {
  const divisionLabel =
    category.division === "manufacturing" ? "Manufacturing" : "Processing & Trading";
  const productUrl = `${SITE_URL}/products/${category.id}/${product.id}`;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.item,
    category: `${divisionLabel} > ${category.name}`,
    description: `${product.item} supplied by Ferro Fine Alloys (${divisionLabel} division — ${category.name}). Available in standard and custom particle sizes with pre-shipment inspection, test certificates, 1 MT jumbo bags or 250 kg steel drums, and global FOB/CIF delivery to USA, Europe, Middle East, and Asia.`,
    image: `${SITE_URL}/${category.id}.png`,
    url: productUrl,
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: companyData.name,
    },
    manufacturer:
      category.division === "manufacturing"
        ? { "@id": `${SITE_URL}/#organization` }
        : undefined,
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/rfq?category=${category.id}&product=${product.id}`,
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
      seller: { "@id": `${SITE_URL}/#organization` },
      areaServed: PRIORITY_MARKETS,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
      {
        "@type": "ListItem",
        position: 3,
        name: category.name,
        item: `${SITE_URL}/products#${category.id}`,
      },
      { "@type": "ListItem", position: 4, name: product.item, item: productUrl },
    ],
  };

  return { productSchema, breadcrumbSchema };
}

