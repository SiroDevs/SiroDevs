import { sourceKey } from "./sourceKey";

type CollectorGlobal = typeof globalThis & { __i18nSources?: Map<string, string> };

// Development only: remembers every English string rendered on the server so
// `npm run i18n:translate` can discover what needs translating. A no-op in the
// browser and in production builds.
export function collectSources(entries: readonly { source: string }[]): void {
  if (typeof window !== "undefined" || process.env.NODE_ENV === "production") return;
  const holder = globalThis as CollectorGlobal;
  const store = (holder.__i18nSources ??= new Map<string, string>());
  for (const { source } of entries) {
    if (source) store.set(sourceKey(source), source);
  }
}

// Returns everything collected so far as { key: englishText }.
export function getCollectedSources(): Record<string, string> {
  const holder = globalThis as CollectorGlobal;
  return Object.fromEntries(holder.__i18nSources ?? []);
}
