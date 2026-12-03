import Link from "next/link";
import { ChevronRightIcon } from "@/components/ui/icons";
import { getServices, type ServiceId } from "@/content/services";
import type { Locale } from "@/i18n/config";
import { href } from "@/i18n/routes";
import { cn } from "@/lib/cn";

type ServicesDropdownPanelProps = {
  locale: Locale;
  /** "Ver todos los servicios" in the current language. */
  allServicesLabel: string;
  /** Link to the services overview. */
  allServicesHref: string;
  /** Service page being viewed, marked as current. */
  activeServiceId?: ServiceId;
};

/**
 * Body of the desktop "Servicios" dropdown (server-rendered, passed to the client `ServicesDropdown`):
 * the 6 services with a one-line summary (one column, two from `xl`), then a link to the overview.
 */
export function ServicesDropdownPanel({ locale, allServicesLabel, allServicesHref, activeServiceId }: ServicesDropdownPanelProps) {
  return (
    <div className="w-90 xl:w-160">
      <ul className="grid gap-1 xl:grid-cols-2">
        {getServices(locale).map((service) => {
          const isActive = service.id === activeServiceId;
          return (
            <li key={service.id}>
              <Link
                href={href(locale, "service", { slug: service.slug })}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex min-h-11 flex-col justify-center gap-0.5 rounded-md px-3 py-2.5 no-underline",
                  "transition-colors duration-160 ease-out-strong hover:bg-surface-sand motion-reduce:transition-none",
                  isActive && "bg-accent-soft",
                )}
              >
                <span className={cn("font-semibold", isActive ? "text-accent" : "text-ink")}>{service.name}</span>
                {service.summary && <span className="truncate text-meta text-ink-muted">{service.summary}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-2 border-t border-border pt-2">
        <Link
          href={allServicesHref}
          className={cn(
            "flex min-h-11 items-center justify-between gap-2 rounded-md px-3 font-semibold text-accent no-underline",
            "transition-colors duration-160 ease-out-strong hover:bg-surface-sand hover:text-accent motion-reduce:transition-none",
          )}
        >
          {allServicesLabel}
          <ChevronRightIcon size={18} className="shrink-0" />
        </Link>
      </div>
    </div>
  );
}
