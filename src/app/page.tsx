import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck, Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

const featuredCourses = [
  {
    title: "Foundations of Alimiyat",
    duration: "12 weeks",
    description: "A structured introduction to essential Islamic sciences.",
  },
  {
    title: "Quran Reading Planner",
    duration: "Short course",
    description: "A guided plan for consistent recitation and revision.",
  },
  {
    title: "Islamic Q&A Methodology",
    duration: "6 weeks",
    description: "Learn how scholarly answers are researched and presented.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="border-b border-border bg-card">
        <div className="mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center px-6 py-16">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Alimiyat Institute LMS
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-foreground md:text-6xl">
              {siteConfig.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              A calm, secure, and step-by-step learning portal for courses,
              live classes, lectures, quizzes, grades, and certificates.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/courses">
                  View Courses <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/login">Student Login</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <BookOpen className="size-5 text-primary" />
              <CardTitle>Structured Courses</CardTitle>
            </CardHeader>
            <CardContent>
              Lecture-wise modules, materials, quizzes, grades, and progress.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <ShieldCheck className="size-5 text-primary" />
              <CardTitle>Secure Access</CardTitle>
            </CardHeader>
            <CardContent>
              Role-based dashboards for students, teachers, and admins.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Trophy className="size-5 text-primary" />
              <CardTitle>Verified Certificates</CardTitle>
            </CardHeader>
            <CardContent>
              PDF certificates with unique IDs, QR codes, and verification.
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">Featured Courses</h2>
            <p className="mt-2 text-muted-foreground">
              Start with a clear path from enrollment to certification.
            </p>
          </div>
          <Link className="text-sm font-medium text-primary" href="/courses">
            All courses
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {featuredCourses.map((course) => (
            <Card key={course.title}>
              <CardHeader>
                <CardTitle>{course.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{course.duration}</p>
              </CardHeader>
              <CardContent>
                <p className="mb-5 text-sm leading-6 text-muted-foreground">
                  {course.description}
                </p>
                <Button asChild variant="outline">
                  <Link href="/courses/foundations-of-alimiyat">Details</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
