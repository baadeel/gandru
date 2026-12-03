import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { legalContent } from "@/content/legal";
import { resolveLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/i18n/metadata";
import { alternates } from "@/i18n/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  const document = legalContent[locale].documents.privacy;
  return pageMetadata({
    locale,
    paths: alternates("privacy"),
    title: document.title,
    description: document.description,
    imageAlt: dict.meta.ogImageAlt,
  });
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  return <LegalPage locale={resolveLocale((await params).lang)} documentKey="privacy" />;
}
