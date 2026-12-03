import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhotoBackdrop } from "@/components/ui/PhotoBackdrop";
import { PhotoCaption } from "@/components/ui/PhotoCaption";
import { TextLink } from "@/components/ui/TextLink";
import { primaryCta } from "@/content/navigation";

/** Full-bleed hero; the overlay SiteHeader is positioned on top of it. */
export function HomeHero() {
  return (
    <section className="on-dark relative flex min-h-[660px] flex-col border-t-6 border-t-brand bg-surface-dark text-on-dark">
      <PhotoBackdrop
        src="/images/costa-norte-tenerife.jpg"
        alt="Vista aérea de la costa norte de Tenerife con bancales, plataneras y un pueblo"
        overlayClassName="bg-surface-dark/65"
        eager
      />
      <div className="site-container relative mt-auto flex flex-col gap-6 pt-32 pb-24">
        <h1 className="max-w-[920px] text-hero leading-[0.98] font-extrabold tracking-[-0.03em]">
          Proyectos y legalizaciones para fincas en Tenerife
        </h1>
        <p className="max-w-[640px] text-intro leading-normal text-on-dark-muted">
          Estudio qué permite el planeamiento en tu parcela, redacto el proyecto y tramito la licencia,
          para que construyas o regularices sin sorpresas.
        </p>
        <div className="flex flex-wrap items-center gap-7">
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
          <TextLink href="/#proceso" tone="light">
            Cómo trabajo
          </TextLink>
        </div>
      </div>
      <PhotoCaption>Costa norte de Tenerife</PhotoCaption>
    </section>
  );
}
