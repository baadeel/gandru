/**
 * Panel authorization from verified JWT claims (`supabase.auth.getClaims()`). A user is an admin
 * only when `app_metadata.role` is exactly `"admin"`: app_metadata is set server-side (dashboard or
 * service role), while user_metadata is user-editable and never trusted. The database's Row Level
 * Security policies apply the same rule.
 */
export const ADMIN_ROLE = "admin";

function record(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : null;
}

export function isAdminClaims(claims: unknown): boolean {
  const appMetadata = record(record(claims)?.app_metadata);
  return appMetadata?.role === ADMIN_ROLE;
}

/** The signed-in user's email from the claims, or `""`. */
export function claimsEmail(claims: unknown): string {
  const email = record(claims)?.email;
  return typeof email === "string" ? email : "";
}
