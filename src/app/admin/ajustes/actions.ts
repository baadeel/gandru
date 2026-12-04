"use server";

import { updateTag } from "next/cache";
import type { SitePhoneFormState } from "@/components/panel/panel-action-state";
import { getPanelAdmin } from "@/lib/panel-guard";
import { getPanelSiteSettingsRepository, SITE_SETTINGS_CACHE_TAG, updateSitePhone } from "@/modules/settings";

/** Saves the site phone and expires every cached page that shows it. */
export async function saveSitePhoneAction(state: SitePhoneFormState, formData: FormData): Promise<SitePhoneFormState> {
  const attempt = state.attempt + 1;
  const raw = formData.get("phone");
  const value = typeof raw === "string" ? raw : "";

  const admin = await getPanelAdmin();
  if (!admin) {
    return { status: "rejected", attempt, value };
  }

  try {
    const result = await updateSitePhone(value, getPanelSiteSettingsRepository(admin.supabase));
    if (result.status === "invalid") {
      return { status: "invalid", attempt, value, error: result.error };
    }
    updateTag(SITE_SETTINGS_CACHE_TAG);
    return { status: "saved", attempt, value: result.phone };
  } catch {
    console.error("Site phone could not be saved");
    return { status: "error", attempt, value };
  }
}
