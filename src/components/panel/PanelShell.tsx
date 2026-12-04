import Link from "next/link";
import { signOutAction } from "@/app/panel/session-actions";
import { defaultLocale } from "@/i18n/config";
import { href } from "@/i18n/routes";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { SignOutButton } from "./SignOutButton";

export type PanelSection = "posts" | "new" | "leads" | "settings";

const sections: Array<{ key: PanelSection; label: string; href: string }> = [
  { key: "posts", label: "Artículos", href: "/panel" },
  { key: "new", label: "Nuevo artículo", href: "/panel/nuevo" },
  { key: "leads", label: "Solicitudes", href: "/panel/leads" },
  { key: "settings", label: "Ajustes", href: "/panel/ajustes" },
];

const linkClass =
  "flex min-h-11 items-center rounded-md px-3.5 font-semibold text-on-dark-muted no-underline hover:bg-on-dark/12 hover:text-on-dark";

type PanelShellProps = {
  /** Sidebar item to mark as the current page. */
  active?: PanelSection;
  /** Signed-in admin, shown above "Salir". */
  email: string;
  children: React.ReactNode;
};

/** Admin panel frame ("Panel del blog" mockup): dark sidebar plus a sand work area. */
export function PanelShell({ active, email, children }: PanelShellProps) {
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
        <div className="mt-4 flex flex-wrap items-center gap-x-1 gap-y-2 border-t border-on-dark/20 pt-4 lg:mt-auto lg:flex-col lg:items-stretch">
          {email && (
            <span className="min-w-0 px-3.5 text-caption break-all text-on-dark-muted">
              <span className="sr-only">Sesión iniciada como </span>
              {email}
            </span>
          )}
          <SignOutButton action={signOutAction} className={cn(linkClass, "w-full bg-transparent")} />
        </div>
      </nav>
      <main id="contenido" className="flex min-w-0 flex-1 flex-col">
        {children}
      </main>
    </div>
  );
}
