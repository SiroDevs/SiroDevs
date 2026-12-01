"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale } from "./LocaleProvider";

interface TranslationResponse {
  translations?: unknown;
}

interface TranslatedValues {
  values: string[];
  isLoading: boolean;
}

// Loads and caches a group of public content translations for the active locale.
export function useTranslatedValues(sourceValues: string[]): TranslatedValues {
  const { locale } = useLocale();
  const serializedValues = JSON.stringify(sourceValues);
  const cacheKey = useMemo(
    () => `sirodevs.translation.${locale}.${serializedValues}`,
    [locale, serializedValues],
  );
  const [values, setValues] = useState(sourceValues);
  const [isLoading, setIsLoading] = useState(locale !== "en");

  useEffect(() => {
    const valuesToTranslate = JSON.parse(serializedValues) as string[];
    if (locale === "en") {
      setValues(valuesToTranslate);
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
      body: JSON.stringify({ locale, texts: valuesToTranslate }),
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
        const translatedValues = response.translations as string[];
        window.sessionStorage.setItem(cacheKey, JSON.stringify(translatedValues));
        setValues(translatedValues);
      })
      .catch(() => setValues(valuesToTranslate))
      .finally(() => setIsLoading(false));

    return () => controller.abort();
  }, [cacheKey, locale, serializedValues]);

  return { values, isLoading };
}
