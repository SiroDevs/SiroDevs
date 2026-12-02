"use client";

import { createContext, useCallback, useContext, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, localizePath, switchLocalePath } from "./routing";
import { messages } from "./messages";
import type { LocaleCode, TranslationKey } from "./types";

interface LocaleContextValue {
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;
  translate: (key: TranslationKey) => string;
  /** Prefixes an internal href with the active locale ("/projects" -> "/sw/projects"). */
  localizePath: (href: string) => string;
  /** Pre-generated translations of long-form content, keyed by source-string hash. */
  contentDictionary: Record<string, string>;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

interface LocaleProviderProps {
  locale: LocaleCode;
  contentDictionary: Record<string, string>;
  children: React.ReactNode;
}

// Provides the locale that the URL selected, plus localized interface copy.
export default function LocaleProvider({
  locale,
  contentDictionary,
  children,
}: LocaleProviderProps) {
  const router = useRouter();
  const pathname = usePathname();

  // Remembers the choice in a cookie (read by middleware) and navigates to the
  // same page under the new locale prefix.
  const setLocale = useCallback(
    (nextLocale: LocaleCode) => {
      document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
      const target = switchLocalePath(pathname, nextLocale);
      router.push(`${target}${window.location.search}${window.location.hash}`);
    },
    [pathname, router],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      translate: (key) => messages[locale][key],
      localizePath: (href) => localizePath(locale, href),
      contentDictionary,
    }),
    [locale, setLocale, contentDictionary],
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
