"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import en from "@/i18n/en.json";
import hi from "@/i18n/hi.json";
import ar from "@/i18n/ar.json";
import es from "@/i18n/es.json";
import de from "@/i18n/de.json";
import fr from "@/i18n/fr.json";

export type Language = "en" | "hi" | "ar" | "es" | "de" | "fr";

type Dictionary = typeof en;

interface CategoryInput {
  id: string;
  name: string;
  category: string;
  description: string;
}

interface SpecInput {
  id: string;
  item: string;
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: (key: string) => any;
  getCategoryText: (category: CategoryInput) => {
    name: string;
    label: string;
    description: string;
  };
  getSpecText: (categoryId: string, spec: SpecInput) => string;
}

const dictionaries: Record<Language, Dictionary> = {
  en,
  hi,
  ar,
  es,
  de,
  fr,
};

const STORAGE_KEY = "site_language";

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function resolvePath(root: unknown, keys: string[]): unknown {
  let current: unknown = root;
  for (const key of keys) {
    if (current === null || typeof current !== "object" || !(key in current)) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[key];
  }
  return current;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
      if (saved && saved in dictionaries) {
        setLanguageState(saved);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  };

  const t = (keyString: string) => {
    const keys = keyString.split(".");
    const localized = resolvePath(dictionaries[language], keys);
    if (localized !== undefined) return localized;

    const fallback = resolvePath(dictionaries.en, keys);
    return fallback !== undefined ? fallback : keyString;
  };

  const getCategoryText = (category: CategoryInput) => {
    const entry = resolvePath(dictionaries[language], [
      "catalogCategories",
      category.id,
    ]) as { name?: string; label?: string; description?: string } | undefined;

    return {
      name: entry?.name || category.name,
      label: entry?.label || category.category,
      description: entry?.description || category.description,
    };
  };

  const getSpecText = (categoryId: string, spec: SpecInput) => {
    const localized = resolvePath(dictionaries[language], [
      "catalogItems",
      `${categoryId}/${spec.id}`,
    ]);
    return typeof localized === "string" ? localized : spec.item;
  };

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t, getCategoryText, getSpecText }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
