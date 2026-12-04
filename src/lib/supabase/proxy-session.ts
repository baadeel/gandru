import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { requireSupabaseConfig } from "./config";

/**
 * Official `@supabase/ssr` Proxy pattern, for panel requests only: refreshes an expiring session and
 * writes the new auth cookies both on the request (so the page renders with them) and on the
 * response (so the browser keeps them), plus the no-store cache headers Supabase asks for.
 * Authorization is not decided here: every panel page and action checks the admin claim itself.
 * `signedIn` only lets Proxy send signed-out visitors to the login page with a real HTTP redirect.
 */
export async function refreshSupabaseSession(request: NextRequest): Promise<{ response: NextResponse; signedIn: boolean }> {
  const { url, publishableKey } = requireSupabaseConfig();
  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
        for (const [key, value] of Object.entries(headers)) {
          response.headers.set(key, value);
        }
      },
    },
  });

  // Nothing may run between creating the client and getClaims(): it is what refreshes the session.
  const { data, error } = await supabase.auth.getClaims();

  // Return this exact response: it carries the refreshed cookies.
  return { response, signedIn: !error && Boolean(data?.claims) };
}

/** A redirect that keeps the auth cookies and cache headers the session refresh set on `from`. */
export function redirectKeepingSession(from: NextResponse, to: URL): NextResponse {
  const redirect = NextResponse.redirect(to);
  for (const cookie of from.cookies.getAll()) {
    redirect.cookies.set(cookie);
  }
  for (const header of ["cache-control", "expires", "pragma"]) {
    const value = from.headers.get(header);
    if (value) {
      redirect.headers.set(header, value);
    }
  }
  return redirect;
}
