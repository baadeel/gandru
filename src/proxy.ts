import { NextResponse, type NextRequest } from "next/server";
import { findServiceBySlug } from "@/content/services";
import type { Locale } from "@/i18n/config";
import { isPanelPath, NOT_FOUND_LOCALE_HEADER, NOT_FOUND_PATH, routeRequest } from "@/i18n/request-routing";
import type { RouteKey } from "@/i18n/routes";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { refreshSupabaseSession } from "@/lib/supabase/proxy-session";

/**
 * Services are static content, so unknown slugs are rejected here. Blog slugs are not checked:
 * posts live in the repository, which Proxy must not rely on (it may run in a separate module graph
 * from the app), so unknown posts get the page-level not-found UI.
 */
function isKnownSlug(route: RouteKey, locale: Locale, slug: string): boolean {
  return route !== "service" || findServiceBySlug(locale, slug) !== undefined;
}

/**
 * Runs before rendering starts, so it can answer with real redirects and real HTTP 404s
 * (page-level `notFound()` streams after a 200 with Cache Components). The URL policy itself is the
 * pure, unit-tested `routeRequest` (`src/i18n/request-routing.ts`).
 * Panel requests (only when Supabase is configured; otherwise a 404) also refresh the Supabase session.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const decision = routeRequest(pathname, {
    acceptLanguage: request.headers.get("accept-language"),
    panelEnabled: isSupabaseConfigured(),
    isKnownSlug,
  });

  switch (decision.type) {
    case "next":
      return isPanelPath(pathname) ? refreshSupabaseSession(request) : NextResponse.next();
    case "rewrite": {
      const url = request.nextUrl.clone();
      url.pathname = decision.pathname;
      return NextResponse.rewrite(url);
    }
    case "redirect": {
      const url = request.nextUrl.clone();
      url.pathname = decision.pathname;
      const response = NextResponse.redirect(url, decision.status);
      // `/` picks the language from Accept-Language, so caches must keep one answer per language.
      if (decision.status === 307) response.headers.set("Vary", "Accept-Language");
      return response;
    }
    case "notFound": {
      const headers = new Headers(request.headers);
      headers.set(NOT_FOUND_LOCALE_HEADER, decision.locale);
      return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url), { status: 404, request: { headers } });
    }
  }
}

export const config = {
  // Everything except Next internals, public images and root metadata files.
  matcher: ["/((?!_next/|images/|icon\\.svg|sitemap\\.xml|robots\\.txt).*)"],
};
