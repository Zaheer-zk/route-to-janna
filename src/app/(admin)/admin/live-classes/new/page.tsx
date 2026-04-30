import { createLiveClass } from "@/app/(admin)/admin/live-classes/actions";
import { LiveClassForm } from "@/components/admin/live-class-form";
import { SimplePage } from "@/components/layout/simple-page";
import { BackButton } from "@/components/ui/back-button";
import { db } from "@/lib/db";

export default async function NewLiveClassPage() {
  const [courses, students] = await Promise.all([
    db.course.findMany({
      orderBy: { title: "asc" },
      select: { id: true, title: true },
    }),
    db.user.findMany({
      orderBy: { name: "asc" },
      select: { email: true, id: true, name: true },
      where: { role: "STUDENT" },
    }),
  ]);

  return (
    <SimplePage
      title="Create Live Class"
      description="Schedule a Zoom class connected to a course or an individual student."
    >
      <div className="mb-6">
        <BackButton fallbackHref="/admin/live-classes" label="Back to live classes" />
      </div>
      <LiveClassForm
        action={createLiveClass}
        courses={courses}
        students={students}
        submitLabel="Create live class"
      />
    </SimplePage>
  );
}
