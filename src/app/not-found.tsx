import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { primaryCta } from "@/content/navigation";

export const metadata: Metadata = { title: "Página no encontrada" };

/**
 * App-wide not-found UI. It renders inside the root layout only (outside the
 * `(site)` group), so it brings its own header and footer.
 */
export default function NotFound() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="contenido" className="flex-1 bg-surface-sand">
        <div className="site-container flex flex-col items-start gap-5 py-20 md:py-28">
          <p className="font-display text-lead font-bold text-accent">Error 404</p>
          <h1 className="text-[length:clamp(2.5rem,5vw,4rem)] leading-none font-extrabold tracking-[-0.03em]">
            Esta página no existe
          </h1>
          <p className="max-w-[620px] text-xl leading-[1.6] text-ink-muted">
            Puede que la dirección esté mal escrita o que el contenido ya no esté publicado.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href="/">Volver al inicio</ButtonLink>
            <ButtonLink href="/blog" variant="secondary">
              Ir al blog
            </ButtonLink>
            <ButtonLink href={primaryCta.href} variant="secondary">
              {primaryCta.label}
            </ButtonLink>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
