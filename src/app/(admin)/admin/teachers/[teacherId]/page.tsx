import Link from "next/link";
import { notFound } from "next/navigation";

import {
  assignTeacherToCourse,
  resetManagedUserPassword,
  updateManagedUser,
} from "@/app/(admin)/admin/users/actions";
import {
  CourseSelectActionForm,
  ManagedUserForm,
  PasswordResetForm,
} from "@/components/admin/user-admin-forms";
import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

export default async function TeacherDetailPage({
  params,
}: {
  params: Promise<{ teacherId: string }>;
}) {
  const { teacherId } = await params;
  const [teacher, courses] = await Promise.all([
    db.user.findFirst({
      where: { id: teacherId, role: "TEACHER" },
      include: {
        taughtCourses: {
          select: { id: true, title: true, status: true, slug: true },
          orderBy: { title: "asc" },
        },
      },
    }),
    db.course.findMany({
      select: { id: true, title: true, status: true },
      orderBy: { title: "asc" },
    }),
  ]);

  if (!teacher) {
    notFound();
  }

  const updateAction = updateManagedUser.bind(null, teacher.id);
  const resetAction = resetManagedUserPassword.bind(null, teacher.id);
  const assignAction = assignTeacherToCourse.bind(null, teacher.id);

  return (
    <SimplePage
      title="Manage Teacher"
      description="Update teacher profile, reset password, and assign courses."
    >
      <div className="mb-6">
        <Button asChild variant="outline">
          <Link href="/admin/teachers">Back to teachers</Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Teacher Details</CardTitle>
            </CardHeader>
            <CardContent>
              <ManagedUserForm action={updateAction} user={teacher} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Reset Password</CardTitle>
            </CardHeader>
            <CardContent>
              <PasswordResetForm action={resetAction} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Assign Course</CardTitle>
            </CardHeader>
            <CardContent>
              <CourseSelectActionForm
                action={assignAction}
                courses={courses}
                emptyLabel="Select course"
                submitLabel="Assign to teacher"
              />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Assigned Courses</CardTitle>
          </CardHeader>
          <CardContent>
            {teacher.taughtCourses.length > 0 ? (
              <div className="grid gap-3">
                {teacher.taughtCourses.map((course) => (
                  <div
                    className="rounded-md border border-border bg-surface p-4"
                    key={course.id}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">{course.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {course.slug}
                        </p>
                      </div>
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        {course.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>No courses assigned yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </SimplePage>
  );
}
