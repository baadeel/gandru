import { localeNames, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { navLinkClass, type HeaderVariant } from "./navStyles";

type LanguageSwitcherProps = {
  locale: Locale;
  /** The same page in each language (or a fallback such as the blog index). */
  links: Record<Locale, string>;
  /** Accessible name of the switcher ("Idioma" / "Language"). */
  label: string;
};

/**
 * Plain `<a>` links (a full page load, so `<html lang>` and the whole document change language),
 * each with `hreflang` and `lang`; the current language carries `aria-current="true"`.
 */
function languageLinkProps(target: Locale, current: Locale, links: Record<Locale, string>) {
  return {
    href: links[target],
    hrefLang: target,
    lang: target,
    "aria-current": target === current ? ("true" as const) : undefined,
  };
}

/** Compact "ES / EN" toggle for the desktop header; follows `--header-fg` on the home overlay. */
export function HeaderLanguageSwitcher({ locale, links, label, variant }: LanguageSwitcherProps & { variant: HeaderVariant }) {
  return (
    <nav aria-label={label}>
      <ul className="flex items-center gap-1.5">
        {locales.map((target, index) => (
          <li key={target} className="flex items-center gap-1.5">
            {index > 0 && (
              <span aria-hidden="true" className={variant === "overlay" ? "text-(--header-fg)" : "text-ink-muted"}>
                /
              </span>
            )}
            <a
              {...languageLinkProps(target, locale, links)}
              className={cn("inline-flex min-h-11 min-w-8 items-center justify-center", navLinkClass(variant, target === locale))}
            >
              <span aria-hidden="true">{target.toUpperCase()}</span>
              <span className="sr-only">{localeNames[target]}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** "Idioma · Español · English" row of the mobile menu. */
export function MenuLanguageSwitcher({ locale, links, label }: LanguageSwitcherProps) {
  return (
    <nav aria-label={label} className="flex flex-wrap items-center justify-center gap-x-2 text-meta">
      <span className="text-ink-muted">{label}</span>
      {locales.map((target) => (
        <span key={target} className="flex items-center gap-2">
          <span aria-hidden="true" className="text-ink-muted">
            ·
          </span>
          <a
            {...languageLinkProps(target, locale, links)}
            className={cn(
              "inline-flex min-h-11 items-center font-semibold",
              target === locale ? "text-accent no-underline" : "text-ink underline underline-offset-4 hover:text-accent",
            )}
          >
            {localeNames[target]}
          </a>
        </span>
      ))}
    </nav>
  );
}
