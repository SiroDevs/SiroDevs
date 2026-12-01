"use client";

import { Globe2 } from "lucide-react";
import { languages } from "./languages";
import { useLocale } from "./LocaleProvider";
import type { LocaleCode } from "./types";

// Lets visitors choose a persisted site language.
export default function LanguageSwitcher() {
  const { locale, setLocale, translate } = useLocale();

  return (
    <div className="relative flex items-center">
      <Globe2
        size={15}
        aria-hidden="true"
        className="pointer-events-none absolute left-2 text-ink-faint dark:text-cloud-soft"
      />
      <select
        value={locale}
        onChange={(event) => setLocale(event.target.value as LocaleCode)}
        aria-label={translate("selectLanguage")}
        className="h-9 max-w-36 appearance-none rounded-[3px] border border-ink/15 bg-paper py-1 pl-7 pr-2 font-mono text-xs text-ink outline-none transition-colors hover:border-brand focus:border-brand dark:border-cloud/15 dark:bg-night dark:text-cloud"
      >
        {languages.map((language) => (
          <option key={language.code} value={language.code}>
            {language.name}
          </option>
        ))}
      </select>
    </div>
  );
}
