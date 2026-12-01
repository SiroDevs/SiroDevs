import type { Language, LocaleCode } from "./types";

export const defaultLocale: LocaleCode = "en";

export const languages: readonly Language[] = [
  { code: "ar", htmlLang: "ar", name: "Arabic", direction: "rtl" },
  { code: "en", htmlLang: "en", name: "English", direction: "ltr" },
  { code: "fr", htmlLang: "fr", name: "French", direction: "ltr" },
  { code: "de", htmlLang: "de", name: "German", direction: "ltr" },
  { code: "hi", htmlLang: "hi", name: "Hindi", direction: "ltr" },
  { code: "id", htmlLang: "id", name: "Indonesian", direction: "ltr" },
  { code: "it", htmlLang: "it", name: "Italian", direction: "ltr" },
  { code: "ja", htmlLang: "ja", name: "Japanese", direction: "ltr" },
  { code: "ko", htmlLang: "ko", name: "Korean", direction: "ltr" },
  { code: "pt-BR", htmlLang: "pt-BR", name: "Portuguese (Brazil)", direction: "ltr" },
  { code: "ru", htmlLang: "ru", name: "Russian", direction: "ltr" },
  { code: "zh-CN", htmlLang: "zh-CN", name: "Simplified Chinese", direction: "ltr" },
  { code: "es", htmlLang: "es", name: "Spanish", direction: "ltr" },
  { code: "sw", htmlLang: "sw", name: "Swahili", direction: "ltr" },
  { code: "tr", htmlLang: "tr", name: "Turkish", direction: "ltr" },
  { code: "vi", htmlLang: "vi", name: "Vietnamese", direction: "ltr" },
] as const;

// Finds the metadata for a supported locale.
export function getLanguage(locale: LocaleCode): Language {
  return languages.find((language) => language.code === locale) ?? languages[1];
}

// Verifies that a persisted value is a supported locale.
export function isLocaleCode(value: string | null): value is LocaleCode {
  return languages.some((language) => language.code === value);
}

// Selects the first browser language supported by the site.
export function detectSupportedLocale(languageTags: readonly string[]): LocaleCode {
  for (const languageTag of languageTags) {
    const normalizedTag = languageTag.replace("_", "-").toLowerCase();
    const exactMatch = languages.find(
      (language) => language.htmlLang.toLowerCase() === normalizedTag,
    );
    if (exactMatch) return exactMatch.code;

    const baseLanguage = normalizedTag.split("-")[0];
    const baseMatch = languages.find(
      (language) => language.htmlLang.split("-")[0] === baseLanguage,
    );
    if (baseMatch) return baseMatch.code;
  }

  return defaultLocale;
}
