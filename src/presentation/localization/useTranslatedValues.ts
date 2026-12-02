"use client";

import { collectSources } from "./collect";
import { contentTranslations } from "./content";
import { useLocale } from "./LocaleProvider";
import { sourceKey } from "./sourceKey";

interface TranslatedValues {
  values: string[];
  /** Always false now that translations ship with the page; kept so callers need no changes. */
  isLoading: boolean;
}

export interface ContentEntry {
  key: string;
  source: string;
}

// Builds stable scoped IDs for a related set of content strings.
export function createContentEntries(
  scope: string,
  sourceValues: string[],
): ContentEntry[] {
  return sourceValues.map((source, index) => ({
    key: `${scope}.${index}`,
    source,
  }));
}

// Resolves a group of content strings for the active locale, synchronously.
// Order of preference: hand-written copy in content.ts, generated translation
// (src/i18n/content/<locale>.json), then the English source.
export function useTranslatedValues(entries: ContentEntry[]): TranslatedValues {
  const { locale, contentDictionary } = useLocale();
  collectSources(entries);

  if (locale === "en") {
    return { values: entries.map((entry) => entry.source), isLoading: false };
  }

  const handWritten = contentTranslations[locale];
  const values = entries.map(
    (entry) =>
      handWritten?.[entry.key] ?? contentDictionary[sourceKey(entry.source)] ?? entry.source,
  );
  return { values, isLoading: false };
}
