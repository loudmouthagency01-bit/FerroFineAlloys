"use client";

import { useState, useEffect } from "react";
import { Send, Plus, Trash2, CheckCircle2, AlertCircle, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import productsData from "@/data/products.json";
import companyData from "@/data/company.json";

interface BasketItem {
  categoryId: string;
  productId: string;
  quantity: string;
  sizing: string;
}

const EMPTY_ITEM: BasketItem = { categoryId: "", productId: "", quantity: "", sizing: "" };
const STORAGE_KEY = "rfq_basket";

export default function RFQPage() {
  const [basket, setBasket] = useState<BasketItem[]>([EMPTY_ITEM]);
  const [hasLoadedBasket, setHasLoadedBasket] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const { t, getCategoryText, getSpecText } = useLanguage();

  useEffect(() => {
    let saved: BasketItem[] = [];
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) saved = parsed;
      }
    } catch {
      saved = [];
    }

    const searchParams = new URLSearchParams(window.location.search);
    const catId = searchParams.get("category") || "";
    const prodId = searchParams.get("product") || "";

    let nextBasket = saved.filter((item) => item.categoryId || item.productId || item.quantity || item.sizing);
    if (catId || prodId) {
      const exists = nextBasket.some(
        (item) => item.categoryId === catId && item.productId === prodId
      );
      if (!exists) {
        nextBasket = [...nextBasket, { categoryId: catId, productId: prodId, quantity: "", sizing: "" }];
      }
    }

    if (nextBasket.length > 0) {
      setBasket(nextBasket);
    }
    setHasLoadedBasket(true);
  }, []);

  useEffect(() => {
    if (!hasLoadedBasket) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(basket));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }, [basket, hasLoadedBasket]);

  const serializeBasket = () => {
    const itemsText = basket
      .map((item, index) => {
        const cat = productsData.find(c => c.id === item.categoryId)?.name || "Not specified";
        const prod = productsData.find(c => c.id === item.categoryId)?.specs.find(s => s.id === item.productId)?.item || "Not specified";
        return [
          `[Item ${index + 1}]`,
          `  Category : ${cat}`,
          `  Product  : ${prod}`,
          `  Quantity : ${item.quantity || "Not specified"}`,
          `  Sizing   : ${item.sizing || "Not specified"}`,
        ].join("\n");
      })
      .join("\n\n");

    return `Total Items: ${basket.length}\n\n${itemsText}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);
    setFallbackMailto(null);

    const formData = new FormData(e.currentTarget);
    const serialized = serializeBasket();
    const companyName = String(formData.get("company_name") || "Buyer").trim();
    const destination = String(formData.get("destination") || "").trim();
    const itemLabel = basket.length === 1 ? "1 Item" : `${basket.length} Items`;
    const subjectLine = `New RFQ Inquiry — ${companyName} (${itemLabel}${destination ? ` | ${destination}` : ""})`;

    formData.set("form-name", "rfq-form");
    formData.set("subject", subjectLine);
    formData.set("basket_details", serialized);

    const encoded = new URLSearchParams();
    formData.forEach((value, key) => {
      encoded.append(key, typeof value === "string" ? value : value.name);
    });

    try {
      const response = await fetch("/netlify-forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded.toString(),
      });
      if (!response.ok) {
        throw new Error(`Form endpoint returned HTTP ${response.status}`);
      }
      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      setIsSuccess(true);
    } catch (error) {
      console.error(error);
      const companyName = String(formData.get("company_name") || "");
      const contactPerson = String(formData.get("contact_person") || "");
      const buyerEmail = String(formData.get("email") || "");
      const phone = String(formData.get("phone") || "");
      const destination = String(formData.get("destination") || "");
      const mailBody = [
        `Company: ${companyName}`,
        `Contact Person: ${contactPerson}`,
        `Email: ${buyerEmail}`,
        `Phone: ${phone}`,
        `Destination Port / City: ${destination}`,
        "",
        "RFQ Basket Items:",
        serialized,
      ].join("\n");
      const subject = encodeURIComponent(`RFQ Inquiry from ${companyName || "Buyer"}`);
      const body = encodeURIComponent(mailBody);
      setFallbackMailto(`mailto:${companyData.headquarters.email}?subject=${subject}&body=${body}`);
      setErrorMsg(
        String(t("rfq.error_fallback")).replace("{email}", companyData.headquarters.email)
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="w-full bg-[var(--color-background)] min-h-screen py-24 flex items-center justify-center">
        <div className="max-w-xl mx-auto px-6 text-center">
          <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-[var(--color-primary)] uppercase tracking-wide mb-4">{t("rfq.success_title")}</h1>
          <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            {String(t("rfq.success_desc")).replace("{email}", companyData.headquarters.email)}
          </p>
          <button 
            onClick={() => { setIsSuccess(false); setBasket([EMPTY_ITEM]); }}
            className="bg-[var(--color-secondary)] hover:bg-blue-600 text-white font-bold py-3 px-8 transition-colors uppercase tracking-widest text-sm"
          >
            {t("rfq.submit_another")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[var(--color-background)] min-h-screen py-12 lg:pt-32">
      <form 
        name="rfq-form" 
        method="POST"
        onSubmit={handleSubmit}
        className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12"
      >
        <input type="hidden" name="form-name" value="rfq-form" />
        <input type="hidden" name="subject" value="New RFQ Inquiry from Ferro Fine Alloys" />
        <input type="hidden" name="bot-field" value="" />
        
        {/* Left Column: Basket Configuration */}
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold text-[var(--color-primary)] uppercase tracking-wide mb-2">{t("rfq.title")}</h1>
          <p className="text-slate-600 mb-8 leading-relaxed">{t("rfq.subtitle")}</p>

          <div className="bg-[var(--color-background)] border border-slate-200 dark:border-slate-800 p-8 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-lg font-bold text-[var(--color-primary)] border-b border-slate-100 dark:border-slate-800 pb-4 mb-8">{t("rfq.basket_items")}</h2>
            
            <div className="space-y-6">
              {basket.map((item, idx) => {
                const category = productsData.find(c => c.id === item.categoryId);
                
                return (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-4 items-end bg-slate-50 dark:bg-slate-900/50 p-4 sm:p-6 border border-slate-100 dark:border-slate-800">
                    
                    <div className="sm:col-span-2 md:col-span-3">
                      <label className="block font-mono text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{t("rfq.category")}</label>
                      <select 
                        required
                        value={item.categoryId}
                        onChange={(e) => {
                          const newBasket = [...basket];
                          newBasket[idx].categoryId = e.target.value;
                          newBasket[idx].productId = ""; // Reset product when category changes
                          setBasket(newBasket);
                        }}
                        className="w-full border border-slate-300 dark:border-slate-700 p-3 text-sm bg-white dark:bg-[#0a182b] focus:outline-none focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] text-slate-700 dark:text-slate-300"
                      >
                        <option value="">{t("rfq.select_category")}</option>
                        <optgroup label={t("divisions.manufacturing")}>
                          {productsData.filter(c => c.division === "manufacturing").map(c => (
                            <option key={c.id} value={c.id}>{getCategoryText(c).name}</option>
                          ))}
                        </optgroup>
                        <optgroup label={t("divisions.processing_trading")}>
                          {productsData.filter(c => c.division === "processing-trading").map(c => (
                            <option key={c.id} value={c.id}>{getCategoryText(c).name}</option>
                          ))}
                        </optgroup>
                      </select>
                    </div>

                    <div className="sm:col-span-2 md:col-span-4">
                      <label className="block font-mono text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{t("rfq.product_grade")}</label>
                      <select 
                        required
                        disabled={!item.categoryId}
                        value={item.productId}
                        onChange={(e) => {
                          const newBasket = [...basket];
                          newBasket[idx].productId = e.target.value;
                          setBasket(newBasket);
                        }}
                        className="w-full border border-slate-300 dark:border-slate-700 p-3 text-sm bg-white dark:bg-[#0a182b] focus:outline-none focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] text-slate-700 dark:text-slate-300 disabled:opacity-50"
                      >
                        <option value="">{t("rfq.select_product")}</option>
                        {category?.specs.map(spec => (
                          <option key={spec.id} value={spec.id}>{getSpecText(category.id, spec)}</option>
                        ))}
                      </select>
                    </div>

                    <div className="col-span-1 md:col-span-2">
                      <label className="block font-mono text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{t("rfq.quantity")}</label>
                      <input 
                        type="text" 
                        placeholder={t("rfq.placeholder_qty")}
                        value={item.quantity}
                        onChange={(e) => {
                          const newBasket = [...basket];
                          newBasket[idx].quantity = e.target.value;
                          setBasket(newBasket);
                        }}
                        className="w-full border border-slate-300 dark:border-slate-700 p-3 text-sm bg-white dark:bg-[#0a182b] focus:outline-none focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] text-slate-700 dark:text-slate-300" 
                      />
                    </div>
                    
                    <div className="col-span-1 md:col-span-2">
                      <label className="block font-mono text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{t("rfq.sizing")}</label>
                      <input 
                        type="text" 
                        placeholder={t("rfq.placeholder_size")}
                        value={item.sizing}
                        onChange={(e) => {
                          const newBasket = [...basket];
                          newBasket[idx].sizing = e.target.value;
                          setBasket(newBasket);
                        }}
                        className="w-full border border-slate-300 dark:border-slate-700 p-3 text-sm bg-white dark:bg-[#0a182b] focus:outline-none focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] text-slate-700 dark:text-slate-300" 
                      />
                    </div>

                    <div className="sm:col-span-2 md:col-span-1 flex justify-start sm:justify-end mt-2 md:mt-0">
                      <button 
                        type="button"
                        onClick={() => {
                          if (basket.length === 1) return;
                          const newBasket = [...basket];
                          newBasket.splice(idx, 1);
                          setBasket(newBasket);
                        }}
                        className={`p-3 w-full sm:w-auto transition-colors border border-transparent flex items-center justify-center gap-2 ${basket.length === 1 ? 'text-slate-300 dark:text-slate-700 cursor-not-allowed' : 'text-red-400 hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:hover:bg-red-900/20'}`}
                      >
                        <Trash2 className="w-5 h-5" />
                        <span className="sm:hidden font-mono text-[10px] font-bold uppercase tracking-widest">{t("rfq.remove_item")}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <button 
              type="button"
              onClick={() => setBasket([...basket, { categoryId: "", productId: "", quantity: "", sizing: "" }])}
              className="mt-8 flex items-center gap-2 text-sm font-bold text-[var(--color-secondary)] uppercase tracking-widest hover:text-[var(--color-primary)] transition-colors"
            >
              <Plus className="w-4 h-4" /> {t("rfq.add_product")}
            </button>
          </div>
        </div>

        {/* Right Column: Buyer Identity Form (Sticky) */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 bg-white dark:bg-[var(--color-primary-container)] text-[var(--color-primary)] dark:text-white p-8 shadow-xl border border-slate-200 dark:border-blue-900/50">
            <h2 className="text-xl font-bold uppercase tracking-widest mb-8 text-[var(--color-secondary)] dark:text-blue-100 border-b border-slate-200 dark:border-blue-800 pb-4">{t("rfq.buyer_identity")}</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-blue-300 mb-2">{t("rfq.company_name")}</label>
                <input required name="company_name" type="text" className="w-full bg-slate-50 dark:bg-[#0a182b] border border-slate-300 dark:border-blue-800/50 p-3 text-slate-900 dark:text-white focus:outline-none focus:border-[var(--color-secondary)] dark:focus:border-blue-400 transition-colors" />
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-blue-300 mb-2">{t("rfq.contact_person")}</label>
                  <input required name="contact_person" type="text" className="w-full bg-slate-50 dark:bg-[#0a182b] border border-slate-300 dark:border-blue-800/50 p-3 text-slate-900 dark:text-white focus:outline-none focus:border-[var(--color-secondary)] dark:focus:border-blue-400 transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-blue-300 mb-2">{t("rfq.email_address")}</label>
                <input required name="email" type="email" className="w-full bg-slate-50 dark:bg-[#0a182b] border border-slate-300 dark:border-blue-800/50 p-3 text-slate-900 dark:text-white focus:outline-none focus:border-[var(--color-secondary)] dark:focus:border-blue-400 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-blue-300 mb-2">{t("rfq.contact_number")}</label>
                <input required name="phone" type="tel" className="w-full bg-slate-50 dark:bg-[#0a182b] border border-slate-300 dark:border-blue-800/50 p-3 text-slate-900 dark:text-white focus:outline-none focus:border-[var(--color-secondary)] dark:focus:border-blue-400 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-blue-300 mb-2">{t("rfq.destination_port")}</label>
                <input required name="destination" type="text" className="w-full bg-slate-50 dark:bg-[#0a182b] border border-slate-300 dark:border-blue-800/50 p-3 text-slate-900 dark:text-white focus:outline-none focus:border-[var(--color-secondary)] dark:focus:border-blue-400 transition-colors" />
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-8 bg-[var(--color-secondary)] hover:bg-blue-600 dark:hover:bg-blue-500 text-white font-bold py-4 px-6 transition-colors flex items-center justify-center gap-3 group disabled:opacity-70"
              >
                {isSubmitting ? t("rfq.submitting") : t("rfq.submit_rfq")} 
                {!isSubmitting && <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              </button>
              {errorMsg && (
                <div className="mt-4 p-4 border border-red-400/50 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-xs space-y-3">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <p>{errorMsg}</p>
                  </div>
                  {fallbackMailto && (
                    <a
                      href={fallbackMailto}
                      className="inline-flex items-center gap-2 font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300 hover:underline"
                    >
                      <Mail className="w-4 h-4" /> {String(t("rfq.email_fallback_cta")).replace("{email}", companyData.headquarters.email)}
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

      </form>
    </div>
  );
}
