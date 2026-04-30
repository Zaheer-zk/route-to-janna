import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { BookOpen, Mail, ShieldCheck, UserRound } from "lucide-react";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function StudentProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      email: true,
      role: true,
      createdAt: true,
      enrollments: {
        select: {
          id: true,
          status: true,
          progressPct: true,
          completedAt: true,
          course: {
            select: {
              slug: true,
              title: true,
              duration: true,
              summary: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <SimplePage
      title="Student Profile"
      description="Your account details, enrolled courses, and learning access."
    >
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <Card>
          <CardHeader>
            <div className="flex size-12 items-center justify-center rounded-md bg-primary/10 text-primary">
              <UserRound className="size-6" />
            </div>
            <CardTitle>{user.name ?? "Student"}</CardTitle>
            <p className="text-sm text-muted-foreground">{user.role}</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="flex items-center gap-2">
                <Mail className="size-4 text-primary" />
                {user.email}
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-primary" />
                Joined {user.createdAt.toLocaleDateString("en-IN")}
              </p>
            </div>
          </CardContent>
        </Card>

        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                My Courses
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Courses assigned or purchased by this student.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/courses">Browse courses</Link>
            </Button>
          </div>

          {user.enrollments.length > 0 ? (
            <div className="grid gap-4">
              {user.enrollments.map((enrollment) => (
                <Card key={enrollment.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <CardTitle>{enrollment.course.title}</CardTitle>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {enrollment.course.duration} · {enrollment.status}
                        </p>
                      </div>
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        {enrollment.progressPct}% complete
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-5">{enrollment.course.summary}</p>
                    <Button asChild>
                      <Link href={`/courses/${enrollment.course.slug}`}>
                        <BookOpen className="size-4" />
                        Open course
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>No enrolled courses yet</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-5">
                  Once a student enrolls or an admin assigns a course, it will
                  appear here with progress and completion details.
                </p>
                <Button asChild>
                  <Link href="/courses">View available courses</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </section>
      </div>
    </SimplePage>
  );
}
