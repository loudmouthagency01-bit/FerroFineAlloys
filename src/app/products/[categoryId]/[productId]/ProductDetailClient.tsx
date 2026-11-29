"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowLeft, Package, Truck, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import productsData from "@/data/products.json";

type Category = (typeof productsData)[number];
type Spec = Category["specs"][number];

export default function ProductDetailClient({
  category,
  product,
}: {
  category: Category;
  product: Spec;
}) {
  const { t, getCategoryText, getSpecText } = useLanguage();
  const catText = getCategoryText(category);
  const productName = getSpecText(category.id, product);
  const divisionLabel =
    category.division === "manufacturing"
      ? t("divisions.manufacturing")
      : t("divisions.processing_trading");

  const overviewP1 = String(t("productDetail.overview_p1"))
    .replace("{item}", productName)
    .replace("{category}", catText.name);
  const overviewP2 = String(t("productDetail.overview_p2")).replace(
    "{item}",
    productName
  );
  const ctaDesc = String(t("productDetail.cta_desc")).replace(
    "{item}",
    productName
  );

  return (
    <>
      {/* Hero Section */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#030812]">
        <div className="absolute inset-0 z-0">
          <Image
            src={`/${category.id}.png`}
            alt={catText.name}
            fill
            sizes="100vw"
            className="object-cover opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030812] via-[#030812]/80 to-transparent"></div>
          <div
            className="absolute inset-0 opacity-100 pointer-events-none mix-blend-overlay"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          ></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <Link
            href="/products"
            className="inline-flex items-center text-sm font-mono tracking-widest uppercase text-blue-400 hover:text-blue-300 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" />
            {t("productDetail.back_to_products")}
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono tracking-widest uppercase text-slate-400 mb-4">
            <Link href="/products" className="hover:text-blue-400 transition-colors">
              {t("productDetail.products_crumb")}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link
              href={`/products#${category.division}`}
              className="hover:text-blue-400 transition-colors"
            >
              {divisionLabel}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link
              href={`/products#${category.id}`}
              className="hover:text-blue-400 transition-colors"
            >
              {catText.name}
            </Link>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase tracking-wide leading-tight max-w-4xl">
            {productName}
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Left Column: Details */}
          <div className="lg:col-span-2 space-y-16">
            <section>
              <h2 className="text-2xl font-bold text-[var(--color-primary)] uppercase tracking-wide mb-6 flex items-center">
                <span className="w-8 h-1 bg-blue-600 mr-4 inline-block"></span>
                {t("productDetail.overview_title")}
              </h2>
              <div className="prose prose-lg dark:prose-invert prose-slate max-w-none">
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                  {overviewP1}
                </p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg mt-4">
                  {overviewP2}
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[var(--color-primary)] uppercase tracking-wide mb-6 flex items-center">
                <span className="w-8 h-1 bg-blue-600 mr-4 inline-block"></span>
                {t("productDetail.specs_title")}
              </h2>
              <div className="bg-slate-50 dark:bg-[#060b17] border border-slate-200 dark:border-slate-800 p-8">
                <ul className="space-y-4 font-mono text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex flex-col sm:flex-row sm:justify-between border-b border-slate-200 dark:border-slate-800 pb-2 gap-1 sm:gap-4">
                    <span className="text-slate-500 uppercase tracking-wider">
                      {t("productDetail.spec_division")}
                    </span>
                    <span className="sm:text-right font-semibold sm:font-normal">
                      {divisionLabel}
                    </span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between border-b border-slate-200 dark:border-slate-800 pb-2 gap-1 sm:gap-4">
                    <span className="text-slate-500 uppercase tracking-wider">
                      {t("productDetail.spec_category")}
                    </span>
                    <span className="sm:text-right font-semibold sm:font-normal">
                      {catText.name}
                    </span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between border-b border-slate-200 dark:border-slate-800 pb-2 gap-1 sm:gap-4">
                    <span className="text-slate-500 uppercase tracking-wider">
                      {t("productDetail.spec_grade")}
                    </span>
                    <span className="sm:text-right font-semibold sm:font-normal">
                      {t("productDetail.spec_grade_val")}
                    </span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between border-b border-slate-200 dark:border-slate-800 pb-2 gap-1 sm:gap-4">
                    <span className="text-slate-500 uppercase tracking-wider">
                      {t("productDetail.spec_analysis")}
                    </span>
                    <span className="sm:text-right font-semibold sm:font-normal text-blue-600 dark:text-blue-400">
                      {t("productDetail.spec_analysis_val")}
                    </span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between pb-2 gap-1 sm:gap-4">
                    <span className="text-slate-500 uppercase tracking-wider">
                      {t("productDetail.spec_sizing")}
                    </span>
                    <span className="sm:text-right font-semibold sm:font-normal">
                      {t("productDetail.spec_sizing_val")}
                    </span>
                  </li>
                </ul>
              </div>
            </section>
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-8">
            {/* CTA Box */}
            <div className="bg-blue-900/10 border border-blue-500/30 p-8 relative overflow-hidden group">
              <div className="absolute inset-0 bg-blue-600/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></div>
              <h3 className="text-xl font-bold text-[var(--color-primary)] uppercase tracking-wide mb-4 relative z-10">
                {t("productDetail.cta_title")}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 relative z-10">
                {ctaDesc}
              </p>
              <Link
                href={`/rfq?category=${category.id}&product=${product.id}`}
                className="inline-flex items-center justify-center w-full bg-blue-600 text-white font-bold uppercase tracking-widest py-4 px-6 hover:bg-blue-700 transition-colors relative z-10 text-sm"
              >
                {t("productDetail.inquire_now")}
              </Link>
            </div>

            {/* Logistics & Quality */}
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                  <Package className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide text-sm mb-1">
                    {t("productDetail.packaging_title")}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {t("productDetail.packaging_desc")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                  <Truck className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide text-sm mb-1">
                    {t("productDetail.shipping_title")}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {t("productDetail.shipping_desc")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide text-sm mb-1">
                    {t("productDetail.qa_title")}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {t("productDetail.qa_desc")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
