import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhotoBackdrop } from "@/components/ui/PhotoBackdrop";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import { primaryCta } from "@/content/navigation";
import { site } from "@/content/site";

export function ContactCta() {
  return (
    <section
      aria-labelledby="cta-titulo"
      className="on-dark relative overflow-hidden bg-surface-dark text-on-dark"
    >
      <PhotoBackdrop
        src="/images/costa-anaga.jpg"
        alt="Costa de Anaga con el Atlántico, montañas y un pueblo"
        overlayClassName="bg-surface-dark/72"
      />
      <div className="site-container relative flex flex-wrap items-end justify-between gap-8 py-24 md:py-32">
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-3.5">
          <h2
            id="cta-titulo"
            className="text-[length:clamp(2rem,4vw,3.25rem)] leading-[1.05] font-extrabold tracking-[-0.02em]"
          >
            ¿Tienes una parcela o una obra que legalizar?
          </h2>
          <p className="text-intro text-on-dark-muted">
            Estudio previo desde {site.studyPrice}. Te respondo en {site.responseTime}.
          </p>
          <p className="text-on-dark-muted">O llama al {site.phone}</p>
        </div>
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </div>
      <PhotoCaption>Anaga, Tenerife</PhotoCaption>
    </section>
  );
}
