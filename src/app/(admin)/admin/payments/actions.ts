"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import type { FormActionState } from "@/lib/action-state";
import { db } from "@/lib/db";

const paymentStatusSchema = z.object({
  status: z.enum(["PENDING", "PAID", "FAILED", "REFUNDED"]),
  validationNotes: z.string().trim().optional(),
});

async function requireAdmin() {
  const session = await getServerSession(authOptions);

  if (
    !session?.user ||
    !["ADMIN", "SUPER_ADMIN"].includes(session.user.role)
  ) {
    throw new Error("Admin access required.");
  }
}

export async function updatePaymentStatus(
  paymentId: string,
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  const parsed = paymentStatusSchema.safeParse({
    status: formData.get("status"),
    validationNotes: formData.get("validationNotes") || undefined,
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Please fix the highlighted payment fields.",
      ok: false,
    };
  }

  await db.payment.update({
    where: { id: paymentId },
    data: {
      status: parsed.data.status,
      validationNotes: parsed.data.validationNotes || null,
      verifiedAt: parsed.data.status === "PAID" ? new Date() : null,
    },
  });

  revalidatePath("/admin/payments");
  return { message: "Payment status updated.", ok: true };
}
