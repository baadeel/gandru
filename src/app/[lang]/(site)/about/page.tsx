import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CtaBand } from "@/components/ui/CtaBand";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { aboutContent } from "@/content/about";
import { primaryCta } from "@/content/navigation";
import { site } from "@/content/site";
import { format, resolveLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { languageLinks, pageMetadata } from "@/i18n/metadata";
import { alternates, href } from "@/i18n/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    paths: alternates("about"),
    title: dict.about.metaTitle,
    description: format(dict.about.metaDescription, { role: dict.common.engineerRole }),
    imageAlt: dict.meta.ogImageAlt,
  });
}

const headingClass = "text-[length:clamp(2rem,3.6vw,2.75rem)] font-extrabold tracking-[-0.02em]";

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  const about = aboutContent[locale];
  return (
    <>
      <SiteHeader locale={locale} languageLinks={languageLinks(alternates("about"))} variant="solid" activeKey="about" />
      <main id="contenido" className="flex-1">
        <section className="bg-surface-sand">
          <div className="site-container flex flex-wrap items-center gap-16 py-16 md:py-22">
            <ImagePlaceholder variant="dashed" className="h-[420px] max-w-[460px] min-w-0 flex-[1_1_340px] md:h-[560px]">
              {about.portraitPlaceholder}
            </ImagePlaceholder>
            <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-[22px]">
              <Breadcrumb
                label={dict.common.breadcrumbLabel}
                items={[{ label: dict.common.home, href: href(locale, "home") }, { label: dict.about.metaTitle }]}
              />
              <h1 className="text-[length:clamp(2.5rem,5vw,4rem)] leading-none font-extrabold tracking-[-0.03em]">
                {site.engineerName}
              </h1>
              <p className="font-display text-2xl font-bold">
                {format(dict.about.roleLine, { role: dict.common.engineerRole })}
              </p>
              <p className="max-w-[620px] text-xl leading-[1.6]">{about.intro}</p>
              <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-x-8 gap-y-4">
                {about.facts.map((fact) => (
                  <div key={fact.term}>
                    <dt className="text-meta text-ink-muted">{fact.term}</dt>
                    <dd className="mt-0.5 font-bold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section aria-labelledby="historia-titulo">
          <div className="site-container flex flex-wrap gap-16 py-20 md:py-28">
            <div className="flex max-w-[460px] min-w-0 flex-[1_1_360px] flex-col gap-3.5">
              <h2 id="historia-titulo" className={headingClass}>
                {dict.about.storyHeading}
              </h2>
              <p className="leading-[1.6] text-ink-muted">{dict.about.storyIntro}</p>
            </div>
            <div className="flex max-w-[720px] min-w-0 flex-[999_1_520px] flex-col gap-[18px] text-lead leading-[1.7]">
              {about.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="trabajo-titulo" className="bg-surface-sand">
          <div className="site-container flex flex-col gap-10 py-20 md:py-28">
            <h2 id="trabajo-titulo" className={headingClass}>
              {dict.about.principlesHeading}
            </h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-10">
              {about.principles.map((item) => (
                <div key={item.title} className="flex flex-col gap-2.5">
                  <strong className="font-display text-[22px] text-accent">{item.title}</strong>
                  <span className="leading-[1.6]">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="trayectoria-titulo">
          <div className="site-container flex flex-wrap items-center gap-16 py-20 md:py-28">
            <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-6">
              <h2 id="trayectoria-titulo" className={headingClass}>
                {dict.about.timelineHeading}
              </h2>
              <ol className="flex flex-col gap-[22px]">
                {about.timeline.map((item, index) => (
                  <li key={`${item.title}-${index}`} className="grid grid-cols-[72px_1fr] gap-5 sm:grid-cols-[96px_1fr]">
                    <span className="font-display text-[22px] font-extrabold text-accent">{item.year}</span>
                    <span>
                      <strong>{item.title}</strong>
                      <br />
                      <span className="text-ink-muted">{item.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <ImagePlaceholder variant="dashed" className="h-[420px] min-w-0 flex-[1_1_360px]">
              {about.workPhotoPlaceholder}
            </ImagePlaceholder>
          </div>
        </section>

        <CtaBand id="cta-quienes-somos" cta={primaryCta(locale, dict)}>
          {dict.about.cta}
        </CtaBand>
      </main>
    </>
  );
}
