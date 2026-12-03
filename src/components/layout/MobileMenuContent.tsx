import Image from "next/image";
import Link from "next/link";
import { ButtonLink, buttonClassName } from "@/components/ui/ButtonLink";
import { ArrowRightIcon, ChevronRightIcon, ClockIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { mainNav, primaryCta, type NavKey } from "@/content/navigation";
import { serviceHref, services, type Service } from "@/content/services";
import { phoneHref, site, whatsappHref } from "@/content/site";
import { cn } from "@/lib/cn";

type MobileMenuContentProps = {
  activeKey?: NavKey;
};

/** Text links under the service cards: the main navigation minus "Servicios" (shown as cards), plus Contacto. */
const textLinks: Array<{ key: NavKey | "contacto"; label: string; href: string }> = [
  ...mainNav.filter((item) => item.key !== "servicios"),
  { key: "contacto", label: "Contacto", href: primaryCta.href },
];

/**
 * Body of the full-screen mobile menu (server-rendered, passed to the client `MobileMenu` shell):
 * service photo cards, large text links, and the contact block.
 */
export function MobileMenuContent({ activeKey }: MobileMenuContentProps) {
  const [featured, ...rest] = services;

  return (
    <div className="site-container flex flex-1 flex-col gap-8 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <nav aria-label="Principal" className="flex flex-col gap-8">
        <section aria-labelledby="mobile-menu-services">
          <p id="mobile-menu-services" className="mb-3 text-caption font-semibold tracking-wide text-ink-muted uppercase">
            Servicios
          </p>
          <ul className="grid grid-cols-2 gap-3">
            <li className="col-span-2">
              <ServiceCard service={featured} featured />
            </li>
            {rest.map((service, index) => {
              // An odd number of cards leaves the last one alone in its row: let it span both columns.
              const spansRow = index === rest.length - 1 && rest.length % 2 === 1;
              return (
                <li key={service.slug} className={cn(spansRow && "col-span-2")}>
                  <ServiceCard service={service} featured={spansRow} />
                </li>
              );
            })}
          </ul>
        </section>

        <ul className="border-t border-border">
          {textLinks.map((link) => {
            const isActive = link.key === activeKey;
            return (
              <li key={link.key}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex min-h-14 items-center justify-between gap-4 border-b border-border py-3",
                    "font-display text-[1.75rem] leading-tight font-semibold no-underline",
                    isActive ? "text-accent hover:text-accent" : "text-ink hover:text-accent",
                  )}
                >
                  {link.label}
                  <ChevronRightIcon size={26} className="shrink-0 text-accent" />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto flex flex-col gap-3">
        <ButtonLink href={primaryCta.href} className="w-full">
          {primaryCta.label}
        </ButtonLink>
        <div className="grid grid-cols-2 gap-3">
          <a href={phoneHref()} className={buttonClassName("secondary", "gap-2")}>
            <PhoneIcon size={20} />
            Llamar
          </a>
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={buttonClassName("secondary", "gap-2")}>
            <WhatsAppIcon size={20} />
            WhatsApp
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

function ServiceCard({ service, featured = false }: { service: Service; featured?: boolean }) {
  const image = service.detail.hero.image;
  return (
    <Link
      href={serviceHref(service.slug)}
      className="flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface text-ink no-underline hover:border-accent hover:text-ink"
    >
      <div className={cn("relative", featured ? "aspect-[16/9]" : "aspect-[4/3]")}>
        {/* Decorative: the title below already names the link. */}
        <Image src={image.src} alt="" fill sizes={featured ? "100vw" : "50vw"} className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <span className="flex items-center justify-between gap-2 font-display text-lead leading-tight font-semibold">
          {service.shortTitle}
          <ArrowRightIcon size={20} className="shrink-0 text-accent" />
        </span>
        {service.summary && <span className="line-clamp-2 text-meta leading-snug text-ink-muted">{service.summary}</span>}
      </div>
    </Link>
  );
}
