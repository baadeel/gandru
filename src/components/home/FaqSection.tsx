import { FaqItem } from "@/components/ui/FaqItem";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";
import type { Locale } from "@/i18n/config";

export function FaqSection({ locale, heading }: { locale: Locale; heading: string }) {
  return (
    <section aria-labelledby="faq-titulo">
      <div className="site-container flex flex-wrap gap-14 py-20 md:py-28">
        <SectionHeading id="faq-titulo" className="min-w-0 flex-[1_1_300px]">
          {heading}
        </SectionHeading>
        <div className="flex min-w-0 flex-[2_1_560px] flex-col gap-3">
          {homeContent[locale].faqs.map((faq) => (
            <FaqItem key={faq.question} {...faq} className="bg-surface-sand" questionClassName="text-xl" />
          ))}
        </div>
      </div>
    </section>
  );
}
