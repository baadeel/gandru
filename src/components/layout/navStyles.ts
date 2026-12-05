import { cn } from "@/lib/cn";

export type HeaderVariant = "overlay" | "solid";

/** Shared link styling for the desktop and mobile main navigation. */
export function navLinkClass(variant: HeaderVariant, isActive: boolean): string {
  return cn(
    "relative font-semibold whitespace-nowrap no-underline",
    // Accent bar under the label: drawn in from the left on hover, always shown for the current page.
    "after:absolute after:inset-x-0 after:bottom-1 after:h-[3px] after:rounded-full",
    "after:transition-transform after:duration-200 after:ease-out-strong motion-reduce:after:transition-none",
    // Over the hero photo the accent loses contrast, so the bar follows the header text colour there.
    variant === "overlay" ? "text-(--header-fg) after:bg-(--header-fg)" : "text-ink after:bg-accent",
    isActive ? "after:scale-x-100" : "after:origin-right after:scale-x-0 hover:after:origin-left hover:after:scale-x-100",
  );
}
