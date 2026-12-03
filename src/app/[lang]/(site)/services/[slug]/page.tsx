import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ServiceAside } from "@/components/service/ServiceAside";
import { ServiceContent } from "@/components/service/ServiceContent";
import { ServiceHero } from "@/components/service/ServiceHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { primaryCta } from "@/content/navigation";
import { findServiceBySlug, getServices, serviceAlternates } from "@/content/services";
import { format, resolveLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { languageLinks, pageMetadata } from "@/i18n/metadata";

/** Each language prerenders its own slugs (`/es/servicios/<es>`, `/en/services/<en>`). */
export async function generateStaticParams({ params }: { params: { lang: string } }) {
  return getServices(resolveLocale(params.lang)).map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = resolveLocale(lang);
  const service = findServiceBySlug(locale, slug);
  if (!service) {
    return {};
  }
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    paths: serviceAlternates(service.id),
    title: service.title,
    description: service.summary ?? format(dict.service.metaDescriptionFallback, { name: service.name }),
    imageAlt: service.detail.hero.image.alt,
    openGraph: { images: [{ url: service.detail.hero.image.src, alt: service.detail.hero.image.alt }] },
  });
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = await params;
  const locale = resolveLocale(lang);
  const service = findServiceBySlug(locale, slug);
  if (!service) {
    notFound();
  }
  const dict = await getDictionary(locale);

  return (
    <>
      <SiteHeader
        locale={locale}
        languageLinks={languageLinks(serviceAlternates(service.id))}
        variant="solid"
        activeKey="services"
        activeServiceId={service.id}
      />
      <main id="contenido" className="flex-1">
        <ServiceHero locale={locale} dict={dict} service={service} />
        <div className="site-container flex flex-wrap gap-16 py-20 md:py-28">
          <ServiceContent dict={dict} service={service} />
          <ServiceAside locale={locale} dict={dict} service={service} />
        </div>
        <CtaBand id="cta-servicio" cta={primaryCta(locale, dict)}>
          {dict.service.cta}
        </CtaBand>
      </main>
    </>
  );
}
