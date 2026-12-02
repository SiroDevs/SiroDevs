"use client";

import type { LucideIcon } from "lucide-react";
import {
  createContentEntries,
  useTranslatedValues,
} from "@/presentation/localization/useTranslatedValues";
import { projectAccentStyles, type ProjectAccent } from "./project-accent";

export interface ProjectFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface ProjectFeatureGridProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  features: ProjectFeature[];
  accent?: ProjectAccent;
  translationScope?: string;
}

export default function ProjectFeatureGrid({
  id,
  eyebrow,
  title,
  description,
  features,
  accent = "brand",
  translationScope = "projects.features",
}: ProjectFeatureGridProps) {
  const accentStyles = projectAccentStyles[accent];
  const sourceCopy = [
    eyebrow ?? "",
    title,
    description ?? "",
    ...features.flatMap((feature) => [feature.title, feature.description]),
  ];
  const { values: translatedCopy, isLoading } = useTranslatedValues(
    createContentEntries(translationScope, sourceCopy),
  );
  const featureStartIndex = 3;

  return (
    <section id={id} className="container-page scroll-mt-24 py-14 sm:py-20" aria-busy={isLoading}>
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow">{isLoading ? <span className="skeleton-shimmer block h-3 w-24" /> : translatedCopy[0]}</p>}
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink dark:text-cloud sm:text-4xl">
          {isLoading ? <span className="skeleton-shimmer block h-9 w-72" /> : translatedCopy[1]}
        </h2>
        {description && (
          <p className="mt-3 leading-relaxed text-ink-soft dark:text-cloud-soft">
            {isLoading ? <span className="skeleton-shimmer block h-12 w-full" /> : translatedCopy[2]}
          </p>
        )}
      </div>
      <div className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title: featureTitle }, index) => (
          <article
            key={featureTitle}
            className="border-t border-paper-line py-5 dark:border-night-line"
          >
            <Icon size={22} strokeWidth={1.8} className={accentStyles.text} aria-hidden />
            <h3 className="mt-4 font-display text-lg font-semibold text-ink dark:text-cloud">
              {isLoading ? <span className="skeleton-shimmer block h-5 w-32" /> : translatedCopy[featureStartIndex + index * 2]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-cloud-soft">
              {isLoading ? <span className="skeleton-shimmer block h-12 w-full" /> : translatedCopy[featureStartIndex + index * 2 + 1]}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
