"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  defaultLocale,
  detectSupportedLocale,
  getLanguage,
  isLocaleCode,
} from "./languages";
import { messages } from "./messages";
import type { LocaleCode, TranslationKey } from "./types";

const LOCALE_STORAGE_KEY = "sirodevs.locale";

interface LocaleContextValue {
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;
  translate: (key: TranslationKey) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

// Provides the active locale and localized interface copy.
export default function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setCurrentLocale] = useState<LocaleCode>(defaultLocale);

  const setLocale = useCallback((nextLocale: LocaleCode) => {
    setCurrentLocale(nextLocale);
    window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
  }, []);

  useEffect(() => {
    const savedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocaleCode(savedLocale)) {
      setCurrentLocale(savedLocale);
      return;
    }

    setCurrentLocale(detectSupportedLocale(navigator.languages));
  }, []);

  useEffect(() => {
    const language = getLanguage(locale);
    document.documentElement.lang = language.htmlLang;
    document.documentElement.dir = language.direction;
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      translate: (key: TranslationKey) => messages[locale][key],
    }),
    [locale, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

// Returns the current locale controls and translations.
export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider");
  }

  return context;
}
