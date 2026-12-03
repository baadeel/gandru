"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { HeaderVariant } from "./navStyles";

/** Scroll distance (px) over which the overlay header fades from transparent to picón. */
const FADE_DISTANCE = 160;
/** Final opacity (%) of the picón background once fully scrolled. */
const MAX_BG_ALPHA = 94;
/** Scroll distance (px) after which the header counts as "scrolled" (shadow). */
const SCROLLED_AT = 8;

type StickyHeaderProps = {
  variant: HeaderVariant;
  children: ReactNode;
};

/**
 * Header pinned to the top while the page scrolls.
 * `overlay` (home): the picón background is tied to the scroll position, so it darkens continuously
 * with the hand instead of switching at a threshold; text stays white the whole time.
 * `solid`: white bar from the mockup that only gains a soft shadow.
 * Updates the DOM directly from one rAF per frame — no React re-render while scrolling.
 */
export function StickyHeader({ variant, children }: StickyHeaderProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const progress = Math.min(Math.max(y / FADE_DISTANCE, 0), 1);
      header.style.setProperty("--header-bg-alpha", `${(progress * MAX_BG_ALPHA).toFixed(1)}%`);
      header.dataset.scrolled = String(y > SCROLLED_AT);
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
  }, []);

  const isOverlay = variant === "overlay";

  return (
    <header
      ref={ref}
      data-scrolled="false"
      className={cn(
        "group/header z-30 border-t-6 border-t-brand",
        "transition-shadow duration-300 ease-out-strong",
        "data-[scrolled=true]:shadow-[0_8px_24px_-16px_rgb(0_0_0/0.45)]",
        isOverlay
          ? "on-dark fixed inset-x-0 top-0 bg-surface-dark/(--header-bg-alpha)"
          : "sticky top-0 border-b border-b-border bg-surface",
      )}
    >
      {children}
    </header>
  );
}
