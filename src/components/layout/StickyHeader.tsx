"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { HeaderVariant } from "./navStyles";

/** Scroll distance (px) over which the home header fades from the hero photo to the off-white bar. */
const FADE_DISTANCE = 160;
/** Scroll distance (px) after which the header counts as "scrolled" (soft shadow). */
const SCROLLED_AT = 8;

type StickyHeaderProps = {
  variant: HeaderVariant;
  children: ReactNode;
};

/**
 * Header pinned to the top while the page scrolls; bone off-white (`surface`) on every page.
 * `overlay` (home): starts transparent over the hero photo with white text. Background and text
 * colour are both tied to the scroll position through `--header-p`, so the bar blends into the off-white
 * continuously instead of switching at a threshold. Children read the text colour from `--header-fg`.
 * `solid`: off-white from the start; only gains a soft shadow once scrolled.
 * The DOM is updated from one rAF per frame — no React re-render while scrolling.
 */
export function StickyHeader({ variant, children }: StickyHeaderProps) {
  const ref = useRef<HTMLElement>(null);
  const isOverlay = variant === "overlay";

  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      header.dataset.scrolled = String(y > SCROLLED_AT);
      if (!isOverlay) return;
      const progress = Math.min(Math.max(y / FADE_DISTANCE, 0), 1);
      header.style.setProperty("--header-p", `${(progress * 100).toFixed(1)}%`);
      // White focus rings only while the bar is still dark (over the photo).
      header.classList.toggle("on-dark", progress < 0.5);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [isOverlay]);

  return (
    <header
      ref={ref}
      data-scrolled="false"
      className={cn(
        "group/header z-30 border-t-6 border-t-brand",
        "transition-shadow duration-300 ease-out-strong",
        "data-[scrolled=true]:shadow-[0_8px_24px_-16px_rgb(0_0_0/0.45)]",
        isOverlay
          ? cn(
              "on-dark fixed inset-x-0 top-0 [--header-p:0%]",
              "border-b border-b-border/(--header-p) bg-surface/(--header-p)",
              "[--header-fg:color-mix(in_oklab,var(--color-ink)_var(--header-p),var(--color-on-dark))]",
            )
          : "sticky top-0 border-b border-b-border bg-surface",
      )}
    >
      {children}
    </header>
  );
}
