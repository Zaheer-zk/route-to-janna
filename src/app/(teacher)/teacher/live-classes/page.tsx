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
  getLiveClassTimeLabel,
} from "@/lib/live-classes";

export default async function TeacherLiveClassesPage() {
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
        select: {
          title: true,
          liveSessions: {
            where: {
              startsAt: { gte: earliestVisibleStart },
              status: { in: [...activeLiveClassStatuses] },
            },
            include: {
              student: { select: { email: true, name: true } },
            },
            orderBy: { startsAt: "asc" },
          },
        },
      },
    },
  });

  if (!teacher) {
    redirect("/teacher/login");
  }

  const liveClasses = teacher.taughtCourses
    .flatMap((course) =>
      course.liveSessions.map((liveClass) => ({
        ...liveClass,
        courseTitle: course.title,
      })),
    )
    .sort((first, second) => first.startsAt.getTime() - second.startsAt.getTime());

  return (
    <SimplePage
      title="Teacher Live Classes"
      description="Review upcoming group classes and individual student sessions."
    >
      <div className="mb-6">
        <Button asChild variant="outline">
          <Link href="/teacher">Back to dashboard</Link>
        </Button>
      </div>

      {liveClasses.length > 0 ? (
        <div className="grid gap-4">
          {liveClasses.map((liveClass) => {
            const joinState = getLiveClassJoinState(liveClass, {
              privileged: true,
            });

            return (
              <Card key={liveClass.id}>
                <CardHeader>
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <CardTitle>{liveClass.title}</CardTitle>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {liveClass.courseTitle} · {liveClass.type}
                        {liveClass.student
                          ? ` · ${liveClass.student.name ?? liveClass.student.email}`
                          : ""}
                      </p>
                    </div>
                    <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {liveClass.status}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>{getLiveClassTimeLabel(liveClass.startsAt)}</p>
                      <p>Starts: {liveClass.startsAt.toLocaleString("en-IN")}</p>
                      <p>
                        Ends:{" "}
                        {liveClass.endsAt
                          ? liveClass.endsAt.toLocaleString("en-IN")
                          : "Not set"}
                      </p>
                    </div>
                    {joinState.canJoin ? (
                      <Button asChild>
                        <a href={liveClass.zoomLink} rel="noreferrer" target="_blank">
                          {joinState.label}
                        </a>
                      </Button>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        {joinState.label}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No upcoming live classes</CardTitle>
          </CardHeader>
          <CardContent>
            Assigned course live classes will appear here after admin schedules them.
          </CardContent>
        </Card>
      )}
    </SimplePage>
  );
}
