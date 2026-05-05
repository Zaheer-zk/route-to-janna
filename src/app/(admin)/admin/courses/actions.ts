"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import type { FormActionState } from "@/lib/action-state";
import { db } from "@/lib/db";

const courseSchema = z.object({
  title: z.string().trim().min(2),
  slug: z.string().trim().min(2),
  summary: z.string().trim().min(1),
  description: z.string().trim().min(1),
  duration: z.string().trim().min(2),
  priceInr: z.coerce.number().int().min(0),
  imageUrl: z.string().trim().optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
  teacherId: z.string().trim().optional(),
});

type CourseFormData = Omit<
  z.infer<typeof courseSchema>,
  "imageUrl" | "teacherId"
> & {
  imageUrl: string | null;
  teacherId: string | null;
};

type CourseDataResult =
  | { data: CourseFormData; ok: true }
  | (FormActionState & { ok: false });

const moduleSchema = z.object({
  title: z.string().trim().min(2),
  position: z.coerce.number().int().min(1),
});

const lectureSchema = z.object({
  title: z.string().trim().min(2),
  description: z.string().trim().optional(),
  youtubeVideoId: z.string().trim().optional(),
  materialUrl: z.string().trim().optional(),
  position: z.coerce.number().int().min(1),
  moduleId: z.string().trim().min(1),
});

const liveSessionSchema = z.object({
  title: z.string().trim().min(2),
  description: z.string().trim().optional(),
  zoomLink: z.string().trim().url(),
  startsAt: z.string().trim().min(1),
  endsAt: z.string().trim().optional(),
  type: z.enum(["GROUP", "INDIVIDUAL"]),
  studentId: z.string().trim().optional(),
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

function normalizeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getCourseData(
  formData: FormData,
): CourseDataResult {
  const parsed = courseSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    summary: formData.get("summary"),
    description: formData.get("description"),
    duration: formData.get("duration"),
    priceInr: formData.get("priceInr"),
    imageUrl: formData.get("imageUrl") || undefined,
    status: formData.get("status"),
    teacherId: formData.get("teacherId") || undefined,
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Please fix the highlighted course fields.",
      ok: false,
    };
  }

  return {
    data: {
      ...parsed.data,
      slug: normalizeSlug(parsed.data.slug),
      imageUrl: parsed.data.imageUrl || null,
      teacherId: parsed.data.teacherId || null,
    },
    ok: true,
  };
}

export async function createCourse(
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  const result = getCourseData(formData);

  if (!result.ok) {
    return result;
  }

  const course = await db.course.create({
    data: result.data,
    select: { id: true },
  });

  revalidatePath("/admin/courses");
  redirect(`/admin/courses/${course.id}/materials`);
}

export async function updateCourse(
  courseId: string,
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  const result = getCourseData(formData);

  if (!result.ok) {
    return result;
  }

  await db.course.update({
    where: { id: courseId },
    data: result.data,
  });

  revalidatePath("/admin/courses");
  revalidatePath(`/admin/courses/${courseId}/edit`);
  redirect("/admin/courses");
}

export async function createModule(
  courseId: string,
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  const parsed = moduleSchema.safeParse({
    title: formData.get("title"),
    position: formData.get("position"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Please fix the highlighted module fields.",
      ok: false,
    };
  }

  await db.module.create({
    data: {
      ...parsed.data,
      courseId,
    },
  });

  revalidatePath(`/admin/courses/${courseId}/materials`);
  return { message: "Module added successfully.", ok: true };
}

export async function createLecture(
  courseId: string,
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  const parsed = lectureSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description") || undefined,
    youtubeVideoId: formData.get("youtubeVideoId") || undefined,
    materialUrl: formData.get("materialUrl") || undefined,
    position: formData.get("position"),
    moduleId: formData.get("moduleId"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Please fix the highlighted lecture fields.",
      ok: false,
    };
  }

  const data = parsed.data;

  await db.lecture.create({
    data: {
      title: data.title,
      description: data.description || null,
      youtubeVideoId: data.youtubeVideoId || null,
      materialUrl: data.materialUrl || null,
      position: data.position,
      moduleId: data.moduleId,
    },
  });

  revalidatePath(`/admin/courses/${courseId}/materials`);
  return { message: "Lecture added successfully.", ok: true };
}

export async function createLiveSession(
  courseId: string,
  _previousState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  const parsed = liveSessionSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description") || undefined,
    zoomLink: formData.get("zoomLink"),
    startsAt: formData.get("startsAt"),
    endsAt: formData.get("endsAt") || undefined,
    type: formData.get("type"),
    studentId: formData.get("studentId") || undefined,
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
      message: "Please fix the highlighted live session fields.",
      ok: false,
    };
  }

  const data = parsed.data;

  if (data.type === "INDIVIDUAL" && !data.studentId) {
    return {
      fieldErrors: {
        studentId: ["Select a student for an individual session."],
      },
      message: "Please select a student for the individual session.",
      ok: false,
    };
  }

  const startsAt = new Date(data.startsAt);
  const endsAt = data.endsAt ? new Date(data.endsAt) : null;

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
      message: "Please fix the live session time.",
      ok: false,
    };
  }

  if (data.type === "INDIVIDUAL" && data.studentId) {
    const enrollment = await db.enrollment.findUnique({
      where: {
        userId_courseId: {
          courseId,
          userId: data.studentId,
        },
      },
      select: { id: true },
    });

    if (!enrollment) {
      return {
        fieldErrors: {
          studentId: ["This student is not enrolled in this course."],
        },
        message: "Select a student enrolled in this course.",
        ok: false,
      };
    }
  }

  await db.liveSession.create({
    data: {
      courseId,
      title: data.title,
      description: data.description || null,
      zoomLink: data.zoomLink,
      startsAt,
      endsAt,
      type: data.type,
      studentId: data.type === "INDIVIDUAL" ? data.studentId || null : null,
    },
  });

  revalidatePath(`/admin/courses/${courseId}/materials`);
  revalidatePath("/admin/live-classes");
  revalidatePath("/dashboard");
  revalidatePath("/live-classes");
  revalidatePath("/teacher");
  revalidatePath("/teacher/live-classes");
  return { message: "Live session added successfully.", ok: true };
}
