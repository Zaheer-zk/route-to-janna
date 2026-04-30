import { notFound } from "next/navigation";

import { updateLiveClass } from "@/app/(admin)/admin/live-classes/actions";
import { LiveClassForm } from "@/components/admin/live-class-form";
import { SimplePage } from "@/components/layout/simple-page";
import { BackButton } from "@/components/ui/back-button";
import { db } from "@/lib/db";

export default async function EditLiveClassPage({
  params,
}: {
  params: Promise<{ liveClassId: string }>;
}) {
  const { liveClassId } = await params;
  const [liveClass, courses, students] = await Promise.all([
    db.liveSession.findUnique({
      where: { id: liveClassId },
    }),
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

  if (!liveClass) {
    notFound();
  }

  const action = updateLiveClass.bind(null, liveClass.id);

  return (
    <SimplePage
      title="Edit Live Class"
      description="Update schedule, Zoom link, class type, course, student, and status."
    >
      <div className="mb-6">
        <BackButton fallbackHref="/admin/live-classes" label="Back to live classes" />
      </div>
      <LiveClassForm
        action={action}
        courses={courses}
        liveClass={liveClass}
        students={students}
        submitLabel="Update live class"
      />
    </SimplePage>
  );
}
