import { ButtonLink } from "@/components/ui/ButtonLink";
import { TextLink } from "@/components/ui/TextLink";
import { primaryCta } from "@/content/navigation";
import { getServices, type Service } from "@/content/services";
import { site } from "@/content/site";
import { format, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";
import { getSitePhone } from "@/modules/settings";

export async function ServiceAside({ locale, dict, service }: { locale: Locale; dict: Dictionary; service: Service }) {
  const phone = await getSitePhone();
  const otherServices = getServices(locale).filter((item) => item.id !== service.id);
  const cta = primaryCta(locale, dict);
  return (
    <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-10">
      <div className="flex flex-col gap-3.5 rounded-card bg-surface-sand p-7">
        <strong className="font-display text-2xl leading-[1.15]">
          {dict.common.freeAssessment}
        </strong>
        <span className="leading-normal">{dict.service.asideText}</span>
        <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
        <span>{format(dict.common.orCall, { phone })}</span>
      </div>

      <div className="flex flex-col gap-2.5">
        <h2 className="text-xl font-bold">{dict.service.requirementsHeading}</h2>
        <ul className="list-disc pl-5 leading-[1.9]">
          {service.detail.requirements.map((item, index) => (
            <li key={`${item}-${index}`}>{item}</li>
          ))}
        </ul>
      </div>

      <nav aria-labelledby="otros-servicios" className="flex flex-col gap-3">
        <h2 id="otros-servicios" className="text-xl font-bold">
          {dict.service.otherServices}
        </h2>
        {otherServices.map((item) => (
          <TextLink key={item.id} href={href(locale, "service", { slug: item.slug })} className="self-start">
            {item.name}
          </TextLink>
        ))}
      </nav>

      <span className="text-ink-muted">{format(dict.service.licensed, { number: site.licenseNumber })}</span>
    </aside>
  );
}
