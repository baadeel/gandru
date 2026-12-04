"use client";

import {
  useEffect,
  useId,
  useReducer,
  useRef,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { ChevronDownIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { navLinkClass, type HeaderVariant } from "./navStyles";
import { closedDropdown, dropdownReducer, HOVER_CLOSE_DELAY_MS } from "./servicesDropdownState";

type ServicesDropdownProps = {
  label: string;
  variant: HeaderVariant;
  /** Marks the button with the active underline (service pages). */
  isActive: boolean;
  /** Panel body (service links), rendered on the server. */
  children: ReactNode;
  /** Optional icon before the label (e.g. a globe for the language picker). */
  icon?: ReactNode;
  /** Accessible name when the visible label alone is not enough ("Idioma: Español"). */
  ariaLabel?: string;
  /** Panel edge aligned with the button: `start` (default) or `end` for the right end of the header. */
  align?: "start" | "end";
};

const HOVER_QUERY = "(hover: hover)";

/**
 * Desktop "Servicios" disclosure: a button (`aria-expanded`/`aria-controls`) and a panel of links, not an
 * ARIA menu, so Tab walks the links naturally. Opens on click, or on mouse hover on hover-capable devices
 * (closing after `HOVER_CLOSE_DELAY_MS` once the pointer leaves). Closes on Escape (focus back to the
 * button), a click outside, focus leaving the group, or any link followed.
 * The panel stays mounted (closed it is `display: none` + `inert`) and animates with `@starting-style`.
 */
export function ServicesDropdown({ label, variant, isActive, children, icon, ariaLabel, align = "start" }: ServicesDropdownProps) {
  const [state, dispatch] = useReducer(dropdownReducer, closedDropdown);
  const panelId = useId();
  const groupRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  const clearHoverTimer = () => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = undefined;
  };

  useEffect(() => clearHoverTimer, []);

  useEffect(() => {
    if (!state.open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const focusInside = groupRef.current?.contains(document.activeElement) ?? false;
      dispatch("dismiss");
      if (focusInside) buttonRef.current?.focus();
    };
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (!groupRef.current?.contains(event.target as Node)) dispatch("dismiss");
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [state.open]);

  const isHoverPointer = (event: PointerEvent) =>
    event.pointerType === "mouse" && window.matchMedia(HOVER_QUERY).matches;

  const onPointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (!isHoverPointer(event)) return;
    clearHoverTimer();
    dispatch("hoverStart");
  };

  const onPointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (!isHoverPointer(event)) return;
    clearHoverTimer();
    hoverTimer.current = window.setTimeout(() => dispatch("hoverEnd"), HOVER_CLOSE_DELAY_MS);
  };

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget as Node | null;
    if (next && !event.currentTarget.contains(next)) dispatch("dismiss");
  };

  // Any link in the panel navigates away, so close it.
  const onPanelClick = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest("a")) {
      clearHoverTimer();
      dispatch("dismiss");
    }
  };

  return (
    <div ref={groupRef} className="relative" onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave} onBlur={onBlur}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={state.open}
        aria-controls={panelId}
        aria-label={ariaLabel}
        onClick={() => dispatch("toggle")}
        className={cn("inline-flex min-h-11 cursor-pointer items-center gap-1.5", navLinkClass(variant, isActive))}
      >
        {icon}
        {label}
        <ChevronDownIcon
          size={16}
          strokeWidth={2.2}
          className={cn(
            "shrink-0 transition-transform duration-160 ease-out-strong motion-reduce:transition-none",
            state.open && "rotate-180",
          )}
        />
      </button>

      <div
        id={panelId}
        data-state={state.open ? "open" : "closed"}
        inert={!state.open}
        onClick={onPanelClick}
        className={cn(
          "absolute top-full z-40 mt-2 hidden",
          align === "end" ? "right-0 origin-top-right" : "-left-5 origin-top",
          "rounded-card border border-border bg-surface p-2 text-ink shadow-[0_16px_40px_-16px_rgb(0_0_0/0.35)]",
          // The home header carries `.on-dark` (white focus rings); the panel is light, so restore the accent ring.
          "[&_:focus-visible]:outline-accent",
          "data-[state=open]:block",
          // Open values are the base so the single-class `starting:` rules win on entry (see MobileMenu).
          "data-[state=closed]:opacity-0 starting:opacity-0",
          "motion-safe:data-[state=closed]:translate-y-1 motion-safe:data-[state=closed]:scale-98",
          "motion-safe:starting:translate-y-1 motion-safe:starting:scale-98",
          "transition-[opacity,translate,scale,display] transition-discrete duration-160 ease-out-strong data-[state=closed]:duration-120",
        )}
      >
        {children}
      </div>
    </div>
  );
}
