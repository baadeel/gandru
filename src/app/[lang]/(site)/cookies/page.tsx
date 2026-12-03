import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { legalContent } from "@/content/legal";
import { resolveLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/i18n/metadata";
import { alternates } from "@/i18n/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/cookies">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  const document = legalContent[locale].documents.cookies;
  return pageMetadata({
    locale,
    paths: alternates("cookies"),
    title: document.title,
    description: document.description,
    imageAlt: dict.meta.ogImageAlt,
  });
}

export default async function CookiesPage({ params }: PageProps<"/[lang]/cookies">) {
  return <LegalPage locale={resolveLocale((await params).lang)} documentKey="cookies" />;
}
