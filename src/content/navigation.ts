import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { href, sectionHref } from "@/i18n/routes";
import type { LegalKey } from "./legal";

export type NavKey = "services" | "process" | "about" | "blog";

export type NavItem = {
  key: NavKey;
  label: string;
  href: string;
};

export function mainNav(locale: Locale, dict: Dictionary): NavItem[] {
  return [
    { key: "services", label: dict.nav.services, href: sectionHref(locale, "services") },
    { key: "process", label: dict.nav.process, href: sectionHref(locale, "process") },
    { key: "about", label: dict.nav.about, href: href(locale, "about") },
    { key: "blog", label: dict.nav.blog, href: href(locale, "blog") },
  ];
}

export function primaryCta(locale: Locale, dict: Dictionary) {
  return { label: dict.common.primaryCta, href: href(locale, "contact") };
}

export function legalLinks(locale: Locale, dict: Dictionary): Array<{ key: LegalKey; label: string; href: string }> {
  return (["legalNotice", "privacy", "cookies"] as const).map((key) => ({
    key,
    label: dict.legalLinks[key],
    href: href(locale, key),
  }));
}
