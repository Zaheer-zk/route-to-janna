import { db } from "@/lib/db";

export async function getCertificateTemplate() {
  return db.certificateTemplate.upsert({
    create: {
      key: "default",
    },
    update: {},
    where: {
      key: "default",
    },
  });
}

export function createCertificateId(courseId: string, userId: string) {
  const coursePart = courseId.slice(-5).toUpperCase();
  const userPart = userId.slice(-5).toUpperCase();
  const timePart = Date.now().toString(36).toUpperCase();

  return `RTJ-${coursePart}-${userPart}-${timePart}`;
}
