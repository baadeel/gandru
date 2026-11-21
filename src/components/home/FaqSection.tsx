import { SectionHeading } from "@/components/ui/SectionHeading";

const faqs = [
  { question: "¿Se puede legalizar una construcción antigua en suelo rústico?", answer: "[Respuesta]" },
  { question: "¿Qué puedo construir en mi finca rústica?", answer: "[Respuesta]" },
  { question: "¿Cuánto tarda la licencia de una nave agrícola?", answer: "[Respuesta]" },
  { question: "¿Qué ayudas hay para modernizar mi explotación?", answer: "[Respuesta]" },
];

export function FaqSection() {
  return (
    <section aria-labelledby="faq-titulo" className="bg-surface-sand">
      <div className="site-container flex flex-wrap gap-14 py-20 md:py-28">
        <SectionHeading id="faq-titulo" className="min-w-0 flex-[1_1_300px]">
          Preguntas frecuentes
        </SectionHeading>
        <div className="flex min-w-0 flex-[2_1_560px] flex-col gap-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="rounded-lg bg-surface px-6 py-5">
              <summary className="min-h-7 cursor-pointer font-display text-xl font-bold">{faq.question}</summary>
              <p className="mt-3 leading-[1.6]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
