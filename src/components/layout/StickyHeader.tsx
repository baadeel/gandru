"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { HeaderVariant } from "./navStyles";

/** Scroll distance (px) after which the header switches to its "scrolled" look. */
const SCROLL_THRESHOLD = 40;

type StickyHeaderProps = {
  variant: HeaderVariant;
  children: ReactNode;
};

/**
 * Header that stays pinned while the page scrolls.
 * `overlay` starts transparent over the home hero and fades to the solid bar once scrolled;
 * `solid` only gains a soft shadow. Exposes `data-scrolled` for `group-data-*` styling.
 */
export function StickyHeader({ variant, children }: StickyHeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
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
      data-scrolled={scrolled}
      className={cn(
        "group/header z-30 border-t-6 border-t-brand",
        "transition-[background-color,box-shadow,border-color] duration-200 ease-out-strong",
        isOverlay ? "fixed inset-x-0 top-0" : "sticky top-0 border-b border-b-border bg-surface",
        isOverlay && (scrolled ? "border-b border-b-border bg-surface" : "on-dark border-b border-b-transparent bg-transparent"),
        scrolled && "shadow-[0_8px_24px_-16px_rgb(0_0_0/0.45)]",
      )}
    >
      {children}
    </header>
  );
}
