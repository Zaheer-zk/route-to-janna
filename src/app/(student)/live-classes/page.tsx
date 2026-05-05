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

export default async function StudentLiveClassesPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/login");
  }

  const now = new Date();
  const earliestVisibleStart = new Date(now.getTime() - 2 * 60 * 60_000);
  const enrollments = await db.enrollment.findMany({
    where: { userId: session.user.id },
    include: {
      course: {
        select: {
          title: true,
          liveSessions: {
            where: {
              OR: [{ studentId: null }, { studentId: session.user.id }],
              startsAt: { gte: earliestVisibleStart },
              status: { in: [...activeLiveClassStatuses] },
            },
            orderBy: { startsAt: "asc" },
          },
        },
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  const liveClasses = enrollments
    .flatMap((enrollment) =>
      enrollment.course.liveSessions.map((liveClass) => ({
        ...liveClass,
        courseTitle: enrollment.course.title,
      })),
    )
    .sort((first, second) => first.startsAt.getTime() - second.startsAt.getTime());

  return (
    <SimplePage
      title="Live Classes"
      description="Your upcoming Zoom classes. Join links open shortly before class starts."
    >
      <div className="mb-6">
        <Button asChild variant="outline">
          <Link href="/dashboard">Back to dashboard</Link>
        </Button>
      </div>

      {liveClasses.length > 0 ? (
        <div className="grid gap-4">
          {liveClasses.map((liveClass) => {
            const joinState = getLiveClassJoinState(liveClass);

            return (
              <Card key={liveClass.id}>
                <CardHeader>
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <CardTitle>{liveClass.title}</CardTitle>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {liveClass.courseTitle} · {liveClass.type}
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
                      <p className="max-w-56 text-sm text-muted-foreground">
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
            <CardTitle>No live classes scheduled</CardTitle>
          </CardHeader>
          <CardContent>
            Your course live classes will appear here after admin schedules them.
          </CardContent>
        </Card>
      )}
    </SimplePage>
  );
}
