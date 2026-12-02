"use client";

import { Github, Linkedin, BookOpen, Smartphone, Apple } from "lucide-react";
import { SiX } from "react-icons/si";
import { site, mylinks } from "@/config/site";
import { useLocale } from "@/presentation/localization/LocaleProvider";
import type { TranslationKey } from "@/presentation/localization/types";

// Brand names stay as-is; generic labels come from the translation dictionary.
const links: Array<{
  label?: string;
  labelKey?: TranslationKey;
  href: string;
  icon: React.ComponentType<{ size?: number | string }>;
}> = [
  { label: "X", href: mylinks.x, icon: SiX },
  { label: "LinkedIn", href: mylinks.linkedin, icon: Linkedin },
  { label: "GitHub", href: mylinks.github, icon: Github },
  { labelKey: "techBlog", href: mylinks.techblog, icon: BookOpen },
  { labelKey: "socialBlog", href: mylinks.socialblog, icon: BookOpen },
  { label: "Play Store", href: mylinks.playStore, icon: Smartphone },
  { label: "App Store", href: mylinks.appStore, icon: Apple },
];

export default function Footer() {
  const { translate } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-paper-line dark:border-night-line">
      <div className="container-page flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-ink dark:text-cloud">
            SIRO <span className="text-brand">DEVS</span>
          </p>
          <p className="mt-1 font-mono text-xs text-ink-faint dark:text-cloud-soft">
            © {year} {site.name}. {site.location}.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {links.map(({ label, labelKey, href, icon: Icon }) => {
            const text = labelKey ? translate(labelKey) : label;
            return (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={text}
                title={text}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 dark:border-cloud/10 text-ink-soft dark:text-cloud-soft transition-colors hover:border-brand hover:text-brand"
              >
                <Icon size={17} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}