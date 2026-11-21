import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { legalDocuments } from "@/content/legal";

const legalDocument = legalDocuments["privacidad"];

export const metadata: Metadata = {
  title: legalDocument.title,
  description: legalDocument.description,
  alternates: { canonical: "/privacidad" },
};

export default function PrivacidadPage() {
  return <LegalPage document={legalDocument} />;
}
