import { CourseForm } from "@/components/admin/course-form";
import { SimplePage } from "@/components/layout/simple-page";
import { createCourse } from "@/app/(admin)/admin/courses/actions";
import { db } from "@/lib/db";

export default async function NewCoursePage() {
  const teachers = await db.user.findMany({
    where: { role: "TEACHER" },
    select: { id: true, name: true, email: true },
    orderBy: { name: "asc" },
  });

  return (
    <SimplePage
      title="Add Course"
      description="Create course details, pricing, teacher assignment, and publish status."
    >
      <CourseForm
        action={createCourse}
        submitLabel="Save course and add materials"
        teachers={teachers}
      />
    </SimplePage>
  );
}
