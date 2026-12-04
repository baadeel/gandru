"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Fragment, useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { focusTrapTarget } from "./focusTrap";
import type { HeaderVariant } from "./navStyles";

type MobileMenuProps = {
  /** Wordmark shown in the menu's top row (links home). */
  siteName: string;
  /** Logo second line ("Ingeniería agrícola"). */
  siteTagline: string;
  /** Home page of the current language. */
  homeHref: string;
  /** Button and dialog names in the current language. */
  labels: { openMenu: string; closeMenu: string; dialogLabel: string };
  variant: HeaderVariant;
  /** Menu body (service links, main links, contact block), rendered on the server. */
  children: ReactNode;
};

/** Matches Tailwind's `lg` breakpoint, from which the desktop navigation takes over. */
const DESKTOP_QUERY = "(min-width: 64rem)";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen main navigation for viewports below `lg`. The dialog stays in the DOM (closed it is
 * `display: none`) and fades/slides in with `@starting-style`;
 * `transition-discrete` keeps it displayed until the exit transition ends.
 * While open: body scroll is locked, focus is trapped, Escape (anywhere) or any link closes it, and it
 * closes itself if the viewport is or grows to `lg` (it never stays open, or locks scroll, at desktop width). Focus moves to the close button and returns to the hamburger.
 */
export function MobileMenu({ siteName, siteTagline, homeHref, labels: copy, variant, children }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  // Bumped on every open so the body remounts and the services group starts collapsed.
  const [generation, setGeneration] = useState(0);
  const dialogId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const close = () => setOpen(false);
  const openMenu = () => {
    // The hamburger is hidden from `lg`, but a programmatic click must not open the (hidden) dialog there.
    if (window.matchMedia(DESKTOP_QUERY).matches) return;
    setGeneration((value) => value + 1);
    setOpen(true);
  };

  useEffect(() => {
    if (open) {
      const desktop = window.matchMedia(DESKTOP_QUERY);
      const closeAtDesktop = () => {
        if (desktop.matches) setOpen(false);
      };
      // Opened at `lg` (the dialog is `display: none` there): close right away, before locking scroll.
      if (desktop.matches) {
        closeAtDesktop();
        return;
      }
      wasOpen.current = true;
      closeButtonRef.current?.focus();
      const { body } = document;
      const previousOverflow = body.style.overflow;
      body.style.overflow = "hidden";
      // Escape is handled on the document so it closes the menu even when focus is outside the dialog.
      const onDocumentKeyDown = (event: globalThis.KeyboardEvent) => {
        if (event.key === "Escape") setOpen(false);
      };
      desktop.addEventListener("change", closeAtDesktop);
      document.addEventListener("keydown", onDocumentKeyDown);
      return () => {
        body.style.overflow = previousOverflow;
        desktop.removeEventListener("change", closeAtDesktop);
        document.removeEventListener("keydown", onDocumentKeyDown);
      };
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      openButtonRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !dialogRef.current) return;
    // Links inside the collapsed services group are `inert`, so they are skipped.
    const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (element) => !element.closest("[inert]"),
    );
    const index = focusable.indexOf(document.activeElement as HTMLElement);
    const target = focusTrapTarget(index, focusable.length, event.shiftKey);
    if (target === null) return;
    event.preventDefault();
    focusable[target].focus();
  };

  // Any link inside the menu (service rows, main links, contact buttons) closes it.
  const onClick = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest("a")) close();
  };

  return (
    <>
      <button
        ref={openButtonRef}
        type="button"
        className={cn(
          "inline-flex size-12 items-center justify-center rounded-md lg:hidden",
          variant === "overlay" ? "text-(--header-fg)" : "text-ink",
        )}
        aria-expanded={open}
        aria-controls={dialogId}
        aria-label={copy.openMenu}
        onClick={openMenu}
      >
        <MenuIcon size={28} strokeWidth={2} />
      </button>

      <div
        ref={dialogRef}
        id={dialogId}
        role="dialog"
        aria-modal="true"
        aria-label={copy.dialogLabel}
        data-state={open ? "open" : "closed"}
        inert={!open}
        onKeyDown={onKeyDown}
        onClick={onClick}
        className={cn(
          "fixed inset-0 z-40 hidden h-dvh flex-col overflow-y-auto overscroll-contain bg-surface text-ink",
          // The home header carries `.on-dark` (white focus rings); the menu is light, so restore the accent ring.
          "[&_:focus-visible]:outline-accent",
          "max-lg:data-[state=open]:flex",
          // Open values are the base so the single-class `starting:` rules (same specificity, later in the
          // stylesheet) win on entry; a `[data-state=open]` selector would outrank them.
          "data-[state=closed]:opacity-0 motion-safe:data-[state=closed]:translate-y-2",
          "starting:opacity-0 motion-safe:starting:translate-y-2",
          "transition-[opacity,translate,display] transition-discrete duration-220 ease-out-strong data-[state=closed]:duration-160",
        )}
      >
        <div className="sticky top-0 z-10 border-t-6 border-b border-t-brand border-b-border bg-surface">
          <div className="site-container flex items-center justify-between gap-4 py-[18px]">
            <Link href={homeHref} aria-label={siteName} className="no-underline">
              <Logo name={siteName} tagline={siteTagline} tone="ink" />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              className="inline-flex size-12 items-center justify-center rounded-md text-ink"
              aria-label={copy.closeMenu}
              onClick={close}
            >
              <CloseIcon size={28} strokeWidth={2} />
            </button>
          </div>
        </div>
        <Fragment key={generation}>{children}</Fragment>
      </div>
    </>
  );
}
