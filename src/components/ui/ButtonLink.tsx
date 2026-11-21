import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary";
};

const base =
  "inline-flex min-h-12 items-center justify-center rounded-md text-body font-semibold whitespace-nowrap no-underline";

const variants = {
  primary: "bg-brand px-6 text-on-dark hover:bg-brand-hover active:bg-brand-active",
  secondary:
    "border-2 border-accent px-[22px] text-accent hover:bg-accent-soft active:border-accent-hover active:bg-accent-soft active:text-accent-hover",
} as const;

/** Button look shared by links and `<button>`s ("btn-primario" / "btn-secundario"). */
export function buttonClassName(variant: keyof typeof variants = "primary", className?: string): string {
  return cn(
    base,
    variants[variant],
    "cursor-pointer disabled:cursor-not-allowed disabled:border-disabled disabled:bg-disabled disabled:text-disabled-ink",
    className,
  );
}

/** A link styled as a button ("btn-primario" / "btn-secundario" in the mockup). */
export function ButtonLink({ variant = "primary", className, ...props }: ButtonLinkProps) {
  return <Link className={cn(base, variants[variant], className)} {...props} />;
}
