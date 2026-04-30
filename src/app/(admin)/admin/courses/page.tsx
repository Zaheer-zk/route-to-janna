import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

export default async function ManageCoursesPage() {
  const courses = await db.course.findMany({
    include: {
      teacher: {
        select: { name: true, email: true },
      },
      _count: {
        select: { modules: true, enrollments: true },
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <SimplePage
      title="Manage Courses"
      description="List, add, update, publish, and manage course materials."
    >
      <div className="mb-6 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/admin/courses/new">Add course</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/admin/lectures">Lecture manager</Link>
        </Button>
      </div>

      {courses.length > 0 ? (
        <div className="grid gap-4">
          {courses.map((course) => (
            <Card key={course.id}>
              <CardHeader>
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <CardTitle>{course.title}</CardTitle>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {course.slug} · {course.duration} · INR {course.priceInr}
                    </p>
                  </div>
                  <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {course.status}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-4">{course.summary}</p>
                <div className="mb-5 grid gap-2 text-sm md:grid-cols-3">
                  <p>Teacher: {course.teacher?.name ?? course.teacher?.email ?? "Not assigned"}</p>
                  <p>Modules: {course._count.modules}</p>
                  <p>Students: {course._count.enrollments}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button asChild variant="outline">
                    <Link href={`/admin/courses/${course.id}/edit`}>Edit details</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href={`/admin/courses/${course.id}/materials`}>
                      Materials and videos
                    </Link>
                  </Button>
                  <Button asChild variant="ghost">
                    <Link href={`/courses/${course.slug}`}>Public page</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No courses yet</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-5">
              Create your first course, then add modules, materials, and YouTube
              lecture links.
            </p>
            <Button asChild>
              <Link href="/admin/courses/new">Add first course</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </SimplePage>
  );
}
