import crypto from "node:crypto";

import { NextResponse } from "next/server";
import { db } from "@/lib/db";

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

  const event = JSON.parse(body) as {
    event?: string;
    payload?: {
      payment?: {
        entity?: {
          id?: string;
          order_id?: string;
          method?: string;
        };
      };
    };
  };

  const paymentEntity = event.payload?.payment?.entity;

  if (event.event === "payment.captured" && paymentEntity?.order_id) {
    await db.payment.updateMany({
      where: { razorpayOrderId: paymentEntity.order_id },
      data: {
        status: "PAID",
        razorpayPaymentId: paymentEntity.id,
        method: paymentEntity.method,
        verifiedAt: new Date(),
        validationNotes: "Verified by Razorpay webhook payment.captured event.",
      },
    });
  }

  if (event.event === "payment.failed" && paymentEntity?.order_id) {
    await db.payment.updateMany({
      where: { razorpayOrderId: paymentEntity.order_id },
      data: {
        status: "FAILED",
        razorpayPaymentId: paymentEntity.id,
        method: paymentEntity.method,
        validationNotes: "Marked failed by Razorpay webhook payment.failed event.",
      },
    });
  }

  return NextResponse.json({ received: true });
}
