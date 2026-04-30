import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

export default async function ManageStudentsPage() {
  const students = await db.user.findMany({
    where: { role: "STUDENT" },
    include: {
      enrollments: {
        include: {
          course: {
            select: { title: true, status: true },
          },
        },
        orderBy: { createdAt: "desc" },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <SimplePage
      title="Manage Students"
      description="View students, update profiles, reset access, and manage enrollments."
    >
      <div className="mb-6">
        <Button asChild>
          <Link href="/admin/students/new">Create student</Link>
        </Button>
      </div>

      {students.length > 0 ? (
        <div className="grid gap-4">
          {students.map((student) => (
            <Card key={student.id}>
              <CardHeader>
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <CardTitle>{student.name ?? "Student"}</CardTitle>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {student.email}
                    </p>
                  </div>
                  <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {student.enrollments.length} enrollments
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-5 text-sm">
                  {student.enrollments.length > 0
                    ? student.enrollments
                        .map((enrollment) => enrollment.course.title)
                        .join(", ")
                    : "No enrolled courses yet."}
                </div>
                <Button asChild variant="outline">
                  <Link href={`/admin/students/${student.id}`}>Manage student</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No students yet</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-5">Create or register students to manage enrollments.</p>
            <Button asChild>
              <Link href="/admin/students/new">Create student</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </SimplePage>
  );
}
