"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { formatMessage } from "@/presentation/localization/format";
import { useLocale } from "@/presentation/localization/LocaleProvider";
import { privacyPolicyCopies } from "@/presentation/localization/policy";
import type { AppInfo } from "@/domain/entities/app-entity";

const PRIVACY_POLICY_UPDATED_AT = new Date("2026-08-03T12:00:00Z");
const SUPPORT_EMAIL = "futuristicken@gmail.com";

interface PrivacyPolicyProps {
  info: AppInfo;
}

// Formats the fixed policy revision date for the selected locale.
function formatUpdatedDate(locale: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(
    PRIVACY_POLICY_UPDATED_AT,
  );
}

// Displays the privacy policy for a selected app and locale.
export default function PrivacyPolicy({ info }: PrivacyPolicyProps) {
  const { locale, translate, localizePath } = useLocale();
  const copy = privacyPolicyCopies[locale];

  return (
    <div className="container-page py-8 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <Link
          href={localizePath(`/${info.slug}`)}
          className="inline-flex items-center gap-1.5 font-mono text-sm text-ink-soft transition-colors hover:text-brand dark:text-cloud-soft"
        >
          <ArrowLeft size={15} />
          {formatMessage(copy.backTo, { appName: info.appName })}
        </Link>

        <div className="mt-6">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink dark:text-cloud sm:text-4xl">
            {copy.title}
          </h1>
          <h2 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink dark:text-cloud sm:text-2xl">
            {info.appName}: {info.tagline}
          </h2>
          <p className="mt-2 font-mono text-sm text-ink-faint dark:text-cloud-soft">
            {copy.lastUpdated}: {formatUpdatedDate(locale)}
          </p>
        </div>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-ink-soft dark:text-cloud-soft">
          <section>
            <h2 className="font-display text-xl font-semibold text-ink dark:text-cloud">
              {copy.introduction.heading}
            </h2>
            <p className="mt-2">{copy.introduction.body}</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink dark:text-cloud">
              {copy.collection.heading}
            </h2>
            <p className="mt-2">
              {formatMessage(copy.collection.body, { appName: info.appName })}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink dark:text-cloud">
              {copy.sharing.heading}
            </h2>
            <p className="mt-2">{copy.sharing.body}</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink dark:text-cloud">
              {copy.security.heading}
            </h2>
            <p className="mt-2">
              {copy.security.beforeLink}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-brand underline">
                {SUPPORT_EMAIL}
              </a>
              {copy.security.afterLink}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink dark:text-cloud">
              {copy.changes.heading}
            </h2>
            <p className="mt-2">{copy.changes.body}</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-ink dark:text-cloud">
              {copy.contact.heading}
            </h2>
            <p className="mt-2">
              {copy.contact.beforeLink}
              <Link href={localizePath("/#contact")} className="font-semibold text-brand underline">
                {translate("contact")}
              </Link>
              {copy.contact.afterLink}
            </p>
            <p className="mt-5 font-semibold text-ink dark:text-cloud">
              Siro Jackson,
              <br />
              Nairobi, Kenya.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
