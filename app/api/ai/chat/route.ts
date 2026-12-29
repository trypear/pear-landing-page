import { NextRequest, NextResponse } from "next/server";
import { withAuth } from "@/utils/withAuth";
import { User } from "@supabase/supabase-js";

// Server-side Hugging Face inference. The token never reaches the browser.
const HF_MODEL = process.env.HF_MODEL_ID ?? "Frankenstein-Labs/Cortex.0";

async function chat(request: NextRequest & { user: User }) {
  const token = process.env.HF_TOKEN ?? process.env.HUGGINGFACE_API_TOKEN;
  if (!token) {
    return NextResponse.json(
      { error: "Hugging Face token is not configured on the server" },
      { status: 503 },
    );
  }

  try {
    const { messages, max_tokens } = await request.json();
    if (!Array.isArray(messages)) {
      return NextResponse.json(
        { error: "messages must be an array" },
        { status: 400 },
      );
    }

    const res = await fetch(
      "https://router.huggingface.co/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({
          model: HF_MODEL,
          messages,
          max_tokens: max_tokens ?? 512,
        }),
      },
    );

    if (!res.ok) {
      const detail = await res.text();
      return NextResponse.json(
        { error: "Inference failed", detail: detail.slice(0, 500) },
        { status: res.status },
      );
    }

    return NextResponse.json(await res.json());
  } catch (error) {
    console.error("ai chat error", error);
    return NextResponse.json({ error: "Inference failed" }, { status: 500 });
  }
}

export const POST = withAuth(chat);
