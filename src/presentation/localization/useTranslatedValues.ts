"use client";

import { useEffect, useMemo, useState } from "react";
import { contentTranslations, type ContentKey } from "./content";
import { useLocale } from "./LocaleProvider";

interface TranslationResponse {
  translations?: unknown;
}

interface TranslatedValues {
  values: string[];
  isLoading: boolean;
}

export interface ContentEntry {
  key?: ContentKey;
  source: string;
}

type TranslationInput = ContentEntry[] | string[];

// Normalizes legacy source strings and ID-based entries for translation.
function normalizeEntries(input: TranslationInput): ContentEntry[] {
  return input.map((item) =>
    typeof item === "string" ? { source: item } : item,
  );
}

// Loads and caches a group of public content translations for the active locale.
export function useTranslatedValues(input: TranslationInput): TranslatedValues {
  const { locale } = useLocale();
  const entries = normalizeEntries(input);
  const serializedValues = JSON.stringify(entries);
  const localTranslations = contentTranslations[locale];
  const cacheKey = useMemo(
    () => `sirodevs.translation.${locale}.${serializedValues}`,
    [locale, serializedValues],
  );
  const [values, setValues] = useState(entries.map((entry) => entry.source));
  const [isLoading, setIsLoading] = useState(locale !== "en");

  useEffect(() => {
    const sourceEntries = JSON.parse(serializedValues) as ContentEntry[];
    const sourceCopy = sourceEntries.map((entry) => entry.source);
    const localCopy = sourceEntries.map(
      (entry) => (entry.key ? localTranslations?.[entry.key] : undefined) ?? entry.source,
    );
    const untranslatedIndexes = sourceEntries
      .map((entry, index) => (entry.key && localTranslations?.[entry.key] ? -1 : index))
      .filter((index) => index >= 0);
    if (locale === "en") {
      setValues(sourceCopy);
      setIsLoading(false);
      return;
    }

    if (untranslatedIndexes.length === 0) {
      setValues(localCopy);
      setIsLoading(false);
      return;
    }

    const cachedValues = window.sessionStorage.getItem(cacheKey);
    if (cachedValues) {
      setValues(JSON.parse(cachedValues) as string[]);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    setIsLoading(true);
    fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        locale,
        texts: untranslatedIndexes.map((index) => sourceCopy[index]),
      }),
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Translation unavailable");
        return (await response.json()) as TranslationResponse;
      })
      .then((response) => {
        if (
          !Array.isArray(response.translations) ||
          !response.translations.every((text) => typeof text === "string")
        ) {
          throw new Error("Translation response was invalid");
        }
        const translatedValues = untranslatedIndexes.reduce(
          (mergedCopy, sourceIndex, translationIndex) => {
            mergedCopy[sourceIndex] = (response.translations as string[])[
              translationIndex
            ];
            return mergedCopy;
          },
          [...localCopy],
        );
        window.sessionStorage.setItem(cacheKey, JSON.stringify(translatedValues));
        setValues(translatedValues);
      })
      .catch(() => setValues(localCopy))
      .finally(() => setIsLoading(false));

    return () => controller.abort();
  }, [cacheKey, locale, serializedValues]);

  return { values, isLoading };
}
