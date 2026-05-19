import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { BadgeCheck } from "lucide-react";

import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata: Metadata = {
  title: "Enrollment Confirmed",
};

export default async function CourseEnrolledPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect(`/login?callbackUrl=${encodeURIComponent(`/courses/${slug}`)}`);
  }

  const course = await db.course.findUnique({ where: { slug } });

  if (!course) {
    redirect("/courses");
  }

  const enrollment = await db.enrollment.findUnique({
    where: {
      userId_courseId: { userId: session.user.id, courseId: course.id },
    },
  });

  if (!enrollment) {
    redirect(`/courses/${slug}`);
  }

  const payment = await db.payment.findFirst({
    where: {
      userId: session.user.id,
      courseId: course.id,
      purpose: "Free course enrollment",
    },
    orderBy: { createdAt: "desc" },
  });

  const issuedAt = payment?.createdAt ?? enrollment.createdAt;
  const invoiceNumber = `RTJ-INV-${(payment?.id ?? enrollment.id)
    .slice(-8)
    .toUpperCase()}`;
  const formattedDate = issuedAt.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const invoiceRows = [
    { label: "Invoice number", value: invoiceNumber },
    { label: "Date", value: formattedDate },
    {
      label: "Billed to",
      value: session.user.name ?? session.user.email ?? "Student",
    },
    { label: "Course", value: course.title },
    { label: "Description", value: "Free course enrollment" },
    { label: "Payment status", value: "Paid" },
  ];

  return (
    <SimplePage
      title="Enrollment Confirmed"
      description="Your free course enrollment is complete. A copy of the invoice is shown below."
    >

      <div className="flex flex-col gap-6">
        <Card className="border-primary/30 bg-primary/[0.04]">
          <CardContent className="flex items-center gap-3 p-5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/14">
              <BadgeCheck className="size-5 text-primary" aria-hidden="true" />
            </div>
            <p className="font-medium text-foreground">
              You are now enrolled in {course.title}.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <CardTitle>Invoice</CardTitle>
                <p className="mt-1 text-sm text-muted-foreground">
                  {siteConfig.name}
                </p>
              </div>
              <span className="inline-flex items-center rounded-full bg-primary/12 px-3 py-1 text-xs font-semibold text-primary">
                PAID
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <dl className="divide-y divide-border">
              {invoiceRows.map((row) => (
                <div
                  className="flex justify-between gap-4 py-2.5 text-sm"
                  key={row.label}
                >
                  <dt className="text-muted-foreground">{row.label}</dt>
                  <dd className="text-right font-medium text-foreground">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex items-center justify-between rounded-md bg-muted/40 px-4 py-3">
              <span className="text-sm font-semibold text-foreground">
                Amount payable
              </span>
              <span className="text-lg font-bold text-foreground">
                ₹0 · Free
              </span>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              This is a system-generated invoice for a free enrollment. No
              payment was required.
            </p>
          </CardContent>
        </Card>

        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/courses">Browse Courses</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/my-courses">Go to My Courses</Link>
          </Button>
        </div>
      </div>
    </SimplePage>
  );
}
