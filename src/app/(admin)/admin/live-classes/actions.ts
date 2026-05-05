"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import type { FormActionState } from "@/lib/action-state";
import { db } from "@/lib/db";

const liveClassSchema = z.object({
  courseId: z.string().trim().min(1),
  description: z.string().trim().optional(),
  endsAt: z.string().trim().optional(),
  startsAt: z.string().trim().min(1),
  status: z.enum(["SCHEDULED", "LIVE", "COMPLETED", "CANCELLED"]),
  studentId: z.string().trim().optional(),
  title: z.string().trim().min(2),
  type: z.enum(["GROUP", "INDIVIDUAL"]),
  zoomLink: z.string().trim().url(),
});

type LiveClassData = Omit<
  z.infer<typeof liveClassSchema>,
  "description" | "endsAt" | "startsAt" | "studentId"
> & {
  description: string | null;
  endsAt: Date | null;
  startsAt: Date;
  studentId: string | null;
};

async function requireAdmin() {
  const session = await getServerSession(authOptions);

  if (
    !session?.user ||
    !["ADMIN", "SUPER_ADMIN"].includes(session.user.role)
  ) {
    throw new Error("Admin access required.");
  }
}

function getLiveClassData(formData: FormData):
  | {
      data: LiveClassData;
      ok: true;
    }
  | (FormActionState & { ok: false }) {
  const parsed = liveClassSchema.safeParse({
    courseId: formData.get("courseId"),
    description: formData.get("description") || undefined,
    endsAt: formData.get("endsAt") || undefined,
    startsAt: formData.get("startsAt"),
    status: formData.get("status"),
    studentId: formData.get("studentId") || undefined,
    title: formData.get("title"),
    type: formData.get("type"),
    zoomLink: formData.get("zoomLink"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Please fix the highlighted live class fields.",
      ok: false,
    };
  }

  if (parsed.data.type === "INDIVIDUAL" && !parsed.data.studentId) {
    return {
      fieldErrors: {
        studentId: ["Select a student for an individual live class."],
      },
      message: "Please select a student for the individual live class.",
      ok: false,
    };
  }

  const startsAt = new Date(parsed.data.startsAt);
  const endsAt = parsed.data.endsAt ? new Date(parsed.data.endsAt) : null;

  if (Number.isNaN(startsAt.getTime())) {
    return {
      fieldErrors: { startsAt: ["Enter a valid start date and time."] },
      message: "Please enter a valid start date and time.",
      ok: false,
    };
  }

  if (endsAt && Number.isNaN(endsAt.getTime())) {
    return {
      fieldErrors: { endsAt: ["Enter a valid end date and time."] },
      message: "Please enter a valid end date and time.",
      ok: false,
    };
  }

  if (endsAt && endsAt <= startsAt) {
    return {
      fieldErrors: { endsAt: ["End time must be after start time."] },
      message: "Please fix the live class time.",
      ok: false,
    };
  }

  return {
    data: {
      ...parsed.data,
      description: parsed.data.description || null,
      endsAt,
      startsAt,
      studentId:
        parsed.data.type === "INDIVIDUAL" ? parsed.data.studentId ?? null : null,
    },
    ok: true,
  };
}

async function validateLiveClassData(data: LiveClassData):
  Promise<FormActionState & { ok: false } | { ok: true }> {
  const course = await db.course.findUnique({
    where: { id: data.courseId },
    select: { id: true },
  });

  if (!course) {
    return {
      fieldErrors: { courseId: ["Select a valid course."] },
      message: "Please select a valid course.",
      ok: false,
    };
  }

  if (data.type === "INDIVIDUAL" && data.studentId) {
    const enrollment = await db.enrollment.findUnique({
      where: {
        userId_courseId: {
          courseId: data.courseId,
          userId: data.studentId,
        },
      },
      select: { id: true },
    });

    if (!enrollment) {
      return {
        fieldErrors: {
          studentId: ["This student is not enrolled in the selected course."],
        },
        message: "Select a student enrolled in this course.",
        ok: false,
      };
    }
  }

  return { ok: true };
}

function revalidateLiveClassPaths(liveClassId?: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/live-classes");
  revalidatePath("/dashboard");
  revalidatePath("/live-classes");
  revalidatePath("/teacher");
  revalidatePath("/teacher/live-classes");

  if (liveClassId) {
    revalidatePath(`/admin/live-classes/${liveClassId}/edit`);
  }
}

export async function createLiveClass(
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  const result = getLiveClassData(formData);

  if (!result.ok) {
    return result;
  }

  const validation = await validateLiveClassData(result.data);

  if (!validation.ok) {
    return validation;
  }

  await db.liveSession.create({
    data: result.data,
  });

  revalidateLiveClassPaths();
  redirect("/admin/live-classes");
}

export async function updateLiveClass(
  liveClassId: string,
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  const result = getLiveClassData(formData);

  if (!result.ok) {
    return result;
  }

  const validation = await validateLiveClassData(result.data);

  if (!validation.ok) {
    return validation;
  }

  await db.liveSession.update({
    where: { id: liveClassId },
    data: result.data,
  });

  revalidateLiveClassPaths(liveClassId);
  redirect("/admin/live-classes");
}

export async function cancelLiveClass(liveClassId: string) {
  await requireAdmin();

  await db.liveSession.update({
    where: { id: liveClassId },
    data: { status: "CANCELLED" },
  });

  revalidateLiveClassPaths(liveClassId);
}
