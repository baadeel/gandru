import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhoneIcon } from "@/components/ui/icons";
import { mainNav, primaryCta, type NavKey } from "@/content/navigation";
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
  /** Main navigation item to mark as the current page (`services` on the index and every service page). */
  activeKey?: NavKey;
};

export async function SiteHeader({ locale, languageLinks, variant = "solid", activeKey }: SiteHeaderProps) {
  const [dict, phone] = await Promise.all([getDictionary(locale), getSitePhone()]);
  const isOverlay = variant === "overlay";
  const cta = primaryCta(locale, dict);

  return (
    <StickyHeader variant={variant}>
      <div
        className={cn(
          "mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-5 sm:px-8 xl:gap-8 xl:px-12",
          isOverlay ? "py-6" : "py-[18px]",
        )}
      >
        <Link href={href(locale, "home")} aria-label={site.name} className="no-underline">
          <Logo name={site.name} tagline={dict.common.logoTagline} tone={isOverlay ? "header" : "ink"} />
        </Link>

        <div className="hidden items-center gap-12 xl:flex">
          <nav aria-label={dict.nav.label} className="flex items-center gap-8">
            {mainNav(locale, dict).map((item) => {
              const isActive = item.key === activeKey;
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
          <div className="flex items-center gap-5">
            <a
              href={phoneHref(phone)}
              aria-label={format(dict.nav.callPhone, { phone })}
              className={cn("inline-flex min-h-11 items-center gap-2", navLinkClass(variant, false))}
            >
              <PhoneIcon size={18} className="shrink-0" />
              {phone}
            </a>
            <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
            <HeaderLanguageSwitcher locale={locale} links={languageLinks} label={dict.language.label} variant={variant} />
          </div>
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
            phone={phone}
          />
        </MobileMenu>
      </div>
    </StickyHeader>
  );
}
