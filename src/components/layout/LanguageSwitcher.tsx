import { localeNames, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { CheckIcon, GlobeIcon } from "@/components/ui/icons";
import { type HeaderVariant } from "./navStyles";
import { ServicesDropdown } from "./ServicesDropdown";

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

/**
 * Desktop language picker at the right end of the header: a globe button showing the current language
 * that opens a small panel with both languages (same disclosure behaviour as the services dropdown).
 */
export function HeaderLanguageSwitcher({ locale, links, label, variant }: LanguageSwitcherProps & { variant: HeaderVariant }) {
  return (
    <ServicesDropdown
      label={localeNames[locale]}
      ariaLabel={`${label}: ${localeNames[locale]}`}
      icon={<GlobeIcon size={18} className="shrink-0" />}
      variant={variant}
      isActive={false}
      align="end"
    >
      <ul className="w-48">
        {locales.map((target) => {
          const isCurrent = target === locale;
          return (
            <li key={target}>
              <a
                {...languageLinkProps(target, locale, links)}
                className={cn(
                  "flex min-h-11 items-center justify-between gap-3 rounded-md px-3 font-semibold no-underline",
                  "transition-colors duration-160 ease-out-strong hover:bg-surface-sand motion-reduce:transition-none",
                  isCurrent ? "bg-accent-soft text-accent hover:text-accent" : "text-ink hover:text-ink",
                )}
              >
                {localeNames[target]}
                {isCurrent && <CheckIcon size={18} className="shrink-0" />}
              </a>
            </li>
          );
        })}
      </ul>
    </ServicesDropdown>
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
