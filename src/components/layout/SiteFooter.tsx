import Link from "next/link";
import { legalLinks, primaryCta } from "@/content/navigation";
import { footerServiceSlugs, getService, serviceHref } from "@/content/services";
import { site } from "@/content/site";

/** Links get a 44px tap height on touch layouts; desktop keeps the compact list. */
const linkClass = "inline-flex min-h-11 items-center self-start text-on-dark-muted lg:min-h-0";
const columnClass = "flex flex-col gap-1 lg:gap-2";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-surface-dark text-on-dark-muted">
      <div className="site-container grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-8 pt-16 pb-24 text-meta lg:pb-12">
        <div className={columnClass}>
          <strong className="font-display text-xl text-on-dark">{site.name}</strong>
          <span>{site.tagline}</span>
          <span>Colegiado nº {site.licenseNumber}</span>
        </div>

        <nav aria-label="Servicios" className={columnClass}>
          <strong className="text-on-dark">Servicios</strong>
          {footerServiceSlugs.map((slug) => (
            <Link key={slug} href={serviceHref(slug)} className={linkClass}>
              {getService(slug).shortTitle}
            </Link>
          ))}
        </nav>

        <div className={columnClass}>
          <strong className="text-on-dark">Contacto</strong>
          <span>{site.phone}</span>
          <span>{site.email}</span>
          <Link href={primaryCta.href} className={linkClass}>
            {primaryCta.label}
          </Link>
        </div>

        <nav aria-label="Legal" className={columnClass}>
          <strong className="text-on-dark">Legal</strong>
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
