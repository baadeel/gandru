import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhotoBackdrop } from "@/components/ui/PhotoBackdrop";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import { primaryCta } from "@/content/navigation";
import type { Service } from "@/content/services";
import { site } from "@/content/site";

export function ServiceHero({ service }: { service: Service }) {
  const { hero, lead } = service.detail;
  return (
    <section className="on-dark relative flex min-h-[540px] flex-col bg-surface-dark text-on-dark">
      <PhotoBackdrop src={hero.image.src} alt={hero.image.alt} overlayClassName="bg-surface-dark/70" eager />
      <div className="site-container relative mt-auto flex flex-col gap-5 pt-28 pb-20">
        <Breadcrumb
          tone="light"
          items={[{ label: "Inicio", href: "/" }, { label: "Servicios" }, { label: service.name }]}
        />
        <h1 className="max-w-[900px] text-[length:clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98] font-extrabold tracking-[-0.03em]">
          {service.title}
        </h1>
        <p className="max-w-[680px] text-xl leading-normal text-on-dark-muted">{lead}</p>
        <div className="flex flex-wrap items-center gap-6">
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
          <span className="text-lg font-bold">Estudio previo desde {site.studyPrice}</span>
        </div>
      </div>
      {hero.caption && <PhotoCaption>{hero.caption}</PhotoCaption>}
    </section>
  );
}
