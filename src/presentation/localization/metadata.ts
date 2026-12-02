import type { Metadata } from "next";
import { site } from "@/config/site";
import { defaultLocale, isLocaleCode } from "./languages";
import { localeAlternates, ogLocales } from "./routing";
import type { LocaleCode } from "./types";

// Narrows a route param to a supported locale, falling back to the default.
export function resolveLocale(value: string): LocaleCode {
  return isLocaleCode(value) ? value : defaultLocale;
}

// Adds the locale-specific canonical URL, hreflang alternates and og:locale to
// a page's base metadata.
export function withLocaleMetadata(base: Metadata, rawLocale: string, path: string): Metadata {
  const locale = resolveLocale(rawLocale);
  return {
    ...base,
    alternates: localeAlternates(locale, path),
    openGraph: {
      ...base.openGraph,
      url: `${site.url}/${locale}${path}`,
      locale: ogLocales[locale],
    } as Metadata["openGraph"],
  };
}
