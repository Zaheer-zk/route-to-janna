import Link from "next/link";

import { SimplePage } from "@/components/layout/simple-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

async function countUpcomingClasses() {
  if (!("liveSession" in db)) {
    return 0;
  }

  return db.liveSession.count({ where: { startsAt: { gte: new Date() } } });
}

const adminLinks = [
  ["Courses", "/admin/courses"],
  ["Articles", "/admin/articles"],
  ["Teachers", "/admin/teachers"],
  ["Live Classes", "/admin/live-classes"],
  ["Lectures", "/admin/lectures"],
  ["Quizzes", "/admin/quizzes"],
  ["Students", "/admin/students"],
  ["Payments", "/admin/payments"],
  ["Certificates", "/admin/certificates/template"],
];

export default async function AdminDashboardPage() {
  const [
    courseCount,
    publishedCourseCount,
    teacherCount,
    studentCount,
    pendingPaymentCount,
    paidPaymentCount,
    articleCount,
    upcomingClassCount,
  ] = await Promise.all([
    db.course.count(),
    db.course.count({ where: { status: "PUBLISHED" } }),
    db.user.count({ where: { role: "TEACHER" } }),
    db.user.count({ where: { role: "STUDENT" } }),
    db.payment.count({ where: { status: "PENDING" } }),
    db.payment.count({ where: { status: "PAID" } }),
    db.blogPost.count(),
    countUpcomingClasses(),
  ]);

  const stats = [
    ["Courses", courseCount],
    ["Published", publishedCourseCount],
    ["Teachers", teacherCount],
    ["Students", studentCount],
    ["Pending payments", pendingPaymentCount],
    ["Paid payments", paidPaymentCount],
    ["Articles", articleCount],
    ["Upcoming classes", upcomingClassCount],
  ];

  return (
    <SimplePage
      title="Admin Dashboard"
      description="Manage courses, users, live sessions, articles, payments, certificates, and platform operations."
    >
      <div className="mb-8 grid gap-4 md:grid-cols-4">
        {stats.map(([label, value]) => (
          <Card key={label}>
            <CardHeader>
              <CardTitle>{label}</CardTitle>
            </CardHeader>
            <CardContent>
              <span className="text-3xl font-semibold text-foreground">
                {value}
              </span>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {adminLinks.map(([label, href]) => (
          <Link href={href} key={href}>
            <Card className="transition-colors hover:bg-muted">
              <CardHeader>
                <CardTitle>{label}</CardTitle>
              </CardHeader>
              <CardContent>Open {label.toLowerCase()} management.</CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </SimplePage>
  );
}
