import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { defaultLocale, languages } from "@/presentation/localization/languages";

type Changefreq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

const apps = ["songlib", "swahilib", "youplot", "biblelib"];
const projectPages = ["roadbash", "flutterpainter"];

// One sitemap entry per locale for a path, each pointing at all its translations.
function localizedEntries(
  path: string,
  changeFrequency: Changefreq,
  priority: number,
  lastModified: Date,
): MetadataRoute.Sitemap {
  const alternates = {
    languages: {
      ...Object.fromEntries(
        languages.map((language) => [language.htmlLang, `${site.url}/${language.code}${path}`]),
      ),
      "x-default": `${site.url}/${defaultLocale}${path}`,
    },
  };

  return languages.map((language) => ({
    url: `${site.url}/${language.code}${path}`,
    lastModified,
    changeFrequency,
    priority,
    alternates,
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...localizedEntries("", "monthly", 1, now),
    ...localizedEntries("/projects", "monthly", 0.8, now),
    ...apps.flatMap((slug) => [
      ...localizedEntries(`/${slug}`, "monthly", 0.8, now),
      ...localizedEntries(`/${slug}/privacy-policy`, "yearly", 0.3, now),
    ]),
    ...projectPages.flatMap((slug) => localizedEntries(`/${slug}`, "monthly", 0.8, now)),
    ...localizedEntries("/flutterpainter/how-it-works", "monthly", 0.6, now),
  ];
}
