"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import type { FormActionState } from "@/lib/action-state";
import { db } from "@/lib/db";

const templateSchema = z.object({
  accentColor: z.string().trim().min(4),
  backgroundImageUrl: z.string().trim().optional(),
  bodyText: z.string().trim().min(10),
  certificateTitle: z.string().trim().min(3),
  footerText: z.string().trim().min(5),
  instituteName: z.string().trim().min(2),
  name: z.string().trim().min(2),
  signerName: z.string().trim().min(2),
  signerTitle: z.string().trim().min(2),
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

export async function updateCertificateTemplate(
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  const parsed = templateSchema.safeParse({
    accentColor: formData.get("accentColor"),
    backgroundImageUrl: formData.get("backgroundImageUrl") || undefined,
    bodyText: formData.get("bodyText"),
    certificateTitle: formData.get("certificateTitle"),
    footerText: formData.get("footerText"),
    instituteName: formData.get("instituteName"),
    name: formData.get("name"),
    signerName: formData.get("signerName"),
    signerTitle: formData.get("signerTitle"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Please fix the highlighted certificate template fields.",
      ok: false,
    };
  }

  await db.certificateTemplate.upsert({
    create: {
      ...parsed.data,
      backgroundImageUrl: parsed.data.backgroundImageUrl || null,
      key: "default",
    },
    update: {
      ...parsed.data,
      backgroundImageUrl: parsed.data.backgroundImageUrl || null,
    },
    where: {
      key: "default",
    },
  });

  revalidatePath("/admin/certificates/template");
  revalidatePath("/certificates");
  return { message: "Certificate template updated.", ok: true };
}
