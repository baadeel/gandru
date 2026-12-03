import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Consulta y visita a la finca",
    description: "Vemos juntos la parcela y lo que quieres hacer.",
    duration: "[1 semana]",
  },
  {
    title: "Estudio previo",
    description: "Qué permite el planeamiento en tu parcela, antes de que inviertas.",
    duration: "[1–2 semanas]",
  },
  {
    title: "Proyecto",
    description: "Memoria, planos y presupuesto, firmados.",
    duration: "[2–4 semanas]",
  },
  {
    title: "Tramitación",
    description: "Presento y sigo el expediente hasta la resolución.",
    duration: "[Según Ayuntamiento y Cabildo]",
  },
];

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

const requirements = [
  {
    label: "Referencia catastral de la finca",
    icon: (
      <svg {...iconProps}>
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
    ),
  },
  {
    label: "Nota simple del Registro",
    icon: (
      <svg {...iconProps}>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
        <path d="M14 3v5h5M9 13h6M9 17h4" />
      </svg>
    ),
  },
  {
    label: "Fotos de la finca y de lo construido",
    icon: (
      <svg {...iconProps}>
        <path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
        <circle cx="12" cy="13" r="3.5" />
      </svg>
    ),
  },
  {
    label: "Una idea de lo que quieres hacer",
    icon: (
      <svg {...iconProps}>
        <path d="M9 18h6M10 21h4" />
        <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z" />
      </svg>
    ),
  },
];

export function ProcessSection() {
  return (
    <section id="proceso" aria-labelledby="proceso-titulo" className="on-dark bg-surface-dark text-on-dark">
      <div className="site-container flex flex-col gap-12 py-20 md:py-28">
        <SectionHeading id="proceso-titulo">Cómo trabajo</SectionHeading>
        <ol className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-2 border-t border-on-dark/15 pt-5">
              <span className="font-display text-[52px] leading-none font-extrabold text-accent-on-dark">
                {index + 1}
              </span>
              <strong className="font-display text-[21px]">{step.title}</strong>
              <span className="leading-[1.55] text-on-dark-muted">{step.description}</span>
              <span className="text-meta font-semibold text-on-dark-muted">{step.duration}</span>
            </li>
          ))}
        </ol>

        <aside
          aria-labelledby="proceso-requisitos-titulo"
          className="flex flex-col gap-6 rounded-card border border-on-dark/15 bg-on-dark/5 p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 id="proceso-requisitos-titulo" className="text-2xl font-extrabold">
              Qué necesito de ti
            </h3>
            <span className="leading-normal text-on-dark-muted">Si te falta algo, lo pedimos juntos.</span>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {requirements.map((item) => (
              <li key={item.label} className="flex items-center gap-3 rounded-lg bg-surface p-4 leading-snug text-ink">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  {item.icon}
                </span>
                <span className="font-semibold">{item.label}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
