import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { query } from "@/lib/db";

/**
 * Stripe webhook: marks an invoice paid when its Checkout Session
 * completes. Signature is verified manually (HMAC-SHA256 over
 * "<timestamp>.<raw body>", tolerance 300s) so no Stripe SDK is needed.
 * Returns 503 until STRIPE_WEBHOOK_SECRET is configured, matching the
 * payment-link route's honest not-configured behavior.
 */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: "Stripe webhook is not configured yet." },
      { status: 503 }
    );
  }

  const body = await request.text();
  const signature = request.headers.get("stripe-signature") || "";
  const parts = Object.fromEntries(
    signature.split(",").map((part) => {
      const idx = part.indexOf("=");
      return [part.slice(0, idx), part.slice(idx + 1)];
    })
  );
  const timestamp = parts.t || "";
  const candidate = parts.v1 || "";
  const age = Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp));
  if (!timestamp || !candidate || !Number.isFinite(age) || age > 300) {
    return NextResponse.json({ ok: false, error: "Bad signature." }, { status: 400 });
  }

  const expected = createHmac("sha256", secret)
    .update(`${timestamp}.${body}`)
    .digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(candidate);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ ok: false, error: "Bad signature." }, { status: 400 });
  }

  let event: { type?: string; data?: { object?: Record<string, unknown> } };
  try {
    event = JSON.parse(body);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid payload." }, { status: 400 });
  }

  const obj = event.data?.object || {};
  if (
    event.type === "checkout.session.completed" &&
    obj.payment_status === "paid" &&
    typeof obj.client_reference_id === "string" &&
    obj.client_reference_id
  ) {
    await query(
      `update invoices
       set status = 'paid', paid_at = now(), updated_at = now()
       where id = $1 and status != 'paid'`,
      [obj.client_reference_id]
    );
  }

  return NextResponse.json({ ok: true });
}
