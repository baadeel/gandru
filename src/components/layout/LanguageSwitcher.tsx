import { localeNames, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";
import { CheckIcon, GlobeIcon } from "@/components/ui/icons";
import { type HeaderVariant } from "./navStyles";
import { MobileServicesGroup } from "./MobileServicesGroup";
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

/**
 * Mobile menu "Idioma" row (Trivium-style): a collapsible row showing the current language that expands
 * into one row per language; the current one is marked with a check.
 */
export function MenuLanguageSwitcher({ locale, links, label }: LanguageSwitcherProps) {
  return (
    <MobileServicesGroup label={label} value={localeNames[locale]} icon={<GlobeIcon size={24} className="shrink-0 text-accent" />}>
      <ul>
        {locales.map((target) => {
          const isCurrent = target === locale;
          return (
            <li key={target}>
              <a
                {...languageLinkProps(target, locale, links)}
                className={cn(
                  "flex min-h-13 items-center justify-between gap-4 border-b border-border py-3 pl-4",
                  "font-display text-xl leading-tight font-semibold no-underline",
                  isCurrent ? "text-accent hover:text-accent" : "text-ink hover:text-accent",
                )}
              >
                {localeNames[target]}
                {isCurrent && <CheckIcon size={20} className="shrink-0" />}
              </a>
            </li>
          );
        })}
      </ul>
    </MobileServicesGroup>
  );
}
