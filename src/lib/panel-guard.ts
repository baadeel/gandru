import type { SupabaseClient } from "@supabase/supabase-js";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { claimsEmail, isAdminClaims } from "./admin-claims";
import { PANEL_LOGIN_PATH, PANEL_NO_ACCESS_PATH } from "./panel-paths";
import { isSupabaseConfigured } from "./supabase/config";
import { createServerSupabaseClient } from "./supabase/server-client";

export { PANEL_LOGIN_PATH, PANEL_NO_ACCESS_PATH };

/** A signed-in admin, with the client carrying their JWT (Row Level Security sees them). */
export type PanelAdmin = { email: string; supabase: SupabaseClient };

export type PanelViewer =
  | { kind: "signed_out" }
  | { kind: "forbidden"; email: string }
  | ({ kind: "admin" } & PanelAdmin);

/**
 * Who is looking at the panel, from verified JWT claims (`getClaims()` checks the signature; never
 * `getSession()`, which trusts the cookie as is).
 */
async function readViewer(): Promise<PanelViewer> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.auth.getClaims();
  const claims = error ? null : data?.claims;
  if (!claims) {
    return { kind: "signed_out" };
  }
  const email = claimsEmail(claims);
  return isAdminClaims(claims) ? { kind: "admin", email, supabase } : { kind: "forbidden", email };
}

/**
 * For the login and "sin acceso" pages: waits for the request (so nothing is decided at build time)
 * and renders the not-found UI when Supabase is not configured. `src/proxy.ts` already answers those
 * requests with a real 404 before rendering; this is the second line of defense.
 */
export async function getPanelViewer(): Promise<PanelViewer> {
  await connection();
  if (!isSupabaseConfigured()) {
    notFound();
  }
  return readViewer();
}

/** Guard for every other panel page: signed out → login, signed in without the admin role → "Sin acceso". */
export async function requirePanelAdmin(): Promise<PanelAdmin> {
  const viewer = await getPanelViewer();
  if (viewer.kind === "signed_out") {
    redirect(PANEL_LOGIN_PATH);
  }
  if (viewer.kind === "forbidden") {
    redirect(PANEL_NO_ACCESS_PATH);
  }
  return { email: viewer.email, supabase: viewer.supabase };
}

/** For server actions, which re-check on every call and return a rejected result on `null`. */
export async function getPanelAdmin(): Promise<PanelAdmin | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }
  const viewer = await readViewer();
  return viewer.kind === "admin" ? { email: viewer.email, supabase: viewer.supabase } : null;
}
