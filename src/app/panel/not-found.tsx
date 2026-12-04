import type { Metadata } from "next";
import { NotFoundView } from "@/components/layout/NotFoundView";

export const metadata: Metadata = { title: "Página no encontrada" };

/** Not-found UI for the panel's own root layout (Supabase not configured, deleted post): the Spanish site 404. */
export default function PanelNotFound() {
  return <NotFoundView locale="es" />;
}
