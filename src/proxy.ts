import { NextResponse, type NextRequest } from "next/server";
import { findService } from "@/content/services";
import { isPanelEnabled } from "@/lib/panel-access";

/** Path no route matches: rewriting to it renders the not-found page with a 404 status. */
const NOT_FOUND_PATH = "/_no-disponible";

function decode(segment: string): string | null {
  try {
    return decodeURIComponent(segment);
  } catch {
    return null;
  }
}

function notFoundResponse(request: NextRequest): NextResponse {
  return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url), { status: 404 });
}

/**
 * Runs before rendering starts, so it can still answer with a real HTTP 404
 * (page-level `notFound()` streams after a 200 with Cache Components).
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/panel") && !isPanelEnabled()) {
    return notFoundResponse(request);
  }

  // Services are static content, so unknown slugs can be rejected here. Blog
  // slugs are not checked: posts live in the repository, which Proxy must not
  // rely on (it may run in a separate module graph from the app).
  const serviceSegment = /^\/servicios\/([^/]+)\/?$/.exec(pathname)?.[1];
  const serviceSlug = serviceSegment && decode(serviceSegment);
  if (serviceSegment && (!serviceSlug || !findService(serviceSlug))) {
    return notFoundResponse(request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/panel", "/panel/:path*", "/servicios/:slug"],
};
