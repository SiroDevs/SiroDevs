"use client";

import { ChevronDown } from "lucide-react";
import {
  createContentEntries,
  useTranslatedValues,
} from "@/presentation/localization/useTranslatedValues";
import { projectAccentStyles, type ProjectAccent } from "./project-accent";

export interface ProjectFaqItem {
  question: string;
  answer: string;
}

interface ProjectFaqProps {
  id: string;
  title: string;
  description?: string;
  items: ProjectFaqItem[];
  accent?: ProjectAccent;
  translationScope?: string;
}

export default function ProjectFaq({
  id,
  title,
  description,
  items,
  accent = "brand",
  translationScope = "projects.faq",
}: ProjectFaqProps) {
  const accentStyles = projectAccentStyles[accent];
  const { values: translatedCopy, isLoading } = useTranslatedValues(
    createContentEntries(translationScope, [
      title,
      description ?? "",
      ...items.flatMap((item) => [item.question, item.answer]),
    ]),
  );

  return (
    <section id={id} className="container-page scroll-mt-24 py-14 sm:py-20" aria-busy={isLoading}>
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink dark:text-cloud sm:text-4xl">
            {isLoading ? <span className="skeleton-shimmer block h-9 w-64" /> : translatedCopy[0]}
          </h2>
          {description && (
            <p className="mt-3 max-w-md leading-relaxed text-ink-soft dark:text-cloud-soft">
              {isLoading ? <span className="skeleton-shimmer block h-12 w-full" /> : translatedCopy[1]}
            </p>
          )}
        </div>
        <div className="border-t border-paper-line dark:border-night-line">
          {items.map((item, index) => (
            <details
              key={item.question}
              className="group border-b border-paper-line dark:border-night-line"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-base font-semibold text-ink dark:text-cloud">
                {isLoading ? <span className="skeleton-shimmer block h-5 w-48" /> : translatedCopy[2 + index * 2]}
                <ChevronDown
                  size={18}
                  className={`shrink-0 transition-transform group-open:rotate-180 ${accentStyles.text}`}
                  aria-hidden
                />
              </summary>
              <p className="max-w-2xl pb-5 text-sm leading-relaxed text-ink-soft dark:text-cloud-soft">
                {isLoading ? <span className="skeleton-shimmer block h-12 w-full" /> : translatedCopy[3 + index * 2]}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
