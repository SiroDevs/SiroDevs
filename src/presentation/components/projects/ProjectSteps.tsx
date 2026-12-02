"use client";

import {
  createContentEntries,
  useTranslatedValues,
} from "@/presentation/localization/useTranslatedValues";
import { projectAccentStyles, type ProjectAccent } from "./project-accent";

export interface ProjectStep {
  title: string;
  description: string;
}

interface ProjectStepsProps {
  id?: string;
  title: string;
  description?: string;
  steps: ProjectStep[];
  accent?: ProjectAccent;
  translationScope?: string;
}

export default function ProjectSteps({
  id,
  title,
  description,
  steps,
  accent = "brand",
  translationScope = "projects.steps",
}: ProjectStepsProps) {
  const accentStyles = projectAccentStyles[accent];
  const { values: translatedCopy, isLoading } = useTranslatedValues(
    createContentEntries(translationScope, [
      title,
      description ?? "",
      ...steps.flatMap((step) => [step.title, step.description]),
    ]),
  );

  return (
    <section id={id} className="scroll-mt-24 border-y border-paper-line bg-paper-raised py-14 dark:border-night-line dark:bg-night-raised sm:py-20" aria-busy={isLoading}>
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink dark:text-cloud sm:text-4xl">
            {isLoading ? <span className="skeleton-shimmer block h-9 w-64" /> : translatedCopy[0]}
          </h2>
          {description && (
            <p className="mt-3 leading-relaxed text-ink-soft dark:text-cloud-soft">
              {isLoading ? <span className="skeleton-shimmer block h-12 w-full" /> : translatedCopy[1]}
            </p>
          )}
        </div>
        <ol className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="border-t border-paper-line pt-4 dark:border-night-line"
            >
              <span className={`font-mono text-xs ${accentStyles.text}`}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-ink dark:text-cloud">
                {isLoading ? <span className="skeleton-shimmer block h-5 w-32" /> : translatedCopy[2 + index * 2]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-cloud-soft">
                {isLoading ? <span className="skeleton-shimmer block h-12 w-full" /> : translatedCopy[3 + index * 2]}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
