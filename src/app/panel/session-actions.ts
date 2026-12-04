"use server";

import { redirect } from "next/navigation";
import type { LoginFormState } from "@/components/panel/login-form-state";
import { PANEL_LOGIN_PATH } from "@/lib/panel-guard";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server-client";

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

/**
 * Email + password sign-in. The session cookies are written by the server client; the panel pages
 * then decide whether this user is an admin. Never logs the email or the password.
 */
export async function signInAction(state: LoginFormState, formData: FormData): Promise<LoginFormState> {
  const attempt = state.attempt + 1;
  const email = text(formData, "email").trim();
  const password = text(formData, "password");
  if (!email || !password) {
    return { status: "missing", attempt, email };
  }
  if (!isSupabaseConfigured()) {
    return { status: "error", attempt, email };
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      if (error.status === 429) {
        return { status: "rate_limited", attempt, email };
      }
      // Wrong credentials (and unconfirmed emails) answer 400; say the same so nothing leaks.
      return { status: error.status === 400 ? "invalid" : "error", attempt, email };
    }
  } catch {
    console.error("Panel sign-in failed");
    return { status: "error", attempt, email };
  }
  redirect("/panel");
}

/** Ends the session on this device and goes back to the login page. */
export async function signOutAction(): Promise<void> {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      await supabase.auth.signOut({ scope: "local" });
    } catch {
      console.error("Panel sign-out failed");
    }
  }
  redirect(PANEL_LOGIN_PATH);
}
