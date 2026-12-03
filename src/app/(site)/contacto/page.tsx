import type { Metadata } from "next";
import { ContactAside } from "@/components/contact/ContactAside";
import { ContactForm } from "@/components/contact/ContactForm";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PhotoBackdrop } from "@/components/ui/PhotoBackdrop";
import { site } from "@/content/site";
import { sendContactMessage } from "./actions";

export const metadata: Metadata = {
  title: "Pedir estudio previo",
  description: "Cuéntame qué tienes en mente y dónde está la finca, y te respondo con los siguientes pasos.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="contenido" className="flex-1">
        <section className="on-dark relative overflow-hidden bg-surface-dark text-on-dark">
          <PhotoBackdrop
            src="/images/costa-anaga.jpg"
            alt="Costa de Anaga con el Atlántico y las montañas"
            overlayClassName="bg-surface-dark/70"
            eager
          />
          <div className="site-container relative flex flex-col gap-4 pt-20 pb-18 md:pt-24 md:pb-22">
            <h1 className="text-[length:clamp(2.5rem,5vw,4rem)] leading-none font-extrabold tracking-[-0.03em]">
              Pedir estudio previo
            </h1>
            <p className="max-w-[680px] text-xl leading-[1.6] text-on-dark-muted">
              Cuéntame qué tienes en mente y dónde está la finca. Te respondo en {site.responseTime} con los
              siguientes pasos.
            </p>
          </div>
        </section>
        <div className="site-container flex flex-wrap gap-16 pt-16 pb-20 md:pt-20 md:pb-24">
          <ContactForm action={sendContactMessage} />
          <ContactAside />
        </div>
      </main>
    </>
  );
}
