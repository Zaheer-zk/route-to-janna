import crypto from "node:crypto";

import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const signature = request.headers.get("x-razorpay-signature");
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const body = await request.text();

  if (!signature || !secret) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 400 });
  }

  const expected = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");

  if (signature !== expected) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  // Persist payment status here once Razorpay events are finalized.
  return NextResponse.json({ received: true });
}
