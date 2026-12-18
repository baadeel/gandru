import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionId } from "@/i18n/routes";

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/** Icons of the "Qué necesitamos de ti" items, in the order of `homeContent[locale].requirements`. */
const requirementIcons = [
  <svg key="cadastre" {...iconProps}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>,
  <svg key="registry" {...iconProps}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
    <path d="M14 3v5h5M9 13h6M9 17h4" />
  </svg>,
  <svg key="photos" {...iconProps}>
    <path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
    <circle cx="12" cy="13" r="3.5" />
  </svg>,
  <svg key="idea" {...iconProps}>
    <path d="M9 18h6M10 21h4" />
    <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z" />
  </svg>,
];

export function ProcessSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { steps, requirements } = homeContent[locale];
  return (
    <section id={sectionId(locale, "process")} aria-labelledby="proceso-titulo">
      <div className="site-container flex flex-col gap-12 py-20 md:py-28">
        <SectionHeading id="proceso-titulo">{dict.home.processHeading}</SectionHeading>
        <ol className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-2">
              <span className="font-display text-[52px] leading-none font-extrabold text-accent">
                {index + 1}
              </span>
              <strong className="font-display text-[21px]">{step.title}</strong>
              <span className="leading-[1.55]">{step.description}</span>
              {step.duration && <span className="text-ink-muted">{step.duration}</span>}
            </li>
          ))}
        </ol>

        <aside
          aria-labelledby="proceso-requisitos-titulo"
          className="flex flex-col gap-6 rounded-card bg-surface-sand p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 id="proceso-requisitos-titulo" className="text-2xl font-extrabold">
              {dict.home.requirementsHeading}
            </h3>
            <span className="leading-normal text-ink-muted">{dict.home.requirementsNote}</span>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {requirements.map((label, index) => (
              <li key={label} className="flex items-center gap-3 rounded-lg bg-surface p-4 leading-snug">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  {requirementIcons[index]}
                </span>
                <span className="font-semibold">{label}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
