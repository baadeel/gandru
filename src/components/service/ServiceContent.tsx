import type { Service } from "@/content/services";

const headingClass = "text-[38px] leading-tight font-extrabold tracking-[-0.02em]";

/** Main column of the service page: includes, situations, steps and FAQ. */
export function ServiceContent({ service }: { service: Service }) {
  const { includes, includesNote, situations, steps, faqs } = service.detail;
  return (
    <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-24">
      <section aria-labelledby="incluye-titulo" className="flex flex-col gap-[22px]">
        <h2 id="incluye-titulo" className={headingClass}>
          Qué incluye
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
          Cuándo lo necesitas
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
          Cómo lo hacemos
        </h2>
        {/* Four steps in one row when the column is wide enough, otherwise 2 × 2 (never 3 + 1). */}
        <ol className="grid grid-cols-1 gap-7 @sm:grid-cols-2 @2xl:grid-cols-4">
          {steps.map((step, index) => (
            <li key={`${step.title}-${index}`} className="flex flex-col gap-1.5">
              <span className="font-display text-5xl leading-none font-extrabold text-accent">{index + 1}</span>
              <strong>{step.title}</strong>
              <span className="text-ink-muted">{step.duration}</span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="faq-servicio-titulo" className="flex flex-col gap-3">
        <h2 id="faq-servicio-titulo" className={`${headingClass} mb-2.5`}>
          Preguntas frecuentes
        </h2>
        {faqs.map((faq, index) => (
          <details key={`${faq.question}-${index}`} className="rounded-lg bg-surface-sand px-6 py-5">
            <summary className="min-h-7 cursor-pointer font-display text-lead font-bold">{faq.question}</summary>
            <p className="mt-3 leading-[1.6]">{faq.answer}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
