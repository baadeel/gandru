/**
 * Supported languages. Kept free of Next.js and content imports so Proxy, server code
 * and tests can all use it.
 */
export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

/** Language of `/` and of unprefixed legacy URLs; also the `x-default` alternate. */
export const defaultLocale: Locale = "es";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

/** The locale itself when supported, otherwise the default (for values Proxy already filtered). */
export function resolveLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

/** The other supported language (two locales only). */
export function otherLocale(locale: Locale): Locale {
  return locale === "es" ? "en" : "es";
}

/** Names shown in the language switcher, each in its own language. */
export const localeNames: Record<Locale, string> = { es: "Español", en: "English" };

/** OpenGraph `og:locale` values. */
export const openGraphLocales: Record<Locale, string> = { es: "es_ES", en: "en_GB" };

/** BCP 47 tags for `Intl` formatting. */
export const intlLocales: Record<Locale, string> = { es: "es-ES", en: "en-GB" };

/** Replaces `{name}` placeholders in dictionary strings. */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
