import Link from "next/link";

import { cancelLiveClass } from "@/app/(admin)/admin/live-classes/actions";
import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubmitButton } from "@/components/ui/submit-button";
import { db } from "@/lib/db";

const statusOptions = ["SCHEDULED", "LIVE", "COMPLETED", "CANCELLED"] as const;
const typeOptions = ["GROUP", "INDIVIDUAL"] as const;

type StatusFilter = (typeof statusOptions)[number];
type TypeFilter = (typeof typeOptions)[number];

function getStatusFilter(value: string | undefined): StatusFilter | undefined {
  return statusOptions.find((status) => status === value);
}

function getTypeFilter(value: string | undefined): TypeFilter | undefined {
  return typeOptions.find((type) => type === value);
}

export default async function LiveClassesPage({
  searchParams,
}: {
  searchParams: Promise<{
    courseId?: string;
    status?: string;
    type?: string;
  }>;
}) {
  const params = await searchParams;
  const status = getStatusFilter(params.status);
  const type = getTypeFilter(params.type);
  const courseId = params.courseId?.trim() || undefined;

  const [liveClasses, courses] = await Promise.all([
    db.liveSession.findMany({
      where: {
        ...(courseId ? { courseId } : {}),
        ...(status ? { status } : {}),
        ...(type ? { type } : {}),
      },
      include: {
        course: {
          select: { title: true },
        },
        student: {
          select: { email: true, name: true },
        },
      },
      orderBy: { startsAt: "asc" },
    }),
    db.course.findMany({
      orderBy: { title: "asc" },
      select: { id: true, title: true },
    }),
  ]);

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

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-3 md:grid-cols-[1fr_180px_180px_auto]" action="/admin/live-classes">
            <select
              className="h-11 rounded-md border border-border bg-card px-3 text-sm text-foreground"
              defaultValue={courseId ?? ""}
              name="courseId"
            >
              <option value="">All courses</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
            <select
              className="h-11 rounded-md border border-border bg-card px-3 text-sm text-foreground"
              defaultValue={status ?? ""}
              name="status"
            >
              <option value="">All statuses</option>
              {statusOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <select
              className="h-11 rounded-md border border-border bg-card px-3 text-sm text-foreground"
              defaultValue={type ?? ""}
              name="type"
            >
              <option value="">All types</option>
              {typeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <div className="flex gap-2">
              <Button className="flex-1" type="submit">
                Apply
              </Button>
              <Button asChild className="flex-1" variant="outline">
                <Link href="/admin/live-classes">Reset</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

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
                  <div className="flex flex-wrap gap-2">
                    <Button asChild variant="outline">
                      <a href={liveClass.zoomLink} rel="noreferrer" target="_blank">
                        Open Zoom
                      </a>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href={`/admin/live-classes/${liveClass.id}/edit`}>
                        Edit
                      </Link>
                    </Button>
                    {!["CANCELLED", "COMPLETED"].includes(liveClass.status) ? (
                      <form action={cancelLiveClass.bind(null, liveClass.id)}>
                        <SubmitButton pendingLabel="Cancelling..." variant="outline">
                          Cancel
                        </SubmitButton>
                      </form>
                    ) : null}
                  </div>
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
