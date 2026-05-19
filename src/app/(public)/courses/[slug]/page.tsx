import Link from "next/link";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { Clock, BookOpen, ExternalLink, User as UserIcon } from "lucide-react";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubmitButton } from "@/components/ui/submit-button";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

import { enrollInFreeCourse } from "../actions";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [{ slug }, session] = await Promise.all([
    params,
    getServerSession(authOptions),
  ]);

  const course = await db.course.findUnique({
    where: { slug },
    include: {
      teacher: true,
      modules: {
        include: {
          lectures: {
            orderBy: { position: "asc" },
          },
        },
        orderBy: { position: "asc" },
      },
    },
  });

  if (!course) {
    notFound();
  }

  const totalLectures = course.modules.reduce(
    (acc, mod) => acc + mod.lectures.length,
    0
  );

  let isEnrolled = false;
  if (session?.user?.id) {
    const enrollment = await db.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: session.user.id,
          courseId: course.id,
        },
      },
    });
    isEnrolled = !!enrollment;
  }

  return (
    <SimplePage
      title={course.title}
      description={course.summary}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>About This Course</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{course.description}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Syllabus</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {course.modules.length > 0 ? (
                course.modules.map((mod, modIndex) => (
                  <div key={mod.id} className="border rounded-md p-4 bg-muted/20">
                    <h3 className="font-semibold mb-2">Module {modIndex + 1}: {mod.title}</h3>
                    <ul className="list-disc list-inside flex flex-col gap-1 text-sm text-muted-foreground">
                      {mod.lectures.length > 0 ? (
                        mod.lectures.map((lecture, lecIndex) => (
                          <li key={lecture.id} className="list-none flex gap-2">
                            <span className="font-medium text-foreground/70">{modIndex + 1}.{lecIndex + 1}</span>
                            {lecture.materialUrl ? (
                              <a
                                className="inline-flex items-center gap-1 text-primary underline-offset-2 hover:underline"
                                href={lecture.materialUrl}
                                rel="noopener noreferrer"
                                target="_blank"
                              >
                                {lecture.title}
                                <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                              </a>
                            ) : (
                              <span>{lecture.title}</span>
                            )}
                          </li>
                        ))
                      ) : (
                        <li>No lectures yet.</li>
                      )}
                    </ul>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground">Syllabus is being updated.</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Enroll</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-4">
                {course.priceInr === 0
                  ? "Free"
                  : `₹${course.priceInr.toLocaleString("en-IN")}`}
              </div>
              <ul className="flex flex-col gap-3 mb-6 text-sm">
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span>Duration: {course.duration}</span>
                </li>
                <li className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-muted-foreground" />
                  <span>{totalLectures} Lectures</span>
                </li>
                {course.teacher && (
                  <li className="flex items-center gap-2">
                    <UserIcon className="w-4 h-4 text-muted-foreground" />
                    <span>Instructor: {course.teacher.name}</span>
                  </li>
                )}
              </ul>
              {isEnrolled ? (
                <Button asChild className="w-full" variant="outline">
                  <Link href="/my-courses">Go to My Courses</Link>
                </Button>
              ) : course.priceInr === 0 ? (
                <form action={enrollInFreeCourse}>
                  <input name="slug" type="hidden" value={course.slug} />
                  <SubmitButton className="w-full" pendingLabel="Enrolling...">
                    Enroll for Free
                  </SubmitButton>
                </form>
              ) : (
                <Button asChild className="w-full">
                  <Link href="/checkout">Enroll Now</Link>
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </SimplePage>
  );
}
