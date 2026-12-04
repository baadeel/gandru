import type { SupabaseClient } from "@supabase/supabase-js";
import type { SiteSettingsRepository } from "../domain/site-settings-repository";

/** The single `public.site_settings` row (`id = 1`). */
const SETTINGS_ID = 1;

/** `public.site_settings` adapter: anyone may read it, only admins may update it. */
export class SupabaseSiteSettingsRepository implements SiteSettingsRepository {
  constructor(private readonly client: SupabaseClient) {}

  async getPhone(): Promise<string> {
    const { data, error } = await this.client.from("site_settings").select("phone").eq("id", SETTINGS_ID).maybeSingle();
    if (error) {
      throw new Error(`Site settings read failed: ${error.message}`);
    }
    return (data as { phone: string } | null)?.phone ?? "";
  }

  async setPhone(phone: string): Promise<void> {
    // Row Level Security silently skips rows a non-admin may not update, so ask for the updated row
    // back and treat "no row" as a refusal.
    const { data, error } = await this.client
      .from("site_settings")
      .update({ phone, updated_at: new Date().toISOString() })
      .eq("id", SETTINGS_ID)
      .select("id");
    if (error) {
      throw new Error(`Site settings update failed: ${error.message}`);
    }
    if (!data || data.length === 0) {
      throw new Error("Site settings update was not applied");
    }
  }
}
