import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "./utils/supabase/middleware";
import { createClient } from "@/utils/supabase/server";
import { CORS_HEADERS, readBearerToken } from "./utils/cors";

export async function middleware(request: NextRequest) {
  const isApiRoute = request.nextUrl.pathname.startsWith("/api");

  // Next.js answers OPTIONS before reaching a route handler, and without these
  // headers a cross-origin client (the editor's webview) fails the preflight.
  if (isApiRoute && request.method === "OPTIONS") {
    return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
  }

  // update the session as before
  const response = await updateSession(request);

  // Check if the route should be protected
  const protectedPaths = ["/api"];
  const excludedPaths = ["/api/download", "/api/signup"];
  const isProtectedRoute = protectedPaths.some((path) =>
    request.nextUrl.pathname.startsWith(path),
  );
  const isExcludedRoute = excludedPaths.some((path) =>
    request.nextUrl.pathname.startsWith(path),
  );

  if (isProtectedRoute && !isExcludedRoute) {
    // Bearer clients (the desktop editor) hold no cookie; the route handler
    // validates their token and answers 401 itself, so let the request through.
    const hasBearerToken = readBearerToken(
      request.headers.get("authorization"),
    );

    if (!hasBearerToken) {
      const supabase = createClient();
      const {
        data: { session },
      } = await supabase.auth.refreshSession();

      if (!session) {
        // redirect to login page if no session
        return NextResponse.redirect(new URL("/signin", request.url));
      }
    }
  }

  // if everything fine return response from updateSession
  return response;
}
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
    "/signin",
    "/signup",
  ],
};
