import { SimplePage } from "@/components/layout/simple-page";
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
      <Card>
        <CardHeader>
          <CardTitle>
            {isValid ? "Valid Certificate" : "Certificate Not Found"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          {isValid ? (
            <>
              <p>Student: {certificate.studentName}</p>
              <p>Course: {certificate.courseName}</p>
              <p>
                Issued: {certificate.issuedAt.toLocaleDateString("en-IN")}
              </p>
              <p>Certificate ID: {certificate.certificateId}</p>
            </>
          ) : (
            <p>
              This certificate ID could not be verified or has been revoked.
            </p>
          )}
        </CardContent>
      </Card>
    </SimplePage>
  );
}
