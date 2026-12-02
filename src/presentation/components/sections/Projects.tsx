"use client";

import Link from "next/link";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { Card } from "@/presentation/components/ui/Card";
import { Tag } from "@/presentation/components/ui/Tag";
import { Eyebrow, RedDot } from "@/presentation/components/ui/Eyebrow";
import LocalizedText from "@/presentation/localization/LocalizedText";
import { useLocale } from "@/presentation/localization/LocaleProvider";
import { featuredProjects } from "@/infrastructure/content/projects.data";
import {
  createContentEntries,
  useTranslatedValues,
} from "@/presentation/localization/useTranslatedValues";

export default function Projects() {
  const { localizePath } = useLocale();
  const sourceProjectCopy = featuredProjects.flatMap((project) => [
    project.description,
    project.linkLabel,
  ]);
  const { values: translatedProjectCopy, isLoading } = useTranslatedValues(
    createContentEntries("home.projects.featured", sourceProjectCopy),
  );
  const localizedProjects = featuredProjects.map((project, index) => ({
    ...project,
    description: translatedProjectCopy[index * 2],
    linkLabel: translatedProjectCopy[index * 2 + 1],
  }));

  return (
    <section id="projects" className="container-page py-5 sm:py-10" aria-busy={isLoading}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>
            <LocalizedText message="projects" />
          </Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink dark:text-cloud sm:text-4xl">
            <LocalizedText message="siroOnProjects" />
            <RedDot />
          </h2>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {localizedProjects.map((p) => {
          const isInternal = p.href.startsWith("/");
          return (
            <Card
              key={p.name}
              as={isInternal ? Link : "a"}
              href={localizePath(p.href)}
              {...(!isInternal && { target: "_blank", rel: "noopener noreferrer" })}
              className="group flex flex-col p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold leading-snug text-ink dark:text-cloud">
                  {p.name}
                </h3>
                <ArrowUpRight
                  size={18}
                  className="mt-1 shrink-0 text-ink-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                />
              </div>
              {p.period && (
                <p className="mt-1 font-mono text-xs text-ink-faint dark:text-cloud-soft">
                  {p.period}
                </p>
              )}
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft dark:text-cloud-soft">
                {isLoading ? <span className="skeleton-shimmer block h-20 w-full" /> : p.description}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {p.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <span className="mt-4 font-mono text-xs text-brand">
                {isLoading ? <span className="skeleton-shimmer block h-4 w-32" /> : p.linkLabel} {isInternal ? "→" : "↗"}
              </span>
            </Card>
          );
        })}
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href={localizePath("/projects")}
          className="inline-flex items-center gap-2 rounded-full border border-ink/15 dark:border-cloud/15 px-6 py-3 font-mono text-sm text-ink dark:text-cloud transition-colors hover:border-brand hover:text-brand"
        >
          <FolderGit2 size={16} />
          <LocalizedText message="viewAllProjects" />
        </Link>
      </div>
    </section>
  );
}
