import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { primaryCta } from "@/content/navigation";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { languageLinks } from "@/i18n/metadata";
import { href } from "@/i18n/routes";

/** 404 page body with its own header and footer (it renders outside the `(site)` layout). */
export async function NotFoundView({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);
  const cta = primaryCta(locale, dict);
  return (
    <>
      <SiteHeader locale={locale} languageLinks={languageLinks({})} variant="solid" />
      <main id="contenido" className="flex-1 bg-surface-sand">
        <div className="site-container flex flex-col items-start gap-5 py-20 md:py-28">
          <p className="font-display text-lead font-bold text-accent">{dict.notFound.label}</p>
          <h1 className="text-[length:clamp(2.5rem,5vw,4rem)] leading-none font-extrabold tracking-[-0.03em]">
            {dict.notFound.heading}
          </h1>
          <p className="max-w-[620px] text-xl leading-[1.6] text-ink-muted">{dict.notFound.text}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href={href(locale, "home")}>{dict.notFound.home}</ButtonLink>
            <ButtonLink href={href(locale, "blog")} variant="secondary">
              {dict.notFound.blog}
            </ButtonLink>
            <ButtonLink href={cta.href} variant="secondary">
              {cta.label}
            </ButtonLink>
          </div>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
