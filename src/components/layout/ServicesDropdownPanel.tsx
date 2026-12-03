import Link from "next/link";
import { ChevronRightIcon } from "@/components/ui/icons";
import { serviceHref, services } from "@/content/services";
import { cn } from "@/lib/cn";
import { navCopy } from "./navCopy";

type ServicesDropdownPanelProps = {
  /** Link to the services overview ("Ver todos los servicios"). */
  allServicesHref: string;
  /** Slug of the service page being viewed, marked as current. */
  activeServiceSlug?: string;
};

/**
 * Body of the desktop "Servicios" dropdown (server-rendered, passed to the client `ServicesDropdown`):
 * the 6 services with a one-line summary (one column, two from `xl`), then a link to the overview.
 */
export function ServicesDropdownPanel({ allServicesHref, activeServiceSlug }: ServicesDropdownPanelProps) {
  return (
    <div className="w-90 xl:w-160">
      <ul className="grid gap-1 xl:grid-cols-2">
        {services.map((service) => {
          const isActive = service.slug === activeServiceSlug;
          return (
            <li key={service.slug}>
              <Link
                href={serviceHref(service.slug)}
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
          {navCopy.allServices}
          <ChevronRightIcon size={18} className="shrink-0" />
        </Link>
      </div>
    </div>
  );
}
