"use server";

import { redirect } from "next/navigation";
import type { DeleteState } from "@/components/panel/panel-action-state";
import { getPanelAdmin } from "@/lib/panel-guard";
import { getPanelContactMessageRepository } from "@/modules/contact";

/** Deletes one contact request. Logs no personal data. */
export async function deleteLeadAction(_state: DeleteState, formData: FormData): Promise<DeleteState> {
  const admin = await getPanelAdmin();
  if (!admin) {
    return { status: "rejected" };
  }

  const id = formData.get("id");
  if (typeof id !== "string" || !id) {
    return { status: "error" };
  }
  try {
    await getPanelContactMessageRepository(admin.supabase).delete(id);
  } catch {
    console.error("Contact request could not be deleted");
    return { status: "error" };
  }
  redirect("/panel/leads?eliminada=1");
}
