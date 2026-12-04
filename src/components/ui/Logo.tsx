import { cn } from "@/lib/cn";

type LogoTone = "ink" | "onDark" | "header";

type LogoProps = {
  /** Brand name, uppercased and tracked by the wordmark. */
  name: string;
  /** Optional second line under a hairline rule ("Ingeniería agrícola · Tenerife"). */
  tagline?: string;
  /**
   * `ink`: dark on light surfaces. `onDark`: white on picón or photos.
   * `header`: follows the home header fade (`--header-fg` / `--header-p`).
   */
  tone?: LogoTone;
  className?: string;
};

/** Inner contour colour per tone; the outer contours use the text colour. */
const accentByTone: Record<LogoTone, string> = {
  ink: "[--logo-accent:var(--color-brand)]",
  onDark: "[--logo-accent:var(--color-accent-on-dark)]",
  header:
    "[--logo-accent:color-mix(in_oklab,var(--color-brand)_var(--header-p,100%),var(--color-accent-on-dark))]",
};

const textByTone: Record<LogoTone, string> = {
  ink: "text-ink",
  onDark: "text-on-dark",
  header: "text-(--header-fg)",
};

/** "Curvas de nivel" symbol: three contour lines of a topographic plan, the inner one in toba. */
export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable={false}
      className={cn("shrink-0", className)}
    >
      <path d="M24 6c10 0 18 6 18 16s-7 20-18 20S6 35 6 25 13 6 24 6z" stroke="currentColor" strokeWidth="2.4" />
      <path d="M24 13c7 0 12 4 12 10s-5 13-12 13-12-5-12-11 5-12 12-12z" stroke="currentColor" strokeWidth="2.4" />
      <path
        d="M24.5 19.5c3.5 0 6 2 6 5s-2.5 6-6 6-6-2.5-6-5.5 2.5-5.5 6-5.5z"
        stroke="var(--logo-accent, var(--color-brand))"
        strokeWidth="2.8"
      />
    </svg>
  );
}

/** Symbol + uppercase tracked wordmark (technical-plan style), optionally with the tagline line. */
export function Logo({ name, tagline, tone = "ink", className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", textByTone[tone], accentByTone[tone], className)}>
      <LogoMark size={tagline ? 44 : 38} />
      <span className="flex flex-col">
        <span className="font-display text-[17px] leading-none font-bold tracking-[0.07em] whitespace-nowrap uppercase">
          {name}
        </span>
        {tagline && (
          <>
            <span aria-hidden="true" className="my-2 block h-px bg-current opacity-35" />
            <span className="text-[11px] leading-none font-semibold tracking-[0.2em] whitespace-nowrap uppercase opacity-80">
              {tagline}
            </span>
          </>
        )}
      </span>
    </span>
  );
}
