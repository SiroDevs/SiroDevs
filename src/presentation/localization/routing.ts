import { defaultLocale, languages } from "./languages";
import type { LocaleCode } from "./types";

export const LOCALE_COOKIE = "NEXT_LOCALE";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

const localeByLowercase = new Map<string, LocaleCode>(
  languages.map((language) => [language.code.toLowerCase(), language.code]),
);

// Open Graph locale identifiers (language_TERRITORY) for each supported locale.
export const ogLocales: Record<LocaleCode, string> = {
  ar: "ar_AR",
  de: "de_DE",
  en: "en_US",
  es: "es_ES",
  fr: "fr_FR",
  hi: "hi_IN",
  id: "id_ID",
  it: "it_IT",
  ja: "ja_JP",
  ko: "ko_KR",
  "pt-BR": "pt_BR",
  ru: "ru_RU",
  sw: "sw_KE",
  tr: "tr_TR",
  vi: "vi_VN",
  "zh-CN": "zh_CN",
};

// Matches a URL segment to a supported locale, ignoring letter case.
export function findLocale(segment: string | undefined): LocaleCode | null {
  if (!segment) return null;
  return localeByLowercase.get(segment.toLowerCase()) ?? null;
}

// Removes a leading locale segment from a pathname ("/sw/projects" -> "/projects").
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  if (!findLocale(first)) return pathname || "/";
  return rest.length > 0 ? `/${rest.join("/")}` : "/";
}

// Prefixes an internal href with a locale. External, hash-only and
// already-prefixed hrefs are returned unchanged.
export function localizePath(locale: LocaleCode, href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (findLocale(href.split(/[/?#]/)[1])) return href;
  if (href === "/") return `/${locale}`;
  if (href.startsWith("/#") || href.startsWith("/?")) return `/${locale}${href.slice(1)}`;
  return `/${locale}${href}`;
}

// Builds the same page's path in another locale.
export function switchLocalePath(pathname: string, locale: LocaleCode): string {
  return localizePath(locale, stripLocale(pathname));
}

// Parses an Accept-Language header into language tags ordered by preference.
export function parseAcceptLanguage(header: string | null): string[] {
  if (!header) return [];
  return header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const qParam = params.find((param) => param.trim().startsWith("q="));
      return { tag: tag.trim(), q: qParam ? Number(qParam.trim().slice(2)) : 1 };
    })
    .filter((entry) => entry.tag && entry.tag !== "*" && entry.q > 0)
    .sort((a, b) => b.q - a.q)
    .map((entry) => entry.tag);
}

// Canonical and hreflang alternates for a page path ("" is the home page).
export function localeAlternates(locale: LocaleCode, path = "") {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      ...Object.fromEntries(
        languages.map((language) => [language.htmlLang, `/${language.code}${path}`]),
      ),
      "x-default": `/${defaultLocale}${path}`,
    },
  };
}
