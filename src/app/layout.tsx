import type { Metadata } from "next";
import { Manrope, JetBrains_Mono, Montserrat } from "next/font/google";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { SITE_URL, buildOrganizationSchema, buildWebsiteSchema } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ferro Fine Alloys | Pioneers in Powder Metallurgy & Metals",
    template: "%s | Ferro Fine Alloys",
  },
  description:
    "Established in 2008, Ferro Fine Alloys is an Indian manufacturer, processor, and global supplier of atomized metal powders, milled metal powders, ferro alloys, inoculants, industrial carbons, ingots, minerals, and metal scraps supplying Pan India, Asia, Middle East, Europe, and USA.",
  keywords: [
    "Ferro Fine Alloys",
    "powder metallurgy",
    "atomized metal powders",
    "milled metal powders",
    "ferro alloys supplier India",
    "foundry inoculants",
    "silicon metal",
    "aluminium ingots",
    "metal scrap recycling",
    "industrial carbons CPC CAC",
    "global metal exporter",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Ferro Fine Alloys",
    title: "Ferro Fine Alloys | Pioneers in Powder Metallurgy & Metals",
    description:
      "Manufacturing atomized metal powders, milled powders, ferro alloys & inoculants, and processing/trading carbons, scraps, ingots, minerals & residues globally since 2008.",
    images: [
      {
        url: "/logoWithName.png",
        alt: "Ferro Fine Alloys",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ferro Fine Alloys | Pioneers in Powder Metallurgy & Metals",
    description:
      "Global manufacturer, processor & trader of metal powders, ferro alloys, inoculants, carbons, ingots, minerals, and metal scraps since 2008.",
    images: ["/logoWithName.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = buildOrganizationSchema();
  const websiteSchema = buildWebsiteSchema();

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${jetbrainsMono.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-background)] text-[var(--color-foreground)] font-sans transition-colors duration-300">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <ThemeProvider>
          <LanguageProvider>
            <Navigation />
            <main className="flex-1 mt-28">
              {children}
            </main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
