import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  activeLiveClassStatuses,
  getLiveClassJoinState,
} from "@/lib/live-classes";

export default async function TeacherDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/teacher/login");
  }

  const now = new Date();
  const earliestVisibleStart = new Date(now.getTime() - 2 * 60 * 60_000);
  const teacher = await db.user.findUnique({
    where: { id: session.user.id },
    include: {
      taughtCourses: {
        include: {
          enrollments: {
            include: {
              user: { select: { name: true, email: true } },
            },
          },
          liveSessions: {
            where: {
              startsAt: { gte: earliestVisibleStart },
              status: { in: [...activeLiveClassStatuses] },
            },
            include: {
              student: { select: { name: true, email: true } },
            },
            orderBy: { startsAt: "asc" },
          },
          modules: {
            include: { lectures: true },
          },
        },
        orderBy: { title: "asc" },
      },
    },
  });

  if (!teacher) {
    redirect("/teacher/login");
  }

  const upcomingClasses = teacher.taughtCourses.flatMap((course) =>
    course.liveSessions.map((liveSession) => ({
      ...liveSession,
      courseTitle: course.title,
    })),
  );
  const studentCount = teacher.taughtCourses.reduce(
    (total, course) => total + course.enrollments.length,
    0,
  );
  const lectureCount = teacher.taughtCourses.reduce(
    (total, course) =>
      total +
      course.modules.reduce(
        (moduleTotal, module) => moduleTotal + module.lectures.length,
        0,
      ),
    0,
  );

  return (
    <SimplePage
      title="Teacher Dashboard"
      description={`Welcome ${teacher.name ?? "teacher"}. Review assigned courses, students, and upcoming classes.`}
    >
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Courses</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-3xl font-semibold text-foreground">
              {teacher.taughtCourses.length}
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Students</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-3xl font-semibold text-foreground">
              {studentCount}
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Lectures</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-3xl font-semibold text-foreground">
              {lectureCount}
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Upcoming</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-3xl font-semibold text-foreground">
              {upcomingClasses.length}
            </span>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">My Courses</h2>
          {teacher.taughtCourses.length > 0 ? (
            teacher.taughtCourses.map((course) => (
              <Card key={course.id}>
                <CardHeader>
                  <CardTitle>{course.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {course.status} · {course.enrollments.length} students
                  </p>
                </CardHeader>
                <CardContent>
                  <p className="mb-5">{course.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    <Button asChild variant="outline">
                      <Link href={`/courses/${course.slug}`}>Public course</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>No assigned courses</CardTitle>
              </CardHeader>
              <CardContent>
                Admin can assign courses from teacher management.
              </CardContent>
            </Card>
          )}
        </section>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Classes</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingClasses.length > 0 ? (
              <div className="space-y-3">
                {upcomingClasses.slice(0, 6).map((liveSession) => {
                  const joinState = getLiveClassJoinState(liveSession, {
                    privileged: true,
                  });

                  return (
                    <div
                      className="rounded-md border border-border bg-surface p-3"
                      key={liveSession.id}
                    >
                      <p className="font-medium text-foreground">
                        {liveSession.title}
                      </p>
                      <p className="mt-1 text-xs">
                        {liveSession.courseTitle} ·{" "}
                        {liveSession.startsAt.toLocaleString("en-IN")}
                      </p>
                      <p className="mt-1 text-xs">
                        {liveSession.type}
                        {liveSession.student
                          ? ` · ${liveSession.student.name ?? liveSession.student.email}`
                          : ""}
                      </p>
                      {joinState.canJoin ? (
                        <Button asChild className="mt-3 h-9 px-3 text-xs">
                          <a href={liveSession.zoomLink} rel="noreferrer" target="_blank">
                            {joinState.label}
                          </a>
                        </Button>
                      ) : null}
                    </div>
                  );
                })}
                <Button asChild className="w-full" variant="outline">
                  <Link href="/teacher/live-classes">View all live classes</Link>
                </Button>
              </div>
            ) : (
              <p>No upcoming classes scheduled.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </SimplePage>
  );
}
