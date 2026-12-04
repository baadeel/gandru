import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { legalLinks, primaryCta } from "@/content/navigation";
import { footerServiceIds, getService } from "@/content/services";
import { site } from "@/content/site";
import { format, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSitePhone } from "@/modules/settings";
import { href } from "@/i18n/routes";

/** Links get a 44px tap height on touch layouts; desktop keeps the compact list. */
const linkClass = "inline-flex min-h-11 items-center self-start text-on-dark-muted lg:min-h-0";
const columnClass = "flex flex-col gap-1 lg:gap-2";

export async function SiteFooter({ locale }: { locale: Locale }) {
  const [dict, phone] = await Promise.all([getDictionary(locale), getSitePhone()]);
  const cta = primaryCta(locale, dict);

  return (
    <footer className="on-dark bg-surface-dark text-on-dark-muted">
      <div className="site-container grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-8 pt-16 pb-24 text-meta lg:pb-12">
        <div className={columnClass}>
          <Logo name={site.name} tagline={dict.common.logoTagline} tone="onDark" className="mb-2" />
          <span>{format(dict.footer.licensed, { number: site.licenseNumber })}</span>
        </div>

        <nav aria-label={dict.footer.services} className={columnClass}>
          <strong className="text-on-dark">{dict.footer.services}</strong>
          {footerServiceIds.map((id) => {
            const service = getService(locale, id);
            return (
              <Link key={id} href={href(locale, "service", { slug: service.slug })} className={linkClass}>
                {service.shortTitle}
              </Link>
            );
          })}
        </nav>

        <div className={columnClass}>
          <strong className="text-on-dark">{dict.footer.contact}</strong>
          <span>{phone}</span>
          <span>{site.email}</span>
          <Link href={cta.href} className={linkClass}>
            {cta.label}
          </Link>
        </div>

        <nav aria-label={dict.footer.legal} className={columnClass}>
          <strong className="text-on-dark">{dict.footer.legal}</strong>
          {legalLinks(locale, dict).map((link) => (
            <Link key={link.key} href={link.href} className={linkClass}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
