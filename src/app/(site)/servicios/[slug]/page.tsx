import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ServiceAside } from "@/components/service/ServiceAside";
import { ServiceContent } from "@/components/service/ServiceContent";
import { ServiceHero } from "@/components/service/ServiceHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { findService, services } from "@/content/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) {
    return {};
  }
  return {
    title: service.title,
    description: service.summary ?? service.detail.lead,
  };
}

export default async function ServicePage({ params }: PageProps<"/servicios/[slug]">) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) {
    notFound();
  }

  return (
    <>
      <SiteHeader variant="solid" activeKey="servicios" activeServiceSlug={slug} />
      <main id="contenido" className="flex-1">
        <ServiceHero service={service} />
        <div className="site-container flex flex-wrap gap-16 py-20 md:py-28">
          <ServiceContent service={service} />
          <ServiceAside service={service} />
        </div>
        <CtaBand id="cta-servicio">Cuéntame tu proyecto y te oriento antes de que inviertas</CtaBand>
      </main>
    </>
  );
}
