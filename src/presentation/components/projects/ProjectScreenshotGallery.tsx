"use client";

import Image from "next/image";
import {
  createContentEntries,
  useTranslatedValues,
} from "@/presentation/localization/useTranslatedValues";

export interface ProjectScreenshot {
  title: string;
  image: string;
  alt: string;
}

interface ProjectScreenshotGalleryProps {
  id?: string;
  title: string;
  description?: string;
  screenshots: ProjectScreenshot[];
  translationScope?: string;
}

export default function ProjectScreenshotGallery({
  id,
  title,
  description,
  screenshots,
  translationScope = "projects.screenshots",
}: ProjectScreenshotGalleryProps) {
  const { values: translatedCopy, isLoading } = useTranslatedValues(
    createContentEntries(translationScope, [
      title,
      description ?? "",
      ...screenshots.flatMap((screenshot) => [screenshot.title, screenshot.alt]),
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
        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          {screenshots.map((screenshot, index) => (
            <figure key={screenshot.title}>
              <div className="relative aspect-video overflow-hidden rounded-xl border border-paper-line bg-night dark:border-night-line">
                <Image
                  src={screenshot.image}
                  alt={isLoading ? "" : translatedCopy[3 + index * 2]}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  loading={index === 0 ? "eager" : "lazy"}
                  className="rounded-xl object-contain"
                />
              </div>
              <figcaption className="mt-3 font-mono text-xs text-ink-faint dark:text-cloud-soft">
                {isLoading ? <span className="skeleton-shimmer block h-4 w-24" /> : translatedCopy[2 + index * 2]}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
