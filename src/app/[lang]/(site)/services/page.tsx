import type { Metadata } from "next";
import { ContactCta } from "@/components/home/ContactCta";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ServiceCards } from "@/components/service/ServiceCards";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { resolveLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { languageLinks, pageMetadata } from "@/i18n/metadata";
import { alternates, href } from "@/i18n/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    paths: alternates("services"),
    title: dict.services.metaTitle,
    description: dict.services.metaDescription,
    imageAlt: dict.meta.ogImageAlt,
  });
}

/** Services index (`/es/servicios`, `/en/services`): every service as a card, then the contact call to action. */
export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return (
    <>
      <SiteHeader locale={locale} languageLinks={languageLinks(alternates("services"))} variant="solid" activeKey="services" />
      <main id="contenido" className="flex-1">
        <section className="bg-surface-sand">
          <div className="site-container flex flex-col gap-[22px] py-16 md:py-22">
            <Breadcrumb
              label={dict.common.breadcrumbLabel}
              items={[{ label: dict.common.home, href: href(locale, "home") }, { label: dict.services.metaTitle }]}
            />
            <h1 className="max-w-[900px] text-[length:clamp(2.5rem,5vw,4rem)] leading-none font-extrabold tracking-[-0.03em] text-balance">
              {dict.services.heading}
            </h1>
            <p className="max-w-[720px] text-xl leading-[1.6]">{dict.services.intro}</p>
          </div>
        </section>

        <section aria-label={dict.services.metaTitle} className="site-container py-20 md:py-28">
          <ServiceCards locale={locale} dict={dict} />
        </section>

        <ContactCta locale={locale} dict={dict} />
      </main>
    </>
  );
}
