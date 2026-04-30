"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export async function saveNote(lectureId: string, content: string, courseId: string) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const userId = session.user.id;

  try {
    await db.note.upsert({
      where: {
        userId_lectureId: {
          userId,
          lectureId,
        },
      },
      update: {
        content,
      },
      create: {
        userId,
        lectureId,
        content,
      },
    });

    revalidatePath(`/learn/${courseId}/${lectureId}`);
    return { ok: true };
  } catch (error) {
    console.error("Failed to save note:", error);
    return { ok: false, error: "Failed to save note" };
  }
}
