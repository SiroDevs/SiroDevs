"use client";

import { useLocale } from "./LocaleProvider";
import type { TranslationKey } from "./types";

// Renders a translated interface message.
export default function LocalizedText({ message }: { message: TranslationKey }) {
  const { translate } = useLocale();
  return <>{translate(message)}</>;
}
