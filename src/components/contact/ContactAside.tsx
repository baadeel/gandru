import { ButtonLink } from "@/components/ui/ButtonLink";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { phoneHref, site, whatsappHref } from "@/content/site";

export function ContactAside() {
  return (
    <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-7">
      <div className="flex flex-col gap-3.5 rounded-card bg-surface-sand p-7">
        <h2 className="text-2xl font-bold">¿Prefieres llamar?</h2>
        <ButtonLink href={phoneHref()} variant="secondary">
          Llamar al {site.phone}
        </ButtonLink>
        <ButtonLink href={whatsappHref()} variant="secondary">
          Escribir por WhatsApp
        </ButtonLink>
        <span>{site.email}</span>
        <span>{site.hours}</span>
      </div>
      <div className="flex flex-col gap-2.5">
        <h2 className="text-[21px] font-bold">Dónde trabajo</h2>
        <span className="text-ink-muted">En toda la isla de Tenerife, del norte al sur.</span>
        <ImagePlaceholder className="h-60">[Mapa de Tenerife con la zona de trabajo]</ImagePlaceholder>
      </div>
    </aside>
  );
}
