import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhotoBackdrop } from "@/components/ui/PhotoBackdrop";
import { primaryCta } from "@/content/navigation";
import { site } from "@/content/site";
import { format, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getSitePhone } from "@/modules/settings";

export async function ContactCta({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const cta = primaryCta(locale, dict);
  const phone = await getSitePhone();
  return (
    <section
      aria-labelledby="cta-titulo"
      className="on-dark relative overflow-hidden bg-surface-dark text-on-dark"
    >
      <PhotoBackdrop
        src="/images/costa-anaga.jpg"
        alt={dict.home.ctaImageAlt}
        overlayClassName="bg-surface-dark/72"
      />
      <div className="site-container relative flex flex-wrap items-end justify-between gap-8 py-24 md:py-32">
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-3.5">
          <h2
            id="cta-titulo"
            className="text-[length:clamp(2rem,4vw,3.25rem)] leading-[1.05] font-extrabold tracking-[-0.02em]"
          >
            {dict.home.ctaHeading}
          </h2>
          <p className="text-intro text-on-dark-muted">
            {format(dict.home.ctaText, { responseTime: site.responseTime[locale] })}
          </p>
          <p className="text-on-dark-muted">{format(dict.common.orCall, { phone })}</p>
        </div>
        <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
      </div>
    </section>
  );
}
