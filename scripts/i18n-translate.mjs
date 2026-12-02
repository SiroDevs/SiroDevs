#!/usr/bin/env node
/**
 * Generates src/i18n/content/<locale>.json — the translations of the site's
 * long-form English copy — so nothing is translated at request time.
 *
 * Usage (two terminals):
 *   1) npm run dev
 *   2) ANTHROPIC_API_KEY=sk-... npm run i18n:translate
 *
 * Options:
 *   --locales=sw,fr   only these locales (default: all)
 *   --force           re-translate strings that already have a translation
 *   --prune           drop translations whose English source no longer exists
 *
 * Env: I18N_BASE_URL (default http://localhost:3000), TRANSLATE_MODEL
 *      (default claude-sonnet-5-5).
 *
 * How it finds strings: the dev server records every English string it renders
 * (see src/presentation/localization/collect.ts). This script loads every
 * English page listed in /sitemap.xml, then reads /api/i18n/sources.
 * Only strings missing from a locale file are sent for translation.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(root, "src/i18n/content");
const baseUrl = (process.env.I18N_BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const model = process.env.TRANSLATE_MODEL ?? "claude-sonnet-5-5";
const apiKey = process.env.ANTHROPIC_API_KEY;

const LANGUAGES = {
  ar: "Arabic",
  de: "German",
  es: "Spanish",
  fr: "French",
  hi: "Hindi",
  id: "Indonesian",
  it: "Italian",
  ja: "Japanese",
  ko: "Korean",
  "pt-BR": "Brazilian Portuguese",
  ru: "Russian",
  sw: "Swahili",
  tr: "Turkish",
  vi: "Vietnamese",
  "zh-CN": "Simplified Chinese",
};

const args = process.argv.slice(2);
const force = args.includes("--force");
const prune = args.includes("--prune");
const localesArg = args.find((arg) => arg.startsWith("--locales="));
const locales = localesArg
  ? localesArg.slice("--locales=".length).split(",").map((s) => s.trim()).filter(Boolean)
  : Object.keys(LANGUAGES);

const unknown = locales.filter((locale) => !LANGUAGES[locale]);
if (unknown.length > 0) fail(`Unknown locale(s): ${unknown.join(", ")}`);
if (!apiKey) fail("Set ANTHROPIC_API_KEY to translate.");

function fail(message) {
  console.error(`✖ ${message}`);
  process.exit(1);
}

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} -> ${response.status}`);
  return response.json();
}

// Visits every English page so the dev server renders (and records) its copy.
async function crawlEnglishPages() {
  let paths = ["/en"];
  try {
    const xml = await (await fetch(`${baseUrl}/sitemap.xml`)).text();
    const found = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
      .map((match) => new URL(match[1]).pathname)
      .filter((pathname) => pathname === "/en" || pathname.startsWith("/en/"));
    if (found.length > 0) paths = [...new Set(found)];
  } catch {
    console.warn("! Could not read /sitemap.xml, only crawling /en");
  }

  for (const pathname of paths) {
    const response = await fetch(`${baseUrl}${pathname}`);
    console.log(`  ${response.ok ? "✓" : "✖"} ${pathname}`);
  }
}

async function readDictionary(locale) {
  try {
    return JSON.parse(await readFile(path.join(contentDir, `${locale}.json`), "utf8"));
  } catch {
    return {};
  }
}

async function writeDictionary(locale, dictionary) {
  const sorted = Object.fromEntries(
    Object.entries(dictionary).sort(([a], [b]) => a.localeCompare(b)),
  );
  await writeFile(path.join(contentDir, `${locale}.json`), `${JSON.stringify(sorted, null, 2)}\n`);
}

function chunk(entries, maxItems = 20, maxChars = 6000) {
  const batches = [];
  let current = [];
  let size = 0;
  for (const entry of entries) {
    if (current.length > 0 && (current.length >= maxItems || size + entry[1].length > maxChars)) {
      batches.push(current);
      current = [];
      size = 0;
    }
    current.push(entry);
    size += entry[1].length;
  }
  if (current.length > 0) batches.push(current);
  return batches;
}

async function translateBatch(language, texts) {
  const system = [
    `You are a professional website localizer. Translate the English website copy you are given into ${language}.`,
    "Keep a natural, friendly, professional first-person tone (the site belongs to a software developer).",
    "Do NOT translate product, brand, company, framework or technology names (SongLib, SwahiLib, YouPlot, BibleLib, RoadBash, FlutterPainter, Flutter, Kotlin, Swift, Britam, Next.js, GitHub, ...).",
    "Keep placeholders such as {appName}, URLs, numbers and emoji exactly as they are.",
    "The input is a JSON array of strings. Reply with ONLY a JSON array of strings: same length, same order, no commentary, no markdown fences.",
  ].join("\n");

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model,
          max_tokens: 8000,
          system,
          messages: [{ role: "user", content: JSON.stringify(texts) }],
        }),
      });
      if (!response.ok) throw new Error(`API ${response.status}: ${(await response.text()).slice(0, 200)}`);

      const data = await response.json();
      const raw = data.content.filter((block) => block.type === "text").map((block) => block.text).join("");
      const parsed = JSON.parse(raw.replace(/^```(?:json)?\s*|\s*```$/g, "").trim());
      if (
        !Array.isArray(parsed) ||
        parsed.length !== texts.length ||
        !parsed.every((item) => typeof item === "string" && item.length > 0)
      ) {
        throw new Error("Response was not an array of the expected length");
      }
      return parsed;
    } catch (error) {
      if (attempt === 3) throw error;
      console.warn(`    retry ${attempt}: ${error.message}`);
      await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
    }
  }
}

async function main() {
  await mkdir(contentDir, { recursive: true });

  console.log(`Collecting English strings from ${baseUrl} ...`);
  try {
    await crawlEnglishPages();
  } catch (error) {
    fail(`Could not reach the dev server at ${baseUrl} (${error.message}). Run \`npm run dev\` first.`);
  }

  const { sources } = await getJson(`${baseUrl}/api/i18n/sources`);
  const keys = Object.keys(sources);
  if (keys.length === 0) fail("The server reported no strings. Is it running in development mode (npm run dev)?");
  console.log(`Found ${keys.length} English strings.\n`);

  for (const locale of locales) {
    const dictionary = await readDictionary(locale);
    if (prune) {
      for (const key of Object.keys(dictionary)) if (!(key in sources)) delete dictionary[key];
    }

    const missing = keys.filter((key) => force || !dictionary[key]).map((key) => [key, sources[key]]);
    console.log(`${locale} (${LANGUAGES[locale]}): ${missing.length} to translate`);

    for (const batch of chunk(missing)) {
      const translated = await translateBatch(LANGUAGES[locale], batch.map(([, text]) => text));
      batch.forEach(([key], index) => {
        dictionary[key] = translated[index];
      });
      await writeDictionary(locale, dictionary); // save progress after every batch
      console.log(`  + ${batch.length}`);
    }
    await writeDictionary(locale, dictionary);
  }

  console.log("\nDone. Review the diffs in src/i18n/content/ and commit them.");
}

main().catch((error) => fail(error.message));
