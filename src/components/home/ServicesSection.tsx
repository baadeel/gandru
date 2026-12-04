import { ServiceCards } from "@/components/service/ServiceCards";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionId } from "@/i18n/routes";

export function ServicesSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section
      id={sectionId(locale, "services")}
      aria-labelledby="servicios-titulo"
      className="site-container flex flex-col gap-9 py-20 md:py-28"
    >
      <div className="flex max-w-[720px] flex-col gap-3">
        <SectionHeading id="servicios-titulo">{dict.home.servicesHeading}</SectionHeading>
        <p className="text-lead leading-[1.6] text-ink-muted">{dict.home.servicesIntro}</p>
      </div>
      <ServiceCards locale={locale} dict={dict} />
    </section>
  );
}
