import type { Metadata } from "next";
import { ContactAside } from "@/components/contact/ContactAside";
import { ContactForm } from "@/components/contact/ContactForm";
import type { ContactFormCopy } from "@/components/contact/contact-form-state";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PhotoBackdrop } from "@/components/ui/PhotoBackdrop";
import { contactWorkTypes } from "@/content/contact";
import { site } from "@/content/site";
import { format, resolveLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSitePhone } from "@/modules/settings";
import { languageLinks, pageMetadata } from "@/i18n/metadata";
import { alternates, href } from "@/i18n/routes";
import { sendContactMessage } from "./actions";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    paths: alternates("contact"),
    title: dict.contact.metaTitle,
    description: dict.contact.metaDescription,
    imageAlt: dict.meta.ogImageAlt,
  });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const locale = resolveLocale((await params).lang);
  const [dict, phone] = await Promise.all([getDictionary(locale), getSitePhone()]);
  const { workTypeUnsure, ...form } = dict.contact.form;
  // Only the strings the form needs reach the client, with business data already filled in.
  const copy: ContactFormCopy = {
    ...form,
    errorSummary: format(form.errorSummary, { phone }),
    sentText: format(form.sentText, { responseTime: site.responseTime[locale] }),
  };

  return (
    <>
      <SiteHeader locale={locale} languageLinks={languageLinks(alternates("contact"))} variant="solid" />
      <main id="contenido" className="flex-1">
        <section className="on-dark relative overflow-hidden bg-surface-dark text-on-dark">
          <PhotoBackdrop
            src="/images/costa-anaga.jpg"
            alt={dict.contact.heroImageAlt}
            overlayClassName="bg-surface-dark/70"
            eager
          />
          <div className="site-container relative flex flex-col gap-4 pt-20 pb-18 md:pt-24 md:pb-22">
            <h1 className="text-[length:clamp(2.5rem,5vw,4rem)] leading-none font-extrabold tracking-[-0.03em]">
              {dict.contact.heading}
            </h1>
            <p className="max-w-[680px] text-xl leading-[1.6] text-on-dark-muted">
              {format(dict.contact.intro, { responseTime: site.responseTime[locale] })}
            </p>
          </div>
        </section>
        <div className="site-container flex flex-wrap gap-16 pt-16 pb-20 md:pt-20 md:pb-24">
          <ContactForm
            action={sendContactMessage.bind(null, locale)}
            copy={copy}
            workTypes={contactWorkTypes(locale, workTypeUnsure)}
            privacyHref={href(locale, "privacy")}
          />
          <ContactAside locale={locale} dict={dict} phone={phone} />
        </div>
      </main>
    </>
  );
}
