import { notFound } from "next/navigation";

import { CourseForm } from "@/components/admin/course-form";
import { SimplePage } from "@/components/layout/simple-page";
import { BackButton } from "@/components/ui/back-button";
import { updateCourse } from "@/app/(admin)/admin/courses/actions";
import { db } from "@/lib/db";

export default async function EditCoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const [course, teachers] = await Promise.all([
    db.course.findUnique({ where: { id: courseId } }),
    db.user.findMany({
      where: { role: "TEACHER" },
      select: { id: true, name: true, email: true },
      orderBy: { name: "asc" },
    }),
  ]);

  if (!course) {
    notFound();
  }

  const action = updateCourse.bind(null, course.id);

  return (
    <SimplePage
      title="Update Course"
      description="Modify title, details, teacher, price, image, and publish status."
    >
      <div className="mb-6">
        <BackButton fallbackHref="/admin/courses" label="Back to courses" />
      </div>
      <CourseForm
        action={action}
        course={course}
        submitLabel="Update course"
        teachers={teachers}
      />
    </SimplePage>
  );
}
