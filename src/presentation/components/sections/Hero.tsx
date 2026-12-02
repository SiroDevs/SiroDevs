"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { contentKeys } from "@/presentation/localization/content";
import LocalizedText from "@/presentation/localization/LocalizedText";
import { useTranslatedValues } from "@/presentation/localization/useTranslatedValues";

const HERO_INTRODUCTION =
  "A software development engineer based in Nairobi with many years of manifesting ideas into apps, spanning Flutter, Android, iOS, and frontend. I took Britam's Financial Advisor app from the ground up to the App Store and Play Store, reducing client onboarding to a paperless, three-minute experience.";

export default function Hero() {
  const { values: translatedCopy, isLoading } = useTranslatedValues([
    { key: contentKeys.heroIntroduction, source: HERO_INTRODUCTION },
  ]);

  return (
    <section id="top" className="container-page py-5 sm:py-10" aria-busy={isLoading}>
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-8">
        <div className="animate-rise">
          <p className="eyebrow mb-5">
            <LocalizedText message="whoAmI" />
          </p>
          <h1 className="font-display text-[2.6rem] leading-[1.05] tracking-tight text-ink dark:text-cloud sm:text-6xl">
            <span className="text-brand">SIRO</span> Jackson,{" "}
            <span className="text-brand">
              <LocalizedText message="manifesting" />
            </span>{" "}
            <LocalizedText message="ideasInto" />{" "}
            <span className="text-brand">
              <LocalizedText message="applications" />
            </span>
          </h1>

          <p className="mt-2 max-w-lg text-lg leading-relaxed text-ink-soft dark:text-cloud-soft">
            {isLoading ? <span className="skeleton-shimmer block h-32 w-full" /> : translatedCopy[0]}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-mono text-sm font-medium text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <LocalizedText message="startConversation" />
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href="#projects"
              className="font-mono text-sm text-ink-soft dark:text-cloud-soft underline decoration-ink-faint/40 dark:decoration-cloud-soft/40 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
            >
              <LocalizedText message="seeMyWork" />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs text-ink-faint dark:text-cloud-soft">
            <span>Nairobi, Kenya</span>
            <span className="text-paper-line dark:text-night-line">/</span>
            <span>Flutter · Kotlin · Swift · NextJs · Laravel</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm animate-rise [animation-delay:120ms]">
          <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-brand/10 blur-xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-paper-line dark:border-night-line bg-paper-raised dark:bg-night-raised shadow-[0_20px_60px_-25px_rgba(0,0,0,0.35)]">
            <Image
              src="/images/profile.jpg"
              alt="Siro Jackson at work"
              width={640}
              height={800}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-paper-line dark:border-night-line bg-paper-raised dark:bg-night-raised px-4 py-3 font-mono text-xs shadow-lg sm:block">
            <span className="text-brand">🥳</span>{" "}
            <LocalizedText message="yearsShipping" />
          </div>
        </div>
      </div>
    </section>
  );
}
