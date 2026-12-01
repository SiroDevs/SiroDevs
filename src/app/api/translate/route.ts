import { NextResponse } from "next/server";
import { isLocaleCode } from "@/presentation/localization/languages";

const MAX_TEXTS = 40;
const MAX_TEXT_LENGTH = 3_000;

interface TranslationPayload {
  responseData?: { translatedText?: unknown };
  responseStatus?: number;
}

// Translates one public content string through the MyMemory translation service.
async function translateText(text: string, target: string): Promise<string> {
  if (!text) return text;

  const url = new URL("https://api.mymemory.translated.net/get");
  url.searchParams.set("q", text);
  url.searchParams.set("langpair", `en|${target}`);

  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Translation request failed");
  }

  const payload = (await response.json()) as TranslationPayload;
  const translatedText = payload.responseData?.translatedText;
  if (payload.responseStatus !== 200 || typeof translatedText !== "string") {
    throw new Error("Translation response was invalid");
  }

  return translatedText;
}

// Translates content in small parallel batches to avoid provider rate limits.
async function translateTexts(texts: string[], target: string): Promise<string[]> {
  const batchSize = 4;
  const translations: string[] = [];

  for (let start = 0; start < texts.length; start += batchSize) {
    const batch = texts.slice(start, start + batchSize);
    translations.push(...(await Promise.all(batch.map((text) => translateText(text, target)))));
  }

  return translations;
}

// Returns translated public page copy for a supported locale.
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    locale?: string;
    texts?: unknown;
  } | null;
  const texts = Array.isArray(body?.texts) ? body.texts : [];

  if (!body || !isLocaleCode(body.locale ?? null) || body.locale === "en") {
    return NextResponse.json({ error: "Unsupported translation request" }, { status: 400 });
  }

  if (
    texts.length === 0 ||
    texts.length > MAX_TEXTS ||
    texts.some((text) => typeof text !== "string" || text.length > MAX_TEXT_LENGTH)
  ) {
    return NextResponse.json({ error: "Invalid translation content" }, { status: 400 });
  }

  try {
    const translations = await translateTexts(
      texts as string[],
      body.locale as string,
    );
    return NextResponse.json({ translations });
  } catch {
    return NextResponse.json({ error: "Translation unavailable" }, { status: 502 });
  }
}
