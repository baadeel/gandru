import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { legalDocuments } from "@/content/legal";

const legalDocument = legalDocuments["aviso-legal"];

export const metadata: Metadata = {
  title: legalDocument.title,
  description: legalDocument.description,
  alternates: { canonical: "/aviso-legal" },
};

export default function AvisoLegalPage() {
  return <LegalPage document={legalDocument} />;
}
