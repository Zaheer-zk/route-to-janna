"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { createCertificateId } from "@/lib/certificates";
import { db } from "@/lib/db";

export async function issueCertificate(courseId: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id || session.user.role !== "STUDENT") {
    throw new Error("Student access required.");
  }

  const enrollment = await db.enrollment.findUnique({
    where: {
      userId_courseId: {
        courseId,
        userId: session.user.id,
      },
    },
    include: {
      course: {
        select: { title: true },
      },
      user: {
        select: { email: true, name: true },
      },
    },
  });

  if (
    !enrollment ||
    (enrollment.status !== "COMPLETED" && enrollment.progressPct < 100)
  ) {
    throw new Error("Certificate is available only after course completion.");
  }

  const existingCertificate = await db.certificate.findFirst({
    where: {
      courseId,
      userId: session.user.id,
      status: "ISSUED",
    },
    select: { certificateId: true },
  });

  if (existingCertificate) {
    redirect(`/certificates/${existingCertificate.certificateId}`);
  }

  const certificate = await db.certificate.create({
    data: {
      certificateId: createCertificateId(courseId, session.user.id),
      courseId,
      courseName: enrollment.course.title,
      studentName: enrollment.user.name ?? enrollment.user.email,
      userId: session.user.id,
    },
    select: { certificateId: true },
  });

  revalidatePath("/certificates");
  redirect(`/certificates/${certificate.certificateId}`);
}
