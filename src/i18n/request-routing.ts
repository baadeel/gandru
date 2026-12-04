import { defaultLocale, isLocale, locales, type Locale } from "./config";
import { internalPath, matchPublicPath, type RouteKey } from "./routes";

/**
 * Proxy answers a 404 by rewriting to this path, which no route matches, so `app/global-not-found.tsx`
 * renders it; the locale for its copy travels in `NOT_FOUND_LOCALE_HEADER`.
 */
export const NOT_FOUND_PATH = "/_no-disponible/404";
export const NOT_FOUND_LOCALE_HEADER = "x-not-found-locale";

/** What Proxy does with a request. Pure, so the whole URL policy is unit-tested. */
export type RoutingDecision =
  | { type: "next" }
  | { type: "rewrite"; pathname: string }
  | { type: "redirect"; pathname: string; status: 307 | 308 }
  | { type: "notFound"; locale: Locale };

export type RoutingContext = {
  acceptLanguage: string | null;
  /** Whether the admin panel exists (Supabase is configured); otherwise `/admin*` is a 404. */
  panelEnabled: boolean;
  /** Whether a slug exists for a route in a locale; slugs not checked here (blog posts) return true. */
  isKnownSlug: (route: RouteKey, locale: Locale, slug: string) => boolean;
};

/** Supported language with the highest `q` in an `Accept-Language` header, else the default. */
export function preferredLocale(acceptLanguage: string | null): Locale {
  const ranked = (acceptLanguage ?? "")
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((param) => param.trim()).find((param) => param.startsWith("q="));
      return { language: tag.split("-")[0].toLowerCase(), weight: q ? Number(q.slice(2)) : 1, index };
    })
    .filter((item) => isLocale(item.language) && item.weight > 0)
    .sort((a, b) => b.weight - a.weight || a.index - b.index);
  return ranked.length > 0 ? (ranked[0].language as Locale) : defaultLocale;
}

/** `/admin` and everything under it (the admin panel, outside the localized site). */
export function isPanelPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

/**
 * URL policy:
 * - `/` → 307 to the visitor's language (temporary: it depends on `Accept-Language`).
 * - Old unprefixed URLs (`/servicios/x`, `/blog`…) → 308 to their `/es/…` equivalent.
 * - Localized paths are served from the app folders (rewrite when the segments differ).
 * - `/admin*` stays unprefixed and Spanish-only; it exists only when Supabase is configured (`panelEnabled`).
 * - Anything else (unknown locale, another locale's segments, unknown service slug) → real 404.
 */
export function routeRequest(pathname: string, context: RoutingContext): RoutingDecision {
  if (isPanelPath(pathname)) {
    return context.panelEnabled ? { type: "next" } : { type: "notFound", locale: defaultLocale };
  }
  if (pathname === "/") {
    return { type: "redirect", pathname: `/${preferredLocale(context.acceptLanguage)}`, status: 307 };
  }

  const first = pathname.split("/")[1];
  const prefixedLocale = locales.find((locale) => locale === first);
  const candidate = prefixedLocale ? pathname : `/${defaultLocale}${pathname}`;
  const match = matchPublicPath(candidate);
  const known = match && (match.slug === undefined || context.isKnownSlug(match.route, match.locale, match.slug));

  if (!match || !known) {
    return { type: "notFound", locale: prefixedLocale ?? defaultLocale };
  }
  if (!prefixedLocale) {
    return { type: "redirect", pathname: candidate, status: 308 };
  }
  const target = internalPath(match);
  return target === pathname ? { type: "next" } : { type: "rewrite", pathname: target };
}
