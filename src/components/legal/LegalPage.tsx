import { SiteHeader } from "@/components/layout/SiteHeader";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { legalContent, type LegalKey } from "@/content/legal";
import { format, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { languageLinks } from "@/i18n/metadata";
import { alternates, href } from "@/i18n/routes";

/** Legal page layout: sand title band, pending-content notice and one section per heading. */
export async function LegalPage({ locale, documentKey }: { locale: Locale; documentKey: LegalKey }) {
  const dict = await getDictionary(locale);
  const content = legalContent[locale];
  const document = content.documents[documentKey];

  return (
    <>
      <SiteHeader locale={locale} languageLinks={languageLinks(alternates(documentKey))} variant="solid" />
      <main id="contenido" className="flex-1">
        <section className="bg-surface-sand">
          <div className="site-container flex flex-col gap-4 py-14 md:py-18">
            <Breadcrumb
              label={dict.common.breadcrumbLabel}
              items={[{ label: dict.common.home, href: href(locale, "home") }, { label: document.title }]}
            />
            <h1 className="text-[length:clamp(2.25rem,4.5vw,3.5rem)] leading-none font-extrabold tracking-[-0.03em]">
              {document.title}
            </h1>
            <p className="text-ink-muted">{format(dict.legal.updatedAt, { date: content.updatedAt })}</p>
          </div>
        </section>
        <div className="site-container flex max-w-[860px] flex-col gap-10 py-14 md:py-20">
          <p role="note" className="rounded-card border-l-4 border-accent bg-accent-soft p-5 font-semibold leading-[1.6]">
            {content.notice}
          </p>
          {document.sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-3">
              <h2 className="text-[length:clamp(1.5rem,2.6vw,1.875rem)] font-bold tracking-[-0.01em]">
                {section.heading}
              </h2>
              <p className="text-lead leading-[1.7] text-ink-muted">{section.placeholder}</p>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
