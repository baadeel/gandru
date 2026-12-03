import type { Metadata } from "next";
import { headers } from "next/headers";
import { Suspense } from "react";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { defaultLocale, resolveLocale } from "@/i18n/config";
import { NOT_FOUND_LOCALE_HEADER } from "@/i18n/request-routing";
import { htmlClassName } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Página no encontrada · Page not found",
  robots: { index: false, follow: false },
};

/** The language Proxy resolved for the missing URL (`/en/…` → English); a request-time hole. */
async function LocalizedNotFound() {
  const locale = resolveLocale((await headers()).get(NOT_FOUND_LOCALE_HEADER) ?? undefined);
  return (
    <div lang={locale} className="flex flex-1 flex-col">
      <NotFoundView locale={locale} />
    </div>
  );
}

/**
 * 404 document for unmatched URLs and every Proxy 404 (unknown locale, foreign or unknown segment,
 * unknown service, disabled panel). Next serves it with a real 404 status and full HTML, which a
 * thrown `notFound()` under `app/[lang]` cannot do with Cache Components (error shell + RSC payload).
 * The shell is static, so `<html lang>` is the default language; the body carries the request's `lang`.
 */
export default function GlobalNotFound() {
  return (
    <html lang={defaultLocale} data-scroll-behavior="smooth" className={htmlClassName}>
      <body className="flex min-h-full flex-col">
        <Suspense>
          <LocalizedNotFound />
        </Suspense>
      </body>
    </html>
  );
}
