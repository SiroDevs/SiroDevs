import type { PrivacyPolicyCopy } from "./types";

export const englishPrivacyPolicy: PrivacyPolicyCopy = {
  backTo: "Back to {appName}",
  title: "Privacy Policy",
  lastUpdated: "Last updated",
  introduction: {
    heading: "Introduction",
    body: "We understand the importance of privacy and are committed to protecting our users’ personal information. This privacy policy explains how we collect, use, and protect information when you use our apps.",
  },
  collection: {
    heading: "Information Collection and Use",
    body: "{appName} is designed to work without collecting personal information. You do not need to submit personal information to use the app. It may collect non-personal technical information, such as device type and operating system, to improve app performance.",
  },
  sharing: {
    heading: "Information Sharing",
    body: "We do not share personal information with third-party companies, organizations, or individuals, and we do not sell, trade, or rent personal information. The app is intended for adults. If a minor uses it, we do not knowingly collect their personal information and cannot control information they may submit.",
  },
  security: {
    heading: "Data Security",
    beforeLink: "We use reasonable measures to protect the personal information we collect. However, we cannot guarantee that unauthorized third parties will never access it. If you believe your personal information has been compromised, contact us immediately at ",
    afterLink: ".",
  },
  changes: {
    heading: "Changes to the Privacy Policy",
    body: "We may update or modify this privacy policy at any time without prior notice. Please review it periodically to stay informed about how we protect your personal information.",
  },
  contact: {
    heading: "Contact",
    beforeLink: "If you have questions about this policy or privacy matters in our applications or services, contact us directly or through the ",
    afterLink: " page on this site.",
  },
};
