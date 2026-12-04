import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";
import { locales, openGraphLocales, resolveLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { htmlClassName } from "@/lib/fonts";
import "../globals.css";

/** Both languages are prerendered; Proxy answers 404 for any other prefix before rendering. */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: site.name, template: `%s · ${site.name}` },
    description: dict.meta.siteDescription,
    ...(site.indexing ? {} : { robots: { index: false, follow: false } }),
    openGraph: {
      type: "website",
      locale: openGraphLocales[locale],
      siteName: site.name,
      title: site.name,
      description: dict.meta.siteDescription,
      images: [{ url: "/images/costa-norte-tenerife.jpg", alt: dict.meta.ogImageAlt }],
    },
  };
}

/** `viewport-fit=cover` lets `env(safe-area-inset-*)` paddings clear the notch and home indicator. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/**
 * Root layout of the public site. `lang` is a root parameter, so `<html lang>` follows the URL
 * (`/es/…`, `/en/…`). The blog panel has its own root layout (`src/app/admin/layout.tsx`).
 */
export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return (
    <html lang={locale} data-scroll-behavior="smooth" className={htmlClassName}>
      <body className="flex min-h-full flex-col">
        <a
          href="#contenido"
          className="sr-only z-50 bg-surface px-4 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          {dict.common.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
