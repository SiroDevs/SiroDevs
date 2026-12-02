import { asianPrivacyPolicies } from "./asian";
import { englishPrivacyPolicy } from "./english";
import { europeanPrivacyPolicies } from "./european";
import { globalPrivacyPolicies } from "./global";
import type { PrivacyPolicyCopies } from "./types";

export const privacyPolicyCopies: PrivacyPolicyCopies = {
  en: englishPrivacyPolicy,
  ...europeanPrivacyPolicies,
  ...asianPrivacyPolicies,
  ...globalPrivacyPolicies,
} as PrivacyPolicyCopies;
