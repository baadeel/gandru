import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { mainNav, primaryCta, type NavKey } from "@/content/navigation";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { MobileMenu } from "./MobileMenu";
import { navLinkClass, type HeaderVariant } from "./navStyles";

type SiteHeaderProps = {
  /**
   * `overlay`: transparent header laid over the home hero photo.
   * `solid`: white header with the toba top stripe for interior pages.
   */
  variant?: HeaderVariant;
  /** Main navigation item to mark as the current page. */
  activeKey?: NavKey;
};

export function SiteHeader({ variant = "solid", activeKey }: SiteHeaderProps) {
  const isOverlay = variant === "overlay";

  return (
    <header
      className={cn(
        isOverlay
          ? "on-dark absolute inset-x-0 top-1.5 z-20"
          : "border-t-6 border-b border-t-brand border-b-border bg-surface",
      )}
    >
      <div
        className={cn(
          "site-container flex flex-wrap items-center justify-between gap-4",
          isOverlay ? "py-6" : "py-[18px]",
        )}
      >
        <Link
          href="/"
          className={cn(
            "font-display text-2xl font-bold no-underline",
            isOverlay ? "text-on-dark" : "text-ink",
          )}
        >
          {site.name}
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {mainNav.map((item) => {
            const isActive = item.key === activeKey;
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={navLinkClass(variant, isActive)}
              >
                {item.label}
              </Link>
            );
          })}
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
        </nav>

        <MobileMenu items={mainNav} cta={primaryCta} variant={variant} activeKey={activeKey} />
      </div>
    </header>
  );
}
