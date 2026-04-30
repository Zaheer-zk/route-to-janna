import Link from "next/link";
import { BadgeCheck, Download, ShieldX } from "lucide-react";

import { SimplePage } from "@/components/layout/simple-page";
import { BackButton } from "@/components/ui/back-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { db } from "@/lib/db";

export default async function VerifyCertificatePage({
  params,
}: {
  params: Promise<{ certificateId: string }>;
}) {
  const { certificateId } = await params;
  const certificate = await db.certificate.findUnique({
    select: {
      certificateId: true,
      courseName: true,
      issuedAt: true,
      status: true,
      studentName: true,
    },
    where: { certificateId },
  });
  const isValid = certificate?.status === "ISSUED";

  return (
    <SimplePage
      title="Certificate Verification"
      description={`Verification result for certificate ID: ${certificateId}`}
    >
      <div className="mb-6">
        <BackButton fallbackHref="/verify" label="Back to verification" />
      </div>
      <Card
        className={
          isValid
            ? "border-primary/30 bg-primary/[0.04]"
            : "border-red-400/30 bg-red-50/40 dark:bg-red-950/10"
        }
      >
        <CardHeader>
          <div className="flex items-center gap-3">
            {isValid ? (
              <div className="flex size-10 items-center justify-center rounded-full bg-primary/14">
                <BadgeCheck className="size-5 text-primary" />
              </div>
            ) : (
              <div className="flex size-10 items-center justify-center rounded-full bg-red-100 dark:bg-red-950/30">
                <ShieldX className="size-5 text-red-600 dark:text-red-400" />
              </div>
            )}
            <CardTitle>
              {isValid
                ? "✅ Valid Certificate"
                : "❌ Certificate Not Found"}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          {isValid ? (
            <div className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-md border border-border bg-card p-3">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Student
                  </p>
                  <p className="mt-1 font-semibold text-foreground">
                    {certificate.studentName}
                  </p>
                </div>
                <div className="rounded-md border border-border bg-card p-3">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Course
                  </p>
                  <p className="mt-1 font-semibold text-foreground">
                    {certificate.courseName}
                  </p>
                </div>
                <div className="rounded-md border border-border bg-card p-3">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Issued
                  </p>
                  <p className="mt-1 font-semibold text-foreground">
                    {certificate.issuedAt.toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div className="rounded-md border border-border bg-card p-3">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Certificate ID
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-foreground">
                    {certificate.certificateId}
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                This certificate was issued by Route to Janna Institute and is
                verified as authentic.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                The certificate ID <strong className="font-mono">{certificateId}</strong>{" "}
                could not be verified. It may not exist, may have been revoked,
                or may have been entered incorrectly.
              </p>
              <p className="text-sm text-muted-foreground">
                Certificate IDs start with <strong>RTJ-</strong> and are printed
                on the certificate. Please double-check and try again.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="mt-6 flex flex-wrap gap-3">
        {isValid ? (
          <Button asChild>
            <a
              href={`/api/certificates/${encodeURIComponent(certificate.certificateId)}/pdf`}
            >
              <Download className="size-4" />
              Download Certificate PDF
            </a>
          </Button>
        ) : null}
        <Button asChild variant="outline">
          <Link href="/verify">Verify another certificate</Link>
        </Button>
      </div>
    </SimplePage>
  );
}
