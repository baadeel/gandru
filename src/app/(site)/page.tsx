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

export default function HomePage() {
  return (
    <>
      <SiteHeader variant="overlay" />
      <main id="contenido" className="flex-1">
        {/*
          Section backgrounds alternate: dark hero → sand (credentials) → surface (services) → sand (about) →
          surface (process) → sand (service area) → surface (FAQ) → photo (CTA). "Del blog" is surface; when it
          is switched on, give it or the FAQ a different background so two surfaces do not touch.
        */}
        <HomeHero />
        <CredentialsBand />
        <ServicesSection />
        <AboutSection />
        <ProcessSection />
        <ServiceAreaSection />
        <LatestPostsSection />
        <FaqSection />
        <ContactCta />
      </main>
    </>
  );
}
