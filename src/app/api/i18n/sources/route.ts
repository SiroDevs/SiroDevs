import { NextResponse } from "next/server";
import { getCollectedSources } from "@/presentation/localization/collect";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ sources: getCollectedSources() });
}
