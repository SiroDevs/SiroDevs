"use client";

import { useLocale } from "@/presentation/localization/LocaleProvider";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiFlutter } from "react-icons/si";
import {
  createContentEntries,
  useTranslatedValues,
} from "@/presentation/localization/useTranslatedValues";
import { projectAccentStyles, type ProjectAccent } from "./project-accent";

interface ProjectAction {
  label: string;
  href: string;
  external?: boolean;
}

interface ProjectHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  note?: string;
  image?: string;
  imageAlt?: string;
  brandIcon?: "flutter";
  accent?: ProjectAccent;
  translationScope?: string;
  primaryAction: ProjectAction;
  secondaryAction: ProjectAction;
}

export default function ProjectHero({
  eyebrow,
  title,
  description,
  note,
  image,
  imageAlt,
  brandIcon,
  accent = "brand",
  translationScope = "projects.hero",
  primaryAction,
  secondaryAction,
}: ProjectHeroProps) {
  const accentStyles = projectAccentStyles[accent];
  const { localizePath } = useLocale();
  const { values: translatedCopy, isLoading } = useTranslatedValues(
    createContentEntries(translationScope, [
      eyebrow,
      title,
      description,
      note ?? "",
      primaryAction.label,
      secondaryAction.label,
      imageAlt ?? "",
    ]),
  );

  return (
    <section
      aria-busy={isLoading}
      className={`container-page grid items-center gap-10 py-14 sm:py-20 lg:gap-12 lg:py-24 ${
        image ? "lg:grid-cols-[0.9fr_1.1fr]" : "text-center"
      }`}
    >
      <div className={image ? "" : "mx-auto max-w-4xl"}>
        {brandIcon === "flutter" && (
          <div className={`mb-5 flex ${image ? "justify-start" : "justify-center"}`}>
            <span className={`inline-flex size-16 items-center justify-center rounded-2xl border ${accentStyles.iconSurface}`}>
              <SiFlutter className="size-9" aria-hidden />
            </span>
          </div>
        )}
        <p className="eyebrow">{isLoading ? <span className="skeleton-shimmer block h-3 w-24" /> : translatedCopy[0]}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-ink dark:text-cloud sm:text-5xl lg:text-6xl">
          {isLoading ? <span className="skeleton-shimmer block h-12 w-full" /> : translatedCopy[1]}
        </h1>
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed text-ink-soft dark:text-cloud-soft sm:text-lg ${
            image ? "" : "mx-auto"
          }`}
        >
          {isLoading ? <span className="skeleton-shimmer block h-20 w-full" /> : translatedCopy[2]}
        </p>
        {note && (
          <p
            className={`mt-3 max-w-xl text-sm text-ink-faint dark:text-cloud-soft ${
              image ? "" : "mx-auto"
            }`}
          >
            {isLoading ? <span className="skeleton-shimmer block h-5 w-full" /> : translatedCopy[3]}
          </p>
        )}
        <div
          className={`mt-7 flex flex-wrap gap-3 ${image ? "" : "justify-center"}`}
        >
          <a
            href={localizePath(primaryAction.href)}
            {...(primaryAction.external && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 font-mono text-sm font-semibold text-white transition-colors ${accentStyles.action}`}
          >
            {isLoading ? <span className="skeleton-shimmer block h-4 w-32" /> : translatedCopy[4]}
            {primaryAction.external ? (
              <ArrowUpRight size={16} aria-hidden />
            ) : (
              <ArrowDown size={16} aria-hidden />
            )}
          </a>
          <a
            href={localizePath(secondaryAction.href)}
            {...(secondaryAction.external && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
            className={`inline-flex items-center rounded-lg border border-ink/20 px-5 py-3 font-mono text-sm text-ink transition-colors dark:border-cloud/20 dark:text-cloud ${accentStyles.hoverBorder} ${accentStyles.hoverText}`}
          >
            {isLoading ? <span className="skeleton-shimmer block h-4 w-32" /> : translatedCopy[5]}
          </a>
        </div>
      </div>
      {image && imageAlt && (
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-paper-line bg-night dark:border-night-line">
          <Image
            src={image}
            alt={isLoading ? "" : translatedCopy[6]}
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="rounded-xl object-contain"
            priority
          />
        </div>
      )}
    </section>
  );
}
