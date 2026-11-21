import { site } from "@/content/site";

const credentials = [
  { term: "Colegiación", detail: `Ingeniero Agrícola nº ${site.licenseNumber}` },
  { term: "Ámbito", detail: "Toda la isla de Tenerife" },
];

export function CredentialsBand() {
  return (
    <section aria-label="Credenciales" className="bg-surface-sand">
      <dl className="site-container flex flex-wrap justify-center gap-x-10 gap-y-5 py-8">
        {credentials.map((item) => (
          <div key={item.term} className="w-[260px] max-w-full">
            <dt className="text-meta text-ink-muted">{item.term}</dt>
            <dd className="mt-1 text-lg font-bold">{item.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
