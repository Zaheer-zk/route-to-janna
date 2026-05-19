"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

/**
 * Enrolls the current user into a free (priceInr === 0) course.
 * Free courses skip the payment page: this records the enrollment and a
 * zero-amount invoice, then redirects to the enrollment confirmation page.
 * Paid courses are sent to the normal checkout flow.
 */
export async function enrollInFreeCourse(formData: FormData) {
  const slug = String(formData.get("slug") ?? "").trim();

  const course = await db.course.findUnique({ where: { slug } });

  if (!course) {
    redirect("/courses");
  }

  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect(`/login?callbackUrl=${encodeURIComponent(`/courses/${slug}`)}`);
  }

  const userId = session.user.id;

  if (course.priceInr > 0) {
    // Not a free course — keep the payment flow.
    redirect("/checkout");
  }

  const existingEnrollment = await db.enrollment.findUnique({
    where: { userId_courseId: { userId, courseId: course.id } },
  });

  if (!existingEnrollment) {
    await db.enrollment.create({
      data: { userId, courseId: course.id, status: "ACTIVE" },
    });
  }

  const existingInvoice = await db.payment.findFirst({
    where: { userId, courseId: course.id, purpose: "Free course enrollment" },
  });

  if (!existingInvoice) {
    await db.payment.create({
      data: {
        userId,
        courseId: course.id,
        amountInr: 0,
        status: "PAID",
        method: "free",
        purpose: "Free course enrollment",
        verifiedAt: new Date(),
      },
    });
  }

  revalidatePath(`/courses/${slug}`);
  revalidatePath("/my-courses");
  redirect(`/courses/${slug}/enrolled`);
}
