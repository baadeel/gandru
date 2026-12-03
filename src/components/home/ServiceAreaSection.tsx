import { MapPinIcon } from "@/components/ui/icons";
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
        {/* Zone cards stand in for a map; a real map image of Tenerife can replace or sit beside them later. */}
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {regions.map((region) => (
            <li key={region.name} className="flex flex-col gap-3 rounded-card bg-surface p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <MapPinIcon size={20} />
                </span>
                <h3 className="text-xl leading-tight font-extrabold text-accent">{region.name}</h3>
              </div>
              <p className="text-meta leading-[1.65] text-ink-muted">{region.municipalities}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
