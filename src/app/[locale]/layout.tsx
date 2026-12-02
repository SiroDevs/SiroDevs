import type { Metadata } from "next";
import { notFound } from "next/navigation";

import "../globals.css";
import LocaleProvider from "@/presentation/localization/LocaleProvider";
import ThemeProvider from "@/presentation/theme/ThemeProvider";
import { getLanguage, isLocaleCode, languages } from "@/presentation/localization/languages";
import { messages } from "@/presentation/localization/messages";
import { localeAlternates, ogLocales } from "@/presentation/localization/routing";
import { site } from "@/config/site";

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: { locale: string };
}

// Only the supported locales exist as routes; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((language) => ({ locale: language.code }));
}

export async function generateMetadata({
  params,
}: Pick<LocaleLayoutProps, "params">): Promise<Metadata> {
  if (!isLocaleCode(params.locale)) return {};
  const locale = params.locale;
  const description = messages[locale].metaDescription;
  const title = `${site.name} [${site.brand}] — ${site.role}`;

  return {
    metadataBase: new URL(site.url),
    title,
    description,
    keywords: [
      "Siro Jackson",
      "SiroDevs",
      "Jack Siro",
      "Siro Jack",
      "Jackson Siro",
      "Software Developer Engineer Nairobi",
      "Flutter Developer Kenya",
      "Android Developer",
      "iOS Developer",
      "Project Manager",
      "React Developer",
      "Mobile App Developer Kenya",
    ],
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    alternates: localeAlternates(locale, ""),
    openGraph: {
      title,
      description,
      url: `${site.url}/${locale}`,
      siteName: site.name,
      images: [{ url: "/images/profile.jpg", width: 1200, height: 1200 }],
      locale: ogLocales[locale],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@SiroFromke",
      images: ["/images/profile.jpg"],
    },
    robots: { index: true, follow: true },
  };
}

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0C0B09" },
  ],
};

// Loads the generated long-form translations for a locale (English needs none).
async function loadContentDictionary(locale: string): Promise<Record<string, string>> {
  if (locale === "en") return {};
  const dictionary = await import(`@/i18n/content/${locale}.json`);
  return dictionary.default as Record<string, string>;
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  if (!isLocaleCode(params.locale)) notFound();
  const locale = params.locale;
  const language = getLanguage(locale);
  const contentDictionary = await loadContentDictionary(locale);

  return (
    <html lang={language.htmlLang} dir={language.direction} suppressHydrationWarning>
      <body className="bg-grain">
        <LocaleProvider locale={locale} contentDictionary={contentDictionary}>
          <ThemeProvider>{children}</ThemeProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
