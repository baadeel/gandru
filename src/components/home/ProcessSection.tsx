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
      <div className="site-container flex flex-wrap gap-14 py-20 md:py-28">
        <div className="flex min-w-0 flex-[3_1_560px] flex-col gap-9">
          <SectionHeading id="proceso-titulo">Cómo trabajo</SectionHeading>
          <ol className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-8 gap-y-9">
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
        </div>

        <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-3.5 self-start rounded-card bg-surface p-8">
          <h3 className="text-2xl font-extrabold">Qué necesito de ti</h3>
          <ul className="list-disc pl-5 leading-[1.9]">
            {requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <span className="leading-normal text-ink-muted">Si te falta algo, lo pedimos juntos.</span>
        </aside>
      </div>
    </section>
  );
}
