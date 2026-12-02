import { Suspense } from "react";
import ProjectFeatureGrid from "@/presentation/components/projects/ProjectFeatureGrid";
import FlutterPainterDownloadSection from "@/presentation/components/projects/FlutterPainterDownloadSection";
import FlutterPainterDownloadSkeleton from "@/presentation/components/projects/FlutterPainterDownloadSkeleton";
import ProjectHero from "@/presentation/components/projects/ProjectHero";
import ProjectLandingShell from "@/presentation/components/projects/ProjectLandingShell";
import ProjectScreenshotGallery from "@/presentation/components/projects/ProjectScreenshotGallery";
import { flutterPainterContent } from "@/infrastructure/content/flutterpainter/en";
import { SiFlutter } from "react-icons/si";

export const dynamic = "force-dynamic";

export default function FlutterPainterPage() {
  const content = flutterPainterContent;

  return (
    <ProjectLandingShell navigation={content.navigation} accent="flutter">
      <ProjectHero
        {...content.hero}
        accent="flutter"
        brandIcon={<SiFlutter className="size-9" aria-hidden />}
        translationScope="flutterpainter.hero"
      />
      <ProjectScreenshotGallery
        id="screenshots"
        title={content.screenshots.title}
        description={content.screenshots.description}
        screenshots={content.screenshots.items}
        translationScope="flutterpainter.screenshots"
      />
      <ProjectFeatureGrid
        id="features"
        title={content.features.title}
        description={content.features.description}
        features={content.features.items}
        accent="flutter"
        translationScope="flutterpainter.features"
      />
      <Suspense fallback={<FlutterPainterDownloadSkeleton />}>
        <FlutterPainterDownloadSection />
      </Suspense>
    </ProjectLandingShell>
  );
}
