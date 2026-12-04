import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhoneIcon } from "@/components/ui/icons";
import { mainNav, primaryCta, type NavKey } from "@/content/navigation";
import type { ServiceId } from "@/content/services";
import { phoneHref, site } from "@/content/site";
import { getSitePhone } from "@/modules/settings";
import { format, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";
import { cn } from "@/lib/cn";
import { HeaderLanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { MobileMenuContent } from "./MobileMenuContent";
import { navLinkClass, type HeaderVariant } from "./navStyles";
import { ServicesDropdown } from "./ServicesDropdown";
import { ServicesDropdownPanel } from "./ServicesDropdownPanel";
import { StickyHeader } from "./StickyHeader";

type SiteHeaderProps = {
  locale: Locale;
  /** Targets of the language switcher: this page in each language (see `languageLinks`). */
  languageLinks: Record<Locale, string>;
  /**
   * `overlay`: transparent header laid over the home hero photo.
   * `solid`: white header with the toba top stripe for interior pages.
   */
  variant?: HeaderVariant;
  /** Main navigation item to mark as the current page. */
  activeKey?: NavKey;
  /** Service page being viewed, marked as current in the services dropdown and the mobile menu. */
  activeServiceId?: ServiceId;
};

export async function SiteHeader({ locale, languageLinks, variant = "solid", activeKey, activeServiceId }: SiteHeaderProps) {
  const [dict, phone] = await Promise.all([getDictionary(locale), getSitePhone()]);
  const isOverlay = variant === "overlay";
  const cta = primaryCta(locale, dict);

  return (
    <StickyHeader variant={variant}>
      <div
        className={cn(
          "site-container flex items-center justify-between gap-4",
          isOverlay ? "py-6" : "py-[18px]",
        )}
      >
        <Link href={href(locale, "home")} aria-label={site.name} className="no-underline">
          <Logo name={site.name} tagline={dict.common.logoTagline} tone={isOverlay ? "header" : "ink"} />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          <nav aria-label={dict.nav.label} className="flex items-center gap-7">
            {mainNav(locale, dict).map((item) => {
              const isActive = item.key === activeKey;
              if (item.key === "services") {
                return (
                  <ServicesDropdown key={item.key} label={item.label} variant={variant} isActive={isActive}>
                    <ServicesDropdownPanel
                      locale={locale}
                      allServicesLabel={dict.nav.allServices}
                      allServicesHref={item.href}
                      activeServiceId={activeServiceId}
                    />
                  </ServicesDropdown>
                );
              }
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn("inline-flex min-h-11 items-center", navLinkClass(variant, isActive))}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <a
            href={phoneHref(phone)}
            aria-label={format(dict.nav.callPhone, { phone })}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 font-semibold no-underline",
              isOverlay ? "text-(--header-fg)" : "text-ink",
            )}
          >
            <PhoneIcon size={18} />
            {phone}
          </a>
          <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
          <HeaderLanguageSwitcher locale={locale} links={languageLinks} label={dict.language.label} variant={variant} />
        </div>

        <MobileMenu
          siteName={site.name}
          siteTagline={dict.common.logoTagline}
          homeHref={href(locale, "home")}
          variant={variant}
          labels={{
            openMenu: dict.mobileMenu.openMenu,
            closeMenu: dict.mobileMenu.closeMenu,
            dialogLabel: dict.mobileMenu.dialogLabel,
          }}
        >
          <MobileMenuContent
            locale={locale}
            dict={dict}
            languageLinks={languageLinks}
            activeKey={activeKey}
            activeServiceId={activeServiceId}
            phone={phone}
          />
        </MobileMenu>
      </div>
    </StickyHeader>
  );
}
