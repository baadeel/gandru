import type { Metadata } from "next";
import { LeadList } from "@/components/panel/LeadList";
import { PanelShell } from "@/components/panel/PanelShell";
import { PanelTopBar } from "@/components/panel/PanelTopBar";
import { requirePanelAdmin } from "@/lib/panel-guard";
import { getPanelContactMessageRepository } from "@/modules/contact";
import { deleteLeadAction } from "./actions";

export const metadata: Metadata = { title: "Solicitudes" };

/** Requests sent through the contact form ("Pedir estudio previo"), newest first. */
export default async function PanelLeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  const { supabase, email } = await requirePanelAdmin();
  const [{ eliminada }, leads] = await Promise.all([
    searchParams,
    getPanelContactMessageRepository(supabase).listAll(),
  ]);

  return (
    <PanelShell active="leads" email={email}>
      <PanelTopBar trail="Solicitudes" status={eliminada ? "Solicitud eliminada" : undefined} />
      <div className="flex flex-col gap-5 p-5 sm:p-8">
        <h1 className="text-[length:clamp(1.75rem,3vw,2.25rem)] font-extrabold tracking-[-0.02em]">
          Solicitudes <span className="font-sans text-lead font-normal text-ink-muted">({leads.length})</span>
        </h1>
        <LeadList leads={leads} deleteAction={deleteLeadAction} />
      </div>
    </PanelShell>
  );
}
