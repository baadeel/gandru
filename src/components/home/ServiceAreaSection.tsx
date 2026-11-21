import { SectionHeading } from "@/components/ui/SectionHeading";

const regions = [
  {
    name: "Norte",
    municipalities:
      "La Orotava, Los Realejos, Puerto de la Cruz, Icod de los Vinos, Garachico, La Guancha, San Juan de la Rambla, Los Silos, Buenavista del Norte y El Tanque",
  },
  {
    name: "Área metropolitana y nordeste",
    municipalities:
      "La Laguna, Santa Cruz de Tenerife, Tegueste, Tacoronte, El Sauzal, La Matanza, La Victoria, Santa Úrsula y El Rosario",
  },
  {
    name: "Valle de Güímar",
    municipalities: "Güímar, Arafo y Candelaria",
  },
  {
    name: "Sur y oeste",
    municipalities:
      "Granadilla de Abona, Arona, San Miguel de Abona, Adeje, Guía de Isora, Santiago del Teide, Vilaflor, Arico y Fasnia",
  },
];

export function ServiceAreaSection() {
  return (
    <section aria-labelledby="donde" className="bg-surface-sand">
      <div className="site-container flex flex-col gap-9 py-20 md:py-28">
        <div className="flex max-w-[760px] flex-col gap-3">
          <SectionHeading id="donde">Dónde trabajo</SectionHeading>
          <p className="text-lead leading-[1.6] text-ink-muted">
            En toda la isla. Trámites con el Cabildo de Tenerife y los 31 ayuntamientos.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-10 gap-y-8">
          {regions.map((region) => (
            <div key={region.name} className="flex flex-col gap-2">
              <h3 className="text-[22px] font-extrabold text-accent">{region.name}</h3>
              <p className="leading-[1.7]">{region.municipalities}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
