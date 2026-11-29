import { sourceKey } from "./sourceKey";

type CollectorGlobal = typeof globalThis & { __i18nSources?: Map<string, string> };

export function collectSources(entries: readonly { source: string }[]): void {
  if (typeof window !== "undefined" || process.env.NODE_ENV === "production") return;
  const holder = globalThis as CollectorGlobal;
  const sources = (holder.__i18nSources ??= new Map<string, string>());
  for (const { source } of entries) {
    if (source) sources.set(sourceKey(source), source);
  }
}

export function getCollectedSources(): Record<string, string> {
  const holder = globalThis as CollectorGlobal;
  return Object.fromEntries(holder.__i18nSources ?? []);
}
