import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { User } from "@supabase/supabase-js";
import { CORS_HEADERS, readBearerToken } from "@/utils/cors";

type AuthenticatedHandler = (
  request: NextRequest & { user: User },
) => Promise<NextResponse>;

function withCors(response: NextResponse) {
  for (const [name, value] of Object.entries(CORS_HEADERS)) {
    response.headers.set(name, value);
  }
  return response;
}

export function withAuth(handler: AuthenticatedHandler) {
  return async (request: NextRequest) => {
    if (request.method === "OPTIONS") {
      return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
    }

    const supabase = createClient();
    const bearerToken = readBearerToken(request.headers.get("authorization"));
    const {
      data: { user },
    } = bearerToken
      ? await supabase.auth.getUser(bearerToken)
      : await supabase.auth.getUser();

    if (!user) {
      return withCors(
        NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
      );
    }

    // add user to request object
    const authenticatedRequest = request as NextRequest & { user: User };
    authenticatedRequest.user = user;
    return withCors(await handler(authenticatedRequest));
  };
}
