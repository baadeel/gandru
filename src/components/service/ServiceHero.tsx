import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhotoBackdrop } from "@/components/ui/PhotoBackdrop";
import { primaryCta } from "@/content/navigation";
import type { Service } from "@/content/services";
import { site } from "@/content/site";
import { format, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";

export function ServiceHero({ locale, dict, service }: { locale: Locale; dict: Dictionary; service: Service }) {
  const { hero, lead } = service.detail;
  const cta = primaryCta(locale, dict);
  return (
    <section className="on-dark relative flex min-h-[540px] flex-col bg-surface-dark text-on-dark">
      <PhotoBackdrop src={hero.image.src} alt={hero.image.alt} overlayClassName="bg-surface-dark/70" eager />
      <div className="site-container relative mt-auto flex flex-col gap-5 pt-28 pb-20">
        <Breadcrumb
          tone="light"
          label={dict.common.breadcrumbLabel}
          items={[
            { label: dict.common.home, href: href(locale, "home") },
            { label: dict.service.breadcrumbServices },
            { label: service.name },
          ]}
        />
        <h1 className="max-w-[900px] text-[length:clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98] font-extrabold tracking-[-0.03em]">
          {service.title}
        </h1>
        <p className="max-w-[680px] text-xl leading-normal text-on-dark-muted">{lead}</p>
        <div className="flex flex-wrap items-center gap-6">
          <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
          <span className="text-lg font-bold">{format(dict.common.studyFrom, { price: site.studyPrice })}</span>
        </div>
      </div>
    </section>
  );
}
