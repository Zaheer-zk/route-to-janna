import Link from "next/link";
import { notFound } from "next/navigation";

import {
  enrollStudentInCourse,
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

export default async function StudentDetailPage({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
  const { studentId } = await params;
  const [student, courses] = await Promise.all([
    db.user.findFirst({
      where: { id: studentId, role: "STUDENT" },
      include: {
        enrollments: {
          include: {
            course: {
              select: { id: true, title: true, status: true, slug: true },
            },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    }),
    db.course.findMany({
      select: { id: true, title: true, status: true },
      orderBy: { title: "asc" },
    }),
  ]);

  if (!student) {
    notFound();
  }

  const updateAction = updateManagedUser.bind(null, student.id);
  const resetAction = resetManagedUserPassword.bind(null, student.id);
  const enrollAction = enrollStudentInCourse.bind(null, student.id);

  return (
    <SimplePage
      title="Manage Student"
      description="Update student profile, reset password, and manage course enrollments."
    >
      <div className="mb-6">
        <Button asChild variant="outline">
          <Link href="/admin/students">Back to students</Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Student Details</CardTitle>
            </CardHeader>
            <CardContent>
              <ManagedUserForm action={updateAction} user={student} />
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
              <CardTitle>Enroll In Course</CardTitle>
            </CardHeader>
            <CardContent>
              <CourseSelectActionForm
                action={enrollAction}
                courses={courses}
                emptyLabel="Select course"
                submitLabel="Enroll student"
              />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Enrollments</CardTitle>
          </CardHeader>
          <CardContent>
            {student.enrollments.length > 0 ? (
              <div className="grid gap-3">
                {student.enrollments.map((enrollment) => (
                  <div
                    className="rounded-md border border-border bg-surface p-4"
                    key={enrollment.id}
                  >
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h3 className="font-semibold">
                          {enrollment.course.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {enrollment.course.slug}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                          {enrollment.status}
                        </span>
                        <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-foreground">
                          {enrollment.progressPct}% complete
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>No course enrollments yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </SimplePage>
  );
}
