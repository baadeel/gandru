import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { homeContent } from "@/content/home";
import { site } from "@/content/site";
import { format, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";

export function AboutSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="sobre-nosotros" aria-labelledby="sobre-nosotros-titulo" className="bg-surface-sand">
      <div className="site-container flex flex-wrap items-center gap-16 py-20 md:py-28">
        {/* Placeholder until the client provides a real portrait. */}
        <div className="flex h-[500px] max-w-[440px] min-w-0 flex-[1_1_320px] items-center justify-center rounded-card border-2 border-dashed border-border-field bg-surface p-4 text-center text-meta text-ink-muted">
          {dict.home.aboutPhotoPlaceholder}
        </div>

        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
          <SectionHeading id="sobre-nosotros-titulo">{dict.home.aboutHeading}</SectionHeading>
          <p className="font-display text-2xl font-bold">
            {format(dict.home.aboutNameLine, { name: site.engineerName, role: dict.common.engineerRole })}
          </p>
          <p className="text-lead leading-[1.6]">{dict.home.aboutIntro}</p>
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-x-8 gap-y-3.5">
            {homeContent[locale].aboutFacts.map((fact) => (
              <div key={fact.term}>
                <dt className="text-meta text-ink-muted">{fact.term}</dt>
                <dd className="mt-0.5 font-bold">{fact.detail}</dd>
              </div>
            ))}
          </dl>
          <TextLink href={href(locale, "about")} className="self-start text-lg">
            {dict.home.aboutLink}
          </TextLink>
        </div>
      </div>
    </section>
  );
}
