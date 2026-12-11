"use client";

import React, { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import {
  DICTIONARIES,
  LocaleCode,
  LocaleMeta,
  SUPPORTED_LOCALES,
  TranslationDictionary,
} from "./dictionaries";

interface LanguageContextValue {
  locale: LocaleCode;
  meta: LocaleMeta;
  t: TranslationDictionary;
  setLocale: (code: LocaleCode) => void;
}

const STORAGE_KEY = "deducia_lang";
const CHANGE_EVENT = "deducia:lang-change";

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  meta: SUPPORTED_LOCALES[0],
  t: DICTIONARIES.en,
  setLocale: () => {},
});

function subscribeLocale(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getClientLocale(): LocaleCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as LocaleCode | null;
    if (saved && SUPPORTED_LOCALES.some((l) => l.code === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private sandboxes
  }
  return "en";
}

function getServerLocale(): LocaleCode {
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribeLocale, getClientLocale, getServerLocale);

  useEffect(() => {
    const found = SUPPORTED_LOCALES.find((l) => l.code === locale) || SUPPORTED_LOCALES[0];
    document.documentElement.lang = found.code;
    document.documentElement.dir = found.dir;
  }, [locale]);

  const setLocale = (code: LocaleCode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage failures
    }
  };

  const value = useMemo<LanguageContextValue>(() => {
    const meta = SUPPORTED_LOCALES.find((l) => l.code === locale) || SUPPORTED_LOCALES[0];
    return {
      locale,
      meta,
      t: DICTIONARIES[locale] || DICTIONARIES.en,
      setLocale,
    };
  }, [locale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
