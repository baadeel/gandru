import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { requireSupabaseConfig } from "./config";

let client: SupabaseClient | undefined;

/**
 * Anonymous client for public reads and contact requests: publishable key, no cookies and no
 * session, so Row Level Security treats every call as `anon`. It holds no per-request state, which
 * makes it safe to share and to call from `'use cache'` functions.
 */
export function getPublicSupabaseClient(): SupabaseClient {
  if (!client) {
    const { url, publishableKey } = requireSupabaseConfig();
    client = createClient(url, publishableKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
  }
  return client;
}
