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
        {/* Section backgrounds alternate: dark hero → sand → surface → sand → dark → sand → surface → photo. */}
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
