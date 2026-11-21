import Image from "next/image";
import Link from "next/link";
import { PhotoBackdrop } from "@/components/ui/PhotoBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getService, serviceHref, type Service } from "@/content/services";

const featured = getService("proyectos-y-legalizaciones");
const cards = [
  getService("ayudas-y-subvenciones"),
  getService("peritaciones-y-tasaciones"),
  getService("topografia-catastro-y-registro"),
];
const wide = getService("palmeras-y-arbolado");

const cardTitleClass = "font-display text-2xl font-bold text-accent";

function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={serviceHref(service.slug)}
      className="flex flex-col gap-2.5 rounded-card bg-surface-sand p-7 text-ink no-underline"
    >
      <strong className={cardTitleClass}>{service.title}</strong>
      <span className="leading-[1.55]">{service.summary}</span>
      <span className="font-bold">Obtienes: {service.outcome}</span>
    </Link>
  );
}

export function ServicesSection() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="site-container flex flex-col gap-9 py-20 md:py-28">
      <div className="flex max-w-[720px] flex-col gap-3">
        <SectionHeading id="servicios-titulo">Qué hago</SectionHeading>
        <p className="text-lead leading-[1.6] text-ink-muted">
          Seis servicios para quien tiene, compra o trabaja una finca rústica. En cada uno sabes desde el
          principio qué vas a recibir.
        </p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
        <Link
          href={serviceHref(featured.slug)}
          className="on-dark relative col-span-full flex min-h-[460px] items-end overflow-hidden rounded-card bg-surface-dark text-on-dark no-underline"
        >
          <PhotoBackdrop
            src="/images/plataneras-tierra-roja.jpg"
            alt="Fila de plataneras sobre tierra roja en una finca"
            overlayClassName="bg-surface-dark/55"
            sizes="(min-width: 1240px) 1176px, 100vw"
          />
          <span className="relative flex max-w-[680px] flex-col gap-3.5 p-7 md:p-11">
            <strong className="font-display text-[28px] leading-[1.05] tracking-[-0.02em] md:text-4xl md:leading-[1.05]">
              {featured.title}
            </strong>
            <span className="leading-[1.6] text-on-dark-muted">{featured.summary}</span>
            <span className="font-bold">Obtienes: {featured.outcome}</span>
            <span className="font-bold underline underline-offset-[5px]">Ver el servicio</span>
          </span>
        </Link>

        {cards.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}

        <Link
          href={serviceHref(wide.slug)}
          className="col-span-full flex flex-wrap overflow-hidden rounded-card bg-surface-sand text-ink no-underline"
        >
          <span className="relative h-60 min-w-0 flex-[1_1_320px]">
            <Image
              src="/images/palmera-valle-bancales.jpg"
              alt="Palmera canaria en un valle con bancales"
              fill
              sizes="(min-width: 1240px) 400px, 100vw"
              className="object-cover"
            />
          </span>
          <span className="flex flex-[2_1_420px] flex-col justify-center gap-2.5 p-8">
            <strong className={cardTitleClass}>{wide.title}</strong>
            <span className="leading-[1.55]">{wide.summary}</span>
            <span className="font-bold">Obtienes: {wide.outcome}</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
