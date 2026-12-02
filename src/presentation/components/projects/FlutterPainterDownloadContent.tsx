"use client";

import type { ReleaseCatalog } from "@/domain/entities/download";
import {
  createContentEntries,
  useTranslatedValues,
} from "@/presentation/localization/useTranslatedValues";
import FlutterPainterDownloadCards from "./FlutterPainterDownloadCards";
import type { DownloadLabels } from "./FlutterPainterDownloadCard";

interface FlutterPainterDownloadContentProps {
  catalog: ReleaseCatalog;
  content: {
    title: string;
    description: string;
    labels: DownloadLabels;
  };
  supportEmail: string;
}

function localizeLabels(values: string[]): DownloadLabels {
  return {
    recommended: values[2],
    otherDownloads: values[3],
    selectPackage: values[4],
    windowsTitle: values[5],
    windowsNote: values[6],
    windowsArchitecture: values[7],
    macosTitle: values[8],
    macosNote: values[9],
    appleSilicon: values[10],
    intelMac: values[11],
    linuxTitle: values[12],
    linuxX64Note: values[13],
    linuxArm64Note: values[14],
    linuxOtherArchitectureNote: values[15],
    windowsButton: values[16],
    macButton: values[17],
    linuxDebButton: values[18],
    linuxRpmButton: values[19],
    portableNoInstall: values[20],
    formats: {
      installer: values[21],
      portable: values[22],
      dmg: values[23],
      deb: values[24],
      rpm: values[25],
      tarball: values[26],
    },
    architecture: { x64: values[27], arm64: values[28] },
    releaseNotes: values[29],
    checksums: values[30],
    version: values[31],
    supportPrompt: values[32],
    emailSupport: values[33],
  };
}

export default function FlutterPainterDownloadContent({
  catalog,
  content,
  supportEmail,
}: FlutterPainterDownloadContentProps) {
  const { title, description, labels } = content;
  const sourceCopy = [
    title,
    description,
    labels.recommended,
    labels.otherDownloads,
    labels.selectPackage,
    labels.windowsTitle,
    labels.windowsNote,
    labels.windowsArchitecture,
    labels.macosTitle,
    labels.macosNote,
    labels.appleSilicon,
    labels.intelMac,
    labels.linuxTitle,
    labels.linuxX64Note,
    labels.linuxArm64Note,
    labels.linuxOtherArchitectureNote,
    labels.windowsButton,
    labels.macButton,
    labels.linuxDebButton,
    labels.linuxRpmButton,
    labels.portableNoInstall,
    labels.formats.installer,
    labels.formats.portable,
    labels.formats.dmg,
    labels.formats.deb,
    labels.formats.rpm,
    labels.formats.tarball,
    labels.architecture.x64,
    labels.architecture.arm64,
    labels.releaseNotes,
    labels.checksums,
    labels.version,
    labels.supportPrompt,
    labels.emailSupport,
  ];
  const { values: translatedCopy, isLoading } = useTranslatedValues(
    createContentEntries("flutterpainter.download", sourceCopy),
  );
  const translatedLabels = localizeLabels(translatedCopy);

  return (
    <section id="download" className="scroll-mt-20 bg-flutter-dark py-24 text-white lg:py-28" aria-busy={isLoading}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 text-center">
          <h2 className="mx-auto max-w-2xl font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            {isLoading ? <span className="skeleton-shimmer block h-12 w-full" /> : translatedCopy[0]}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-white/75">
            {isLoading ? <span className="skeleton-shimmer block h-12 w-full" /> : translatedCopy[1]}
          </p>
        </div>
        <FlutterPainterDownloadCards catalog={catalog} labels={translatedLabels} />
        <p className="mt-6 text-center text-sm text-white/70">
          {translatedLabels.supportPrompt}{" "}
          <a className="underline underline-offset-4" href={`mailto:${supportEmail}`}>
            {translatedLabels.emailSupport}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
