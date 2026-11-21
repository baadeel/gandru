import { NextResponse, type NextRequest } from "next/server";
import { isPanelEnabled } from "@/lib/panel-access";

/** Path no route matches: rewriting to it renders the not-found page with a 404 status. */
const NOT_FOUND_PATH = "/_no-disponible";

function notFoundResponse(request: NextRequest): NextResponse {
  return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url), { status: 404 });
}

/**
 * Runs before rendering starts, so it can still answer with a real HTTP 404
 * (page-level `notFound()` streams after a 200 with Cache Components).
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/panel") && !isPanelEnabled()) {
    return notFoundResponse(request);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/panel", "/panel/:path*"],
};
