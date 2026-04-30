import "dotenv/config";

import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient, UserRole } from "../../src/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function upsertUser(data: {
  email: string;
  name: string;
  password: string;
  role: UserRole;
}) {
  const passwordHash = await bcrypt.hash(data.password, 12);
  const existing = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (existing) {
    await prisma.user.update({
      where: { email: data.email },
      data: { name: data.name, passwordHash, role: data.role },
    });
    console.log(`Updated ${data.role}: ${data.email}`);
    return existing;
  }

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      passwordHash,
      role: data.role,
    },
  });
  console.log(`Created ${data.role}: ${data.email}`);
  return user;
}

async function main() {
  // --- Users ---
  const admin = await upsertUser({
    name: "Super Admin",
    email: "superadmin@routetojanna.test",
    password: "ChangeMe@123456",
    role: UserRole.SUPER_ADMIN,
  });

  await upsertUser({
    name: "Institute Admin",
    email: "admin@routetojanna.test",
    password: "ChangeMe@123456",
    role: UserRole.ADMIN,
  });

  const teacher = await upsertUser({
    name: "Test Teacher",
    email: "teacher@routetojanna.test",
    password: "ChangeMe@123456",
    role: UserRole.TEACHER,
  });

  const student = await upsertUser({
    name: "Test Student",
    email: "student@routetojanna.test",
    password: "ChangeMe@123456",
    role: UserRole.STUDENT,
  });

  // --- Certificate Template ---
  const existingTemplate = await prisma.certificateTemplate.findUnique({
    where: { key: "default" },
  });

  if (!existingTemplate) {
    await prisma.certificateTemplate.create({
      data: {
        key: "default",
        name: "Default Certificate",
        instituteName: "Route to Janna Institute",
        certificateTitle: "Certificate of Completion",
        bodyText:
          "This certificate is proudly presented for successfully completing the course with dedication and discipline.",
        footerText:
          "This certificate can be verified online using the certificate ID.",
        signerName: "Academic Director",
        signerTitle: "Route to Janna",
        accentColor: "#11624f",
      },
    });
    console.log("Created default certificate template");
  }

  // --- Course ---
  const courseSlug = "foundations-of-alimiyat";
  let course = await prisma.course.findUnique({
    where: { slug: courseSlug },
  });

  if (!course) {
    course = await prisma.course.create({
      data: {
        slug: courseSlug,
        title: "Foundations of Alimiyat",
        summary:
          "A structured introduction to essential Islamic sciences covering Quran, Hadith, Fiqh, and Aqeedah.",
        description:
          "This comprehensive 12-week course provides a structured introduction to the essential Islamic sciences. Students will study the foundations of Quran recitation, Hadith authentication, Islamic jurisprudence (Fiqh), and creed (Aqeedah). Each week includes live lectures, guided study materials, and assessments to ensure solid understanding before progressing.",
        priceInr: 2999,
        duration: "12 weeks",
        status: "PUBLISHED",
        teacherId: teacher.id,
      },
    });
    console.log(`Created course: ${course.title}`);
  }

  // --- Module + Lectures ---
  let module1 = await prisma.module.findFirst({
    where: { courseId: course.id, position: 1 },
  });

  if (!module1) {
    module1 = await prisma.module.create({
      data: {
        courseId: course.id,
        title: "Introduction to Islamic Sciences",
        position: 1,
      },
    });
    console.log(`Created module: ${module1.title}`);

    await prisma.lecture.createMany({
      data: [
        {
          moduleId: module1.id,
          title: "Welcome & Course Overview",
          description: "Introduction to the course structure and expectations.",
          youtubeVideoId: "jNQXAC9IVRw", // "Me at the zoo" - first YouTube video
          position: 1,
        },
        {
          moduleId: module1.id,
          title: "The Importance of Seeking Knowledge",
          description:
            "Understanding the virtues and etiquettes of seeking Islamic knowledge.",
          position: 2,
        },
        {
          moduleId: module1.id,
          title: "Overview of Islamic Sciences",
          description:
            "A high-level look at Quran, Hadith, Fiqh, and Aqeedah.",
          position: 3,
        },
      ],
    });
    console.log("Created 3 lectures in module 1");
  }

  // --- Enrollment (completed) ---
  const existingEnrollment = await prisma.enrollment.findUnique({
    where: {
      userId_courseId: {
        userId: student.id,
        courseId: course.id,
      },
    },
  });

  if (!existingEnrollment) {
    await prisma.enrollment.create({
      data: {
        userId: student.id,
        courseId: course.id,
        status: "COMPLETED",
        progressPct: 100,
        completedAt: new Date(),
      },
    });
    console.log(`Enrolled and completed: ${student.name} → ${course.title}`);
  }

  // --- Certificate ---
  const certId = "RTJ-SEED1-TEST1-DEMO1";
  const existingCert = await prisma.certificate.findUnique({
    where: { certificateId: certId },
  });

  if (!existingCert) {
    await prisma.certificate.create({
      data: {
        certificateId: certId,
        userId: student.id,
        courseId: course.id,
        studentName: student.name ?? "Test Student",
        courseName: course.title,
        status: "ISSUED",
      },
    });
    console.log(`Issued certificate: ${certId}`);
  }

  // --- Payment (paid) ---
  const existingPayment = await prisma.payment.findFirst({
    where: { userId: student.id, courseId: course.id },
  });

  if (!existingPayment) {
    await prisma.payment.create({
      data: {
        userId: student.id,
        courseId: course.id,
        amountInr: course.priceInr,
        status: "PAID",
        purpose: "Course enrollment",
        method: "razorpay",
        verifiedAt: new Date(),
      },
    });
    console.log("Created paid payment record");
  }

  // --- Live Session ---
  const existingSession = await prisma.liveSession.findFirst({
    where: { courseId: course.id },
  });

  if (!existingSession) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(10, 0, 0, 0);

    await prisma.liveSession.create({
      data: {
        courseId: course.id,
        title: "Week 1 – Live Q&A Session",
        description: "Interactive Q&A after completing the first module.",
        zoomLink: "https://zoom.us/j/1234567890",
        startsAt: tomorrow,
        type: "GROUP",
        status: "SCHEDULED",
      },
    });
    console.log("Created upcoming live session");
  }

  console.log("\n--- Seed complete ---");
  console.log("Test accounts (password: ChangeMe@123456):");
  console.log("  Admin:   admin@routetojanna.test");
  console.log("  Teacher: teacher@routetojanna.test");
  console.log("  Student: student@routetojanna.test");
  console.log(`\nTest certificate ID: ${certId}`);
  console.log(`Verify at: /verify/${certId}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
