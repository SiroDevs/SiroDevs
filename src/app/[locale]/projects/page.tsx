"use client";

import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import Navbar from "@/presentation/components/navigation/Navbar";
import Footer from "@/presentation/components/navigation/Footer";
import ScrollToTop from "@/presentation/components/ui/ScrollToTop";
import { Card } from "@/presentation/components/ui/Card";
import { Tag } from "@/presentation/components/ui/Tag";
import { Eyebrow, RedDot } from "@/presentation/components/ui/Eyebrow";
import LocalizedText from "@/presentation/localization/LocalizedText";
import { useLocale } from "@/presentation/localization/LocaleProvider";
import { projects } from "@/infrastructure/content/projects.data";
import { mylinks } from "@/config/site";
import {
  createContentEntries,
  useTranslatedValues,
} from "@/presentation/localization/useTranslatedValues";

export default function ProjectsPage() {
  const { localizePath } = useLocale();
  const sourceProjectCopy = projects.flatMap((project) => [
    project.description,
    project.linkLabel,
  ]);
  const { values: translatedProjectCopy, isLoading } = useTranslatedValues(
    createContentEntries("projects.list", sourceProjectCopy),
  );
  const localizedProjects = projects.map((project, index) => ({
    ...project,
    description: translatedProjectCopy[index * 2],
    linkLabel: translatedProjectCopy[index * 2 + 1],
  }));

  return (
    <>
      <Navbar />
      <main>
        <section className="container-page py-5 sm:py-5" aria-busy={isLoading}>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>
                <LocalizedText message="projects" />
              </Eyebrow>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-ink dark:text-cloud sm:text-4xl">
                <LocalizedText message="allProjects" />
                <RedDot />
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft dark:text-cloud-soft">
                <LocalizedText message="projectIntro" />
              </p>
            </div>
            <a
              href={mylinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-ink/15 dark:border-cloud/15 px-5 py-2.5 font-mono text-sm text-ink dark:text-cloud transition-colors hover:border-brand hover:text-brand"
            >
              <Github size={16} />
              <LocalizedText message="githubProfile" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                    <h2 className="font-display text-lg font-semibold leading-snug text-ink dark:text-cloud">
                      {p.name}
                    </h2>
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
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
