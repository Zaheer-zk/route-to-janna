"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import type { FormActionState } from "@/lib/action-state";
import { db } from "@/lib/db";

const updateUserSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().toLowerCase().email(),
});

const resetPasswordSchema = z.object({
  password: z.string().min(8),
});

const courseIdSchema = z.object({
  courseId: z.string().trim().min(1),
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

export async function updateManagedUser(
  userId: string,
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();

  const parsed = updateUserSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Please fix the highlighted user fields.",
      ok: false,
    };
  }

  await db.user.update({
    where: { id: userId },
    data: parsed.data,
  });

  revalidatePath("/admin/teachers");
  revalidatePath("/admin/students");
  revalidatePath(`/admin/teachers/${userId}`);
  revalidatePath(`/admin/students/${userId}`);
  return { message: "User details updated.", ok: true };
}

export async function resetManagedUserPassword(
  userId: string,
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();

  const parsed = resetPasswordSchema.safeParse({
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Please enter a valid temporary password.",
      ok: false,
    };
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);

  await db.user.update({
    where: { id: userId },
    data: { passwordHash },
  });

  revalidatePath(`/admin/teachers/${userId}`);
  revalidatePath(`/admin/students/${userId}`);
  return { message: "Password reset successfully.", ok: true };
}

export async function assignTeacherToCourse(
  teacherId: string,
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();

  const parsed = courseIdSchema.safeParse({
    courseId: formData.get("courseId"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Please select a course.",
      ok: false,
    };
  }

  await db.course.update({
    where: { id: parsed.data.courseId },
    data: { teacherId },
  });

  revalidatePath("/admin/teachers");
  revalidatePath(`/admin/teachers/${teacherId}`);
  revalidatePath("/admin/courses");
  return { message: "Teacher assigned to course.", ok: true };
}

export async function enrollStudentInCourse(
  studentId: string,
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();

  const parsed = courseIdSchema.safeParse({
    courseId: formData.get("courseId"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Please select a course.",
      ok: false,
    };
  }

  await db.enrollment.upsert({
    where: {
      userId_courseId: {
        userId: studentId,
        courseId: parsed.data.courseId,
      },
    },
    update: {
      status: "ACTIVE",
    },
    create: {
      userId: studentId,
      courseId: parsed.data.courseId,
      status: "ACTIVE",
    },
  });

  revalidatePath("/admin/students");
  revalidatePath(`/admin/students/${studentId}`);
  return { message: "Student enrolled in course.", ok: true };
}
