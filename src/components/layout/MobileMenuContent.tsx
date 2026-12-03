import Link from "next/link";
import { ButtonLink, buttonClassName } from "@/components/ui/ButtonLink";
import { ChevronRightIcon, ClockIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { mainNav, primaryCta, type NavKey } from "@/content/navigation";
import { serviceHref, services } from "@/content/services";
import { phoneHref, site, whatsappHref } from "@/content/site";
import { cn } from "@/lib/cn";
import { mobileMenuCopy as copy } from "./mobileMenuCopy";

type MobileMenuContentProps = {
  activeKey?: NavKey;
  /** Slug of the service page being viewed, to mark its row as current. */
  activeServiceSlug?: string;
};

type MenuLink = { key: string; label: string; href: string; isActive: boolean };

/**
 * Body of the full-screen mobile menu (server-rendered, passed to the client `MobileMenu` shell):
 * the services as large text rows, the other main links in the same style, and the contact block.
 */
export function MobileMenuContent({ activeKey, activeServiceSlug }: MobileMenuContentProps) {
  const serviceLinks: MenuLink[] = services.map((service) => ({
    key: service.slug,
    label: service.name,
    href: serviceHref(service.slug),
    isActive: service.slug === activeServiceSlug,
  }));
  // "Servicios" is the list above, so the main navigation drops it and gains "Contacto".
  const otherLinks: MenuLink[] = [
    ...mainNav
      .filter((item) => item.key !== "servicios")
      .map((item) => ({ key: item.key, label: item.label, href: item.href, isActive: item.key === activeKey })),
    { key: "contacto", label: copy.contactLink, href: primaryCta.href, isActive: false },
  ];

  return (
    <div className="site-container flex flex-1 flex-col gap-8 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <nav aria-label={copy.navLabel} className="flex flex-col gap-8">
        <section aria-labelledby="mobile-menu-services">
          <p id="mobile-menu-services" className="mb-2 text-meta font-semibold tracking-wide text-ink-muted uppercase">
            {copy.servicesHeading}
          </p>
          <MenuLinkList links={serviceLinks} />
        </section>
        <MenuLinkList links={otherLinks} />
      </nav>

      <div className="mt-auto flex flex-col gap-3">
        <ButtonLink href={primaryCta.href} className="w-full">
          {primaryCta.label}
        </ButtonLink>
        <div className="grid grid-cols-2 gap-3">
          <a href={phoneHref()} className={buttonClassName("secondary", "gap-2")}>
            <PhoneIcon size={20} />
            {copy.call}
          </a>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={buttonClassName("secondary", "gap-2")}>
            <WhatsAppIcon size={20} />
            {copy.whatsapp}
          </a>
        </div>
        <p className="flex items-center justify-center gap-2 text-meta text-ink-muted">
          <ClockIcon size={18} />
          {site.hours}
        </p>
      </div>
    </div>
  );
}

/** Large display-font rows with dividers and a trailing chevron; the whole row is the link. */
function MenuLinkList({ links }: { links: MenuLink[] }) {
  return (
    <ul className="border-t border-border">
      {links.map((link) => (
        <li key={link.key}>
          <Link
            href={link.href}
            aria-current={link.isActive ? "page" : undefined}
            className={cn(
              "flex min-h-14 items-center justify-between gap-4 border-b border-border py-3",
              "font-display text-2xl leading-tight font-semibold no-underline",
              link.isActive ? "text-accent hover:text-accent" : "text-ink hover:text-accent",
            )}
          >
            {link.label}
            <ChevronRightIcon size={24} className="shrink-0 text-accent" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
