import { NextResponse } from "next/server";
import { z } from "zod";

import { getRazorpayClient } from "@/lib/razorpay";

const orderSchema = z.object({
  amountInr: z.number().int().positive(),
  purpose: z.enum(["COURSE", "DONATION", "PRODUCT"]),
  referenceId: z.string().optional(),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = orderSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payment request" }, { status: 400 });
  }

  const razorpay = getRazorpayClient();
  const order = await razorpay.orders.create({
    amount: parsed.data.amountInr * 100,
    currency: "INR",
    receipt: `${parsed.data.purpose}_${Date.now()}`,
    notes: {
      purpose: parsed.data.purpose,
      referenceId: parsed.data.referenceId ?? "",
    },
  });

  return NextResponse.json(order);
}
