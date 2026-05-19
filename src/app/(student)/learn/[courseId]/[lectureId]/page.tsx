import Link from "next/link";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { ExternalLink, PlayCircle } from "lucide-react";

import { LectureNotes } from "./lecture-notes";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function LecturePage({
  params,
}: {
  params: Promise<{ courseId: string; lectureId: string }>;
}) {
  const [{ courseId, lectureId }, session] = await Promise.all([
    params,
    getServerSession(authOptions),
  ]);

  if (!session?.user?.id) {
    notFound();
  }

  const lecture = await db.lecture.findUnique({
    where: { id: lectureId },
    include: {
      module: {
        include: {
          course: true,
        },
      },
      quiz: true,
    },
  });

  if (!lecture || lecture.module.course.slug !== courseId) {
    notFound();
  }

  const note = await db.note.findUnique({
    where: {
      userId_lectureId: {
        userId: session.user.id,
        lectureId,
      },
    },
  });

  return (
    <SimplePage
      title={lecture.title}
      description={`Module ${lecture.module.position}: ${lecture.module.title}`}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-6">
          {lecture.youtubeVideoId ? (
            <div className="aspect-video w-full overflow-hidden rounded-lg border border-border bg-black">
              <iframe
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="size-full border-0"
                src={`https://www.youtube.com/embed/${lecture.youtubeVideoId}?rel=0`}
                title={lecture.title}
              />
            </div>
          ) : lecture.materialUrl ? (
            <div className="flex aspect-video flex-col items-center justify-center gap-4 rounded-lg border border-border bg-muted px-6 text-center">
              <p className="text-muted-foreground">
                This lesson is delivered through external course material.
              </p>
              <Button asChild>
                <a
                  href={lecture.materialUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Open Lesson Material
                </a>
              </Button>
            </div>
          ) : (
            <div className="flex aspect-video items-center justify-center rounded-lg border border-border bg-muted">
              <p className="text-muted-foreground">No video available for this lecture.</p>
            </div>
          )}

          <Card>
            <CardHeader>
              <CardTitle>My Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <LectureNotes
                courseId={courseId}
                initialNote={note?.content ?? ""}
                lectureId={lectureId}
              />
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Lecture Details</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {lecture.description || "No description provided."}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
            </CardHeader>
            <CardContent>
              {lecture.quiz ? (
                <div className="flex flex-col gap-4">
                  <p className="text-sm text-muted-foreground">
                    Test your knowledge on this lecture by taking the quiz.
                  </p>
                  <Button asChild className="w-full">
                    <Link href={`/learn/${courseId}/${lectureId}/quiz`}>
                      <PlayCircle className="mr-2 h-4 w-4" />
                      Take Quiz
                    </Link>
                  </Button>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No quiz available for this lecture. Continue to the next lecture from your dashboard.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </SimplePage>
  );
}
