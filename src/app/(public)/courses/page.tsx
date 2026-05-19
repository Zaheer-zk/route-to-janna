import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

export default async function CoursesPage() {
  const courses = await db.course.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
  });

  return (
    <SimplePage
      title="Courses"
      description="Browse available Alimiyat institute courses and enroll securely."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {courses.length === 0 ? (
          <p className="text-muted-foreground col-span-2">No courses available at the moment.</p>
        ) : (
          courses.map((course) => (
            <Card key={course.slug}>
            <CardHeader>
              <CardTitle>{course.title}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {course.duration} ·{" "}
                {course.priceInr === 0
                  ? "Free"
                  : `₹${course.priceInr.toLocaleString("en-IN")}`}
              </p>
            </CardHeader>
            <CardContent>
              <p className="mb-5">{course.summary}</p>
              <Button asChild>
                <Link href={`/courses/${course.slug}`}>View course</Link>
              </Button>
            </CardContent>
          </Card>
        )))}
      </div>
    </SimplePage>
  );
}
