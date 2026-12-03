import Link from "next/link";
import { Fragment } from "react";
import { cn } from "@/lib/cn";

export type BreadcrumbItem = { label: string; href?: string };

type BreadcrumbProps = {
  items: BreadcrumbItem[];
  /** Accessible name of the trail ("Ruta" / "Breadcrumb"). */
  label: string;
  /** `light` is for dark bands and photos. */
  tone?: "default" | "light";
  className?: string;
};

/** "Ruta" navigation: items with `href` are links, the rest plain text. */
export function Breadcrumb({ items, label, tone = "default", className }: BreadcrumbProps) {
  const isLight = tone === "light";
  return (
    <nav aria-label={label} className={cn("text-meta", isLight ? "text-on-dark-muted" : "text-ink-muted", className)}>
      {items.map((item, index) => (
        <Fragment key={`${item.label}-${index}`}>
          {index > 0 && " / "}
          {item.href ? (
            <Link href={item.href} className={isLight ? "text-on-dark-muted hover:text-on-dark" : undefined}>
              {item.label}
            </Link>
          ) : (
            <span aria-current={index === items.length - 1 ? "page" : undefined}>{item.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
