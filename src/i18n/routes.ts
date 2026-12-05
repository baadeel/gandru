import { locales, type Locale } from "./config";

/**
 * Single source of truth for public URLs. Each route has one path pattern per locale (translated
 * segments, `:slug` for its parameter); every link, alternate, sitemap entry and Proxy decision is
 * derived from this map. Kept free of Next.js and content imports so Proxy and tests can use it.
 */
const PUBLIC_PATTERNS = {
  home: { es: "", en: "" },
  services: { es: "servicios", en: "services" },
  service: { es: "servicios/:slug", en: "services/:slug" },
  about: { es: "quienes-somos", en: "about" },
  contact: { es: "contacto", en: "contact" },
  blog: { es: "blog", en: "blog" },
  post: { es: "blog/:slug", en: "blog/:slug" },
  legalNotice: { es: "aviso-legal", en: "legal-notice" },
  privacy: { es: "privacidad", en: "privacy" },
  cookies: { es: "cookies", en: "cookies" },
} as const satisfies Record<string, Record<Locale, string>>;

/** Folder of each route under `src/app/[lang]/(site)`. Proxy rewrites public paths to these. */
const INTERNAL_PATTERNS: Record<RouteKey, string> = {
  home: "",
  services: "services",
  service: "services/:slug",
  about: "about",
  contact: "contact",
  blog: "blog",
  post: "blog/:slug",
  legalNotice: "legal-notice",
  privacy: "privacy",
  cookies: "cookies",
};

export type RouteKey = keyof typeof PUBLIC_PATTERNS;

/** Routes whose path carries a `:slug`. */
export type SlugRoute = {
  [K in RouteKey]: (typeof PUBLIC_PATTERNS)[K]["es"] extends `${string}:slug` ? K : never;
}[RouteKey];

export type SlugParams = { slug: string };

type ParamArgs<R extends RouteKey> = R extends SlugRoute ? [params: SlugParams] : [];

/** Public paths of one page per locale (only the locales where the page exists). */
export type AlternatePaths = Partial<Record<Locale, string>>;

/** Anchors of home sections linked from the navigation, per locale. */
const SECTION_IDS = {
  services: { es: "servicios", en: "services" },
  process: { es: "proceso", en: "process" },
} as const satisfies Record<string, Record<Locale, string>>;

export type HomeSection = keyof typeof SECTION_IDS;

function fill(pattern: string, slug: string | undefined): string {
  return pattern.replace(":slug", encodeURIComponent(slug ?? ""));
}

function prefixed(locale: Locale, path: string): string {
  return path ? `/${locale}/${path}` : `/${locale}`;
}

/** Public path of a route in a locale, e.g. `href("en", "service", { slug })` → `/en/services/<slug>`. */
export function href<R extends RouteKey>(locale: Locale, route: R, ...args: ParamArgs<R>): string {
  const params = args[0] as SlugParams | undefined;
  return prefixed(locale, fill(PUBLIC_PATTERNS[route][locale], params?.slug));
}

/** `id` of a home section in a locale. */
export function sectionId(locale: Locale, section: HomeSection): string {
  return SECTION_IDS[section][locale];
}

/** Link to a home section, e.g. `/en#services`. */
export function sectionHref(locale: Locale, section: HomeSection): string {
  return `${href(locale, "home")}#${sectionId(locale, section)}`;
}

/**
 * Public paths of a page in every locale where it exists. Routes without a slug exist in all
 * locales; slug routes exist only in the locales given a slug (e.g. a post and its translations).
 */
export function alternates<R extends RouteKey>(
  route: R,
  ...args: R extends SlugRoute ? [paramsByLocale: Partial<Record<Locale, SlugParams>>] : []
): AlternatePaths {
  const paramsByLocale = args[0] as Partial<Record<Locale, SlugParams>> | undefined;
  const paths: AlternatePaths = {};
  for (const locale of locales) {
    const pattern = PUBLIC_PATTERNS[route][locale];
    const slug = paramsByLocale?.[locale]?.slug;
    if (pattern.includes(":slug") && slug === undefined) {
      continue;
    }
    paths[locale] = prefixed(locale, fill(pattern, slug));
  }
  return paths;
}

export type PublicMatch = { locale: Locale; route: RouteKey; slug?: string };

function decodeSegment(segment: string): string | null {
  try {
    return decodeURIComponent(segment);
  } catch {
    return null;
  }
}

/** The route a public, locale-prefixed path points to, or `null` when no route has that path. */
export function matchPublicPath(pathname: string): PublicMatch | null {
  const [first, ...rest] = pathname.split("/").filter(Boolean);
  const locale = locales.find((item) => item === first);
  if (!locale) {
    return null;
  }
  const segments = rest.map(decodeSegment);
  if (segments.some((segment) => segment === null || segment === "")) {
    return null;
  }

  for (const route of Object.keys(PUBLIC_PATTERNS) as RouteKey[]) {
    const pattern = PUBLIC_PATTERNS[route][locale].split("/").filter(Boolean);
    if (pattern.length !== segments.length) {
      continue;
    }
    let slug: string | undefined;
    const matches = pattern.every((part, index) => {
      if (part === ":slug") {
        slug = segments[index]!;
        return true;
      }
      return part === segments[index];
    });
    if (matches) {
      return { locale, route, slug };
    }
  }
  return null;
}

/** App path that renders a matched public path (`/es/servicios/x` → `/es/services/x`). */
export function internalPath({ locale, route, slug }: PublicMatch): string {
  return prefixed(locale, fill(INTERNAL_PATTERNS[route], slug));
}
