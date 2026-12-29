import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/utils/supabase/admin";

export const runtime = "nodejs";

type Admin = ReturnType<typeof createAdminClient>;

async function upsertSubscription(admin: Admin, sub: Stripe.Subscription) {
  const userId = sub.metadata?.user_id;
  if (!userId) return;

  const item = sub.items.data[0];
  const row = {
    user_id: userId,
    subscription_id: sub.id,
    stripe_customer_id:
      typeof sub.customer === "string" ? sub.customer : sub.customer.id,
    price_id: item?.price?.id ?? null,
    pricing_tier: item?.price?.nickname ?? null,
    status: sub.status,
    current_period_start: new Date(
      sub.current_period_start * 1000,
    ).toISOString(),
    current_period_end: new Date(sub.current_period_end * 1000).toISOString(),
    cancel_at_period_end: sub.cancel_at_period_end,
    canceled_at: sub.canceled_at
      ? new Date(sub.canceled_at * 1000).toISOString()
      : null,
  };

  await admin
    .from("subscriptions")
    .upsert(row, { onConflict: "subscription_id" });
}

export async function POST(request: NextRequest) {
  const signature = request.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !secret) {
    return NextResponse.json(
      { error: "Missing Stripe signature or webhook secret" },
      { status: 400 },
    );
  }

  const stripe = getStripe();
  const body = await request.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, secret);
  } catch (error) {
    console.error("stripe signature verification failed", error);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const admin = createAdminClient();
  const { data: seen } = await admin
    .from("stripe_events")
    .select("id")
    .eq("id", event.id)
    .maybeSingle();
  if (seen) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.mode === "subscription" && session.subscription) {
          const subId =
            typeof session.subscription === "string"
              ? session.subscription
              : session.subscription.id;
          const sub = await stripe.subscriptions.retrieve(subId);
          if (!sub.metadata?.user_id && session.client_reference_id) {
            sub.metadata = {
              ...sub.metadata,
              user_id: session.client_reference_id,
            };
          }
          await upsertSubscription(admin, sub);
        } else if (session.mode === "payment") {
          const credits = parseInt(session.metadata?.credits || "0", 10);
          const userId =
            session.metadata?.user_id || session.client_reference_id;
          if (userId && credits > 0) {
            await admin.from("credit_ledger").upsert(
              {
                user_id: userId,
                kind: "topup",
                credits,
                amount_cents: session.amount_total,
                currency: session.currency,
                stripe_session_id: session.id,
                stripe_payment_intent:
                  typeof session.payment_intent === "string"
                    ? session.payment_intent
                    : (session.payment_intent?.id ?? null),
                status: "succeeded",
              },
              { onConflict: "stripe_session_id" },
            );
          }
        }
        break;
      }
      case "customer.subscription.created":
      case "customer.subscription.updated":
      case "customer.subscription.deleted": {
        await upsertSubscription(
          admin,
          event.data.object as Stripe.Subscription,
        );
        break;
      }
      default:
        break;
    }

    await admin
      .from("stripe_events")
      .insert({ id: event.id, type: event.type });
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("stripe webhook handler error", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 },
    );
  }
}
