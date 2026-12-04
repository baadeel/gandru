import type { SupabaseClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";
import { site } from "@/content/site";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getPublicSupabaseClient } from "@/lib/supabase/public-client";
import { resolveSitePhone } from "./domain/site-phone";
import type { SiteSettingsRepository } from "./domain/site-settings-repository";
import { SupabaseSiteSettingsRepository } from "./infrastructure/supabase-site-settings-repository";

export * from "./application/update-site-phone";
export * from "./domain/site-phone";
export * from "./domain/site-settings-repository";

/** Cache tag of the public settings reads; panel saves expire it with `updateTag`. */
export const SITE_SETTINGS_CACHE_TAG = "site-settings";

/**
 * The phone every public page shows: the one saved in the panel, or `site.phone` when none is saved,
 * Supabase is not configured or the read fails. Cached so pages stay prerendered.
 */
export async function getSitePhone(): Promise<string> {
  "use cache";
  cacheTag(SITE_SETTINGS_CACHE_TAG);
  if (!isSupabaseConfigured()) {
    cacheLife("max");
    return site.phone;
  }
  try {
    const stored = await new SupabaseSiteSettingsRepository(getPublicSupabaseClient()).getPhone();
    cacheLife("hours");
    return resolveSitePhone(stored, site.phone);
  } catch {
    // Keep the site up with the default number, and retry soon.
    console.error("Site phone could not be read; showing the default number");
    cacheLife("minutes");
    return site.phone;
  }
}

/** Settings through the panel's signed-in admin client (uncached). */
export function getPanelSiteSettingsRepository(client: SupabaseClient): SiteSettingsRepository {
  return new SupabaseSiteSettingsRepository(client);
}
