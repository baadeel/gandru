import { cn } from "@/lib/cn";

export type HeaderVariant = "overlay" | "solid";

/** Shared link styling for the desktop and mobile main navigation. */
export function navLinkClass(variant: HeaderVariant, isActive: boolean): string {
  return cn(
    "font-semibold",
    variant === "overlay" ? "text-on-dark" : "text-ink",
    isActive ? "underline decoration-accent decoration-3 underline-offset-8" : "no-underline",
  );
}

/** Overlay header text turns to ink once the header becomes solid on scroll (see StickyHeader). */
export const onScrollInk =
  "transition-colors duration-200 ease-out-strong group-data-[scrolled=true]/header:text-ink";
