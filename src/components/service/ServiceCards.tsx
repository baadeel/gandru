import Link from "next/link";
import { PhotoBackdrop } from "@/components/ui/PhotoBackdrop";
import { getService, type Service, type ServiceId } from "@/content/services";
import { format, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";
import { cn } from "@/lib/cn";

const featuredId: ServiceId = "proyectos-y-legalizaciones";
const cardIds: ServiceId[] = [
  "ayudas-y-subvenciones",
  "peritaciones-y-tasaciones",
  "topografia-catastro-y-registro",
  "palmeras-y-arbolado",
  "industria-agroalimentaria",
];

/**
 * Column spans that keep the five cards in balanced rows: 2 + 3 on the six-column desktop grid, and 2 + 2 + 1
 * full-width card on tablets.
 */
const cardSpans = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "md:col-span-2 lg:col-span-2"];

type CardProps = { locale: Locale; service: Service; outcomeTemplate: string; className?: string };

function ServiceCard({ locale, service, outcomeTemplate, className }: CardProps) {
  return (
    <Link
      href={href(locale, "service", { slug: service.slug })}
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
      {service.outcome && <span className="font-bold">{format(outcomeTemplate, { outcome: service.outcome })}</span>}
    </Link>
  );
}

/**
 * Every service as a card linking to its page: "Proyectos y legalizaciones" as a full-width photo card,
 * then the other five. Shared by the home "Qué hacemos" section and the services index.
 */
export function ServiceCards({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const featured = getService(locale, featuredId);
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
      <Link
        href={href(locale, "service", { slug: featured.slug })}
        className="on-dark relative col-span-full flex min-h-[460px] items-end overflow-hidden rounded-card bg-surface-dark text-on-dark no-underline"
      >
        <PhotoBackdrop
          src="/images/plataneras-tierra-roja.jpg"
          alt={dict.home.featuredImageAlt}
          overlayClassName="bg-surface-dark/70"
          sizes="(min-width: 1240px) 1176px, 100vw"
        />
        <span className="relative flex max-w-[680px] flex-col gap-3.5 p-7 md:p-11">
          <strong className="font-display text-[28px] leading-[1.05] tracking-[-0.02em] md:text-4xl md:leading-[1.05]">
            {featured.title}
          </strong>
          <span className="leading-[1.6] text-on-dark-muted">{featured.summary}</span>
          {featured.outcome && <span className="font-bold">{format(dict.home.outcome, { outcome: featured.outcome })}</span>}
          <span className="font-bold underline underline-offset-[5px]">{dict.home.viewService}</span>
        </span>
      </Link>

      {cardIds.map((id, index) => (
        <ServiceCard
          key={id}
          locale={locale}
          service={getService(locale, id)}
          outcomeTemplate={dict.home.outcome}
          className={cardSpans[index]}
        />
      ))}
    </div>
  );
}
