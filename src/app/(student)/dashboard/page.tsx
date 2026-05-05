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

export default async function StudentDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/login");
  }

  const now = new Date();
  const earliestVisibleStart = new Date(now.getTime() - 2 * 60 * 60_000);
  const student = await db.user.findUnique({
    where: { id: session.user.id },
    include: {
      enrollments: {
        include: {
          course: {
            include: {
              liveSessions: {
                where: {
                  OR: [{ studentId: null }, { studentId: session.user.id }],
                  startsAt: { gte: earliestVisibleStart },
                  status: { in: [...activeLiveClassStatuses] },
                },
                orderBy: { startsAt: "asc" },
                take: 3,
              },
            },
          },
        },
        orderBy: { updatedAt: "desc" },
      },
      certificates: {
        orderBy: { issuedAt: "desc" },
        take: 3,
      },
    },
  });

  if (!student) {
    redirect("/login");
  }

  const activeEnrollment = student.enrollments[0];
  const upcomingSessions = student.enrollments.flatMap((enrollment) =>
    enrollment.course.liveSessions.map((session) => ({
      ...session,
      courseTitle: enrollment.course.title,
    })),
  );
  const averageProgress =
    student.enrollments.length > 0
      ? Math.round(
          student.enrollments.reduce(
            (total, enrollment) => total + enrollment.progressPct,
            0,
          ) / student.enrollments.length,
        )
      : 0;

  return (
    <SimplePage
      title="Student Dashboard"
      description={`Welcome ${student.name ?? "student"}. View your courses, classes, progress, and certificates.`}
    >
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Courses</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-3xl font-semibold text-foreground">
              {student.enrollments.length}
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-3xl font-semibold text-foreground">
              {averageProgress}%
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Classes</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-3xl font-semibold text-foreground">
              {upcomingSessions.length}
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Certificates</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-3xl font-semibold text-foreground">
              {student.certificates.length}
            </span>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <CardTitle>Current Course</CardTitle>
          </CardHeader>
          <CardContent>
            {activeEnrollment ? (
              <>
                <h3 className="text-lg font-semibold text-foreground">
                  {activeEnrollment.course.title}
                </h3>
                <p className="mt-2">{activeEnrollment.course.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button asChild>
                    <Link href="/my-courses">Continue learning</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/profile">Open profile</Link>
                  </Button>
                </div>
              </>
            ) : (
              <>
                <p className="mb-5">No enrolled course yet.</p>
                <Button asChild>
                  <Link href="/courses">Browse courses</Link>
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Classes</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingSessions.length > 0 ? (
              <div className="space-y-3">
                {upcomingSessions.slice(0, 3).map((session) => {
                  const joinState = getLiveClassJoinState(session);

                  return (
                    <div
                      className="rounded-md border border-border bg-surface p-3"
                      key={session.id}
                    >
                      <p className="font-medium text-foreground">{session.title}</p>
                      <p className="mt-1 text-xs">
                        {session.courseTitle} · {session.startsAt.toLocaleString("en-IN")}
                      </p>
                      {joinState.canJoin ? (
                        <Button asChild className="mt-3 h-9 px-3 text-xs">
                          <a href={session.zoomLink} rel="noreferrer" target="_blank">
                            {joinState.label}
                          </a>
                        </Button>
                      ) : (
                        <p className="mt-2 text-xs text-muted-foreground">
                          {joinState.label}
                        </p>
                      )}
                    </div>
                  );
                })}
                <Button asChild className="w-full" variant="outline">
                  <Link href="/live-classes">View all live classes</Link>
                </Button>
              </div>
            ) : (
              <p>No upcoming classes yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </SimplePage>
  );
}
