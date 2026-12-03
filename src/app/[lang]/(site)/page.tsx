import type { Metadata } from "next";
import { AboutSection } from "@/components/home/AboutSection";
import { ContactCta } from "@/components/home/ContactCta";
import { CredentialsBand } from "@/components/home/CredentialsBand";
import { FaqSection } from "@/components/home/FaqSection";
import { HomeHero } from "@/components/home/HomeHero";
import { LatestPostsSection } from "@/components/home/LatestPostsSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ServiceAreaSection } from "@/components/home/ServiceAreaSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { resolveLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { languageLinks, pageMetadata } from "@/i18n/metadata";
import { alternates } from "@/i18n/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    paths: alternates("home"),
    description: dict.meta.siteDescription,
    imageAlt: dict.meta.ogImageAlt,
  });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return (
    <>
      <SiteHeader locale={locale} languageLinks={languageLinks(alternates("home"))} variant="overlay" />
      <main id="contenido" className="flex-1">
        {/*
          Section backgrounds alternate: dark hero → sand (credentials) → surface (services) → sand (about) →
          surface (process) → sand (service area) → surface (FAQ) → photo (CTA). "Del blog" is surface; when it
          is switched on, give it or the FAQ a different background so two surfaces do not touch.
        */}
        <HomeHero locale={locale} dict={dict} />
        <CredentialsBand locale={locale} label={dict.home.credentialsLabel} />
        <ServicesSection locale={locale} dict={dict} />
        <AboutSection locale={locale} dict={dict} />
        <ProcessSection locale={locale} dict={dict} />
        <ServiceAreaSection locale={locale} dict={dict} />
        <LatestPostsSection locale={locale} dict={dict} />
        <FaqSection locale={locale} heading={dict.home.faqHeading} />
        <ContactCta locale={locale} dict={dict} />
      </main>
    </>
  );
}
