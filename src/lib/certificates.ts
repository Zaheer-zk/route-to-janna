import { db } from "@/lib/db";

export async function getCertificateTemplate() {
  const existing = await db.certificateTemplate.findUnique({
    where: { key: "default" },
  });

  if (existing) {
    return existing;
  }

  try {
    return await db.certificateTemplate.create({
      data: { key: "default" },
    });
  } catch {
    // Another request may have created it between findUnique and create
    const fallback = await db.certificateTemplate.findUnique({
      where: { key: "default" },
    });

    if (!fallback) {
      throw new Error("Failed to load or create certificate template.");
    }

    return fallback;
  }
}

export function createCertificateId(courseId: string, userId: string) {
  const coursePart = courseId.slice(-5).toUpperCase();
  const userPart = userId.slice(-5).toUpperCase();
  const timePart = Date.now().toString(36).toUpperCase();

  return `RTJ-${coursePart}-${userPart}-${timePart}`;
}
