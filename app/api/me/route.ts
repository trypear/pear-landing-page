import { NextRequest, NextResponse } from "next/server";
import { withAuth } from "@/utils/withAuth";
import { User } from "@supabase/supabase-js";

// Identity check for the desktop editor: proves the bearer token is valid and
// returns the profile the editor shows in its account menu.
async function me(request: NextRequest & { user: User }) {
  const { user } = request;
  const metadata = user.user_metadata ?? {};

  return NextResponse.json({
    id: user.id,
    email: user.email ?? null,
    name: metadata.full_name ?? metadata.name ?? null,
    avatarUrl: metadata.avatar_url ?? null,
    provider: user.app_metadata?.provider ?? null,
  });
}

export const GET = withAuth(me);
