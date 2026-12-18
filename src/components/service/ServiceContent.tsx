import { FaqItem } from "@/components/ui/FaqItem";
import type { Service } from "@/content/services";
import type { Dictionary } from "@/i18n/dictionaries";

const headingClass = "text-[38px] leading-tight font-extrabold tracking-[-0.02em]";

/** Main column of the service page: includes, situations, steps and FAQ. */
export function ServiceContent({ dict, service }: { dict: Dictionary; service: Service }) {
  const copy = dict.service;
  const { includes, includesNote, situations, steps, faqs } = service.detail;
  return (
    <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-24">
      <section aria-labelledby="incluye-titulo" className="flex flex-col gap-[22px]">
        <h2 id="incluye-titulo" className={headingClass}>
          {copy.includesHeading}
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-8 gap-y-3.5 leading-normal">
          {includes.map((item, index) => (
            <li key={`${item.title}-${index}`}>
              <strong>{item.title}</strong>
              <br />
              <span className="text-ink-muted">{item.description}</span>
            </li>
          ))}
        </ul>
        <p className="leading-[1.6] text-ink-muted">{includesNote}</p>
      </section>

      <section aria-labelledby="cuando-titulo" className="flex flex-col gap-[22px]">
        <h2 id="cuando-titulo" className={headingClass}>
          {copy.situationsHeading}
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-4">
          {situations.map((item, index) => (
            <div key={`${item.title}-${index}`} className="flex flex-col gap-2 rounded-card bg-surface-sand p-6">
              <strong className="font-display text-[21px] text-accent">{item.title}</strong>
              <span className="leading-[1.55]">{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="como-titulo" className="@container flex flex-col gap-[22px]">
        <h2 id="como-titulo" className={headingClass}>
          {copy.stepsHeading}
        </h2>
        {/* Four steps in one row when the column is wide enough, otherwise 2 × 2 (never 3 + 1). */}
        <ol className="grid grid-cols-1 gap-7 @sm:grid-cols-2 @2xl:grid-cols-4">
          {steps.map((step, index) => (
            <li key={`${step.title}-${index}`} className="flex flex-col gap-1.5">
              <span className="font-display text-5xl leading-none font-extrabold text-accent">{index + 1}</span>
              <strong>{step.title}</strong>
              {step.duration && <span className="text-ink-muted">{step.duration}</span>}
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="faq-servicio-titulo" className="flex flex-col gap-3">
        <h2 id="faq-servicio-titulo" className={`${headingClass} mb-2.5`}>
          {copy.faqHeading}
        </h2>
        {faqs.map((faq, index) => (
          <FaqItem key={`${faq.question}-${index}`} {...faq} className="bg-surface-sand" questionClassName="text-lead" />
        ))}
      </section>
    </div>
  );
}
