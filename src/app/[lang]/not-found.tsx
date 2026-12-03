import type { Metadata } from "next";
import { lang } from "next/root-params";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { resolveLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary(resolveLocale(await lang()));
  return { title: dict.notFound.metaTitle };
}

/**
 * Not-found UI of the public site, in the URL's language. It renders inside the root layout only
 * (outside the `(site)` group), so it brings its own header and footer.
 */
export default async function NotFound() {
  return <NotFoundView locale={resolveLocale(await lang())} />;
}
