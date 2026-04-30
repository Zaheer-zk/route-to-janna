import Link from "next/link";
import { notFound } from "next/navigation";

import {
  createLiveSession,
  createLecture,
  createModule,
} from "@/app/(admin)/admin/courses/actions";
import {
  LectureForm,
  LiveSessionForm,
  ModuleForm,
} from "@/components/admin/course-material-forms";
import { SimplePage } from "@/components/layout/simple-page";
import { BackButton } from "@/components/ui/back-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

export default async function CourseMaterialsPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = await db.course.findUnique({
    where: { id: courseId },
    include: {
      modules: {
        include: {
          lectures: {
            orderBy: { position: "asc" },
          },
        },
        orderBy: { position: "asc" },
      },
      enrollments: {
        include: {
          user: {
            select: { id: true, name: true, email: true },
          },
        },
        orderBy: { createdAt: "desc" },
      },
      liveSessions: {
        include: {
          student: {
            select: { name: true, email: true },
          },
        },
        orderBy: { startsAt: "asc" },
      },
    },
  });

  if (!course) {
    notFound();
  }

  const moduleAction = createModule.bind(null, course.id);
  const lectureAction = createLecture.bind(null, course.id);
  const liveSessionAction = createLiveSession.bind(null, course.id);

  return (
    <SimplePage
      title="Course Materials"
      description={`Manage modules, lecture materials, links, and YouTube videos for ${course.title}.`}
    >
      <div className="mb-6 flex flex-wrap gap-3">
        <BackButton fallbackHref="/admin/courses" label="Back to courses" />
        <Button asChild variant="outline">
          <Link href={`/admin/courses/${course.id}/edit`}>Edit course details</Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Add Module</CardTitle>
            </CardHeader>
            <CardContent>
              <ModuleForm action={moduleAction} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Add Lecture</CardTitle>
            </CardHeader>
            <CardContent>
              <LectureForm action={lectureAction} modules={course.modules} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Add Live Session</CardTitle>
            </CardHeader>
            <CardContent>
              <LiveSessionForm
                action={liveSessionAction}
                enrollments={course.enrollments}
              />
            </CardContent>
          </Card>
        </div>

        <section className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Live Sessions</CardTitle>
              <p className="text-sm text-muted-foreground">
                Zoom links for group or individual course sessions.
              </p>
            </CardHeader>
            <CardContent>
              {course.liveSessions.length > 0 ? (
                <div className="grid gap-3">
                  {course.liveSessions.map((session) => (
                    <div
                      className="rounded-md border border-border bg-surface p-4"
                      key={session.id}
                    >
                      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                        <div>
                          <h3 className="font-semibold">{session.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {session.startsAt.toLocaleString("en-IN")} · {session.type}
                            {session.student
                              ? ` · ${session.student.name ?? session.student.email}`
                              : ""}
                          </p>
                        </div>
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                          {session.status}
                        </span>
                      </div>
                      <p className="mt-3 break-all text-xs text-muted-foreground">
                        Zoom: {session.zoomLink}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No live sessions added yet.</p>
              )}
            </CardContent>
          </Card>

          {course.modules.length > 0 ? (
            course.modules.map((module) => (
              <Card key={module.id}>
                <CardHeader>
                  <CardTitle>
                    {module.position}. {module.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {module.lectures.length} lectures
                  </p>
                </CardHeader>
                <CardContent>
                  {module.lectures.length > 0 ? (
                    <div className="grid gap-3">
                      {module.lectures.map((lecture) => (
                        <div
                          className="rounded-md border border-border bg-surface p-4"
                          key={lecture.id}
                        >
                          <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                            <div>
                              <h3 className="font-semibold">
                                {lecture.position}. {lecture.title}
                              </h3>
                              {lecture.description ? (
                                <p className="mt-1 text-sm text-muted-foreground">
                                  {lecture.description}
                                </p>
                              ) : null}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {lecture.youtubeVideoId ? "YouTube linked" : "No video"}
                            </div>
                          </div>
                          <div className="mt-3 grid gap-2 text-xs text-muted-foreground md:grid-cols-2">
                            <p>Video: {lecture.youtubeVideoId ?? "Not added"}</p>
                            <p>Material: {lecture.materialUrl ?? "Not added"}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p>No lectures added in this module yet.</p>
                  )}
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>No modules yet</CardTitle>
              </CardHeader>
              <CardContent>
                Add a module first, then attach lectures, materials, and YouTube
                links to it.
              </CardContent>
            </Card>
          )}
        </section>
      </div>
    </SimplePage>
  );
}
