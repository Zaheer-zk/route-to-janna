import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

export default async function LiveClassesPage() {
  const liveClasses = await db.liveSession.findMany({
    include: {
      course: {
        select: { title: true },
      },
      student: {
        select: { email: true, name: true },
      },
    },
    orderBy: { startsAt: "asc" },
  });

  const totals = {
    cancelled: liveClasses.filter((liveClass) => liveClass.status === "CANCELLED").length,
    completed: liveClasses.filter((liveClass) => liveClass.status === "COMPLETED").length,
    live: liveClasses.filter((liveClass) => liveClass.status === "LIVE").length,
    scheduled: liveClasses.filter((liveClass) => liveClass.status === "SCHEDULED").length,
  };

  return (
    <SimplePage
      title="Manage Live Classes"
      description="Create and edit Zoom live classes for full courses or individual students."
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Button asChild>
          <Link href="/admin/live-classes/new">Create live class</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/admin">Back to admin</Link>
        </Button>
      </div>

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        {[
          ["Scheduled", totals.scheduled],
          ["Live", totals.live],
          ["Completed", totals.completed],
          ["Cancelled", totals.cancelled],
        ].map(([label, value]) => (
          <Card key={label}>
            <CardHeader>
              <CardTitle>{label}</CardTitle>
            </CardHeader>
            <CardContent>
              <span className="text-3xl font-semibold text-foreground">{value}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      {liveClasses.length > 0 ? (
        <div className="grid gap-4">
          {liveClasses.map((liveClass) => (
            <Card key={liveClass.id}>
              <CardHeader>
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <CardTitle>{liveClass.title}</CardTitle>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {liveClass.course.title} · {liveClass.type}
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
                <div className="grid gap-3 text-sm text-muted-foreground md:grid-cols-[1fr_auto] md:items-center">
                  <div className="space-y-1">
                    <p>Starts: {liveClass.startsAt.toLocaleString("en-IN")}</p>
                    <p>
                      Ends:{" "}
                      {liveClass.endsAt
                        ? liveClass.endsAt.toLocaleString("en-IN")
                        : "Not set"}
                    </p>
                    <p className="break-all">Zoom: {liveClass.zoomLink}</p>
                  </div>
                  <Button asChild variant="outline">
                    <Link href={`/admin/live-classes/${liveClass.id}/edit`}>
                      Edit
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No live classes yet</CardTitle>
          </CardHeader>
          <CardContent>
            Create live classes for course batches or individual student sessions.
          </CardContent>
        </Card>
      )}
    </SimplePage>
  );
}
