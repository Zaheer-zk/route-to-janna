import { SimplePage } from "@/components/layout/simple-page";
import { issueCertificate } from "@/app/(student)/certificates/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubmitButton } from "@/components/ui/submit-button";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function CertificatesPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user.id ?? "";

  const [certificates, completedEnrollments] = await Promise.all([
    db.certificate.findMany({
      orderBy: { issuedAt: "desc" },
      where: { userId, status: "ISSUED" },
    }),
    db.enrollment.findMany({
      include: {
        course: {
          select: { id: true, title: true },
        },
      },
      orderBy: { updatedAt: "desc" },
      where: {
        userId,
        OR: [{ status: "COMPLETED" }, { progressPct: { gte: 100 } }],
      },
    }),
  ]);

  const issuedCourseIds = new Set(
    certificates.map((certificate) => certificate.courseId),
  );
  const pendingCertificates = completedEnrollments.filter(
    (enrollment) => !issuedCourseIds.has(enrollment.courseId),
  );

  return (
    <SimplePage
      title="Certificates"
      description="Download issued certificates with QR code and online verification."
    >
      <div className="grid gap-5">
        {pendingCertificates.map((enrollment) => {
          const action = issueCertificate.bind(null, enrollment.courseId);

          return (
            <Card key={enrollment.id}>
              <CardHeader>
                <CardTitle>{enrollment.course.title}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Course completed. Generate your verified certificate.
                </p>
              </CardHeader>
              <CardContent>
                <form action={action}>
                  <SubmitButton pendingLabel="Generating certificate...">
                    Generate certificate
                  </SubmitButton>
                </form>
              </CardContent>
            </Card>
          );
        })}

        {certificates.map((certificate) => (
          <Card key={certificate.id}>
            <CardHeader>
              <CardTitle>{certificate.courseName}</CardTitle>
              <p className="text-sm text-muted-foreground">
                Certificate ID: {certificate.certificateId}
              </p>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <a href={`/certificates/${certificate.certificateId}`}>
                  View and download certificate
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}

        {pendingCertificates.length === 0 && certificates.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>No certificates yet</CardTitle>
            </CardHeader>
            <CardContent>
              Certificates become available after completing an entire course.
            </CardContent>
          </Card>
        ) : null}
      </div>
    </SimplePage>
  );
}
