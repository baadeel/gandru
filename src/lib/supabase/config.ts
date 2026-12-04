/**
 * Supabase connection settings. Without both variables the site runs on its in-memory fallbacks
 * (sample blog posts, contact requests kept in memory, phone from `site.phone`) and the panel answers 404.
 *
 * Kept free of Next.js imports so Proxy can use it too. Both variables are `NEXT_PUBLIC_`, so Next.js
 * inlines them at build time: changing them needs a new build.
 */
export type SupabaseConfig = { url: string; publishableKey: string };

/** Secret keys bypass Row Level Security; they must never sit in a `NEXT_PUBLIC_` variable. */
const SECRET_KEY_PREFIX = "sb_secret_";

function isHttpUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === "https:" || protocol === "http:";
  } catch {
    return false;
  }
}

/** Pure parser behind {@link supabaseConfig}: `null` when the values are missing, malformed or a secret key. */
export function parseSupabaseConfig(url: string | undefined, publishableKey: string | undefined): SupabaseConfig | null {
  const cleanUrl = url?.trim() ?? "";
  const cleanKey = publishableKey?.trim() ?? "";
  if (!cleanUrl || !cleanKey || !isHttpUrl(cleanUrl) || cleanKey.startsWith(SECRET_KEY_PREFIX)) {
    return null;
  }
  return { url: cleanUrl, publishableKey: cleanKey };
}

export function supabaseConfig(): SupabaseConfig | null {
  // Literal `process.env.NEXT_PUBLIC_*` reads, so Next.js can inline them.
  return parseSupabaseConfig(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
}

export function isSupabaseConfigured(): boolean {
  return supabaseConfig() !== null;
}

/** The configuration, or an error for code paths that only run when Supabase is configured. */
export function requireSupabaseConfig(): SupabaseConfig {
  const config = supabaseConfig();
  if (!config) {
    throw new Error("Supabase is not configured");
  }
  return config;
}
