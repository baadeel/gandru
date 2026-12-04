import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { requireSupabaseConfig } from "./config";

/**
 * Client bound to the visitor's auth cookies, for the panel only (pages and server actions), so Row
 * Level Security sees the signed-in user's JWT. Create one per request; never share it.
 */
export async function createServerSupabaseClient(): Promise<SupabaseClient> {
  const { url, publishableKey } = requireSupabaseConfig();
  const cookieStore = await cookies();

  return createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Called from a Server Component, which cannot set cookies. Proxy refreshes the session
          // before the page renders, so this is safe to ignore.
        }
      },
    },
  });
}
