import { flutterPainterContent } from "@/infrastructure/content/flutterpainter/en";
import { getFlutterPainterReleaseCatalog } from "@/infrastructure/github/flutterpainter-release";
import { site } from "@/config/site";
import FlutterPainterDownloadContent from "./FlutterPainterDownloadContent";

export default async function FlutterPainterDownloadSection() {
  const catalog = await getFlutterPainterReleaseCatalog();
  return <FlutterPainterDownloadContent catalog={catalog} content={flutterPainterContent.download} supportEmail={site.email} />;
}
