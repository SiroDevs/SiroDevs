import { asianMessages } from "./asian";
import { englishMessages } from "./common";
import { europeanMessages } from "./european";
import { globalMessages } from "./global";
import type { LocaleCode, Translations } from "../types";

export const messages: Record<LocaleCode, Translations> = {
  en: englishMessages,
  ...europeanMessages,
  ...asianMessages,
  ...globalMessages,
} as Record<LocaleCode, Translations>;
