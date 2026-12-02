"use client";

import {
  Bookmark,
  Box,
  CloudDownload,
  Footprints,
  Gamepad2,
  History,
  Layers,
  ListChecks,
  ListMusic,
  Palette,
  PenLine,
  Route,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import type {
  ProjectFeature,
  ProjectFeatureIcon,
} from "@/domain/entities/project-feature";
import {
  createContentEntries,
  useTranslatedValues,
} from "@/presentation/localization/useTranslatedValues";
import { projectAccentStyles, type ProjectAccent } from "./project-accent";

const featureIcons: Record<ProjectFeatureIcon, LucideIcon> = {
  bookmark: Bookmark,
  box: Box,
  download: CloudDownload,
  footprints: Footprints,
  gamepad: Gamepad2,
  history: History,
  layers: Layers,
  list: ListChecks,
  music: ListMusic,
  palette: Palette,
  pen: PenLine,
  route: Route,
  trophy: Trophy,
  users: Users,
};

interface ProjectFeatureGridProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  features: readonly ProjectFeature[];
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
        {features.map((feature, index) => {
          const Icon = featureIcons[feature.icon];
          return (
            <article
              key={feature.title}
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
          );
        })}
      </div>
    </section>
  );
}
