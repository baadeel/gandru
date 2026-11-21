import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type TextLinkProps = ComponentProps<typeof Link> & {
  /** `light` is for dark bands and photos ("enlace-claro" in the mockup). */
  tone?: "default" | "light";
};

const tones = {
  default: "text-accent underline-offset-4 hover:text-ink",
  light: "text-on-dark underline-offset-[5px] hover:text-on-dark-muted",
} as const;

/** Standalone underlined text link ("enlace" in the mockup). */
export function TextLink({ tone = "default", className, ...props }: TextLinkProps) {
  return <Link className={cn("font-semibold underline", tones[tone], className)} {...props} />;
}
