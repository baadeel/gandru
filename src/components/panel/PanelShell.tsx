import Link from "next/link";
import { defaultLocale } from "@/i18n/config";
import { href } from "@/i18n/routes";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

export type PanelSection = "posts" | "new";

const sections: Array<{ key: PanelSection; label: string; href: string }> = [
  { key: "posts", label: "Artículos", href: "/panel" },
  { key: "new", label: "Nuevo artículo", href: "/panel/nuevo" },
];

const linkClass =
  "flex min-h-11 items-center rounded-md px-3.5 font-semibold text-on-dark-muted no-underline hover:bg-on-dark/12 hover:text-on-dark";

type PanelShellProps = {
  /** Sidebar item to mark as the current page. */
  active?: PanelSection;
  children: React.ReactNode;
};

/** Blog panel frame ("Panel del blog" mockup): dark sidebar plus a sand work area. */
export function PanelShell({ active, children }: PanelShellProps) {
  return (
    <div className="flex flex-1 flex-col bg-surface-sand lg:flex-row">
      <nav
        aria-label="Panel"
        className="on-dark flex flex-col gap-1 bg-surface-dark px-3.5 py-6 lg:w-[270px] lg:flex-none"
      >
        <strong className="px-3.5 pb-[22px] font-display text-xl text-on-dark">{site.name}</strong>
        <div className="flex flex-wrap gap-1 lg:flex-col">
          {sections.map((section) => {
            const isActive = section.key === active;
            return (
              <Link
                key={section.key}
                href={section.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(linkClass, isActive && "bg-surface text-accent hover:bg-surface hover:text-accent")}
              >
                {section.label}
              </Link>
            );
          })}
          <Link href={href(defaultLocale, "home")} className={cn(linkClass, "lg:mt-6")}>
            Ver la web
          </Link>
        </div>
        <p className="mt-4 px-3.5 text-caption leading-normal text-on-dark-muted lg:mt-auto">
          Modo desarrollo: los artículos se guardan en la memoria del servidor y los cambios se pierden al
          reiniciarlo.
        </p>
      </nav>
      <main id="contenido" className="flex min-w-0 flex-1 flex-col">
        {children}
      </main>
    </div>
  );
}

type PanelTopBarProps = {
  /** Breadcrumb-like trail, e.g. "Artículos / Nuevo artículo". */
  trail: React.ReactNode;
  /** Short save status announced to screen readers. */
  status?: string;
  actions?: React.ReactNode;
};

/** White bar above the work area with the trail, save status and main actions. */
export function PanelTopBar({ trail, status, actions }: PanelTopBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-5 py-4 sm:px-8">
      <span className="text-ink-muted">
        {trail}
        <span role="status" className="ml-2.5 font-bold text-ink">
          {status}
        </span>
      </span>
      {actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
    </div>
  );
}
