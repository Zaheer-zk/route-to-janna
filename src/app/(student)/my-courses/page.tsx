import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function MyCoursesPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/login");
  }

  const enrollments = await db.enrollment.findMany({
    where: { userId: session.user.id },
    include: {
      course: {
        include: {
          modules: {
            include: {
              lectures: {
                orderBy: { position: "asc" },
              },
            },
            orderBy: { position: "asc" },
          },
        },
      },
    },
  });

  return (
    <SimplePage
      title="My Courses"
      description="Access your enrolled courses and pick up where you left off."
    >
      {enrollments.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center p-12 text-center">
            <p className="text-muted-foreground mb-4">You are not enrolled in any courses yet.</p>
            <Button asChild>
              <Link href="/courses">Browse Courses</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {enrollments.map((enrollment) => {
            const course = enrollment.course;
            return (
              <Card key={enrollment.id}>
                <CardHeader>
                  <CardTitle>{course.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  {course.modules.length > 0 ? (
                    course.modules.map((mod, modIndex) => (
                      <div key={mod.id} className="border rounded-md p-4 bg-muted/20">
                        <h3 className="font-semibold mb-2">Module {modIndex + 1}: {mod.title}</h3>
                        <div className="flex flex-col gap-2">
                          {mod.lectures.length > 0 ? (
                            mod.lectures.map((lecture, lecIndex) => (
                              <div key={lecture.id} className="flex items-center justify-between">
                                <span className="text-sm">
                                  {modIndex + 1}.{lecIndex + 1} {lecture.title}
                                </span>
                                <Button asChild className="h-9 px-3" variant="outline">
                                  <Link href={`/learn/${course.slug}/${lecture.id}`}>Watch</Link>
                                </Button>
                              </div>
                            ))
                          ) : (
                            <p className="text-sm text-muted-foreground">No lectures available.</p>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">No modules available.</p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </SimplePage>
  );
}
