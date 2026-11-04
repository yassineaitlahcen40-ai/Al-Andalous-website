import { NextRequest, NextResponse } from "next/server";

import { defaultLocale, detectBestLocale, isLocale, locales } from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/media") ||
    pathname.startsWith("/admin") ||
    pathname.includes(".")
  ) {
    const response=NextResponse.next();
    if (pathname.startsWith("/admin") || pathname.startsWith("/api")) response.headers.set("X-Robots-Tag","noindex, nofollow");
    return response;
  }

  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];

  if (firstSegment && isLocale(firstSegment)) {
    const requestHeaders=new Headers(request.headers);
    requestHeaders.set("x-site-locale",firstSegment);
    const response = NextResponse.next({request:{headers:requestHeaders}});
    if (/^\/(ar|fr|en)\/(cart|checkout)(\/|$)/.test(pathname)) response.headers.set("X-Robots-Tag","noindex, nofollow");
    response.cookies.set("locale", firstSegment, { path: "/", maxAge: 60 * 60 * 24 * 365 });
    return response;
  }

  const cookieLocale = request.cookies.get("locale")?.value;
  const locale = isLocale(cookieLocale) ? cookieLocale : detectBestLocale(request);

  const nextUrl = request.nextUrl.clone();
  nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  const response=NextResponse.redirect(nextUrl);
  response.headers.set("Vary","Cookie, Accept-Language, x-vercel-ip-country, cf-ipcountry");
  response.headers.set("Cache-Control","private, no-store");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
