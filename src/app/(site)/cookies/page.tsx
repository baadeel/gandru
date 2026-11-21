import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { legalDocuments } from "@/content/legal";

const legalDocument = legalDocuments["cookies"];

export const metadata: Metadata = {
  title: legalDocument.title,
  description: legalDocument.description,
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return <LegalPage document={legalDocument} />;
}
