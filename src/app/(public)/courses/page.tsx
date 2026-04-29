import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { courseCards } from "@/lib/page-data";

export default function CoursesPage() {
  return (
    <SimplePage
      title="Courses"
      description="Browse available Alimiyat institute courses and enroll securely."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {courseCards.map((course) => (
          <Card key={course.slug}>
            <CardHeader>
              <CardTitle>{course.title}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {course.duration} · {course.price}
              </p>
            </CardHeader>
            <CardContent>
              <p className="mb-5">{course.summary}</p>
              <Button asChild>
                <Link href={`/courses/${course.slug}`}>View course</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </SimplePage>
  );
}
