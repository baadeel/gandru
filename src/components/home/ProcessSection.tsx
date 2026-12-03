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

const requirements = [
  "Referencia catastral de la finca",
  "Nota simple del Registro",
  "Fotos de la finca y de lo construido",
  "Una idea de lo que quieres hacer",
];

export function ProcessSection() {
  return (
    <section id="proceso" aria-labelledby="proceso-titulo">
      <div className="site-container flex flex-col gap-12 py-20 md:py-28">
        <SectionHeading id="proceso-titulo">Cómo trabajo</SectionHeading>
        <ol className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-2">
              <span className="font-display text-[52px] leading-none font-extrabold text-accent">
                {index + 1}
              </span>
              <strong className="font-display text-[21px]">{step.title}</strong>
              <span className="leading-[1.55]">{step.description}</span>
              <span className="text-ink-muted">{step.duration}</span>
            </li>
          ))}
        </ol>

        <aside
          aria-labelledby="proceso-requisitos-titulo"
          className="grid gap-x-12 gap-y-4 rounded-card bg-surface-sand p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-center"
        >
          <div className="flex flex-col gap-2">
            <h3 id="proceso-requisitos-titulo" className="text-2xl font-extrabold">
              Qué necesito de ti
            </h3>
            <span className="leading-normal text-ink-muted">Si te falta algo, lo pedimos juntos.</span>
          </div>
          <ul className="grid list-disc gap-x-10 pl-5 leading-[1.9] sm:grid-cols-2">
            {requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
