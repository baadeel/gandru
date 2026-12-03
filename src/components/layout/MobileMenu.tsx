"use client";

import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { NavItem, NavKey } from "@/content/navigation";
import { cn } from "@/lib/cn";
import { navLinkClass, onScrollInk, type HeaderVariant } from "./navStyles";

type MobileMenuProps = {
  items: NavItem[];
  cta: { label: string; href: string };
  variant: HeaderVariant;
  activeKey?: NavKey;
};

/** Collapsible main navigation for viewports below the `lg` breakpoint. */
export function MobileMenu({ items, cta, variant, activeKey }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const close = () => setOpen(false);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") close();
  };

  return (
    <>
      <button
        type="button"
        className={cn(
          "inline-flex size-12 items-center justify-center rounded-md lg:hidden",
          variant === "overlay" ? cn("text-on-dark", onScrollInk) : "text-ink",
        )}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      <nav
        id={panelId}
        aria-label="Principal"
        hidden={!open}
        onKeyDown={onKeyDown}
        className={cn(
          "basis-full rounded-card p-5 lg:hidden",
          variant === "overlay" ? "bg-surface-dark/95" : "border border-border bg-surface",
        )}
      >
        <ul className="flex flex-col gap-1">
          {items.map((item) => {
            const isActive = item.key === activeKey;
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn("flex min-h-12 items-center", navLinkClass(variant, isActive))}
                  onClick={close}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <ButtonLink href={cta.href} className="mt-4 w-full" onClick={close}>
          {cta.label}
        </ButtonLink>
      </nav>
    </>
  );
}
