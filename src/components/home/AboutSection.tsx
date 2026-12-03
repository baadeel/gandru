import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

const facts = [
  { term: "Colegio profesional", detail: "[Colegio y nº]" },
  { term: "Formación", detail: "[Titulación]" },
];

export function AboutSection() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-titulo" className="bg-surface-sand">
      <div className="site-container flex flex-wrap items-center gap-16 py-20 md:py-28">
        {/* Placeholder until the client provides a real portrait. */}
        <div className="flex h-[500px] max-w-[440px] min-w-0 flex-[1_1_320px] items-center justify-center rounded-card border-2 border-dashed border-border-field bg-surface p-4 text-center text-meta text-ink-muted">
          [Foto real del ingeniero en una finca de Tenerife]
        </div>

        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
          <SectionHeading id="sobre-mi-titulo">Quién firma tus proyectos</SectionHeading>
          <p className="font-display text-2xl font-bold">[Nombre], Ingeniero Agrícola</p>
          <p className="text-lead leading-[1.6]">
            [Dos o tres líneas en primera persona: formación, relación con el campo de Tenerife y por qué
            se dedica a esto.]
          </p>
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-x-8 gap-y-3.5">
            {facts.map((fact) => (
              <div key={fact.term}>
                <dt className="text-meta text-ink-muted">{fact.term}</dt>
                <dd className="mt-0.5 font-bold">{fact.detail}</dd>
              </div>
            ))}
          </dl>
          <TextLink href="/quien-soy" className="self-start text-lg">
            Conoce mi trayectoria
          </TextLink>
        </div>
      </div>
    </section>
  );
}
