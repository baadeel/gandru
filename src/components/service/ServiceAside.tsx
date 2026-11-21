import { ButtonLink } from "@/components/ui/ButtonLink";
import { TextLink } from "@/components/ui/TextLink";
import { primaryCta } from "@/content/navigation";
import { serviceHref, services, type Service } from "@/content/services";
import { site } from "@/content/site";

export function ServiceAside({ service }: { service: Service }) {
  const otherServices = services.filter((item) => item.slug !== service.slug);
  return (
    <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-10">
      <div className="flex flex-col gap-3.5 rounded-card bg-surface-sand p-7">
        <strong className="font-display text-2xl leading-[1.15]">Estudio previo desde {site.studyPrice}</strong>
        <span className="leading-normal">Te digo qué se puede hacer en tu parcela antes de que inviertas.</span>
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
        <span>O llama al {site.phone}</span>
      </div>

      <div className="flex flex-col gap-2.5">
        <h2 className="text-xl font-bold">Qué necesito de ti</h2>
        <ul className="list-disc pl-5 leading-[1.9]">
          {service.detail.requirements.map((item, index) => (
            <li key={`${item}-${index}`}>{item}</li>
          ))}
        </ul>
      </div>

      <nav aria-labelledby="otros-servicios" className="flex flex-col gap-3">
        <h2 id="otros-servicios" className="text-xl font-bold">
          Otros servicios
        </h2>
        {otherServices.map((item) => (
          <TextLink key={item.slug} href={serviceHref(item.slug)} className="self-start">
            {item.name}
          </TextLink>
        ))}
      </nav>

      <span className="text-ink-muted">Ingeniero Agrícola colegiado nº {site.licenseNumber}</span>
    </aside>
  );
}
