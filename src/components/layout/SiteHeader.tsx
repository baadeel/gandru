import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhoneIcon } from "@/components/ui/icons";
import { mainNav, primaryCta, type NavKey } from "@/content/navigation";
import { phoneHref, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { MobileMenu } from "./MobileMenu";
import { MobileMenuContent } from "./MobileMenuContent";
import { navLinkClass, type HeaderVariant } from "./navStyles";
import { ServicesDropdown } from "./ServicesDropdown";
import { ServicesDropdownPanel } from "./ServicesDropdownPanel";
import { StickyHeader } from "./StickyHeader";

type SiteHeaderProps = {
  /**
   * `overlay`: transparent header laid over the home hero photo.
   * `solid`: white header with the toba top stripe for interior pages.
   */
  variant?: HeaderVariant;
  /** Main navigation item to mark as the current page. */
  activeKey?: NavKey;
  /** Service page being viewed, marked as current in the services dropdown and the mobile menu. */
  activeServiceSlug?: string;
};

export function SiteHeader({ variant = "solid", activeKey, activeServiceSlug }: SiteHeaderProps) {
  const isOverlay = variant === "overlay";

  return (
    <StickyHeader variant={variant}>
      <div
        className={cn(
          "site-container flex items-center justify-between gap-4",
          isOverlay ? "py-6" : "py-[18px]",
        )}
      >
        <Link
          href="/"
          className={cn(
            "font-display text-2xl font-bold no-underline",
            isOverlay ? "text-(--header-fg)" : "text-ink",
          )}
        >
          {site.name}
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {mainNav.map((item) => {
            const isActive = item.key === activeKey;
            if (item.key === "servicios") {
              return (
                <ServicesDropdown key={item.key} label={item.label} variant={variant} isActive={isActive}>
                  <ServicesDropdownPanel allServicesHref={item.href} activeServiceSlug={activeServiceSlug} />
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
          <a
            href={phoneHref()}
            aria-label={`Llamar al ${site.phone}`}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 font-semibold no-underline",
              isOverlay ? "text-(--header-fg)" : "text-ink",
            )}
          >
            <PhoneIcon size={18} />
            {site.phone}
          </a>
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
        </nav>

        <MobileMenu siteName={site.name} variant={variant}>
          <MobileMenuContent activeKey={activeKey} activeServiceSlug={activeServiceSlug} />
        </MobileMenu>
      </div>
    </StickyHeader>
  );
}
