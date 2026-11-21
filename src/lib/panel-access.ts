/**
 * Dev-only switch for the blog panel, which has no authentication yet.
 * The panel is reachable only when `PANEL_DEV_ENABLED=true`; never set it in
 * production. T8 replaces this switch with Supabase Auth.
 *
 * Kept free of Next.js imports so Proxy can use it too.
 */
export function isPanelEnabled(): boolean {
  return process.env.PANEL_DEV_ENABLED === "true";
}
