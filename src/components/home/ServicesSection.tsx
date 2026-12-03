import Link from "next/link";
import { PhotoBackdrop } from "@/components/ui/PhotoBackdrop";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getService, serviceHref, type Service } from "@/content/services";
import { cn } from "@/lib/cn";

const featured = getService("proyectos-y-legalizaciones");
const cards = [
  getService("ayudas-y-subvenciones"),
  getService("peritaciones-y-tasaciones"),
  getService("topografia-catastro-y-registro"),
  getService("industria-agroalimentaria"),
  getService("palmeras-y-arbolado"),
];

/**
 * Column spans that keep the five cards balanced: 2 + 2 + 1 (wide) on tablets,
 * 3 + 2 (wide) on a six-column desktop grid.
 */
const cardSpans = [
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "md:col-span-2 lg:col-span-3",
];

function ServiceCard({ service, className }: { service: Service; className?: string }) {
  return (
    <Link
      href={serviceHref(service.slug)}
      className={cn(
        "flex flex-col gap-2.5 rounded-card border border-border bg-surface p-7 text-ink no-underline",
        "transition-[border-color,box-shadow] duration-200 ease-out motion-reduce:transition-none",
        // Tailwind's `hover:` only applies under `@media (hover: hover)`, so touch screens keep the resting card.
        "hover:border-accent/50 hover:text-ink hover:shadow-[0_12px_28px_-18px_rgb(0_0_0/0.35)]",
        className,
      )}
    >
      <strong className="font-display text-2xl font-bold text-accent">{service.title}</strong>
      {service.summary && <span className="leading-[1.55]">{service.summary}</span>}
      {service.outcome && <span className="font-bold">Obtienes: {service.outcome}</span>}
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

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        <Link
          href={serviceHref(featured.slug)}
          className="on-dark relative col-span-full flex min-h-[460px] items-end overflow-hidden rounded-card bg-surface-dark text-on-dark no-underline"
        >
          <PhotoBackdrop
            src="/images/plataneras-tierra-roja.jpg"
            alt="Fila de plataneras sobre tierra roja en una finca"
            overlayClassName="bg-surface-dark/70"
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

        {cards.map((service, index) => (
          <ServiceCard key={service.slug} service={service} className={cardSpans[index]} />
        ))}
      </div>
    </section>
  );
}
