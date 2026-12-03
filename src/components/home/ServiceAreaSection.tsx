import { MapPinIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export function ServiceAreaSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section aria-labelledby="donde" className="bg-surface-sand">
      <div className="site-container flex flex-col gap-9 py-20 md:py-28">
        <div className="flex max-w-[760px] flex-col gap-3">
          <SectionHeading id="donde">{dict.home.areaHeading}</SectionHeading>
          <p className="text-lead leading-[1.6] text-ink-muted">{dict.home.areaIntro}</p>
        </div>
        {/* Zone cards stand in for a map; a real map image of Tenerife can replace or sit beside them later. */}
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {homeContent[locale].regions.map((region) => (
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
