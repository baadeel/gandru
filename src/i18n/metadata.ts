import type { Metadata } from "next";
import { site } from "@/content/site";
import { defaultLocale, locales, openGraphLocales, type Locale } from "./config";
import { href, type AlternatePaths } from "./routes";

type PageMetadataInput = {
  locale: Locale;
  /** Public paths of this page per locale (only where it exists). */
  paths: AlternatePaths;
  title?: string;
  description: string;
  /** Extra OpenGraph fields (type, images, publishedTime…). */
  openGraph?: Metadata["openGraph"];
  /** Overrides the default social image alt. */
  imageAlt: string;
};

/**
 * `hreflang` alternates: every locale where the page exists, plus `x-default` → the Spanish version
 * when there is one. Paths are relative; `metadataBase` (root layout) makes them absolute.
 */
export function languageAlternates(paths: AlternatePaths): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    const path = paths[locale];
    if (path) languages[locale] = path;
  }
  const fallback = paths[defaultLocale];
  if (fallback) languages["x-default"] = fallback;
  return languages;
}

/**
 * Metadata of a public page in one locale: title, description, canonical, `hreflang` alternates and
 * a complete OpenGraph block (Next replaces, not merges, a parent's `openGraph`).
 */
export function pageMetadata({ locale, paths, title, description, openGraph, imageAlt }: PageMetadataInput): Metadata {
  const canonical = paths[locale];
  const otherLocales = locales.filter((item) => item !== locale && paths[item]);
  return {
    ...(title && { title }),
    description,
    alternates: { canonical, languages: languageAlternates(paths) },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: openGraphLocales[locale],
      alternateLocale: otherLocales.map((item) => openGraphLocales[item]),
      title: title ?? site.name,
      description,
      url: canonical,
      images: [{ url: "/images/costa-norte-tenerife.jpg", alt: imageAlt }],
      ...openGraph,
    },
  };
}

/**
 * Targets of the language switcher: the same page in each locale when it exists, otherwise the
 * fallback (the blog index for an untranslated post, the home page elsewhere).
 */
export function languageLinks(
  paths: AlternatePaths,
  fallback: (locale: Locale) => string = (locale) => href(locale, "home"),
): Record<Locale, string> {
  return Object.fromEntries(locales.map((locale) => [locale, paths[locale] ?? fallback(locale)])) as Record<Locale, string>;
}
