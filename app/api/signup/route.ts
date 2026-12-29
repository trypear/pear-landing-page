import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { getURL } from "@/lib/utils";

// Accounts live in Supabase Auth; the profiles trigger in
// supabase/migrations reads full_name from raw_user_meta_data.
export async function POST(request: Request) {
  try {
    const { email, password, user_metadata, captchaToken } =
      await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 },
      );
    }

    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: user_metadata ?? {},
        captchaToken,
        emailRedirectTo: `${getURL()}/auth/callback?next=/dashboard`,
      },
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({
      needsConfirmation: !data.session,
      email: data.user?.email,
    });
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 },
    );
  }
}
