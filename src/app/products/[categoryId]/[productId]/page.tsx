import type { Metadata } from "next";
import { notFound } from "next/navigation";
import productsData from "@/data/products.json";
import { buildProductSchemas } from "@/lib/seo";
import ProductDetailClient from "./ProductDetailClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoryId: string; productId: string }>;
}): Promise<Metadata> {
  const { categoryId, productId } = await params;
  const category = productsData.find((c) => c.id === categoryId);
  const product = category?.specs.find((s) => s.id === productId);

  if (!category || !product) {
    return { title: "Product Not Found" };
  }

  const division =
    category.division === "manufacturing"
      ? "Manufacturer"
      : "Processor & Global Supplier";
  const url = `/products/${category.id}/${product.id}`;

  return {
    title: `${product.item} | ${category.name}`,
    description: `${product.item} (${category.name}) — ${division} in India supplying Pan India, Asia, Middle East, Europe, and USA. Custom sizing, 1 MT jumbo bags / 250 kg drums, FOB & CIF shipping with batch test certificates.`,
    keywords: [
      product.item,
      category.name,
      "Ferro Fine Alloys",
      division,
      "powder metallurgy",
      "FOB CIF metal exporter India",
    ],
    alternates: { canonical: url },
    openGraph: {
      title: `${product.item} | Ferro Fine Alloys`,
      description: `${category.description} Available in standard and custom particle sizes for global FOB/CIF delivery.`,
      url,
      images: [{ url: `/${category.id}.png`, alt: product.item }],
    },
  };
}

export async function generateStaticParams() {
  return productsData.flatMap((category) =>
    category.specs.map((spec) => ({
      categoryId: category.id,
      productId: spec.id,
    }))
  );
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ categoryId: string; productId: string }>;
}) {
  const { categoryId, productId } = await params;

  const category = productsData.find((c) => c.id === categoryId);
  if (!category) return notFound();

  const product = category.specs.find((s) => s.id === productId);
  if (!product) return notFound();

  const { productSchema, breadcrumbSchema } = buildProductSchemas(
    category,
    product
  );

  return (
    <div className="w-full bg-[var(--color-background)] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProductDetailClient category={category} product={product} />
    </div>
  );
}
