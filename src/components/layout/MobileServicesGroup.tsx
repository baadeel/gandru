"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDownIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

type MobileServicesGroupProps = {
  label: string;
  /** Service rows, rendered on the server. */
  children: ReactNode;
};

/**
 * Collapsible "Servicios" row of the mobile menu: a disclosure button styled like the other rows that
 * expands the service rows below it. Always collapsed when the menu opens. Height animates with
 * `grid-template-rows: 0fr → 1fr`; collapsed content is `inert`, so its links are not focusable.
 */
export function MobileServicesGroup({ label, children }: MobileServicesGroupProps) {
  const [open, setOpen] = useState(false);
  const regionId = useId();

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={regionId}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 border-b border-border py-3 text-left",
          "font-display text-2xl leading-tight font-semibold text-ink hover:text-accent",
        )}
      >
        {label}
        <ChevronDownIcon
          size={24}
          className={cn(
            "shrink-0 text-accent transition-transform duration-200 ease-out-strong motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </button>
      <div
        id={regionId}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows] duration-200 ease-out-strong motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
    </>
  );
}
