import { NextResponse } from "next/server";
import { getCollectedSources } from "@/presentation/localization/collect";

export const dynamic = "force-dynamic";

// Development helper used by `npm run i18n:translate`: lists the English
// strings the server has rendered so far. Disabled in production.
export function GET() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ sources: getCollectedSources() });
}
