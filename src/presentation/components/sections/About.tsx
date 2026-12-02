"use client";

import { Eyebrow, RedDot } from "@/presentation/components/ui/Eyebrow";
import { contentKeys } from "@/presentation/localization/content";
import LocalizedText from "@/presentation/localization/LocalizedText";
import { useTranslatedValues } from "@/presentation/localization/useTranslatedValues";

const ABOUT_PARAGRAPHS = [
  { key: contentKeys.aboutExperience, source: "I'm a software development engineer with over 7 years of experience shipping production software across native Android (Kotlin), native iOS (Swift), Flutter, and React, end-to-end, from backend to mobile to web." },
  { key: contentKeys.aboutBritam, source: "At Britam, I took the Financial Advisor app from the concept it was to a live release on both the App Store and Play Store, then helped build the admin portal underwriters use to review policy apps alongside it. I led sprint planning and feature prioritization directly with business teams, so I'm as comfortable translating a stakeholder's goal into a technical plan as I am writing the code for it. Before that, I've shipped micro-transaction platforms across four African countries, revived stalled portals under tight deadlines, and kept two personal apps, a Swahili dictionary and a church hymn book, alive and evolving for years because people still use them." },
  { key: contentKeys.aboutMobile, source: "If you're looking for someone to manifest your app idea, or save your sinking ship, I am your guy. I build high-quality mobile apps with Flutter, Kotlin on Android, or Swift on iOS." },
  { key: contentKeys.aboutWeb, source: "For modern web apps or front-end development, I deliver fast, scalable solutions with Next.js, backed by Supabase for backend services. When a full-stack solution is needed, Laravel is my framework of choice for building secure, reliable, and maintainable apps." },
  { key: contentKeys.aboutClosing, source: "Whether you're starting from scratch, adding new features, or fixing an existing codebase, I can help turn your vision into a polished, production-ready product." },
];

export default function About() {
  const { values: translatedParagraphs, isLoading } = useTranslatedValues(
    ABOUT_PARAGRAPHS,
  );

  return (
    <section id="about" className="container-page py-5 sm:py-5" aria-busy={isLoading}>
      <div className="space-y-5">
        <div>
          <Eyebrow>
            <LocalizedText message="about" />
          </Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink dark:text-cloud sm:text-4xl">
            <LocalizedText message="aboutSiro" />
            <RedDot />
          </h2>
        </div>

        <div className="space-y-3 text-[1.05rem] leading-relaxed text-ink-soft dark:text-cloud-soft">
          {translatedParagraphs.map((paragraph, index) => (
            <p key={ABOUT_PARAGRAPHS[index].key}>
              {isLoading ? <span className="skeleton-shimmer block h-24 w-full" /> : paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
