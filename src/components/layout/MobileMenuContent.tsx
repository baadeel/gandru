import Link from "next/link";
import { ButtonLink, buttonClassName } from "@/components/ui/ButtonLink";
import { ChevronRightIcon, ClockIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { mainNav, primaryCta, type NavKey } from "@/content/navigation";
import { phoneHref, site, whatsappHref } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/cn";
import { MenuLanguageSwitcher } from "./LanguageSwitcher";

type MobileMenuContentProps = {
  locale: Locale;
  dict: Dictionary;
  languageLinks: Record<Locale, string>;
  activeKey?: NavKey;
  /** Site phone (resolved by the header). */
  phone: string;
};

type MenuLink = { key: string; label: string; href: string; isActive: boolean };

/**
 * Body of the full-screen mobile menu (server-rendered, passed to the client `MobileMenu` shell):
 * the main links plus "Contacto" as large text rows, a collapsible "Idioma" row, then the contact block.
 */
export function MobileMenuContent({ locale, dict, languageLinks, activeKey, phone }: MobileMenuContentProps) {
  const copy = dict.mobileMenu;
  const cta = primaryCta(locale, dict);
  const links: MenuLink[] = [
    ...mainNav(locale, dict).map((item) => ({
      key: item.key,
      label: item.label,
      href: item.href,
      isActive: item.key === activeKey,
    })),
    { key: "contact", label: dict.nav.contact, href: cta.href, isActive: false },
  ];

  return (
    <div className="site-container flex flex-1 flex-col gap-8 pt-0 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <nav aria-label={dict.nav.label}>
        <ul>
          {links.map((link) => (
            <li key={link.key}>
              <MenuRow link={link} />
            </li>
          ))}
          <li>
            <MenuLanguageSwitcher locale={locale} links={languageLinks} label={dict.language.label} />
          </li>
        </ul>
      </nav>

      <div className="mt-auto flex flex-col gap-3">
        <ButtonLink href={cta.href} className="w-full">
          {cta.label}
        </ButtonLink>
        <div className="grid grid-cols-2 gap-3">
          <a href={phoneHref(phone)} className={buttonClassName("secondary", "gap-2")}>
            <PhoneIcon size={20} />
            {copy.call}
          </a>
          <a href={whatsappHref(phone)} target="_blank" rel="noopener noreferrer" className={buttonClassName("secondary", "gap-2")}>
            <WhatsAppIcon size={20} />
            {copy.whatsapp}
          </a>
        </div>
        <p className="flex items-center justify-center gap-2 text-meta text-ink-muted">
          <ClockIcon size={18} />
          {site.hours[locale]}
        </p>
      </div>
    </div>
  );
}

/** Large display-font row with a divider and a trailing chevron; the whole row is the link. */
function MenuRow({ link }: { link: MenuLink }) {
  return (
    <Link
      href={link.href}
      aria-current={link.isActive ? "page" : undefined}
      className={cn(
        "flex items-center justify-between gap-4 border-b border-border py-3",
        "min-h-14 font-display text-2xl leading-tight font-semibold no-underline",
        link.isActive ? "text-accent hover:text-accent" : "text-ink hover:text-accent",
      )}
    >
      {link.label}
      <ChevronRightIcon size={24} className="shrink-0 text-accent" />
    </Link>
  );
}
