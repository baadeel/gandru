import { cn } from "@/lib/cn";

export type HeaderVariant = "overlay" | "solid";

/** Shared link styling for the desktop and mobile main navigation. */
export function navLinkClass(variant: HeaderVariant, isActive: boolean): string {
  return cn(
    "font-semibold",
    variant === "overlay" ? "text-(--header-fg)" : "text-ink",
    isActive ? "underline decoration-accent decoration-3 underline-offset-8" : "no-underline",
  );
}
