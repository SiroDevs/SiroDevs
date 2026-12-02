import type { LocaleCode } from "../types";

interface PolicySection {
  heading: string;
  body: string;
}

interface LinkedPolicySection {
  heading: string;
  beforeLink: string;
  afterLink: string;
}

export interface PrivacyPolicyCopy {
  backTo: string;
  title: string;
  lastUpdated: string;
  introduction: PolicySection;
  collection: PolicySection;
  sharing: PolicySection;
  security: LinkedPolicySection;
  changes: PolicySection;
  contact: LinkedPolicySection;
}

export type PrivacyPolicyCopies = Record<LocaleCode, PrivacyPolicyCopy>;
