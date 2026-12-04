import type { Metadata } from "next";
import { htmlClassName } from "@/lib/fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: { default: "Panel", template: "%s · Panel" },
  robots: { index: false, follow: false },
};

/** The panel renders per request (auth cookies, editable data): opt it out of static shell validation. */
export const instant = false;

/** Root layout of the admin panel: unprefixed, Spanish-only and outside the public `[lang]` site. */
export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="es" className={htmlClassName}>
      <body className="flex min-h-full flex-col">
        <a
          href="#contenido"
          className="sr-only z-50 bg-surface px-4 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
