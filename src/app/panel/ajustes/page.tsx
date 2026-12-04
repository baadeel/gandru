import type { Metadata } from "next";
import { PanelShell } from "@/components/panel/PanelShell";
import { PanelTopBar } from "@/components/panel/PanelTopBar";
import { SitePhoneForm } from "@/components/panel/SitePhoneForm";
import { site } from "@/content/site";
import { requirePanelAdmin } from "@/lib/panel-guard";
import { getPanelSiteSettingsRepository, SITE_PHONE_MAX_LENGTH } from "@/modules/settings";
import { saveSitePhoneAction } from "./actions";

export const metadata: Metadata = { title: "Ajustes" };

/** Site-wide settings; for now only the contact phone. */
export default async function PanelSettingsPage() {
  const { supabase, email } = await requirePanelAdmin();
  const stored = await getPanelSiteSettingsRepository(supabase).getPhone();

  return (
    <PanelShell active="settings" email={email}>
      <PanelTopBar trail="Ajustes" />
      <div className="flex flex-col gap-5 p-5 sm:p-8">
        <h1 className="text-[length:clamp(1.75rem,3vw,2.25rem)] font-extrabold tracking-[-0.02em]">Ajustes</h1>
        <SitePhoneForm
          action={saveSitePhoneAction}
          stored={stored}
          fallback={site.phone}
          maxLength={SITE_PHONE_MAX_LENGTH}
        />
      </div>
    </PanelShell>
  );
}
