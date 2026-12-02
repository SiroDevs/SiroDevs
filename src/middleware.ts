import { NextResponse, type NextRequest } from "next/server";
import { detectSupportedLocale, isLocaleCode } from "@/presentation/localization/languages";
import {
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  findLocale,
  parseAcceptLanguage,
} from "@/presentation/localization/routing";

// Every page lives under /<locale>/... This sends visitors who arrive without a
// locale prefix to their saved language (cookie), else their browser language
// (Accept-Language), else English.
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, firstSegment, ...rest] = pathname.split("/");
  const urlLocale = findLocale(firstSegment);

  if (urlLocale) {
    // /PT-br/x -> /pt-BR/x
    if (firstSegment !== urlLocale) {
      const url = request.nextUrl.clone();
      url.pathname = `/${[urlLocale, ...rest].join("/")}`;
      return NextResponse.redirect(url, 308);
    }

    const response = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE)?.value !== urlLocale) {
      response.cookies.set(LOCALE_COOKIE, urlLocale, {
        path: "/",
        maxAge: LOCALE_COOKIE_MAX_AGE,
        sameSite: "lax",
      });
    }
    return response;
  }

  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value ?? null;
  const locale = isLocaleCode(cookieLocale)
    ? cookieLocale
    : detectSupportedLocale(parseAcceptLanguage(request.headers.get("accept-language")));

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip API routes, Next internals and anything with a file extension
  // (favicon.ico, robots.txt, sitemap.xml, images in /public, ...).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
