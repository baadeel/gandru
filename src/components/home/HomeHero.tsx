import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhotoBackdrop } from "@/components/ui/PhotoBackdrop";
import { TextLink } from "@/components/ui/TextLink";
import { primaryCta } from "@/content/navigation";
import { site } from "@/content/site";
import { format, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionHref } from "@/i18n/routes";

/** Full-bleed hero; the overlay SiteHeader is positioned on top of it. */
export function HomeHero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const cta = primaryCta(locale, dict);
  return (
    <section className="on-dark relative flex min-h-[660px] flex-col border-t-6 border-t-brand bg-surface-dark text-on-dark">
      <PhotoBackdrop
        src="/images/costa-norte-tenerife.jpg"
        alt={dict.home.heroImageAlt}
        overlayClassName="bg-surface-dark/65"
        eager
      />
      <div className="site-container relative mt-auto flex flex-col gap-6 pt-32 pb-24">
        <h1 className="max-w-[920px] text-hero leading-[0.98] font-extrabold tracking-[-0.03em]">{dict.home.heroTitle}</h1>
        <p className="max-w-[640px] text-intro leading-normal text-on-dark-muted">{dict.home.heroLead}</p>
        <div className="flex flex-wrap items-center gap-7">
          <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
          <TextLink href={sectionHref(locale, "process")} tone="light">
            {dict.nav.process}
          </TextLink>
        </div>
        <p className="-mt-2 text-meta font-semibold text-on-dark-muted">
          {format(dict.home.heroPromise, { responseTime: site.responseTime, studyPrice: site.studyPrice })}
        </p>
      </div>
    </section>
  );
}
