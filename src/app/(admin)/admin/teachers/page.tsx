import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

export default async function ManageTeachersPage() {
  const teachers = await db.user.findMany({
    where: { role: "TEACHER" },
    include: {
      taughtCourses: {
        select: {
          id: true,
          title: true,
          status: true,
        },
        orderBy: { title: "asc" },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <SimplePage
      title="Manage Teachers"
      description="Create teacher accounts, update access, and assign courses."
    >
      <div className="mb-6">
        <Button asChild>
          <Link href="/admin/teachers/new">Create teacher</Link>
        </Button>
      </div>

      {teachers.length > 0 ? (
        <div className="grid gap-4">
          {teachers.map((teacher) => (
            <Card key={teacher.id}>
              <CardHeader>
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <CardTitle>{teacher.name ?? "Teacher"}</CardTitle>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {teacher.email}
                    </p>
                  </div>
                  <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {teacher.taughtCourses.length} courses
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-5 text-sm">
                  {teacher.taughtCourses.length > 0
                    ? teacher.taughtCourses.map((course) => course.title).join(", ")
                    : "No assigned courses yet."}
                </div>
                <Button asChild variant="outline">
                  <Link href={`/admin/teachers/${teacher.id}`}>Manage teacher</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No teachers yet</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-5">Create a teacher account before assigning courses.</p>
            <Button asChild>
              <Link href="/admin/teachers/new">Create teacher</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </SimplePage>
  );
}
